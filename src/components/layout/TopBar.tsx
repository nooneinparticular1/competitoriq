import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function TopBar({
  locale,
  role,
}: {
  locale: string;
  role: "admin" | "analyst" | "viewer";
}) {
  const navItems = [
    { key: "dashboard", href: `/${locale}`, label: "Dashboard" },
    { key: "business", href: `/${locale}/business/setup`, label: "Business Setup" },
    { key: "competitors", href: `/${locale}/competitors`, label: "Competitors" },
    { key: "analysis", href: `/${locale}/analysis`, label: "Analysis" },
    { key: "reports", href: `/${locale}/reports`, label: "Reports" },
    { key: "settings", href: `/${locale}/settings`, label: "Settings" },
  ];

  if (role === "admin") {
    navItems.push({ key: "admin", href: `/${locale}/admin`, label: "Admin" });
  }

  return (
    <header className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 shadow-sm">
      <div className="flex items-center gap-3">
        <Sheet>
          <SheetTrigger asChild>
            <Button aria-label="Open navigation" className="lg:hidden" size="icon" type="button" variant="outline">
              <Menu className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>Navigation</SheetTitle>
            </SheetHeader>
            <nav className="mt-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  className="rounded-lg px-3 py-2 text-sm hover:bg-muted"
                  href={item.href}
                  key={item.key}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
        <div>
          <p className="text-sm font-medium text-muted-foreground">CompetitorIQ</p>
          <p className="text-xs text-muted-foreground/80">Role: {role}</p>
        </div>
      </div>
      <LocaleSwitcher locale={locale} />
    </header>
  );
}
