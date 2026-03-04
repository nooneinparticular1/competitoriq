import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedToken } from "@/lib/auth/request";
import { apiError } from "@/lib/api/response";
import { getDbOrThrow } from "@/lib/db/client";
import { checkGoogleMapsQuota, incrementGoogleMapsUsage } from "@/lib/maps/rate-limit";
import { getPlaceDetails, searchCompetitors } from "@/lib/maps/places";
import { calculateDriveTimes } from "@/lib/maps/routes";
import type { PlaceDetails, PlaceReview } from "@/lib/maps/types";

const searchBodySchema = z.object({
  forceRefresh: z.boolean().optional(),
});

type BusinessRow = {
  id: string;
  business_type_code: string;
  lat: number;
  lng: number;
  search_radius_minutes: number;
};

type StoredCompetitorRow = {
  id: string;
  name: string;
  google_place_id: string;
  rating: number | null;
  total_reviews: number | null;
  drive_time_seconds: number | null;
  drive_distance_meters: number | null;
};

async function runLimited<TIn, TOut>(
  inputs: TIn[],
  limit: number,
  mapper: (item: TIn) => Promise<TOut>,
): Promise<TOut[]> {
  const output: TOut[] = [];
  let index = 0;

  async function worker() {
    while (index < inputs.length) {
      const current = index;
      index += 1;
      output[current] = await mapper(inputs[current]);
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, inputs.length) }, () => worker()));
  return output;
}

async function persistReviews(
  db: D1Database,
  competitorId: string,
  placeId: string,
  reviews: PlaceReview[],
): Promise<void> {
  await db
    .prepare("DELETE FROM competitor_reviews WHERE competitor_id = ?")
    .bind(competitorId)
    .run();

  for (const review of reviews) {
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
        competitorId,
        placeId,
        review.authorName ?? null,
        review.rating,
        review.text ?? null,
        review.language ?? null,
        review.publishTime ?? null,
      )
      .run();
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await getAuthenticatedToken(request);
    if (!auth) {
      return apiError("UNAUTHORIZED", "Authentication required", 401);
    }

    searchBodySchema.parse(await request.json().catch(() => ({})));

    const db = getDbOrThrow();
    const business = await db
      .prepare(
        `SELECT id, business_type_code, lat, lng, search_radius_minutes
         FROM businesses
         WHERE user_id = ?
         LIMIT 1`,
      )
      .bind(auth.sub)
      .first<BusinessRow>();

    if (!business) {
      return apiError("BUSINESS_MISSING", "Please configure your business first", 400);
    }

    const quota = await checkGoogleMapsQuota(db);
    if (!quota.allowed) {
      return apiError("GOOGLE_QUOTA_EXCEEDED", "Daily Google Maps quota exhausted", 429, {
        remaining: quota.remaining,
      });
    }

    const radiusMeters = Math.round((business.search_radius_minutes / 60) * 40_000);

    const searchResults = await searchCompetitors(
      db,
      business.business_type_code,
      business.lat,
      business.lng,
      radiusMeters,
    );
    await incrementGoogleMapsUsage(db, 1);

    const detailed = await runLimited(searchResults, 5, async (candidate) => {
      const details = await getPlaceDetails(db, candidate.placeId);
      return { candidate, details };
    });

    await incrementGoogleMapsUsage(db, detailed.length);

    const detailedPlaces = detailed.flatMap((entry) => {
      if (!entry.details) {
        return [] as Array<{ details: PlaceDetails; placeId: string }>;
      }

      return [{ details: entry.details, placeId: entry.candidate.placeId }];
    });

    const driveTimes = await calculateDriveTimes(
      db,
      { lat: business.lat, lng: business.lng },
      detailedPlaces.map((entry) => ({
        placeId: entry.placeId,
        location: entry.details.location,
      })),
    );
    await incrementGoogleMapsUsage(db, 1);

    const timeByPlaceId = new Map(driveTimes.map((item) => [item.placeId, item]));

    for (const entry of detailedPlaces) {
      const drive = timeByPlaceId.get(entry.placeId);
      if (!drive) {
        continue;
      }

      if (drive.driveTimeSeconds > business.search_radius_minutes * 60) {
        continue;
      }

      await db
        .prepare(
          `INSERT INTO competitors (
            business_id, google_place_id, name, address, lat, lng, website_url, phone,
            rating, total_reviews, price_level, business_status, opening_hours,
            drive_time_seconds, drive_distance_meters, is_manually_added, is_excluded
           ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0)
           ON CONFLICT(business_id, google_place_id)
           DO UPDATE SET
             name = excluded.name,
             address = excluded.address,
             lat = excluded.lat,
             lng = excluded.lng,
             website_url = excluded.website_url,
             phone = excluded.phone,
             rating = excluded.rating,
             total_reviews = excluded.total_reviews,
             price_level = excluded.price_level,
             business_status = excluded.business_status,
             opening_hours = excluded.opening_hours,
             drive_time_seconds = excluded.drive_time_seconds,
             drive_distance_meters = excluded.drive_distance_meters,
             updated_at = datetime('now')`,
        )
        .bind(
          business.id,
          entry.details.placeId,
          entry.details.name,
          entry.details.address ?? null,
          entry.details.location.lat,
          entry.details.location.lng,
          entry.details.websiteUrl ?? null,
          entry.details.phone ?? null,
          entry.details.rating ?? null,
          entry.details.totalReviews ?? null,
          entry.details.priceLevel ?? null,
          entry.details.businessStatus ?? null,
          entry.details.openingHours ?? null,
          drive.driveTimeSeconds,
          drive.driveDistanceMeters,
        )
        .run();

      const stored = await db
        .prepare(
          "SELECT id FROM competitors WHERE business_id = ? AND google_place_id = ? LIMIT 1",
        )
        .bind(business.id, entry.details.placeId)
        .first<{ id: string }>();

      if (stored) {
        await persistReviews(db, stored.id, entry.details.placeId, entry.details.reviews);
      }
    }

    const competitors = await db
      .prepare(
        `SELECT id, name, google_place_id, rating, total_reviews, drive_time_seconds, drive_distance_meters
         FROM competitors
         WHERE business_id = ? AND is_excluded = 0
         ORDER BY drive_time_seconds ASC`,
      )
      .bind(business.id)
      .all<StoredCompetitorRow>();

    return NextResponse.json(
      {
        progress: 100,
        progressMessage: "Competitor search complete",
        competitors: competitors.results,
      },
      { status: 200 },
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return apiError("VALIDATION_ERROR", "Invalid competitor search payload", 400, error.flatten());
    }

    return apiError("COMPETITOR_SEARCH_FAILED", "Could not search competitors", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
