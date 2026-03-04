import { AppRole } from "@/lib/auth/roles";

export function generateInviteCode(_role: AppRole, _maxUses: number, _expiresAt?: string): string {
  void _role;
  void _maxUses;
  void _expiresAt;
  return "";
}

export async function validateInviteCode(_code: string): Promise<boolean> {
  void _code;
  return false;
}

export async function consumeInviteCode(_code: string): Promise<void> {
  void _code;
}
