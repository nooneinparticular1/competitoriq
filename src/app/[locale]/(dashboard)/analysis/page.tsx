"use client";

import { useEffect, useMemo, useState } from "react";
import { CompetitiveMatrix } from "@/components/analysis/CompetitiveMatrix";
import { RecommendationCard } from "@/components/analysis/RecommendationCard";
import { ReviewSentiment } from "@/components/analysis/ReviewSentiment";
import { StrengthWeakness } from "@/components/analysis/StrengthWeakness";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type AnalysisStatus = {
  id: string;
  status: "pending" | "collecting" | "analyzing" | "complete" | "failed";
  progress: number;
  progressMessage: string | null;
  errorMessage?: string | null;
  aiProvider: string;
  aiModel: string;
  createdAt: string;
  completedAt: string | null;
};

type AnalysisResult = {
  id: string;
  status: string;
  overview: { businessName: string; competitorCount: number; summary: string } | null;
  positioning: Array<{
    competitorId: string;
    competitorName: string;
    price_segment?: "low" | "mid" | "high" | "unknown";
    rating?: number;
    reviewCount?: number;
  }> | null;
  satisfaction: Array<{ competitorId: string; overall_delta?: number }> | null;
  offerings: Array<{ competitorId: string; competitorName: string; services?: string[]; products?: string[] }> | null;
  recommendations: {
    top_recommendations?: Array<{
      title: string;
      description: string;
      priority: "high" | "medium" | "low";
      category: string;
    }>;
    quick_wins?: string[];
    strategic_moves?: string[];
  } | null;
  competitorDetails: Array<{
    competitorId: string;
    competitorName: string;
    rating?: number;
    totalReviews?: number;
    priceLevel?: number;
    reviewAnalysis?: {
      competitor_strengths?: string[];
      competitor_weaknesses?: string[];
      sentiment_themes?: {
        competitor?: Array<{ theme: string; sentiment: "positive" | "negative" | "mixed"; frequency: "high" | "medium" | "low" }>;
      };
    };
  }> | null;
};

type Business = { searchRadiusMinutes: number };

function priceSegmentToNumber(value: string | undefined): number {
  if (value === "low") return 1;
  if (value === "mid") return 2;
  if (value === "high") return 3;
  return 0;
}

