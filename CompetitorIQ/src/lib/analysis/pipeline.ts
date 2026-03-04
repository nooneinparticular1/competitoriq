import { generateObject } from "ai";
import { z } from "zod";
import { getAIModel } from "@/lib/ai/provider";
import { buildPositioningPrompt } from "@/lib/ai/prompts/analyze-positioning";
import { buildReviewAnalysisPrompt } from "@/lib/ai/prompts/analyze-reviews";
import { buildRecommendationPrompt } from "@/lib/ai/prompts/generate-recommendations";
import { buildWebsiteExtractionPrompt } from "@/lib/ai/prompts/scrape-website";
import { AI_PROVIDERS, type AIProvider } from "@/lib/ai/models";
import { consumeAiCall } from "@/lib/analysis/rate-limit";
import { fetchPublicWebsiteInfo } from "@/lib/scraper/website";

const reviewAnalysisSchema = z.object({
  business_strengths: z.array(z.string()),
  business_weaknesses: z.array(z.string()),
  competitor_strengths: z.array(z.string()),
  competitor_weaknesses: z.array(z.string()),
  key_differentiators: z.array(z.string()),
  sentiment_themes: z.object({
    business: z.array(
      z.object({
        theme: z.string(),
        sentiment: z.enum(["positive", "negative", "mixed"]),
        frequency: z.enum(["high", "medium", "low"]),
        evidence: z.string(),
      }),
    ),
    competitor: z.array(
      z.object({
        theme: z.string(),
        sentiment: z.enum(["positive", "negative", "mixed"]),
        frequency: z.enum(["high", "medium", "low"]),
        evidence: z.string(),
      }),
    ),
  }),
  satisfaction_gap: z.object({
    overall_delta: z.number(),
    trend_assessment: z.string(),
    critical_areas: z.array(z.string()),
  }),
});

const positioningSchema = z.object({
  positioning: z.string(),
  price_segment: z.enum(["low", "mid", "high", "unknown"]),
  service_breadth: z.enum(["narrow", "medium", "broad"]),
  target_audience: z.string(),
  differentiators: z.array(z.string()),
  gaps: z.array(z.string()),
});

const websiteExtractionSchema = z.object({
  services: z.array(z.string()),
  products: z.array(z.string()),
  price_signals: z.array(z.string()),
  positioning_signals: z.array(z.string()),
  summary: z.string(),
});

const recommendationsSchema = z.object({
  overview: z.string(),
  top_recommendations: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
      priority: z.enum(["high", "medium", "low"]),
      category: z.enum(["pricing", "offerings", "service", "operations", "marketing"]),
    }),
  ),
  quick_wins: z.array(z.string()),
  strategic_moves: z.array(z.string()),
});

type PipelineInput = {
  db: D1Database;
  analysisId: string;
  userId: string;
  businessId: string;
  provider: AIProvider;
  modelId: string;
  locale: "de" | "en";
};

type BusinessRow = {
  id: string;
  name: string;
  website_url: string | null;
  lat: number;
  lng: number;
};

type CompetitorRow = {
  id: string;
  name: string;
  website_url: string | null;
  rating: number | null;
  total_reviews: number | null;
  price_level: number | null;
  drive_time_seconds: number | null;
};

type ReviewRow = {
  rating: number;
  text: string | null;
};

async function setAnalysisProgress(
  db: D1Database,
  analysisId: string,
  status: "pending" | "collecting" | "analyzing" | "complete" | "failed",
  progress: number,
  message: string,
): Promise<void> {
  await db
    .prepare(
      `UPDATE analyses
       SET status = ?, progress = ?, progress_message = ?
       WHERE id = ?`,
    )
    .bind(status, progress, message, analysisId)
    .run();
}

