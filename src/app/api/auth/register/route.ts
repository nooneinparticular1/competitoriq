import { hash } from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  ACCESS_COOKIE_NAME,
  ACCESS_TTL_SECONDS,
  REFRESH_COOKIE_NAME,
  REFRESH_TTL_SECONDS,
  authCookieBase,
} from "@/lib/auth/cookies";
import { consumeInviteCode, validateInviteCode } from "@/lib/auth/invite";
import { signAccessToken, signRefreshToken } from "@/lib/auth/jwt";
import { hashToken } from "@/lib/auth/token-hash";
import { apiError } from "@/lib/api/response";
import { getDbOrThrow } from "@/lib/db/client";
import { userSchema } from "@/types/user";

const registerBodySchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(2),
  inviteCode: z.string().min(4),
});

const registerResponseSchema = z.object({
  user: userSchema,
  accessToken: z.string(),
  refreshToken: z.string(),
});

type UserRow = {
  id: string;
  email: string;
  name: string;
  role: "admin" | "analyst" | "viewer";
  locale: "de" | "en";
};

async function createSession(db: D1Database, userId: string, refreshToken: string): Promise<void> {
  const tokenHash = await hashToken(refreshToken);
  const expiresAt = new Date(Date.now() + REFRESH_TTL_SECONDS * 1000).toISOString();

  await db
    .prepare(
      "INSERT INTO sessions (user_id, token_hash, expires_at) VALUES (?, ?, ?)",
    )
    .bind(userId, tokenHash, expiresAt)
    .run();
}

export async function POST(request: NextRequest) {
  try {
    const body = registerBodySchema.parse(await request.json());
    const db = getDbOrThrow();

    const existing = await db
      .prepare("SELECT id FROM users WHERE email = ?")
      .bind(body.email.toLowerCase())
      .first<{ id: string }>();

    if (existing) {
      return apiError("EMAIL_EXISTS", "Email is already registered", 409);
    }

    const invite = await validateInviteCode(db, body.inviteCode);
    if (!invite) {
      return apiError("INVALID_INVITE", "Invite code is invalid, expired, or exhausted", 400);
    }

    const passwordHash = await hash(body.password, 12);

    await db
      .prepare(
        `INSERT INTO users (email, password_hash, name, role, locale, ai_provider, ai_model)
         VALUES (?, ?, ?, ?, 'de', 'gemini', 'gemini-2.5-flash')`,
      )
      .bind(body.email.toLowerCase(), passwordHash, body.name, invite.role)
      .run();

    await consumeInviteCode(db, body.inviteCode);

    const user = await db
      .prepare("SELECT id, email, name, role, locale FROM users WHERE email = ?")
      .bind(body.email.toLowerCase())
      .first<UserRow>();

    if (!user) {
      return apiError("USER_CREATE_FAILED", "User could not be created", 500);
    }

    const accessToken = await signAccessToken(user.id, user.role);
    const refreshToken = await signRefreshToken(user.id, user.role);
    await createSession(db, user.id, refreshToken);

    const responseBody = registerResponseSchema.parse({
      user,
      accessToken,
      refreshToken,
    });

    const response = NextResponse.json(responseBody, { status: 201 });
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
      return apiError("VALIDATION_ERROR", "Invalid register payload", 400, error.flatten());
    }

    return apiError("REGISTER_FAILED", "Registration failed", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}

export async function GET() {
  return apiError("METHOD_NOT_ALLOWED", "Use POST for this endpoint", 405);
}
