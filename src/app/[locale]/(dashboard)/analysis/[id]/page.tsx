"use client";

import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Radar, RadarChart, PolarAngleAxis, PolarGrid, PolarRadiusAxis, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type CompetitorDetail = {
  competitorId: string;
  competitorName: string;
  rating?: number;
  totalReviews?: number;
  priceLevel?: number;
  driveTimeSeconds?: number;
  reviewAnalysis?: {
    satisfaction_gap?: { overall_delta?: number };
    business_strengths?: string[];
    competitor_strengths?: string[];
  };
  websiteExtraction?: {
    services?: string[];
    products?: string[];
  } | null;
};

export default function AnalysisDeepDivePage() {
  const params = useParams<{ id: string }>();
  const competitorId = params.id;

  const [competitorDetail, setCompetitorDetail] = useState<CompetitorDetail | null>(null);
  const [analysisStatus, setAnalysisStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    void (async () => {
      try {
        const statusResponse = await fetch("/api/analysis/status", { cache: "no-store" });
        const statusData = (await statusResponse.json()) as {
          analysis?: { id: string; status: string } | null;
          error?: { message?: string };
        };

        if (!statusResponse.ok) {
          throw new Error(statusData.error?.message ?? "Failed to load analysis status");
        }

        if (!statusData.analysis?.id) {
          throw new Error("No analysis available");
        }

        setAnalysisStatus(statusData.analysis.status);

        const analysisResponse = await fetch(`/api/analysis/${statusData.analysis.id}`, { cache: "no-store" });
        const analysisData = (await analysisResponse.json()) as {
          analysis?: { competitorDetails?: CompetitorDetail[] };
          error?: { message?: string };
        };

        if (!analysisResponse.ok) {
          throw new Error(analysisData.error?.message ?? "Failed to load analysis details");
        }

        const details = analysisData.analysis?.competitorDetails ?? [];
        const match = details.find((item) => item.competitorId === competitorId) ?? null;

        if (mounted) {
          setCompetitorDetail(match);
        }
      } catch (loadError) {
        if (mounted) {
          setError(loadError instanceof Error ? loadError.message : "Failed to load deep dive");
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, [competitorId]);

  const radarData = useMemo(() => {
    if (!competitorDetail) {
      return [];
    }

    const ownBase = 60;

    return [
      { dimension: "Rating", own: ownBase, competitor: Math.round((competitorDetail.rating ?? 0) * 20) },
      { dimension: "Reviews", own: ownBase, competitor: Math.min(100, (competitorDetail.totalReviews ?? 0) / 4) },
      { dimension: "Price", own: ownBase, competitor: Math.min(100, (competitorDetail.priceLevel ?? 0) * 20) },
      { dimension: "Services", own: ownBase, competitor: Math.min(100, (competitorDetail.websiteExtraction?.services?.length ?? 0) * 12) },
      { dimension: "Online", own: ownBase, competitor: competitorDetail.websiteExtraction ? 80 : 30 },
      {
        dimension: "Reachability",
        own: ownBase,
        competitor: Math.max(10, 100 - Math.round((competitorDetail.driveTimeSeconds ?? 0) / 60)),
      },
    ];
  }, [competitorDetail]);

  const sentimentData = useMemo(() => {
    const businessScore = competitorDetail?.reviewAnalysis?.business_strengths?.length ?? 0;
    const competitorScore = competitorDetail?.reviewAnalysis?.competitor_strengths?.length ?? 0;

    return [
      { label: "Strength signals", business: businessScore, competitor: competitorScore },
      {
        label: "Satisfaction delta",
        business: Math.max(0, (competitorDetail?.reviewAnalysis?.satisfaction_gap?.overall_delta ?? 0) * 10),
        competitor: Math.max(0, -(competitorDetail?.reviewAnalysis?.satisfaction_gap?.overall_delta ?? 0) * 10),
      },
    ];
  }, [competitorDetail]);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-4 p-2 lg:p-4">
      <h1 className="text-3xl font-semibold tracking-tight">Analysis Deep Dive</h1>
      {analysisStatus ? <p className="text-sm text-muted-foreground">Latest analysis status: {analysisStatus}</p> : null}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      {competitorDetail ? (
        <>
          <Card>
            <CardHeader>
              <CardTitle>{competitorDetail.competitorName}</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="overview">
                <TabsList>
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="reviews">Reviews</TabsTrigger>
                  <TabsTrigger value="offerings">Offerings</TabsTrigger>
                  <TabsTrigger value="hours">Opening Hours</TabsTrigger>
                </TabsList>
                <TabsContent className="mt-4" value="overview">
                  <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle>Business (reference)</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-muted-foreground">
                        Side-by-side benchmark reference for your own business.
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle>Competitor</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-1 text-sm text-muted-foreground">
                        <p>Rating: {competitorDetail.rating ?? "-"}</p>
                        <p>Reviews: {competitorDetail.totalReviews ?? "-"}</p>
                        <p>Price Level: {competitorDetail.priceLevel ?? "-"}</p>
                        <p>
                          Drive Time: {competitorDetail.driveTimeSeconds ? `${Math.round(competitorDetail.driveTimeSeconds / 60)} min` : "-"}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                <TabsContent className="mt-4" value="reviews">
                  <div className="h-72">
                    <ResponsiveContainer height="100%" width="100%">
                      <BarChart data={sentimentData}>
                        <XAxis dataKey="label" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="business" fill="#0071e3" />
                        <Bar dataKey="competitor" fill="#86868b" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </TabsContent>
                <TabsContent className="mt-4" value="offerings">
                  <p className="text-sm text-muted-foreground">
                    Services: {(competitorDetail.websiteExtraction?.services ?? []).join(", ") || "-"}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Products: {(competitorDetail.websiteExtraction?.products ?? []).join(", ") || "-"}
                  </p>
                </TabsContent>
                <TabsContent className="mt-4" value="hours">
                  <p className="text-sm text-muted-foreground">Opening hours available in competitor profile data.</p>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Radar Comparison</CardTitle>
            </CardHeader>
            <CardContent className="h-96">
              <ResponsiveContainer height="100%" width="100%">
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="dimension" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Tooltip />
                  <Radar dataKey="own" fill="#0071e3" fillOpacity={0.15} stroke="#0071e3" />
                  <Radar dataKey="competitor" fill="#86868b" fillOpacity={0.2} stroke="#86868b" />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </>
      ) : null}
    </main>
  );
}
