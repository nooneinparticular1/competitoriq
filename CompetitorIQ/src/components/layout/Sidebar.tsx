import Link from "next/link";

const ITEMS = [
  { key: "dashboard", href: "", label: "Dashboard" },
  { key: "business", href: "/business/setup", label: "Business Setup" },
  { key: "competitors", href: "/competitors", label: "Competitors" },
  { key: "analysis", href: "/analysis", label: "Analysis" },
  { key: "reports", href: "/reports", label: "Reports" },
  { key: "settings", href: "/settings", label: "Settings" },
  { key: "admin", href: "/admin", label: "Admin" },
];

export function Sidebar({
  locale,
  role,
}: {
  locale: string;
  role: "admin" | "analyst" | "viewer";
}) {
  const visibleItems = ITEMS.filter((item) => item.key !== "admin" || role === "admin");

  return (
    <aside className="hidden w-64 shrink-0 rounded-xl border border-border bg-card p-4 shadow-sm lg:block">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        Navigation
      </h2>
      <nav className="flex flex-col gap-2">
        {visibleItems.map((item) => (
          <Link
            key={item.key}
            className="rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted"
            href={`/${locale}${item.href}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
