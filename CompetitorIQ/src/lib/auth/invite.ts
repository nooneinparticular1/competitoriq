import { z } from "zod";
import type { AppRole } from "@/lib/auth/roles";

const inviteSchema = z.object({
  id: z.string(),
  code: z.string(),
  role: z.enum(["admin", "analyst", "viewer"]),
  max_uses: z.number().int(),
  used_count: z.number().int(),
  expires_at: z.string().nullable(),
});

export type InviteRecord = z.infer<typeof inviteSchema>;

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateInviteCode(role: AppRole, maxUses: number, expiresAt?: string): string {
  void role;
  void maxUses;
  void expiresAt;
  let code = "";

  for (let i = 0; i < 8; i += 1) {
    const randomIndex = crypto.getRandomValues(new Uint32Array(1))[0] % ALPHABET.length;
    code += ALPHABET[randomIndex];
  }

  return code;
}

export async function validateInviteCode(db: D1Database, code: string): Promise<InviteRecord | null> {
  const row = await db
    .prepare(
      `SELECT id, code, role, max_uses, used_count, expires_at
       FROM invite_codes
       WHERE code = ?`,
    )
    .bind(code.toUpperCase())
    .first<InviteRecord>();

  if (!row) {
    return null;
  }

  const parsed = inviteSchema.safeParse(row);
  if (!parsed.success) {
    return null;
  }

  const invite = parsed.data;
  const exhausted = invite.used_count >= invite.max_uses;
  const expired = invite.expires_at ? Date.parse(invite.expires_at) <= Date.now() : false;

  if (exhausted || expired) {
    return null;
  }

  return invite;
}

export async function consumeInviteCode(db: D1Database, code: string): Promise<void> {
  await db
    .prepare(
      `UPDATE invite_codes
       SET used_count = used_count + 1
       WHERE code = ? AND used_count < max_uses`,
    )
    .bind(code.toUpperCase())
    .run();
}
