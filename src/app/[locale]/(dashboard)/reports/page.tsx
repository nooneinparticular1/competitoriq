"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type AnalysisHistoryItem = {
  id: string;
  status: "pending" | "collecting" | "analyzing" | "complete" | "failed";
  progress: number;
  createdAt: string;
  completedAt: string | null;
  aiProvider: string;
  aiModel: string;
};

type AnalysisResult = {
  id: string;
  overview: { businessName?: string; competitorCount?: number; summary?: string } | null;
  recommendations: {
    top_recommendations?: Array<{ title: string; description: string; priority: string; category: string }>;
  } | null;
};

export default function ReportsPage() {
  const reportRef = useRef<HTMLDivElement | null>(null);

  const [history, setHistory] = useState<AnalysisHistoryItem[]>([]);
  const [selected, setSelected] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const response = await fetch("/api/analysis/status?history=1", { cache: "no-store" });
        const data = (await response.json()) as {
          analyses?: AnalysisHistoryItem[];
          error?: { message?: string };
        };

        if (!response.ok) {
          throw new Error(data.error?.message ?? "Failed to load report history");
        }

        setHistory(data.analyses ?? []);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Failed to load report history");
      }
    })();
  }, []);

  async function openReport(id: string) {
    setError(null);

    try {
      const response = await fetch(`/api/analysis/${id}`, { cache: "no-store" });
      const data = (await response.json()) as {
        analysis?: AnalysisResult;
        error?: { message?: string };
      };

      if (!response.ok) {
        throw new Error(data.error?.message ?? "Failed to load report");
      }

      setSelected(data.analysis ?? null);
    } catch (openError) {
      setError(openError instanceof Error ? openError.message : "Failed to load report");
    }
  }

  async function exportPdf() {
    if (!reportRef.current) {
      return;
    }

    const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
      import("html2canvas"),
      import("jspdf"),
    ]);

    const canvas = await html2canvas(reportRef.current, {
      scale: 2,
      useCORS: true,
    });

    const image = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = (canvas.height * pageWidth) / canvas.width;
    pdf.addImage(image, "PNG", 0, 0, pageWidth, pageHeight);
    pdf.save(`competitoriq-report-${selected?.id ?? "latest"}.pdf`);
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-4 p-2 lg:p-4">
      <h1 className="text-3xl font-semibold tracking-tight">Reports</h1>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      <Card>
        <CardHeader>
          <CardTitle>Analysis History</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {history.length === 0 ? <p className="text-sm text-muted-foreground">No reports yet.</p> : null}
          {history.map((item) => (
            <button
              className="w-full rounded-lg border border-border p-3 text-left hover:bg-muted"
              key={item.id}
              onClick={() => void openReport(item.id)}
              type="button"
            >
              <p className="font-medium">{new Date(item.createdAt).toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">
                Status: {item.status} · {item.aiProvider}/{item.aiModel}
              </p>
            </button>
          ))}
        </CardContent>
      </Card>

      {selected ? (
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Selected Report</CardTitle>
            <Button onClick={() => void exportPdf()} type="button" variant="outline">
              Export PDF
            </Button>
          </CardHeader>
          <CardContent ref={reportRef}>
            <p className="text-sm text-muted-foreground">Report ID: {selected.id}</p>
            <p className="mt-2 text-sm text-muted-foreground">Business: {selected.overview?.businessName ?? "-"}</p>
            <p className="text-sm text-muted-foreground">
              Competitors: {selected.overview?.competitorCount ?? 0}
            </p>
            <p className="mt-3 text-sm">{selected.overview?.summary ?? "No summary available."}</p>

            <div className="mt-4 space-y-2">
              {(selected.recommendations?.top_recommendations ?? []).map((recommendation) => (
                <div className="rounded-lg border border-border p-3" key={recommendation.title}>
                  <p className="font-medium">{recommendation.title}</p>
                  <p className="text-sm text-muted-foreground">{recommendation.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : null}
    </main>
  );
}
