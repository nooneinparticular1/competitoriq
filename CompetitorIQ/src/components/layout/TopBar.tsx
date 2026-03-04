import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";

export function TopBar({
  locale,
  role,
}: {
  locale: string;
  role: "admin" | "analyst" | "viewer";
}) {
  return (
    <header className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 shadow-sm">
      <div>
        <p className="text-sm font-medium text-muted-foreground">CompetitorIQ</p>
        <p className="text-xs text-muted-foreground/80">Role: {role}</p>
      </div>
      <LocaleSwitcher locale={locale} />
    </header>
  );
}
