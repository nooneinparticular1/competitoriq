import { generateObject } from "ai";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAIModel } from "@/lib/ai/provider";
import { getAuthenticatedToken } from "@/lib/auth/request";
import { apiError } from "@/lib/api/response";
import { BUSINESS_TYPES, flattenBusinessTypes, getBusinessTypeByCode } from "@/lib/data/business-types";
import { getCached, setCache } from "@/lib/db/cache";
import { getDbOrThrow } from "@/lib/db/client";

const classifyRequestSchema = z.object({
  url: z.string().url(),
});

const classifyResponseSchema = z.object({
  code: z.string(),
  confidence: z.number().min(0).max(1),
  reasoning: z.string(),
  labelDe: z.string(),
  labelEn: z.string(),
  source: z.enum(["ai", "heuristic", "cache"]),
});

const aiClassificationSchema = z.object({
  code: z.string(),
  confidence: z.number().min(0).max(1),
  reasoning: z.string(),
});

function normalizeWebsiteUrl(input: string): string {
  const parsed = new URL(input);
  parsed.hash = "";
  parsed.search = "";
  return parsed.toString();
}

function extractText(html: string): string {
  return html
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchWebsiteText(url: string): Promise<string> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(url, {
      headers: {
        "user-agent": "CompetitorIQ Bot/1.0 (business classification)",
      },
      signal: controller.signal,
    });

    const html = await response.text();
    const text = extractText(html);
    return text.slice(0, 10_000);
  } finally {
    clearTimeout(timeout);
  }
}

function classifyByKeywords(text: string) {
  const lowered = text.toLowerCase();
  const types = flattenBusinessTypes();

  const scored = types.map((type) => {
    const score = type.keywords.reduce((sum, keyword) => {
      return sum + (lowered.includes(keyword.toLowerCase()) ? 1 : 0);
    }, 0);

    return { ...type, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const best = scored[0];

  if (!best || best.score === 0) {
    const fallback = types[0];
    return {
      code: fallback.code,
      confidence: 0.25,
      reasoning: "No strong keyword signal found. Used taxonomy default fallback.",
      source: "heuristic" as const,
    };
  }

  return {
    code: best.code,
    confidence: Math.min(0.95, 0.35 + best.score * 0.12),
    reasoning: `Matched ${best.score} taxonomy keywords on the website content.`,
    source: "heuristic" as const,
  };
}

export async function POST(request: NextRequest) {
  try {
    const auth = await getAuthenticatedToken(request);
    if (!auth) {
      return apiError("UNAUTHORIZED", "Authentication required", 401);
    }

    const body = classifyRequestSchema.parse(await request.json());
    const db = getDbOrThrow();

    const normalizedUrl = normalizeWebsiteUrl(body.url);
    const cacheKey = `ai_classification:${normalizedUrl}`;
    const cached = await getCached<z.infer<typeof classifyResponseSchema>>(db, cacheKey);
    if (cached) {
      return NextResponse.json(classifyResponseSchema.parse({ ...cached, source: "cache" }), {
        status: 200,
      });
    }

    const websiteText = await fetchWebsiteText(normalizedUrl);

    const userSettings = await db
      .prepare("SELECT ai_provider, ai_model FROM users WHERE id = ?")
      .bind(auth.sub)
      .first<{ ai_provider: "gemini" | "openai" | "anthropic" | "deepseek"; ai_model: string }>();

    let classification: z.infer<typeof aiClassificationSchema> | null = null;
    let source: "ai" | "heuristic" = "heuristic";

    if (userSettings?.ai_provider && userSettings.ai_model) {
      try {
        const model = getAIModel(userSettings.ai_provider, userSettings.ai_model);
        const taxonomySummary = BUSINESS_TYPES.categories.map((category) => ({
          code: category.code,
          types: category.types.map((type) => ({
            code: type.code,
            label_de: type.label_de,
            label_en: type.label_en,
            keywords: type.keywords,
          })),
        }));

        const aiResult = await generateObject({
          model,
          schema: aiClassificationSchema,
          prompt: `Classify this local business website text into ONE taxonomy code.\n\nWebsite URL: ${normalizedUrl}\nWebsite text (truncated): ${websiteText}\n\nTaxonomy: ${JSON.stringify(
            taxonomySummary,
          )}\n\nRules:\n- Return only one business type code from taxonomy.\n- confidence must be between 0 and 1.\n- reasoning in one sentence.`,
        });

        classification = aiResult.object;
        source = "ai";
      } catch {
        classification = null;
      }
    }

    if (!classification) {
      classification = classifyByKeywords(websiteText);
      source = "heuristic";
    }

    const type = getBusinessTypeByCode(classification.code) ?? getBusinessTypeByCode("RETAIL_OTHER");
    if (!type) {
      return apiError("CLASSIFICATION_FAILED", "Could not map classification to taxonomy", 500);
    }

    const responseBody = classifyResponseSchema.parse({
      code: type.code,
      confidence: classification.confidence,
      reasoning: classification.reasoning,
      labelDe: type.label_de,
      labelEn: type.label_en,
      source,
    });

    await setCache(db, cacheKey, responseBody, "ai_classification", 7 * 24 * 60 * 60);

    return NextResponse.json(responseBody, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return apiError("VALIDATION_ERROR", "Invalid classify payload", 400, error.flatten());
    }

    return apiError("CLASSIFY_FAILED", "Could not classify business website", 500, {
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