async function runAiWithRetry<T>(
  input: {
    db: D1Database;
    userId: string;
    provider: AIProvider;
    modelId: string;
    schema: z.ZodSchema<T>;
    prompt: string;
  },
): Promise<{ object: T; tokens: number }> {
  const fallbackModel = AI_PROVIDERS[input.provider].default;
  let activeModelId = input.modelId;
  let model = getAIModel(input.provider, activeModelId);

  let lastError: unknown;

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const allowance = await consumeAiCall(input.db, input.userId, 10);
    if (!allowance.allowed) {
      throw new Error("AI rate limit exceeded (10 calls/minute)");
    }

    try {
      const result = await generateObject({
        model,
        schema: input.schema,
        prompt: input.prompt,
      });

      const usage = result as unknown as { usage?: { totalTokens?: number } };

      return {
        object: result.object,
        tokens: usage.usage?.totalTokens ?? 0,
      };
    } catch (error) {
      lastError = error;

      const message = error instanceof Error ? error.message.toLowerCase() : "";
      const isRateLimitError =
        message.includes("rate limit") || message.includes("429") || message.includes("quota");

      if (isRateLimitError && activeModelId !== fallbackModel) {
        activeModelId = fallbackModel;
        model = getAIModel(input.provider, activeModelId);
        continue;
      }

      if (attempt >= 2) {
        break;
      }

      const delayMs = 500 * 2 ** attempt;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  throw lastError instanceof Error ? lastError : new Error("AI call failed");
}

export async function runAnalysisPipeline(input: PipelineInput): Promise<void> {
  const { db, analysisId, userId, businessId, provider, modelId, locale } = input;

  try {
    await db
      .prepare(
        `UPDATE analyses
         SET started_at = datetime('now'), status = 'collecting', progress = 5, progress_message = 'Collecting data'
         WHERE id = ?`,
      )
      .bind(analysisId)
      .run();

    const business = await db
      .prepare("SELECT id, name, website_url, lat, lng FROM businesses WHERE id = ?")
      .bind(businessId)
      .first<BusinessRow>();

    if (!business) {
      throw new Error("Business not found for analysis");
    }

    const competitors = await db
      .prepare(
        `SELECT id, name, website_url, rating, total_reviews, price_level, drive_time_seconds
         FROM competitors
         WHERE business_id = ? AND is_excluded = 0
         ORDER BY drive_time_seconds ASC`,
      )
      .bind(businessId)
      .all<CompetitorRow>();

    const businessReviews = await db
      .prepare("SELECT rating, text FROM business_reviews WHERE business_id = ? ORDER BY publish_time DESC LIMIT 50")
      .bind(businessId)
      .all<ReviewRow>();

    const websiteDataByCompetitor = new Map<string, ReturnType<typeof fetchPublicWebsiteInfo> extends Promise<infer R> ? R : never>();

    let websiteFetchCount = 0;
    for (const competitor of competitors.results) {
      if (!competitor.website_url || websiteFetchCount >= 10) {
        continue;
      }

      try {
        const websiteInfo = await fetchPublicWebsiteInfo(competitor.website_url);
        websiteDataByCompetitor.set(competitor.id, websiteInfo);
        websiteFetchCount += 1;
      } catch {
        continue;
      }
    }

    await setAnalysisProgress(db, analysisId, "collecting", 30, "Collected profiles, reviews and website signals");

    const competitorDetails: Array<Record<string, unknown>> = [];
    const positioningSummary: Array<Record<string, unknown>> = [];
    const satisfactionSummary: Array<Record<string, unknown>> = [];
    const offeringsSummary: Array<Record<string, unknown>> = [];

    let tokensUsed = 0;

    for (let index = 0; index < competitors.results.length; index += 1) {
      const competitor = competitors.results[index];
      const competitorReviews = await db
        .prepare("SELECT rating, text FROM competitor_reviews WHERE competitor_id = ? ORDER BY publish_time DESC LIMIT 50")
        .bind(competitor.id)
        .all<ReviewRow>();

      const websiteInfo = websiteDataByCompetitor.get(competitor.id);
      const websiteText = [websiteInfo?.homepageText ?? "", websiteInfo?.subpageText ?? ""].join("\n").trim();

      const reviewResult = await runAiWithRetry({
        db,
        userId,
        provider,
        modelId,
        schema: reviewAnalysisSchema,
        prompt: buildReviewAnalysisPrompt(
          business.name,
          businessReviews.results,
          competitor.name,
          competitorReviews.results,
          locale,
        ),
      });
      tokensUsed += reviewResult.tokens;

      const positioningResult = await runAiWithRetry({
        db,
        userId,
        provider,
        modelId,
        schema: positioningSchema,
        prompt: buildPositioningPrompt({
          businessName: business.name,
          businessSummary: `Rating: own reviews=${businessReviews.results.length}`,
          competitorName: competitor.name,
          competitorSummary: `Rating: ${competitor.rating ?? 0}, Reviews: ${competitor.total_reviews ?? 0}`,
          locale,
        }),
      });
      tokensUsed += positioningResult.tokens;

      let websiteExtraction: z.infer<typeof websiteExtractionSchema> | null = null;
      if (websiteText.length > 0) {
        const websiteResult = await runAiWithRetry({
          db,
          userId,
          provider,
          modelId,
          schema: websiteExtractionSchema,
          prompt: buildWebsiteExtractionPrompt(websiteText.slice(0, 10_000), locale),
        });
        tokensUsed += websiteResult.tokens;
        websiteExtraction = websiteResult.object;
      }

      competitorDetails.push({
        competitorId: competitor.id,
        competitorName: competitor.name,
        reviewAnalysis: reviewResult.object,
        positioning: positioningResult.object,
        websiteExtraction,
        rating: competitor.rating,
        totalReviews: competitor.total_reviews,
        priceLevel: competitor.price_level,
        driveTimeSeconds: competitor.drive_time_seconds,
      });

      positioningSummary.push({
        competitorId: competitor.id,
        competitorName: competitor.name,
        ...positioningResult.object,
      });

      satisfactionSummary.push({
        competitorId: competitor.id,
        competitorName: competitor.name,
        ...reviewResult.object.satisfaction_gap,
      });

      offeringsSummary.push({
        competitorId: competitor.id,
        competitorName: competitor.name,
        services: websiteExtraction?.services ?? [],
        products: websiteExtraction?.products ?? [],
      });

      const progress = Math.min(85, 35 + Math.round(((index + 1) / Math.max(1, competitors.results.length)) * 45));
      await setAnalysisProgress(db, analysisId, "analyzing", progress, `Analyzed ${index + 1}/${competitors.results.length} competitors`);
    }

    await setAnalysisProgress(db, analysisId, "analyzing", 90, "Synthesizing final recommendations");

    const recommendationInput = {
      businessName: business.name,
      summaryJson: JSON.stringify({
        positioningSummary,
        satisfactionSummary,
        offeringsSummary,
      }),
      locale,
    };

    const recommendationsResult = await runAiWithRetry({
      db,
      userId,
      provider,
      modelId,
      schema: recommendationsSchema,
      prompt: buildRecommendationPrompt(recommendationInput),
    });
    tokensUsed += recommendationsResult.tokens;

    const overview = {
      businessName: business.name,
      competitorCount: competitors.results.length,
      generatedAt: new Date().toISOString(),
      summary: recommendationsResult.object.overview,
    };

    await db
      .prepare(
        `UPDATE analyses
         SET status = 'complete',
             progress = 100,
             progress_message = 'Analysis complete',
             overview_json = ?,
             positioning_json = ?,
             satisfaction_json = ?,
             offerings_json = ?,
             recommendations_json = ?,
             competitor_details_json = ?,
             tokens_used = ?,
             completed_at = datetime('now')
         WHERE id = ?`,
      )
      .bind(
        JSON.stringify(overview),
        JSON.stringify(positioningSummary),
        JSON.stringify(satisfactionSummary),
        JSON.stringify(offeringsSummary),
        JSON.stringify(recommendationsResult.object),
        JSON.stringify(competitorDetails),
        tokensUsed,
        analysisId,
      )
      .run();
  } catch (error) {
    await db
      .prepare(
        `UPDATE analyses
         SET status = 'failed',
             progress_message = ?,
             error_message = ?
         WHERE id = ?`,
      )
      .bind(
        "Analysis failed",
        error instanceof Error ? error.message : "Unknown error",
        analysisId,
      )
      .run();
  }
}
