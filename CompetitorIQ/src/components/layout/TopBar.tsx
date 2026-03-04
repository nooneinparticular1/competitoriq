import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";

export function TopBar({ locale }: { locale: string }) {
  return (
    <header className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 shadow-sm">
      <p className="text-sm font-medium text-muted-foreground">CompetitorIQ</p>
      <LocaleSwitcher locale={locale} />
    </header>
  );
}
