import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedToken } from "@/lib/auth/request";
import { apiError } from "@/lib/api/response";
import { getDbOrThrow } from "@/lib/db/client";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const auth = await getAuthenticatedToken(request);
    if (!auth) {
      return apiError("UNAUTHORIZED", "Authentication required", 401);
    }

    const { id } = await context.params;
    const db = getDbOrThrow();

    const row = await db
      .prepare(
        `SELECT a.*
         FROM analyses a
         JOIN businesses b ON b.id = a.business_id
         WHERE a.id = ? AND b.user_id = ?`,
      )
      .bind(id, auth.sub)
      .first<{
        id: string;
        status: string;
        progress: number;
        progress_message: string | null;
        overview_json: string | null;
        positioning_json: string | null;
        satisfaction_json: string | null;
        offerings_json: string | null;
        recommendations_json: string | null;
        competitor_details_json: string | null;
        ai_provider: string;
        ai_model: string;
        tokens_used: number | null;
        error_message: string | null;
        created_at: string;
        completed_at: string | null;
      }>();

    if (!row) {
      return apiError("ANALYSIS_NOT_FOUND", "Analysis not found", 404);
    }

    return NextResponse.json(
      {
        analysis: {
          id: row.id,
          status: row.status,
          progress: row.progress,
          progressMessage: row.progress_message,
          overview: row.overview_json ? JSON.parse(row.overview_json) : null,
          positioning: row.positioning_json ? JSON.parse(row.positioning_json) : null,
          satisfaction: row.satisfaction_json ? JSON.parse(row.satisfaction_json) : null,
          offerings: row.offerings_json ? JSON.parse(row.offerings_json) : null,
          recommendations: row.recommendations_json ? JSON.parse(row.recommendations_json) : null,
          competitorDetails: row.competitor_details_json
            ? JSON.parse(row.competitor_details_json)
            : null,
          aiProvider: row.ai_provider,
          aiModel: row.ai_model,
          tokensUsed: row.tokens_used ?? 0,
          errorMessage: row.error_message,
          createdAt: row.created_at,
          completedAt: row.completed_at,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    return apiError("ANALYSIS_GET_FAILED", "Could not fetch analysis result", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
