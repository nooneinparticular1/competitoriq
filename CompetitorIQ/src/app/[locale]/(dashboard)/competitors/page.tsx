"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CompetitorMap } from "@/components/maps/CompetitorMap";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

type Business = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  searchRadiusMinutes: number;
};

type Competitor = {
  id: string;
  name: string;
  googlePlaceId: string;
  address: string | null;
  lat: number;
  lng: number;
  rating: number | null;
  totalReviews: number | null;
  driveTimeSeconds: number | null;
  driveDistanceMeters: number | null;
};

export default function CompetitorsPage() {
  const router = useRouter();
  const params = useParams<{ locale: string }>();
  const locale = params.locale ?? "de";

  const [business, setBusiness] = useState<Business | null>(null);
  const [competitors, setCompetitors] = useState<Competitor[]>([]);
  const [sortBy, setSortBy] = useState<"distance" | "rating" | "reviews">("distance");
  const [viewMode, setViewMode] = useState<"map" | "list">("map");
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [progressMessage, setProgressMessage] = useState<string | null>(null);
  const [manualPlaceId, setManualPlaceId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const googleApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  async function loadData() {
    setError(null);

    const [businessResponse, competitorsResponse] = await Promise.all([
      fetch("/api/business"),
      fetch("/api/competitors"),
    ]);

    if (businessResponse.ok) {
      const businessData = (await businessResponse.json()) as { business?: Business | null };
      setBusiness(businessData.business ?? null);
    }

    if (!competitorsResponse.ok) {
      const errorData = (await competitorsResponse.json()) as { error?: { message?: string } };
      throw new Error(errorData.error?.message ?? "Failed to load competitors");
    }

    const competitorData = (await competitorsResponse.json()) as { competitors?: Competitor[] };
    setCompetitors(competitorData.competitors ?? []);
    setIsLoading(false);
  }

  useEffect(() => {
    void loadData().catch((loadError: unknown) => {
      setError(loadError instanceof Error ? loadError.message : "Failed to load competitors");
      setIsLoading(false);
    });
  }, []);

  async function runSearch() {
    setLoadingSearch(true);
    setProgressMessage("Searching competitors...");
    setError(null);

    try {
      const response = await fetch("/api/competitors/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });

      const data = (await response.json()) as {
        progressMessage?: string;
        error?: { message?: string };
      };

      if (!response.ok) {
        throw new Error(data.error?.message ?? "Competitor search failed");
      }

      setProgressMessage(data.progressMessage ?? "Search complete");
      await loadData();
    } catch (searchError) {
      const message =
        searchError instanceof Error ? searchError.message : "Competitor search failed";
      if (message.toLowerCase().includes("quota")) {
        setError("Google Maps quota exhausted for today. Please try again tomorrow.");
      } else {
        setError(message);
      }
    } finally {
      setLoadingSearch(false);
    }
  }

  async function excludeCompetitor(competitorId: string) {
    setError(null);
    const previous = competitors;
    setCompetitors((current) => current.filter((item) => item.id !== competitorId));
    try {
      const response = await fetch("/api/competitors", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "exclude", competitorId }),
      });

      const data = (await response.json()) as { error?: { message?: string } };
      if (!response.ok) {
        throw new Error(data.error?.message ?? "Could not remove competitor");
      }

      await loadData();
    } catch (excludeError) {
      setCompetitors(previous);
      setError(excludeError instanceof Error ? excludeError.message : "Could not remove competitor");
    }
  }

  async function addCompetitor() {
    if (!manualPlaceId) {
      return;
    }

    setError(null);
    try {
      const response = await fetch("/api/competitors", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "add", placeId: manualPlaceId }),
      });

      const data = (await response.json()) as { error?: { message?: string } };
      if (!response.ok) {
        throw new Error(data.error?.message ?? "Could not add competitor");
      }

      setManualPlaceId("");
      await loadData();
    } catch (addError) {
      setError(addError instanceof Error ? addError.message : "Could not add competitor");
    }
  }

  const sortedCompetitors = useMemo(() => {
    const copy = [...competitors];

    switch (sortBy) {
      case "distance":
        copy.sort((a, b) => (a.driveTimeSeconds ?? Number.MAX_SAFE_INTEGER) - (b.driveTimeSeconds ?? Number.MAX_SAFE_INTEGER));
        break;
      case "rating":
        copy.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        break;
      case "reviews":
        copy.sort((a, b) => (b.totalReviews ?? 0) - (a.totalReviews ?? 0));
        break;
      default:
        break;
    }

    return copy;
  }, [competitors, sortBy]);

  return (
    <main className="mx-auto flex w-full max-w-[1500px] flex-col gap-4 p-2 lg:p-4">
      {isLoading ? (
        <div className="grid gap-4 lg:grid-cols-[70%_30%]">
          <Skeleton className="min-h-96 rounded-xl" />
          <Skeleton className="min-h-96 rounded-xl" />
        </div>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Competitor Discovery</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-2">
          <Button disabled={loadingSearch} onClick={() => void runSearch()} type="button">
            {loadingSearch ? "Searching..." : "Search Competitors"}
          </Button>
          <Button onClick={() => setViewMode(viewMode === "map" ? "list" : "map")} type="button" variant="outline">
            {viewMode === "map" ? "List view" : "Map view"}
          </Button>
          <select
            className="rounded-md border border-border bg-background px-2 py-2 text-sm"
            onChange={(event) => setSortBy(event.target.value as "distance" | "rating" | "reviews")}
            value={sortBy}
          >
            <option value="distance">Sort by distance</option>
            <option value="rating">Sort by rating</option>
            <option value="reviews">Sort by reviews</option>
          </select>
          <div className="ml-auto flex items-center gap-2">
            <Input
              onChange={(event) => setManualPlaceId(event.target.value)}
              placeholder="Google Place ID"
              value={manualPlaceId}
            />
            <Button onClick={() => void addCompetitor()} type="button" variant="outline">
              Add
            </Button>
          </div>
        </CardContent>
      </Card>

      {progressMessage ? <p className="text-sm text-muted-foreground">{progressMessage}</p> : null}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      {!isLoading && sortedCompetitors.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No competitors found. Try increasing your drive-time radius in business setup.
        </p>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-[70%_30%]">
        {viewMode === "map" ? (
          <CompetitorMap
            apiKey={googleApiKey}
            business={{
              name: business?.name ?? "My Business",
              lat: business?.lat ?? 0,
              lng: business?.lng ?? 0,
              searchRadiusMinutes: business?.searchRadiusMinutes ?? 15,
            }}
            competitors={sortedCompetitors.map((competitor) => ({
              id: competitor.id,
              name: competitor.name,
              lat: competitor.lat,
              lng: competitor.lng,
              rating: competitor.rating,
              driveTimeSeconds: competitor.driveTimeSeconds,
              driveDistanceMeters: competitor.driveDistanceMeters,
            }))}
            onCompetitorClick={(competitorId) => router.push(`/${locale}/competitors/${competitorId}`)}
          />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Competitors</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {sortedCompetitors.map((competitor) => (
                <div className="rounded-lg border border-border p-3" key={competitor.id}>
                  <p className="font-medium">{competitor.name}</p>
                  <p className="text-sm text-muted-foreground">{competitor.address ?? "-"}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>
              {sortedCompetitors.length} competitors in {business?.searchRadiusMinutes ?? 15} min drive time
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {sortedCompetitors.map((competitor) => (
              <div className="rounded-lg border border-border p-3" key={competitor.id}>
                <button
                  className="w-full text-left"
                  onClick={() => router.push(`/${locale}/competitors/${competitor.id}`)}
                  type="button"
                >
                  <p className="font-medium">{competitor.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {competitor.rating ? `${competitor.rating.toFixed(1)}★` : "-"} · {competitor.totalReviews ?? 0} reviews
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {competitor.driveTimeSeconds ? `${Math.round(competitor.driveTimeSeconds / 60)} min` : "-"} ·{" "}
                    {competitor.driveDistanceMeters
                      ? `${(competitor.driveDistanceMeters / 1000).toFixed(1)} km`
                      : "-"}
                  </p>
                </button>
                <Button
                  className="mt-2"
                  onClick={() => void excludeCompetitor(competitor.id)}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  Remove
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
