import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedToken } from "@/lib/auth/request";
import { apiError } from "@/lib/api/response";
import { getDbOrThrow } from "@/lib/db/client";
import { getAnalysisDailyLimit, setAnalysisDailyLimit } from "@/lib/admin/settings";

const patchSettingsSchema = z.object({
  analysisDailyLimit: z.number().int().min(1).max(1000).nullable(),
});

const settingsResponseSchema = z.object({
  settings: z.object({
    analysisDailyLimit: z.number().int().positive().nullable(),
  }),
});

async function requireAdmin(request: NextRequest) {
  const token = await getAuthenticatedToken(request);

  if (!token) {
    return apiError("UNAUTHORIZED", "Authentication required", 401);
  }

  if (token.role !== "admin") {
    return apiError("FORBIDDEN", "Admin access required", 403);
  }

  return token;
}

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if (auth instanceof NextResponse) {
      return auth;
    }

    const db = getDbOrThrow();
    const analysisDailyLimit = await getAnalysisDailyLimit(db);

    const responseBody = settingsResponseSchema.parse({
      settings: {
        analysisDailyLimit,
      },
    });

    return NextResponse.json(responseBody, { status: 200 });
  } catch (error) {
    return apiError("ADMIN_SETTINGS_FETCH_FAILED", "Unable to load admin settings", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if (auth instanceof NextResponse) {
      return auth;
    }

    const payload = patchSettingsSchema.parse(await request.json());
    const db = getDbOrThrow();
    const analysisDailyLimit = await setAnalysisDailyLimit(db, payload.analysisDailyLimit);

    const responseBody = settingsResponseSchema.parse({
      settings: {
        analysisDailyLimit,
      },
    });

    return NextResponse.json(responseBody, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return apiError("VALIDATION_ERROR", "Invalid admin settings payload", 400, error.flatten());
    }

    return apiError("ADMIN_SETTINGS_UPDATE_FAILED", "Unable to update admin settings", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
