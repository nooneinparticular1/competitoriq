import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  ACCESS_COOKIE_NAME,
  ACCESS_TTL_SECONDS,
  REFRESH_COOKIE_NAME,
  REFRESH_TTL_SECONDS,
  authCookieBase,
} from "@/lib/auth/cookies";
import { readRefreshToken } from "@/lib/auth/request";
import { signAccessToken, signRefreshToken, verifyToken } from "@/lib/auth/jwt";
import { hashToken } from "@/lib/auth/token-hash";
import { apiError } from "@/lib/api/response";
import { getDbOrThrow } from "@/lib/db/client";

const refreshBodySchema = z.object({
  refreshToken: z.string().optional(),
});

const refreshResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
});

type SessionRow = {
  id: string;
  user_id: string;
  role: "admin" | "analyst" | "viewer";
  expires_at: string;
};

export async function POST(request: NextRequest) {
  try {
    const body = refreshBodySchema.parse(await request.json().catch(() => ({})));
    const rawRefreshToken = body.refreshToken ?? readRefreshToken(request);

    if (!rawRefreshToken) {
      return apiError("REFRESH_MISSING", "Missing refresh token", 401);
    }

    const payload = await verifyToken(rawRefreshToken);
    if (!payload || payload.type !== "refresh") {
      return apiError("REFRESH_INVALID", "Invalid refresh token", 401);
    }

    const db = getDbOrThrow();
    const tokenHash = await hashToken(rawRefreshToken);

    const session = await db
      .prepare(
        `SELECT s.id, s.user_id, u.role, s.expires_at
         FROM sessions s
         JOIN users u ON u.id = s.user_id
         WHERE s.token_hash = ?`,
      )
      .bind(tokenHash)
      .first<SessionRow>();

    if (!session || Date.parse(session.expires_at) <= Date.now()) {
      return apiError("REFRESH_EXPIRED", "Refresh token expired", 401);
    }

    const accessToken = await signAccessToken(session.user_id, session.role);
    const refreshToken = await signRefreshToken(session.user_id, session.role);

    await db.prepare("DELETE FROM sessions WHERE id = ?").bind(session.id).run();
    const nextHash = await hashToken(refreshToken);
    const nextExpiry = new Date(Date.now() + REFRESH_TTL_SECONDS * 1000).toISOString();
    await db
      .prepare("INSERT INTO sessions (user_id, token_hash, expires_at) VALUES (?, ?, ?)")
      .bind(session.user_id, nextHash, nextExpiry)
      .run();

    const responseBody = refreshResponseSchema.parse({
      accessToken,
      refreshToken,
    });

    const response = NextResponse.json(responseBody, { status: 200 });
    response.cookies.set(ACCESS_COOKIE_NAME, accessToken, {
      ...authCookieBase,
      maxAge: ACCESS_TTL_SECONDS,
    });
    response.cookies.set(REFRESH_COOKIE_NAME, refreshToken, {
      ...authCookieBase,
      maxAge: REFRESH_TTL_SECONDS,
    });

    return response;
  } catch (error) {
    if (error instanceof z.ZodError) {
      return apiError("VALIDATION_ERROR", "Invalid refresh payload", 400, error.flatten());
    }

    return apiError("REFRESH_FAILED", "Token refresh failed", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
