"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type WebsiteClassifierProps = {
  locale: "de" | "en";
  onAccept: (classification: {
    code: string;
    confidence: number;
    reasoning: string;
    labelDe: string;
    labelEn: string;
  }) => void;
};

export function WebsiteClassifier({ locale, onAccept }: WebsiteClassifierProps) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<
    | {
        code: string;
        confidence: number;
        reasoning: string;
        labelDe: string;
        labelEn: string;
      }
    | null
  >(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/business/classify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = (await response.json()) as {
        code?: string;
        confidence?: number;
        reasoning?: string;
        labelDe?: string;
        labelEn?: string;
        error?: { message?: string };
      };

      if (!response.ok) {
        throw new Error(data.error?.message ?? "Classification failed");
      }

      const classification = {
        code: data.code ?? "",
        confidence: data.confidence ?? 0,
        reasoning: data.reasoning ?? "",
        labelDe: data.labelDe ?? "",
        labelEn: data.labelEn ?? "",
      };

      setResult(classification);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Classification failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <form className="flex gap-2" onSubmit={handleSubmit}>
        <Input
          onChange={(event) => setUrl(event.target.value)}
          placeholder="https://example.com"
          required
          type="url"
          value={url}
        />
        <Button disabled={loading} type="submit">
          {loading
            ? locale === "de"
              ? "Analysiere..."
              : "Analyzing..."
            : locale === "de"
              ? "Website analysieren"
              : "Analyze Website"}
        </Button>
      </form>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      {result ? (
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-sm font-semibold">
            {locale === "de" ? result.labelDe : result.labelEn} ({result.code})
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {locale === "de" ? "Confidence" : "Confidence"}: {(result.confidence * 100).toFixed(0)}%
          </p>
          <p className="mt-2 text-sm text-muted-foreground">{result.reasoning}</p>
          <Button
            className="mt-3"
            onClick={() => onAccept(result)}
            size="sm"
            type="button"
            variant="outline"
          >
            {locale === "de" ? "Vorschlag uebernehmen" : "Use suggestion"}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
