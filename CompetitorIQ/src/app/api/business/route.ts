import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedToken } from "@/lib/auth/request";
import { apiError } from "@/lib/api/response";
import { getDbOrThrow } from "@/lib/db/client";

const businessSchema = z.object({
  name: z.string().min(2),
  businessTypeCode: z.string().min(1),
  businessTypeLabelDe: z.string().min(1),
  businessTypeLabelEn: z.string().min(1),
  websiteUrl: z.string().url().nullable().optional(),
  googlePlaceId: z.string().nullable().optional(),
  address: z.string().min(3),
  lat: z.number(),
  lng: z.number(),
  searchRadiusMinutes: z.number().int().min(5).max(60),
});

const businessUpdateSchema = businessSchema.partial().extend({
  id: z.string().optional(),
});

type BusinessRow = {
  id: string;
  user_id: string;
  name: string;
  business_type_code: string;
  business_type_label_de: string;
  business_type_label_en: string;
  website_url: string | null;
  google_place_id: string | null;
  address: string;
  lat: number;
  lng: number;
  search_radius_minutes: number;
  created_at: string;
  updated_at: string;
};

function mapBusinessRow(row: BusinessRow) {
  return {
    id: row.id,
    userId: row.user_id,
    name: row.name,
    businessTypeCode: row.business_type_code,
    businessTypeLabelDe: row.business_type_label_de,
    businessTypeLabelEn: row.business_type_label_en,
    websiteUrl: row.website_url,
    googlePlaceId: row.google_place_id,
    address: row.address,
    lat: row.lat,
    lng: row.lng,
    searchRadiusMinutes: row.search_radius_minutes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function GET(request: NextRequest) {
  try {
    const auth = await getAuthenticatedToken(request);
    if (!auth) {
      return apiError("UNAUTHORIZED", "Authentication required", 401);
    }

    const db = getDbOrThrow();
    const row = await db
      .prepare("SELECT * FROM businesses WHERE user_id = ? LIMIT 1")
      .bind(auth.sub)
      .first<BusinessRow>();

    return NextResponse.json({ business: row ? mapBusinessRow(row) : null }, { status: 200 });
  } catch (error) {
    return apiError("BUSINESS_GET_FAILED", "Could not fetch business", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await getAuthenticatedToken(request);
    if (!auth) {
      return apiError("UNAUTHORIZED", "Authentication required", 401);
    }

    const payload = businessSchema.parse(await request.json());
    const db = getDbOrThrow();

    const existing = await db
      .prepare("SELECT id FROM businesses WHERE user_id = ? LIMIT 1")
      .bind(auth.sub)
      .first<{ id: string }>();

    if (!existing) {
      await db
        .prepare(
          `INSERT INTO businesses (
            user_id, name, business_type_code, business_type_label_de, business_type_label_en,
            website_url, google_place_id, address, lat, lng, search_radius_minutes
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(
          auth.sub,
          payload.name,
          payload.businessTypeCode,
          payload.businessTypeLabelDe,
          payload.businessTypeLabelEn,
          payload.websiteUrl ?? null,
          payload.googlePlaceId ?? null,
          payload.address,
          payload.lat,
          payload.lng,
          payload.searchRadiusMinutes,
        )
        .run();
    } else {
      await db
        .prepare(
          `UPDATE businesses
           SET name = ?,
               business_type_code = ?,
               business_type_label_de = ?,
               business_type_label_en = ?,
               website_url = ?,
               google_place_id = ?,
               address = ?,
               lat = ?,
               lng = ?,
               search_radius_minutes = ?,
               updated_at = datetime('now')
           WHERE user_id = ?`,
        )
        .bind(
          payload.name,
          payload.businessTypeCode,
          payload.businessTypeLabelDe,
          payload.businessTypeLabelEn,
          payload.websiteUrl ?? null,
          payload.googlePlaceId ?? null,
          payload.address,
          payload.lat,
          payload.lng,
          payload.searchRadiusMinutes,
          auth.sub,
        )
        .run();
    }

    const row = await db
      .prepare("SELECT * FROM businesses WHERE user_id = ? LIMIT 1")
      .bind(auth.sub)
      .first<BusinessRow>();

    return NextResponse.json(
      {
        business: row ? mapBusinessRow(row) : null,
        shouldResyncCompetitors: true,
      },
      { status: 200 },
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return apiError("VALIDATION_ERROR", "Invalid business payload", 400, error.flatten());
    }

    return apiError("BUSINESS_SAVE_FAILED", "Could not save business", 500, {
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

    const payload = businessUpdateSchema.parse(await request.json());
    const db = getDbOrThrow();

    const current = await db
      .prepare("SELECT * FROM businesses WHERE user_id = ? LIMIT 1")
      .bind(auth.sub)
      .first<BusinessRow>();

    if (!current) {
      return apiError("BUSINESS_NOT_FOUND", "No business found for user", 404);
    }

    await db
      .prepare(
        `UPDATE businesses
         SET name = ?,
             business_type_code = ?,
             business_type_label_de = ?,
             business_type_label_en = ?,
             website_url = ?,
             google_place_id = ?,
             address = ?,
             lat = ?,
             lng = ?,
             search_radius_minutes = ?,
             updated_at = datetime('now')
         WHERE id = ? AND user_id = ?`,
      )
      .bind(
        payload.name ?? current.name,
        payload.businessTypeCode ?? current.business_type_code,
        payload.businessTypeLabelDe ?? current.business_type_label_de,
        payload.businessTypeLabelEn ?? current.business_type_label_en,
        payload.websiteUrl ?? current.website_url,
        payload.googlePlaceId ?? current.google_place_id,
        payload.address ?? current.address,
        payload.lat ?? current.lat,
        payload.lng ?? current.lng,
        payload.searchRadiusMinutes ?? current.search_radius_minutes,
        current.id,
        auth.sub,
      )
      .run();

    const updated = await db
      .prepare("SELECT * FROM businesses WHERE id = ?")
      .bind(current.id)
      .first<BusinessRow>();

    return NextResponse.json(
      {
        business: updated ? mapBusinessRow(updated) : null,
        shouldResyncCompetitors: true,
      },
      { status: 200 },
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return apiError("VALIDATION_ERROR", "Invalid business update payload", 400, error.flatten());
    }

    return apiError("BUSINESS_UPDATE_FAILED", "Could not update business", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const auth = await getAuthenticatedToken(request);
    if (!auth) {
      return apiError("UNAUTHORIZED", "Authentication required", 401);
    }

    const db = getDbOrThrow();
    await db.prepare("DELETE FROM businesses WHERE user_id = ?").bind(auth.sub).run();

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    return apiError("BUSINESS_DELETE_FAILED", "Could not delete business", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
