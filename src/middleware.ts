import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE_NAME } from "@/lib/auth/cookies";
import { getLocaleFromPathname, isAdminRoute } from "@/lib/auth/middleware";
import { verifyToken } from "@/lib/auth/jwt";
import { routing } from "@/lib/i18n/config";

const i18nMiddleware = createMiddleware({
  locales: routing.locales,
  defaultLocale: routing.defaultLocale,
  localePrefix: "always",
});

function isPublicPath(pathname: string): boolean {
  return /^\/(de|en)\/(login|register)\/?$/.test(pathname);
}

function needsAuth(pathname: string): boolean {
  if (!/^\/(de|en)(\/|$)/.test(pathname)) {
    return false;
  }

  if (isPublicPath(pathname)) {
    return false;
  }

  if (/^\/(de|en)\/?$/.test(pathname)) {
    return true;
  }

  return /^\/(de|en)\/(business|competitors|analysis|reports|settings|admin)(\/|$)/.test(pathname);
}

export default async function middleware(request: NextRequest) {
  const i18nResponse = i18nMiddleware(request);
  const { pathname } = request.nextUrl;

  if (!needsAuth(pathname)) {
    return i18nResponse;
  }

  const locale = getLocaleFromPathname(pathname);
  const token = request.cookies.get(ACCESS_COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.redirect(new URL(`/${locale}/login`, request.url));
  }

  const payload = await verifyToken(token);

  if (!payload || payload.type !== "access") {
    return NextResponse.redirect(new URL(`/${locale}/login`, request.url));
  }

  if (isAdminRoute(pathname) && payload.role !== "admin") {
    return NextResponse.redirect(new URL(`/${locale}`, request.url));
  }

  return i18nResponse;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
