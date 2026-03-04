import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";

export default async function DashboardLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-[1440px] gap-4 p-4 lg:p-6">
        <Sidebar locale={locale} />
        <div className="flex min-h-[80vh] flex-1 flex-col gap-4">
          <TopBar locale={locale} />
          {children}
        </div>
      </div>
    </div>
  );
}
