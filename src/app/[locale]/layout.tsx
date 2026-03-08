import { notFound } from "next/navigation";
import { routing } from "@/lib/i18n/config";
import "@fontsource/inter/index.css";

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  return <div className="font-sans antialiased">{children}</div>;
}