export default function AnalysisPage() {
  const [status, setStatus] = useState<AnalysisStatus | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [business, setBusiness] = useState<Business | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const currentStatus = status?.status;
  const currentStatusId = status?.id;

  async function loadStatus() {
    const response = await fetch("/api/analysis/status", { cache: "no-store" });
    const data = (await response.json()) as {
      analysis?: AnalysisStatus | null;
      error?: { message?: string };
    };

    if (!response.ok) {
      throw new Error(data.error?.message ?? "Failed to fetch analysis status");
    }

    setStatus(data.analysis ?? null);
    return data.analysis ?? null;
  }

  async function loadAnalysisResult(analysisId: string) {
    const response = await fetch(`/api/analysis/${analysisId}`, { cache: "no-store" });
    const data = (await response.json()) as {
      analysis?: AnalysisResult;
      error?: { message?: string };
    };

    if (!response.ok) {
      throw new Error(data.error?.message ?? "Failed to fetch analysis result");
    }

    setAnalysis(data.analysis ?? null);
  }

  useEffect(() => {
    void fetch("/api/business")
      .then((response) => response.json())
      .then((data: { business?: Business }) => {
        setBusiness(data.business ?? null);
      })
      .catch(() => {
        // noop
      });

    void loadStatus()
      .then((latest) => {
        if (latest?.id && latest.status === "complete") {
          return loadAnalysisResult(latest.id);
        }

        return undefined;
      })
      .catch((loadError: unknown) => {
        setError(loadError instanceof Error ? loadError.message : "Failed to load analysis");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!currentStatus || !["pending", "collecting", "analyzing"].includes(currentStatus)) {
      return;
    }

    const interval = setInterval(() => {
      void loadStatus()
        .then((latest) => {
          if (latest?.id && latest.status === "complete") {
            void loadAnalysisResult(latest.id).catch((loadError: unknown) => {
              setError(
                loadError instanceof Error ? loadError.message : "Failed to load analysis result",
              );
            });
          }
        })
        .catch(() => {
          // noop
        });
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, [currentStatusId, currentStatus]);

  useEffect(() => {
    if (status?.status !== "failed") {
      return;
    }

    setError(status.errorMessage ?? status.progressMessage ?? "Analysis failed");
  }, [status?.id, status?.status, status?.errorMessage, status?.progressMessage]);

  async function startAnalysis() {
    setStarting(true);
    setError(null);

    try {
      const response = await fetch("/api/analysis/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });

      const data = (await response.json()) as { error?: { message?: string } };
      if (!response.ok) {
        throw new Error(data.error?.message ?? "Failed to start analysis");
      }

      await loadStatus();
      setConfirmOpen(false);
    } catch (startError) {
      setError(startError instanceof Error ? startError.message : "Failed to start analysis");
    } finally {
      setStarting(false);
    }
  }

  const kpis = useMemo(() => {
    const competitors = analysis?.competitorDetails ?? [];
    const competitorCount = competitors.length;

    const ratings = competitors.map((item) => item.rating ?? 0).filter((value) => value > 0);
    const avgCompetitorRating = ratings.length
      ? ratings.reduce((sum, value) => sum + value, 0) / ratings.length
      : 0;

    const reviewVolume = competitors.reduce((sum, item) => sum + (item.totalReviews ?? 0), 0);

    const radiusKm = ((business?.searchRadiusMinutes ?? 15) / 60) * 40;
    const areaKm2 = Math.PI * radiusKm * radiusKm;
    const density = areaKm2 > 0 ? competitorCount / areaKm2 : 0;

    return {
      competitorCount,
      avgCompetitorRating,
      density,
      reviewVolume,
    };
  }, [analysis?.competitorDetails, business?.searchRadiusMinutes]);

  const matrixPoints = useMemo(() => {
    const positioning = analysis?.positioning ?? [];

    return positioning.map((item) => ({
      name: item.competitorName,
      priceLevel: priceSegmentToNumber(item.price_segment),
      rating: item.rating ?? 0,
      totalReviews: item.reviewCount ?? 10,
      isBusiness: false,
    }));
  }, [analysis?.positioning]);

  const sentiment = useMemo(() => {
    const competitorThemes = (analysis?.competitorDetails ?? [])
      .flatMap((item) => item.reviewAnalysis?.sentiment_themes?.competitor ?? [])
      .filter((theme) => theme.sentiment !== "mixed");

    const scoreByTheme = new Map<string, number>();

    for (const theme of competitorThemes) {
      const weight = theme.frequency === "high" ? 3 : theme.frequency === "medium" ? 2 : 1;
      const signed = theme.sentiment === "positive" ? weight : -weight;
      scoreByTheme.set(theme.theme, (scoreByTheme.get(theme.theme) ?? 0) + signed);
    }

    const positive = Array.from(scoreByTheme.entries())
      .filter(([, value]) => value > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([theme, score]) => ({ theme, score }));

    const negative = Array.from(scoreByTheme.entries())
      .filter(([, value]) => value < 0)
      .sort((a, b) => a[1] - b[1])
      .map(([theme, score]) => ({ theme, score: Math.abs(score) }));

    return { positive, negative };
  }, [analysis?.competitorDetails]);

  const strengths = useMemo(
    () =>
      (analysis?.competitorDetails ?? [])
        .flatMap((item) => item.reviewAnalysis?.competitor_strengths ?? [])
        .slice(0, 6),
    [analysis?.competitorDetails],
  );

  const weaknesses = useMemo(
    () =>
      (analysis?.competitorDetails ?? [])
        .flatMap((item) => item.reviewAnalysis?.competitor_weaknesses ?? [])
        .slice(0, 6),
    [analysis?.competitorDetails],
  );

  return (
    <main className="mx-auto flex w-full max-w-[1500px] flex-col gap-4 p-2 lg:p-4">
      <Card>
        <CardHeader>
          <CardTitle>Analysis Dashboard</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-2">
          <Dialog onOpenChange={setConfirmOpen} open={confirmOpen}>
            <DialogTrigger asChild>
              <Button type="button">Start New Analysis</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Start new analysis?</DialogTitle>
                <DialogDescription>
                  Estimated cost: ~0.50 USD first run, typical duration 2-4 minutes.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button disabled={starting} onClick={() => void startAnalysis()} type="button">
                  {starting ? "Starting..." : "Confirm"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <div className="rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground">
            {status
              ? `Last analysis: ${status.status} · ${status.aiProvider}/${status.aiModel}`
              : "No analysis yet"}
          </div>
        </CardContent>
      </Card>

      {status && ["pending", "collecting", "analyzing"].includes(status.status) ? (
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">{status.progressMessage ?? "Running analysis"}</p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${status.progress}%` }} />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{status.progress}%</p>
          </CardContent>
        </Card>
      ) : null}

      {status?.status === "failed" ? (
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-destructive">Analysis failed</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {status.errorMessage ?? status.progressMessage ?? "Unknown analysis error"}
            </p>
          </CardContent>
        </Card>
      ) : null}

      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      {loading ? (
        <div className="grid gap-4 md:grid-cols-4">
          <Skeleton className="h-28 rounded-xl" />
          <Skeleton className="h-28 rounded-xl" />
          <Skeleton className="h-28 rounded-xl" />
          <Skeleton className="h-28 rounded-xl" />
        </div>
      ) : null}

      {analysis && status?.status === "complete" ? (
        <>
          <section className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Competitors</CardTitle>
              </CardHeader>
              <CardContent className="text-3xl font-semibold">{kpis.competitorCount}</CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Avg Competitor Rating</CardTitle>
              </CardHeader>
              <CardContent className="text-3xl font-semibold">{kpis.avgCompetitorRating.toFixed(2)}</CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Market Density</CardTitle>
              </CardHeader>
              <CardContent className="text-3xl font-semibold">{kpis.density.toFixed(2)}/km²</CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Review Volume</CardTitle>
              </CardHeader>
              <CardContent className="text-3xl font-semibold">{kpis.reviewVolume}</CardContent>
            </Card>
          </section>

          <CompetitiveMatrix points={matrixPoints} />

          <ReviewSentiment negative={sentiment.negative} positive={sentiment.positive} />

          <StrengthWeakness strengths={strengths} weaknesses={weaknesses} />

          <Card>
            <CardHeader>
              <CardTitle>Top Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {(analysis.recommendations?.top_recommendations ?? []).map((recommendation) => (
                <RecommendationCard key={recommendation.title} recommendation={recommendation} />
              ))}
            </CardContent>
          </Card>
        </>
      ) : null}
    </main>
  );
}
