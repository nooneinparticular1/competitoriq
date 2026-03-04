export function isProtectedRoute(pathname: string): boolean {
  return pathname.includes("/dashboard") || pathname.includes("/admin");
}
