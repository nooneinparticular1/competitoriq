export const routing = {
  locales: ["de", "en"],
  defaultLocale: "de",
} as const;

export type AppLocale = (typeof routing.locales)[number];

export function isLocale(value: string): value is AppLocale {
  return routing.locales.includes(value as AppLocale);
}
