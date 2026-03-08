export function buildRecommendationPrompt(input: {
  businessName: string;
  summaryJson: string;
  locale: "de" | "en";
}): string {
  return `You are generating practical competitive intelligence recommendations.

Business: ${input.businessName}
Analysis summary JSON:
${input.summaryJson}

Respond in ${input.locale === "de" ? "German" : "English"}. Return valid JSON only:
{
  "overview": "...",
  "top_recommendations": [
    {
      "title": "...",
      "description": "...",
      "priority": "high|medium|low",
      "category": "pricing|offerings|service|operations|marketing"
    }
  ],
  "quick_wins": ["..."],
  "strategic_moves": ["..."]
}`;
}
