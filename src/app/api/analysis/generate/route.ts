import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { z } from "zod";
import { getAuthenticatedToken } from "@/lib/auth/request";
import { apiError } from "@/lib/api/response";
import { runAnalysisPipeline } from "@/lib/analysis/pipeline";
import { checkDailyAnalysisLimit, incrementDailyAnalysisLimit } from "@/lib/analysis/rate-limit";
import { getAnalysisDailyLimit } from "@/lib/admin/settings";
import { getDbOrThrow } from "@/lib/db/client";

const generateBodySchema = z.object({
  locale: z.enum(["de", "en"]).optional(),
});

type UserSettings = {
  ai_provider: "gemini" | "openai" | "anthropic" | "deepseek";
  ai_model: string;
  locale: "de" | "en";
};

export async function POST(request: NextRequest) {
  try {
    const auth = await getAuthenticatedToken(request);
    if (!auth) {
      return apiError("UNAUTHORIZED", "Authentication required", 401);
    }

    const body = generateBodySchema.parse(await request.json().catch(() => ({})));
    const db = getDbOrThrow();

    const business = await db
      .prepare("SELECT id FROM businesses WHERE user_id = ? LIMIT 1")
      .bind(auth.sub)
      .first<{ id: string }>();

    if (!business) {
      return apiError("BUSINESS_MISSING", "Please configure your business first", 400);
    }

    await db
      .prepare(
        `UPDATE analyses
         SET status = 'failed',
             progress_message = 'Analysis superseded by a newer run',
             error_message = 'Analysis superseded by a newer run',
             completed_at = datetime('now')
         WHERE business_id = ?
           AND status IN ('pending', 'collecting', 'analyzing')`,
      )
      .bind(business.id)
      .run();

    const configuredDailyLimit = await getAnalysisDailyLimit(db);
    if (configuredDailyLimit !== null) {
      const dailyLimit = await checkDailyAnalysisLimit(db, auth.sub, configuredDailyLimit);
      if (!dailyLimit.allowed) {
        return apiError("ANALYSIS_LIMIT_REACHED", "Maximum analyses per day reached", 429, {
          remaining: dailyLimit.remaining,
        });
      }

      await incrementDailyAnalysisLimit(db, dailyLimit.key);
    }

    const settings = await db
      .prepare("SELECT ai_provider, ai_model, locale FROM users WHERE id = ?")
      .bind(auth.sub)
      .first<UserSettings>();

    const provider = settings?.ai_provider ?? "gemini";
    const model = settings?.ai_model ?? "gemini-2.5-flash";
    const locale = body.locale ?? settings?.locale ?? "de";

    await db
      .prepare(
        `INSERT INTO analyses (business_id, status, progress, progress_message, ai_provider, ai_model)
         VALUES (?, 'pending', 0, 'Analysis queued', ?, ?)`,
      )
      .bind(business.id, provider, model)
      .run();

    const analysis = await db
      .prepare(
        `SELECT id
         FROM analyses
         WHERE business_id = ?
         ORDER BY created_at DESC
         LIMIT 1`,
      )
      .bind(business.id)
      .first<{ id: string }>();

    if (!analysis) {
      return apiError("ANALYSIS_CREATE_FAILED", "Could not create analysis", 500);
    }

    const { ctx } = getCloudflareContext();
    ctx.waitUntil(
      runAnalysisPipeline({
        db,
        analysisId: analysis.id,
        userId: auth.sub,
        businessId: business.id,
        provider,
        modelId: model,
        locale,
      }),
    );

    return NextResponse.json(
      {
        analysisId: analysis.id,
        status: "pending",
      },
      { status: 202 },
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return apiError("VALIDATION_ERROR", "Invalid analysis request", 400, error.flatten());
    }

    return apiError("ANALYSIS_START_FAILED", "Could not start analysis", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
