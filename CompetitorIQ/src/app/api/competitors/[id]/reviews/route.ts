import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedToken } from "@/lib/auth/request";
import { apiError } from "@/lib/api/response";
import { getDbOrThrow } from "@/lib/db/client";
import { getPlaceDetails } from "@/lib/maps/places";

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
        `SELECT c.id, c.google_place_id
         FROM competitors c
         JOIN businesses b ON b.id = c.business_id
         WHERE c.id = ? AND b.user_id = ?`,
      )
      .bind(id, auth.sub)
      .first<{ id: string; google_place_id: string }>();

    if (!competitor) {
      return apiError("COMPETITOR_NOT_FOUND", "Competitor not found", 404);
    }

    const existing = await db
      .prepare(
        `SELECT id, author_name, rating, text, language, publish_time, fetched_at
         FROM competitor_reviews
         WHERE competitor_id = ?
         ORDER BY publish_time DESC`,
      )
      .bind(competitor.id)
      .all<{
        id: string;
        author_name: string | null;
        rating: number;
        text: string | null;
        language: string | null;
        publish_time: string | null;
        fetched_at: string;
      }>();

    if (existing.results.length > 0) {
      return NextResponse.json({ reviews: existing.results }, { status: 200 });
    }

    const details = await getPlaceDetails(db, competitor.google_place_id);
    if (!details) {
      return NextResponse.json({ reviews: [] }, { status: 200 });
    }

    for (const review of details.reviews) {
      if (!review.rating) {
        continue;
      }

      await db
        .prepare(
          `INSERT INTO competitor_reviews
            (competitor_id, google_place_id, author_name, rating, text, language, publish_time)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(
          competitor.id,
          competitor.google_place_id,
          review.authorName ?? null,
          review.rating,
          review.text ?? null,
          review.language ?? null,
          review.publishTime ?? null,
        )
        .run();
    }

    const inserted = await db
      .prepare(
        `SELECT id, author_name, rating, text, language, publish_time, fetched_at
         FROM competitor_reviews
         WHERE competitor_id = ?
         ORDER BY publish_time DESC`,
      )
      .bind(competitor.id)
      .all<{
        id: string;
        author_name: string | null;
        rating: number;
        text: string | null;
        language: string | null;
        publish_time: string | null;
        fetched_at: string;
      }>();

    return NextResponse.json({ reviews: inserted.results }, { status: 200 });
  } catch (error) {
    return apiError("REVIEWS_GET_FAILED", "Could not fetch competitor reviews", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
