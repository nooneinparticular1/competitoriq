"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

export function LocaleSwitcher({ locale }: { locale: string }) {
  const pathname = usePathname();

  const buildHref = (targetLocale: string) => {
    const parts = pathname.split("/").filter(Boolean);
    if (!parts.length) return `/${targetLocale}`;
    parts[0] = targetLocale;
    return `/${parts.join("/")}`;
  };

  return (
    <div className="flex items-center gap-2">
      <Button asChild size="sm" variant={locale === "de" ? "default" : "outline"}>
        <Link href={buildHref("de")}>DE</Link>
      </Button>
      <Button asChild size="sm" variant={locale === "en" ? "default" : "outline"}>
        <Link href={buildHref("en")}>EN</Link>
      </Button>
    </div>
  );
}
