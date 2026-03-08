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

    const competitor = await db
      .prepare(
        `SELECT c.*
         FROM competitors c
         JOIN businesses b ON b.id = c.business_id
         WHERE c.id = ? AND b.user_id = ?`,
      )
      .bind(id, auth.sub)
      .first();

    if (!competitor) {
      return apiError("COMPETITOR_NOT_FOUND", "Competitor not found", 404);
    }

    return NextResponse.json({ competitor }, { status: 200 });
  } catch (error) {
    return apiError("PROFILE_GET_FAILED", "Could not fetch competitor profile", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
