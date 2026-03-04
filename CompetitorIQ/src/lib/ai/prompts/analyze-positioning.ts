export function buildPositioningPrompt(input: {
  businessName: string;
  businessSummary: string;
  competitorName: string;
  competitorSummary: string;
  locale: "de" | "en";
}): string {
  return `You are a local market positioning analyst.

Business: ${input.businessName}
Business summary:
${input.businessSummary}

Competitor: ${input.competitorName}
Competitor summary:
${input.competitorSummary}

Respond in ${input.locale === "de" ? "German" : "English"}. Return valid JSON only:
{
  "positioning": "...",
  "price_segment": "low|mid|high|unknown",
  "service_breadth": "narrow|medium|broad",
  "target_audience": "...",
  "differentiators": ["..."],
  "gaps": ["..."]
}`;
}
