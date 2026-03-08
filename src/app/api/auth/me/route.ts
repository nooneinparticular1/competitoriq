import { compare, hash } from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { AI_PROVIDERS } from "@/lib/ai/models";
import { getAuthenticatedToken } from "@/lib/auth/request";
import { apiError } from "@/lib/api/response";
import { getDbOrThrow } from "@/lib/db/client";

const updateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  locale: z.enum(["de", "en"]).optional(),
  aiProvider: z.enum(["gemini", "openai", "anthropic", "deepseek"]).optional(),
  aiModel: z.string().optional(),
  currentPassword: z.string().optional(),
  newPassword: z.string().min(8).optional(),
});

type UserRow = {
  id: string;
  email: string;
  name: string;
  role: "admin" | "analyst" | "viewer";
  locale: "de" | "en";
  ai_provider: "gemini" | "openai" | "anthropic" | "deepseek";
  ai_model: string;
  password_hash: string;
};

async function getUsage(db: D1Database, userId: string) {
  const today = new Date().toISOString().slice(0, 10);

  const google = await db
    .prepare("SELECT count FROM rate_limits WHERE key = ?")
    .bind(`google_maps:${today}`)
    .first<{ count: number }>();

  const aiRows = await db
    .prepare("SELECT key, count FROM rate_limits WHERE key LIKE ? ORDER BY key DESC LIMIT 60")
    .bind(`user:${userId}:ai:%`)
    .all<{ key: string; count: number }>();

  const aiCount = aiRows.results.reduce((sum, row) => sum + row.count, 0);

  return {
    googleMapsToday: google?.count ?? 0,
    aiCallsLastHour: aiCount,
  };
}

export async function GET(request: NextRequest) {
  try {
    const auth = await getAuthenticatedToken(request);
    if (!auth) {
      return apiError("UNAUTHORIZED", "Authentication required", 401);
    }

    const db = getDbOrThrow();
    const user = await db
      .prepare(
        `SELECT id, email, name, role, locale, ai_provider, ai_model, password_hash
         FROM users
         WHERE id = ?`,
      )
      .bind(auth.sub)
      .first<UserRow>();

    if (!user) {
      return apiError("USER_NOT_FOUND", "User not found", 404);
    }

    const usage = await getUsage(db, auth.sub);

    return NextResponse.json(
      {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          locale: user.locale,
          aiProvider: user.ai_provider,
          aiModel: user.ai_model,
        },
        usage,
        availableProviders: AI_PROVIDERS,
      },
      { status: 200 },
    );
  } catch (error) {
    return apiError("ME_GET_FAILED", "Could not fetch profile", 500, {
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

    const payload = updateProfileSchema.parse(await request.json());
    const db = getDbOrThrow();

    const user = await db
      .prepare(
        `SELECT id, email, name, role, locale, ai_provider, ai_model, password_hash
         FROM users
         WHERE id = ?`,
      )
      .bind(auth.sub)
      .first<UserRow>();

    if (!user) {
      return apiError("USER_NOT_FOUND", "User not found", 404);
    }

    let nextPasswordHash = user.password_hash;

    if (payload.newPassword) {
      if (!payload.currentPassword) {
        return apiError("PASSWORD_REQUIRED", "Current password required", 400);
      }

      const validCurrent = await compare(payload.currentPassword, user.password_hash);
      if (!validCurrent) {
        return apiError("PASSWORD_INVALID", "Current password is invalid", 401);
      }

      nextPasswordHash = await hash(payload.newPassword, 12);
    }

    const provider = payload.aiProvider ?? user.ai_provider;
    const allowedModels = AI_PROVIDERS[provider].models.map((model) => model.id);
    const model = payload.aiModel ?? user.ai_model;
    const selectedModel = allowedModels.includes(model as (typeof allowedModels)[number])
      ? model
      : AI_PROVIDERS[provider].default;

    await db
      .prepare(
        `UPDATE users
         SET name = ?,
             locale = ?,
             ai_provider = ?,
             ai_model = ?,
             password_hash = ?,
             updated_at = datetime('now')
         WHERE id = ?`,
      )
      .bind(
        payload.name ?? user.name,
        payload.locale ?? user.locale,
        provider,
        selectedModel,
        nextPasswordHash,
        auth.sub,
      )
      .run();

    const usage = await getUsage(db, auth.sub);

    return NextResponse.json(
      {
        user: {
          id: user.id,
          email: user.email,
          name: payload.name ?? user.name,
          role: user.role,
          locale: payload.locale ?? user.locale,
          aiProvider: provider,
          aiModel: selectedModel,
        },
        usage,
      },
      { status: 200 },
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return apiError("VALIDATION_ERROR", "Invalid profile update payload", 400, error.flatten());
    }

    return apiError("ME_UPDATE_FAILED", "Could not update profile", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
