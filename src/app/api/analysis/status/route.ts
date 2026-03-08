import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedToken } from "@/lib/auth/request";
import { apiError } from "@/lib/api/response";
import { getDbOrThrow } from "@/lib/db/client";

type AnalysisStatusRow = {
  id: string;
  status: "pending" | "collecting" | "analyzing" | "complete" | "failed";
  progress: number;
  progress_message: string | null;
  created_at: string;
  started_at: string | null;
  completed_at: string | null;
  ai_provider: string;
  ai_model: string;
  error_message: string | null;
};

const STALE_ANALYSIS_MS = 3 * 60 * 1000;

function parseSqliteUtc(value: string | null): number | null {
  if (!value) {
    return null;
  }
  const parsed = Date.parse(value.replace(" ", "T") + "Z");
  return Number.isNaN(parsed) ? null : parsed;
}

export async function GET(request: NextRequest) {
  try {
    const auth = await getAuthenticatedToken(request);
    if (!auth) {
      return apiError("UNAUTHORIZED", "Authentication required", 401);
    }

    const requestedId = request.nextUrl.searchParams.get("id");
    const includeHistory = request.nextUrl.searchParams.get("history") === "1";
    const db = getDbOrThrow();

    const business = await db
      .prepare("SELECT id FROM businesses WHERE user_id = ? LIMIT 1")
      .bind(auth.sub)
      .first<{ id: string }>();

    if (!business) {
      return NextResponse.json({ analysis: null }, { status: 200 });
    }

    if (includeHistory) {
      const rows = await db
        .prepare(
          `SELECT id, status, progress, progress_message, created_at, started_at, completed_at, ai_provider, ai_model, error_message
           FROM analyses
           WHERE business_id = ?
           ORDER BY created_at DESC`,
        )
        .bind(business.id)
        .all<AnalysisStatusRow>();

      return NextResponse.json(
        {
          analyses: rows.results.map((row) => ({
            id: row.id,
            status: row.status,
            progress: row.progress,
            progressMessage: row.progress_message,
            createdAt: row.created_at,
            startedAt: row.started_at,
            completedAt: row.completed_at,
            aiProvider: row.ai_provider,
            aiModel: row.ai_model,
            errorMessage: row.error_message,
          })),
        },
        { status: 200 },
      );
    }

    const row = requestedId
      ? await db
          .prepare(
            `SELECT id, status, progress, progress_message, created_at, started_at, completed_at, ai_provider, ai_model, error_message
             FROM analyses
             WHERE id = ? AND business_id = ?`,
          )
          .bind(requestedId, business.id)
          .first<AnalysisStatusRow>()
      : await db
          .prepare(
            `SELECT id, status, progress, progress_message, created_at, started_at, completed_at, ai_provider, ai_model, error_message
             FROM analyses
             WHERE business_id = ?
             ORDER BY created_at DESC
             LIMIT 1`,
          )
          .bind(business.id)
          .first<AnalysisStatusRow>();

    if (!row) {
      return NextResponse.json({ analysis: null }, { status: 200 });
    }

    if (["pending", "collecting", "analyzing"].includes(row.status)) {
      const startedAt = parseSqliteUtc(row.started_at ?? row.created_at);
      if (startedAt && Date.now() - startedAt > STALE_ANALYSIS_MS) {
        const staleMessage = "Analysis timed out. Please start a new run.";
        await db
          .prepare(
            `UPDATE analyses
             SET status = 'failed',
                 progress = CASE WHEN progress > 0 THEN progress ELSE 0 END,
                 progress_message = ?,
                 error_message = ?,
                 completed_at = datetime('now')
             WHERE id = ?
               AND status IN ('pending', 'collecting', 'analyzing')`,
          )
          .bind(staleMessage, staleMessage, row.id)
          .run();

        row.status = "failed";
        row.progress_message = staleMessage;
        row.error_message = staleMessage;
        row.completed_at = new Date().toISOString();
      }
    }

    return NextResponse.json(
      {
        analysis: {
          id: row.id,
          status: row.status,
          progress: row.progress,
          progressMessage: row.progress_message,
          createdAt: row.created_at,
          startedAt: row.started_at,
          completedAt: row.completed_at,
          aiProvider: row.ai_provider,
          aiModel: row.ai_model,
          errorMessage: row.error_message,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    return apiError("ANALYSIS_STATUS_FAILED", "Could not fetch analysis status", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
