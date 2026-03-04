import { NextRequest } from "next/server";
import { ACCESS_COOKIE_NAME } from "@/lib/auth/cookies";
import { verifyToken } from "@/lib/auth/jwt";

export function getLocaleFromPathname(pathname: string): "de" | "en" {
  if (pathname.startsWith("/en")) {
    return "en";
  }

  return "de";
}

export function isProtectedRoute(pathname: string): boolean {
  if (/^\/(de|en)\/?$/.test(pathname)) {
    return true;
  }

  return /^\/(de|en)\/(analysis|business|competitors|reports|settings|admin)(\/|$)/.test(
    pathname,
  );
}

export function isAdminRoute(pathname: string): boolean {
  return /\/(de|en)\/admin/.test(pathname);
}

export async function getTokenPayloadFromRequest(request: NextRequest) {
  const token = request.cookies.get(ACCESS_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  return verifyToken(token);
}
