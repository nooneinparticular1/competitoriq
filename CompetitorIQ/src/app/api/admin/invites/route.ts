import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { generateInviteCode } from "@/lib/auth/invite";
import { getAuthenticatedToken } from "@/lib/auth/request";
import { apiError } from "@/lib/api/response";
import { getDbOrThrow } from "@/lib/db/client";

const inviteCreateSchema = z.object({
  role: z.enum(["admin", "analyst", "viewer"]),
  maxUses: z.number().int().min(1).max(100),
  expiresAt: z.string().datetime().nullable().optional(),
});

const inviteListResponseSchema = z.object({
  invites: z.array(
    z.object({
      id: z.string(),
      code: z.string(),
      role: z.enum(["admin", "analyst", "viewer"]),
      maxUses: z.number().int(),
      usedCount: z.number().int(),
      expiresAt: z.string().nullable(),
      createdAt: z.string(),
      createdBy: z.string(),
    }),
  ),
});

type InviteRow = {
  id: string;
  code: string;
  role: "admin" | "analyst" | "viewer";
  max_uses: number;
  used_count: number;
  expires_at: string | null;
  created_at: string;
  created_by: string;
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
    const rows = await db
      .prepare(
        `SELECT id, code, role, max_uses, used_count, expires_at, created_at, created_by
         FROM invite_codes
         ORDER BY created_at DESC`,
      )
      .all<InviteRow>();

    const responseBody = inviteListResponseSchema.parse({
      invites: rows.results.map((row) => ({
        id: row.id,
        code: row.code,
        role: row.role,
        maxUses: row.max_uses,
        usedCount: row.used_count,
        expiresAt: row.expires_at,
        createdAt: row.created_at,
        createdBy: row.created_by,
      })),
    });

    return NextResponse.json(responseBody, { status: 200 });
  } catch (error) {
    return apiError("ADMIN_INVITES_FAILED", "Unable to fetch invites", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if (auth instanceof NextResponse) {
      return auth;
    }

    const body = inviteCreateSchema.parse(await request.json());
    const db = getDbOrThrow();

    let code = "";
    for (let attempt = 0; attempt < 5; attempt += 1) {
      code = generateInviteCode(body.role, body.maxUses, body.expiresAt ?? undefined);
      const existing = await db
        .prepare("SELECT id FROM invite_codes WHERE code = ?")
        .bind(code)
        .first<{ id: string }>();
      if (!existing) {
        break;
      }
      code = "";
    }

    if (!code) {
      return apiError("INVITE_GENERATION_FAILED", "Could not generate unique invite code", 500);
    }

    await db
      .prepare(
        `INSERT INTO invite_codes (code, role, max_uses, used_count, created_by, expires_at)
         VALUES (?, ?, ?, 0, ?, ?)`,
      )
      .bind(code, body.role, body.maxUses, auth.sub, body.expiresAt ?? null)
      .run();

    return NextResponse.json({ code }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return apiError("VALIDATION_ERROR", "Invalid invite payload", 400, error.flatten());
    }

    return apiError("ADMIN_INVITES_CREATE_FAILED", "Unable to create invite", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
