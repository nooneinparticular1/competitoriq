export function buildReviewAnalysisPrompt(
  businessName: string,
  businessReviews: Array<{ rating: number; text?: string | null }>,
  competitorName: string,
  competitorReviews: Array<{ rating: number; text?: string | null }>,
  locale: "de" | "en",
): string {
  const formatReviews = (reviews: Array<{ rating: number; text?: string | null }>) =>
    reviews
      .slice(0, 40)
      .map((review) => `[${review.rating}★] ${review.text ?? ""}`)
      .join("\n");

  return `You are an expert business analyst specializing in customer sentiment analysis.

Task:
Compare customer reviews of "${businessName}" with "${competitorName}".

Business reviews (${businessReviews.length}):
${formatReviews(businessReviews)}

Competitor reviews (${competitorReviews.length}):
${formatReviews(competitorReviews)}

Analyze in ${locale === "de" ? "German" : "English"}. Return valid JSON only:
{
  "business_strengths": ["..."],
  "business_weaknesses": ["..."],
  "competitor_strengths": ["..."],
  "competitor_weaknesses": ["..."],
  "key_differentiators": ["..."],
  "sentiment_themes": {
    "business": [{ "theme": "...", "sentiment": "positive|negative|mixed", "frequency": "high|medium|low", "evidence": "..." }],
    "competitor": [{ "theme": "...", "sentiment": "positive|negative|mixed", "frequency": "high|medium|low", "evidence": "..." }]
  },
  "satisfaction_gap": {
    "overall_delta": 0.0,
    "trend_assessment": "...",
    "critical_areas": ["..."]
  }
}`;
}
