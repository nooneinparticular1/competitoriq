export function buildWebsiteExtractionPrompt(text: string, locale: "de" | "en"): string {
  return `Extract publicly visible service and product signals from website text.

Website text:
${text}

Respond in ${locale === "de" ? "German" : "English"}. Return valid JSON only:
{
  "services": ["..."],
  "products": ["..."],
  "price_signals": ["..."],
  "positioning_signals": ["..."],
  "summary": "..."
}`;
}
