import { jwtVerify } from "jose/jwt/verify";
import { SignJWT } from "jose/jwt/sign";
import type { AppRole } from "@/lib/auth/roles";

export type TokenType = "access" | "refresh";

export type TokenPayload = {
  sub: string;
  role: AppRole;
  type: TokenType;
};

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is missing");
  }

  return new TextEncoder().encode(secret);
}

export async function signToken(
  payload: TokenPayload,
  expiresIn: string = payload.type === "access" ? "15m" : "7d",
): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(getJwtSecret());
}

export async function verifyToken(token: string): Promise<TokenPayload | null> {
  try {
    const verified = await jwtVerify<TokenPayload>(token, getJwtSecret());
    return verified.payload;
  } catch {
    return null;
  }
}

export async function signAccessToken(sub: string, role: AppRole): Promise<string> {
  return signToken({ sub, role, type: "access" }, "15m");
}

export async function signRefreshToken(sub: string, role: AppRole): Promise<string> {
  return signToken({ sub, role, type: "refresh" }, "7d");
}
