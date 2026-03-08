import { NextRequest } from "next/server";
import { ACCESS_COOKIE_NAME, REFRESH_COOKIE_NAME } from "@/lib/auth/cookies";
import { verifyToken } from "@/lib/auth/jwt";

export function readBearerToken(request: NextRequest): string | null {
  const header = request.headers.get("authorization");

  if (!header) {
    return null;
  }

  if (!header.toLowerCase().startsWith("bearer ")) {
    return null;
  }

  return header.slice(7);
}

export function readAccessToken(request: NextRequest): string | null {
  return readBearerToken(request) ?? request.cookies.get(ACCESS_COOKIE_NAME)?.value ?? null;
}

export function readRefreshToken(request: NextRequest): string | null {
  return request.cookies.get(REFRESH_COOKIE_NAME)?.value ?? null;
}

export async function getAuthenticatedToken(request: NextRequest) {
  const token = readAccessToken(request);

  if (!token) {
    return null;
  }

  const payload = await verifyToken(token);
  if (!payload || payload.type !== "access") {
    return null;
  }

  return payload;
}
