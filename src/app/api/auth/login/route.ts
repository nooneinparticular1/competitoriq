import { compare } from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  ACCESS_COOKIE_NAME,
  ACCESS_TTL_SECONDS,
  REFRESH_COOKIE_NAME,
  REFRESH_TTL_SECONDS,
  authCookieBase,
} from "@/lib/auth/cookies";
import { signAccessToken, signRefreshToken } from "@/lib/auth/jwt";
import { hashToken } from "@/lib/auth/token-hash";
import { apiError } from "@/lib/api/response";
import { getDbOrThrow } from "@/lib/db/client";
import { userSchema } from "@/types/user";

const loginBodySchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const loginResponseSchema = z.object({
  user: userSchema,
  accessToken: z.string(),
  refreshToken: z.string(),
});

type LoginUserRow = {
  id: string;
  email: string;
  password_hash: string;
  name: string;
  role: "admin" | "analyst" | "viewer";
  locale: "de" | "en";
  is_active: number;
};

async function createSession(db: D1Database, userId: string, refreshToken: string): Promise<void> {
  const tokenHash = await hashToken(refreshToken);
  const expiresAt = new Date(Date.now() + REFRESH_TTL_SECONDS * 1000).toISOString();

  await db
    .prepare("INSERT INTO sessions (user_id, token_hash, expires_at) VALUES (?, ?, ?)")
    .bind(userId, tokenHash, expiresAt)
    .run();
}

export async function POST(request: NextRequest) {
  try {
    const body = loginBodySchema.parse(await request.json());
    const db = getDbOrThrow();

    const user = await db
      .prepare(
        `SELECT id, email, password_hash, name, role, locale, is_active
         FROM users
         WHERE email = ?`,
      )
      .bind(body.email.toLowerCase())
      .first<LoginUserRow>();

    if (!user || user.is_active !== 1) {
      return apiError("INVALID_CREDENTIALS", "Invalid email or password", 401);
    }

    const valid = await compare(body.password, user.password_hash);
    if (!valid) {
      return apiError("INVALID_CREDENTIALS", "Invalid email or password", 401);
    }

    const accessToken = await signAccessToken(user.id, user.role);
    const refreshToken = await signRefreshToken(user.id, user.role);
    await createSession(db, user.id, refreshToken);

    const responseBody = loginResponseSchema.parse({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        locale: user.locale,
      },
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
      return apiError("VALIDATION_ERROR", "Invalid login payload", 400, error.flatten());
    }

    return apiError("LOGIN_FAILED", "Login failed", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
