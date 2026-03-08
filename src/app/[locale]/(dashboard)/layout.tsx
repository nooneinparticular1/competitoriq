import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { cookies } from "next/headers";
import { ACCESS_COOKIE_NAME } from "@/lib/auth/cookies";
import { verifyToken } from "@/lib/auth/jwt";

export const metadata: Metadata = {
  title: {
    default: "CompetitorIQ Dashboard",
    template: "%s · CompetitorIQ",
  },
  description: "Competitive intelligence dashboard",
};

export default async function DashboardLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(ACCESS_COOKIE_NAME)?.value;
  const payload = accessToken ? await verifyToken(accessToken) : null;
  const role = payload?.role ?? "analyst";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-[1440px] gap-4 p-4 lg:p-6">
        <Sidebar locale={locale} role={role} />
        <div className="flex min-h-[80vh] flex-1 flex-col gap-4">
          <TopBar locale={locale} role={role} />
          {children}
        </div>
      </div>
    </div>
  );
}
