"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type AdminStats = {
  userCount: number;
  analysisCount: number;
  apiUsageCount: number;
};

export default function AdminPage() {
  const params = useParams<{ locale: string }>();
  const locale = params.locale ?? "de";
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    void fetch("/api/admin/users")
      .then(async (response) => {
        const data = (await response.json()) as {
          stats?: AdminStats;
          error?: { message?: string };
        };

        if (!response.ok) {
          throw new Error(data.error?.message ?? "Failed to load admin stats");
        }

        if (mounted) {
          setStats(data.stats ?? null);
        }
      })
      .catch((fetchError: unknown) => {
        if (mounted) {
          setError(fetchError instanceof Error ? fetchError.message : "Failed to load admin stats");
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">Admin Dashboard</h1>
        <nav className="flex gap-2 text-sm text-primary">
          <Link href={`/${locale}/admin/users`}>Users</Link>
          <Link href={`/${locale}/admin/invites`}>Invites</Link>
        </nav>
      </header>

      {error ? (
        <Card>
          <CardContent className="pt-6 text-sm text-destructive">{error}</CardContent>
        </Card>
      ) : null}

      <section className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base text-muted-foreground">Users</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-semibold">{stats?.userCount ?? "-"}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base text-muted-foreground">Analyses</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-semibold">{stats?.analysisCount ?? "-"}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base text-muted-foreground">API Usage</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-semibold">{stats?.apiUsageCount ?? "-"}</CardContent>
        </Card>
      </section>
    </main>
  );
}
