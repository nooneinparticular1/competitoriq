"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type AdminStats = {
  userCount: number;
  analysisCount: number;
  apiUsageCount: number;
};

type AdminSettings = {
  analysisDailyLimit: number | null;
};

export default function AdminPage() {
  const params = useParams<{ locale: string }>();
  const locale = params.locale ?? "de";
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [settings, setSettings] = useState<AdminSettings | null>(null);
  const [analysisDailyLimitInput, setAnalysisDailyLimitInput] = useState("");
  const [savingSettings, setSavingSettings] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const loadDashboard = async () => {
      const usersResponse = await fetch("/api/admin/users");
      const usersData = (await usersResponse.json()) as {
        stats?: AdminStats;
        error?: { message?: string };
      };

      if (!usersResponse.ok) {
        throw new Error(usersData.error?.message ?? "Failed to load admin stats");
      }

      const settingsResponse = await fetch("/api/admin/settings");
      const settingsData = (await settingsResponse.json()) as {
        settings?: AdminSettings;
        error?: { message?: string };
      };

      if (!settingsResponse.ok) {
        throw new Error(settingsData.error?.message ?? "Failed to load admin settings");
      }

      if (mounted) {
        const loadedSettings = settingsData.settings ?? { analysisDailyLimit: null };
        setStats(usersData.stats ?? null);
        setSettings(loadedSettings);
        setAnalysisDailyLimitInput(
          loadedSettings.analysisDailyLimit === null ? "" : String(loadedSettings.analysisDailyLimit),
        );
      }
    };

    void loadDashboard()
      .catch((fetchError: unknown) => {
        if (mounted) {
          setError(fetchError instanceof Error ? fetchError.message : "Failed to load admin dashboard");
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  async function saveAnalysisLimit(limit: number | null) {
    setSavingSettings(true);
    setError(null);

    try {
      const response = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          analysisDailyLimit: limit,
        }),
      });

      const data = (await response.json()) as {
        settings?: AdminSettings;
        error?: { message?: string };
      };

      if (!response.ok) {
        throw new Error(data.error?.message ?? "Failed to update admin settings");
      }

      const nextSettings = data.settings ?? { analysisDailyLimit: null };
      setSettings(nextSettings);
      setAnalysisDailyLimitInput(nextSettings.analysisDailyLimit === null ? "" : String(nextSettings.analysisDailyLimit));
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Failed to update admin settings");
    } finally {
      setSavingSettings(false);
    }
  }

  async function handleSettingsSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = analysisDailyLimitInput.trim();
    const parsed = Number.parseInt(trimmed, 10);

    if (!trimmed) {
      await saveAnalysisLimit(null);
      return;
    }

    if (!Number.isFinite(parsed) || parsed < 1) {
      setError("Daily analysis limit must be empty (unlimited) or a number >= 1.");
      return;
    }

    await saveAnalysisLimit(parsed);
  }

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

      <Card>
        <CardHeader>
          <CardTitle>Analysis Limits</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid gap-3 sm:grid-cols-[1fr_auto_auto]" onSubmit={handleSettingsSubmit}>
            <div className="space-y-2">
              <Label htmlFor="analysisDailyLimit">Max analyses per user/day</Label>
              <Input
                id="analysisDailyLimit"
                inputMode="numeric"
                min={1}
                onChange={(event) => setAnalysisDailyLimitInput(event.target.value)}
                placeholder="Unlimited"
                type="number"
                value={analysisDailyLimitInput}
              />
              <p className="text-xs text-muted-foreground">
                Current:{" "}
                {settings?.analysisDailyLimit === null || settings?.analysisDailyLimit === undefined
                  ? "Unlimited"
                  : settings.analysisDailyLimit}
              </p>
            </div>
            <Button className="self-end" disabled={savingSettings} type="submit">
              {savingSettings ? "Saving..." : "Save limit"}
            </Button>
            <Button
              className="self-end"
              disabled={savingSettings}
              onClick={() => {
                void saveAnalysisLimit(null);
              }}
              type="button"
              variant="outline"
            >
              Set unlimited
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
