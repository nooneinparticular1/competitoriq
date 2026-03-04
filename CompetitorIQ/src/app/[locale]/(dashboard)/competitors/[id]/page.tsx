"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Competitor = {
  id: string;
  name: string;
  address: string | null;
  website_url: string | null;
  phone: string | null;
  rating: number | null;
  total_reviews: number | null;
  opening_hours: string | null;
  business_status: string | null;
  lat: number;
  lng: number;
};

type Review = {
  id: string;
  author_name: string | null;
  rating: number;
  text: string | null;
  publish_time: string | null;
};

export default function CompetitorDetailPage() {
  const params = useParams<{ id: string; locale: string }>();
  const competitorId = params.id;
  const locale = params.locale ?? "de";

  const [competitor, setCompetitor] = useState<Competitor | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    void (async () => {
      try {
        const [profileResponse, reviewsResponse] = await Promise.all([
          fetch(`/api/competitors/${competitorId}/profile`),
          fetch(`/api/competitors/${competitorId}/reviews`),
        ]);

        const profileData = (await profileResponse.json()) as {
          competitor?: Competitor;
          error?: { message?: string };
        };

        if (!profileResponse.ok) {
          throw new Error(profileData.error?.message ?? "Failed to load competitor");
        }

        const reviewData = (await reviewsResponse.json()) as {
          reviews?: Review[];
          error?: { message?: string };
        };

        if (!reviewsResponse.ok) {
          throw new Error(reviewData.error?.message ?? "Failed to load reviews");
        }

        if (!mounted) {
          return;
        }

        setCompetitor(profileData.competitor ?? null);
        setReviews(reviewData.reviews ?? []);
      } catch (fetchError) {
        if (mounted) {
          setError(fetchError instanceof Error ? fetchError.message : "Failed to load competitor");
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, [competitorId]);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-2 lg:p-4">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">Competitor Detail</h1>
        <Link href={`/${locale}/competitors`}>
          <Button type="button" variant="outline">
            Back to list
          </Button>
        </Link>
      </header>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      {competitor ? (
        <>
          <Card>
            <CardHeader>
              <CardTitle>{competitor.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>Address: {competitor.address ?? "-"}</p>
              <p>Phone: {competitor.phone ?? "-"}</p>
              <p>
                Website:{" "}
                {competitor.website_url ? (
                  <a className="text-primary underline" href={competitor.website_url} rel="noreferrer" target="_blank">
                    {competitor.website_url}
                  </a>
                ) : (
                  "-"
                )}
              </p>
              <p>
                Rating: {competitor.rating ? `${competitor.rating.toFixed(1)}★` : "-"} ({competitor.total_reviews ?? 0} reviews)
              </p>
              <p>Status: {competitor.business_status ?? "-"}</p>
              <p>Coordinates: {competitor.lat.toFixed(6)}, {competitor.lng.toFixed(6)}</p>
              <Button type="button">Analyze this competitor</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Latest Reviews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {reviews.length === 0 ? <p className="text-sm text-muted-foreground">No reviews available.</p> : null}
              {reviews.map((review) => (
                <div className="rounded-lg border border-border p-3" key={review.id}>
                  <p className="text-sm font-medium">
                    {review.author_name ?? "Anonymous"} · {review.rating}★
                  </p>
                  <p className="text-sm text-muted-foreground">{review.text ?? ""}</p>
                  <p className="text-xs text-muted-foreground">
                    {review.publish_time ? new Date(review.publish_time).toLocaleString() : ""}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </>
      ) : null}
    </main>
  );
}
