import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedToken } from "@/lib/auth/request";
import { apiError } from "@/lib/api/response";
import { getDbOrThrow } from "@/lib/db/client";
import { getPlaceDetails } from "@/lib/maps/places";
import { calculateDriveTimes } from "@/lib/maps/routes";
import { checkGoogleMapsQuota, incrementGoogleMapsUsage } from "@/lib/maps/rate-limit";

const patchCompetitorSchema = z.union([
  z.object({
    action: z.literal("exclude"),
    competitorId: z.string().min(1),
  }),
  z.object({
    action: z.literal("add"),
    placeId: z.string().min(1),
  }),
]);

type BusinessRow = {
  id: string;
  lat: number;
  lng: number;
  search_radius_minutes: number;
};

type CompetitorRow = {
  id: string;
  name: string;
  google_place_id: string;
  address: string | null;
  lat: number;
  lng: number;
  website_url: string | null;
  phone: string | null;
  rating: number | null;
  total_reviews: number | null;
  price_level: number | null;
  business_status: string | null;
  opening_hours: string | null;
  drive_time_seconds: number | null;
  drive_distance_meters: number | null;
  is_manually_added: number;
};

async function getBusinessForUser(db: D1Database, userId: string): Promise<BusinessRow | null> {
  return db
    .prepare("SELECT id, lat, lng, search_radius_minutes FROM businesses WHERE user_id = ? LIMIT 1")
    .bind(userId)
    .first<BusinessRow>();
}

export async function GET(request: NextRequest) {
  try {
    const auth = await getAuthenticatedToken(request);
    if (!auth) {
      return apiError("UNAUTHORIZED", "Authentication required", 401);
    }

    const db = getDbOrThrow();
    const business = await getBusinessForUser(db, auth.sub);
    if (!business) {
      return NextResponse.json({ competitors: [] }, { status: 200 });
    }

    const competitors = await db
      .prepare(
        `SELECT id, name, google_place_id, address, lat, lng, website_url, phone, rating, total_reviews,
                price_level, business_status, opening_hours, drive_time_seconds, drive_distance_meters,
                is_manually_added
         FROM competitors
         WHERE business_id = ? AND is_excluded = 0
         ORDER BY drive_time_seconds ASC`,
      )
      .bind(business.id)
      .all<CompetitorRow>();

    return NextResponse.json(
      {
        competitors: competitors.results.map((row) => ({
          id: row.id,
          name: row.name,
          googlePlaceId: row.google_place_id,
          address: row.address,
          lat: row.lat,
          lng: row.lng,
          websiteUrl: row.website_url,
          phone: row.phone,
          rating: row.rating,
          totalReviews: row.total_reviews,
          priceLevel: row.price_level,
          businessStatus: row.business_status,
          openingHours: row.opening_hours,
          driveTimeSeconds: row.drive_time_seconds,
          driveDistanceMeters: row.drive_distance_meters,
          isManuallyAdded: row.is_manually_added === 1,
        })),
      },
      { status: 200 },
    );
  } catch (error) {
    return apiError("COMPETITORS_GET_FAILED", "Could not fetch competitors", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const auth = await getAuthenticatedToken(request);
    if (!auth) {
      return apiError("UNAUTHORIZED", "Authentication required", 401);
    }

    const payload = patchCompetitorSchema.parse(await request.json());
    const db = getDbOrThrow();

    const business = await getBusinessForUser(db, auth.sub);
    if (!business) {
      return apiError("BUSINESS_MISSING", "Please configure your business first", 400);
    }

    if (payload.action === "exclude") {
      await db
        .prepare(
          `UPDATE competitors
           SET is_excluded = 1,
               updated_at = datetime('now')
           WHERE id = ? AND business_id = ?`,
        )
        .bind(payload.competitorId, business.id)
        .run();

      return NextResponse.json({ success: true }, { status: 200 });
    }

    const quota = await checkGoogleMapsQuota(db);
    if (!quota.allowed) {
      return apiError("GOOGLE_QUOTA_EXCEEDED", "Daily Google Maps quota exhausted", 429);
    }

    const details = await getPlaceDetails(db, payload.placeId);
    await incrementGoogleMapsUsage(db, 1);

    if (!details) {
      return apiError("PLACE_NOT_FOUND", "Could not fetch place details", 404);
    }

    const [drive] = await calculateDriveTimes(
      db,
      { lat: business.lat, lng: business.lng },
      [{ placeId: details.placeId, location: details.location }],
    );
    await incrementGoogleMapsUsage(db, 1);

    await db
      .prepare(
        `INSERT INTO competitors (
          business_id, google_place_id, name, address, lat, lng, website_url, phone,
          rating, total_reviews, price_level, business_status, opening_hours,
          drive_time_seconds, drive_distance_meters, is_manually_added, is_excluded
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 0)
         ON CONFLICT(business_id, google_place_id)
         DO UPDATE SET
           is_excluded = 0,
           is_manually_added = 1,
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
        details.placeId,
        details.name,
        details.address ?? null,
        details.location.lat,
        details.location.lng,
        details.websiteUrl ?? null,
        details.phone ?? null,
        details.rating ?? null,
        details.totalReviews ?? null,
        details.priceLevel ?? null,
        details.businessStatus ?? null,
        details.openingHours ?? null,
        drive?.driveTimeSeconds ?? null,
        drive?.driveDistanceMeters ?? null,
      )
      .run();

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return apiError("VALIDATION_ERROR", "Invalid competitor patch payload", 400, error.flatten());
    }

    return apiError("COMPETITOR_PATCH_FAILED", "Could not update competitors", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
