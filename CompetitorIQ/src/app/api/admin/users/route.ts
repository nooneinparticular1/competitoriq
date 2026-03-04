import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedToken } from "@/lib/auth/request";
import { apiError } from "@/lib/api/response";
import { getDbOrThrow } from "@/lib/db/client";

const patchUserSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(["admin", "analyst", "viewer"]).optional(),
  isActive: z.boolean().optional(),
});

const userListResponseSchema = z.object({
  users: z.array(
    z.object({
      id: z.string(),
      email: z.string().email(),
      name: z.string(),
      role: z.enum(["admin", "analyst", "viewer"]),
      isActive: z.boolean(),
      createdAt: z.string(),
      updatedAt: z.string(),
      lastActivity: z.string().nullable(),
    }),
  ),
  stats: z.object({
    userCount: z.number().int().nonnegative(),
    analysisCount: z.number().int().nonnegative(),
    apiUsageCount: z.number().int().nonnegative(),
  }),
});

type UserRow = {
  id: string;
  email: string;
  name: string;
  role: "admin" | "analyst" | "viewer";
  is_active: number;
  created_at: string;
  updated_at: string;
  last_activity: string | null;
};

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
    const usersResult = await db
      .prepare(
        `SELECT
           u.id,
           u.email,
           u.name,
           u.role,
           u.is_active,
           u.created_at,
           u.updated_at,
           MAX(s.created_at) as last_activity
         FROM users u
         LEFT JOIN sessions s ON s.user_id = u.id
         GROUP BY u.id, u.email, u.name, u.role, u.is_active, u.created_at, u.updated_at
         ORDER BY u.created_at DESC`,
      )
      .all<UserRow>();

    const analysisCount = await db
      .prepare("SELECT COUNT(*) as count FROM analyses")
      .first<{ count: number }>("count");

    const apiUsageCount = await db
      .prepare("SELECT COALESCE(SUM(count), 0) as count FROM rate_limits")
      .first<{ count: number }>("count");

    const responseBody = userListResponseSchema.parse({
      users: usersResult.results.map((user) => ({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        isActive: user.is_active === 1,
        createdAt: user.created_at,
        updatedAt: user.updated_at,
        lastActivity: user.last_activity,
      })),
      stats: {
        userCount: usersResult.results.length,
        analysisCount: analysisCount?.count ?? 0,
        apiUsageCount: apiUsageCount?.count ?? 0,
      },
    });

    return NextResponse.json(responseBody, { status: 200 });
  } catch (error) {
    return apiError("ADMIN_USERS_FAILED", "Unable to fetch users", 500, {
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

    const body = patchUserSchema.parse(await request.json());

    if (body.role === undefined && body.isActive === undefined) {
      return apiError("VALIDATION_ERROR", "No update fields supplied", 400);
    }

    const db = getDbOrThrow();

    await db
      .prepare(
        `UPDATE users
         SET role = COALESCE(?, role),
             is_active = COALESCE(?, is_active),
             updated_at = datetime('now')
         WHERE id = ?`,
      )
      .bind(body.role ?? null, body.isActive === undefined ? null : Number(body.isActive), body.userId)
      .run();

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return apiError("VALIDATION_ERROR", "Invalid admin user update payload", 400, error.flatten());
    }

    return apiError("ADMIN_USERS_UPDATE_FAILED", "Unable to update user", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
