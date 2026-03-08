"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type ProviderModel = {
  id: string;
  label: string;
  tier: "fast" | "balanced" | "reasoning" | "premium";
  costPer1kTokens: number;
};

type Provider = {
  name: string;
  default: string;
  models: ProviderModel[];
};

type MeResponse = {
  user: {
    id: string;
    email: string;
    name: string;
    role: "admin" | "analyst" | "viewer";
    locale: "de" | "en";
    aiProvider: "gemini" | "openai" | "anthropic" | "deepseek";
    aiModel: string;
  };
  usage: {
    googleMapsToday: number;
    aiCallsLastHour: number;
  };
  availableProviders?: Record<string, Provider>;
};

export default function SettingsPage() {
  const [data, setData] = useState<MeResponse | null>(null);
  const [name, setName] = useState("");
  const [locale, setLocale] = useState<"de" | "en">("de");
  const [aiProvider, setAiProvider] = useState<"gemini" | "openai" | "anthropic" | "deepseek">("gemini");
  const [aiModel, setAiModel] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function load() {
    setError(null);
    const response = await fetch("/api/auth/me", { cache: "no-store" });
    const payload = (await response.json()) as MeResponse & { error?: { message?: string } };

    if (!response.ok) {
      throw new Error(payload.error?.message ?? "Failed to load settings");
    }

    setData(payload);
    setName(payload.user.name);
    setLocale(payload.user.locale);
    setAiProvider(payload.user.aiProvider);
    setAiModel(payload.user.aiModel);
  }

  useEffect(() => {
    void load().catch((loadError: unknown) => {
      setError(loadError instanceof Error ? loadError.message : "Failed to load settings");
    });
  }, []);

  const modelGroups = useMemo(() => {
    const provider = data?.availableProviders?.[aiProvider];
    if (!provider) {
      return [] as Array<{ tier: string; models: ProviderModel[] }>;
    }

    const tiers: Array<ProviderModel["tier"]> = ["fast", "balanced", "reasoning", "premium"];

    return tiers
      .map((tier) => ({
        tier,
        models: provider.models.filter((model) => model.tier === tier),
      }))
      .filter((group) => group.models.length > 0);
  }, [aiProvider, data?.availableProviders]);

  const selectedModel = useMemo(() => {
    const provider = data?.availableProviders?.[aiProvider];
    return provider?.models.find((model) => model.id === aiModel) ?? null;
  }, [aiModel, aiProvider, data?.availableProviders]);

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch("/api/auth/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          locale,
          aiProvider,
          aiModel,
          currentPassword: currentPassword || undefined,
          newPassword: newPassword || undefined,
        }),
      });

      const payload = (await response.json()) as MeResponse & { error?: { message?: string } };

      if (!response.ok) {
        throw new Error(payload.error?.message ?? "Failed to save settings");
      }

      setCurrentPassword("");
      setNewPassword("");
      setSuccess("Settings saved");
      await load();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Failed to save settings");
    } finally {
      setSaving(false);
    }
  }

  const usageData = [
    { label: "Google Maps / day", value: data?.usage.googleMapsToday ?? 0 },
    { label: "AI calls / hour", value: data?.usage.aiCallsLastHour ?? 0 },
  ];

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-2 lg:p-4">
      <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      {success ? <p className="text-sm text-success">{success}</p> : null}

      <form className="space-y-4" onSubmit={handleSave}>
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input onChange={(event) => setName(event.target.value)} value={name} />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input readOnly value={data?.user.email ?? ""} />
            </div>
            <div className="space-y-2">
              <Label>Language</Label>
              <Select onValueChange={(value: "de" | "en") => setLocale(value)} value={locale}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="de">Deutsch</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI Provider & Model</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Provider</Label>
              <Select
                onValueChange={(value: "gemini" | "openai" | "anthropic" | "deepseek") => {
                  const provider = data?.availableProviders?.[value];
                  setAiProvider(value);
                  setAiModel(provider?.default ?? "");
                }}
                value={aiProvider}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gemini">Gemini</SelectItem>
                  <SelectItem value="openai">OpenAI</SelectItem>
                  <SelectItem value="anthropic">Anthropic</SelectItem>
                  <SelectItem value="deepseek">DeepSeek</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Model</Label>
              <Select onValueChange={setAiModel} value={aiModel}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {modelGroups.map((group) => (
                    <div key={group.tier}>
                      <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {group.tier}
                      </p>
                      {group.models.map((model) => (
                        <SelectItem key={model.id} value={model.id}>
                          {model.label}
                        </SelectItem>
                      ))}
                    </div>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {selectedModel?.tier === "premium" ? (
              <p className="text-sm text-warning md:col-span-2">Premium model selected: higher analysis cost expected.</p>
            ) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Password</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Current Password</Label>
              <Input
                onChange={(event) => setCurrentPassword(event.target.value)}
                type="password"
                value={currentPassword}
              />
            </div>
            <div className="space-y-2">
              <Label>New Password</Label>
              <Input
                minLength={8}
                onChange={(event) => setNewPassword(event.target.value)}
                type="password"
                value={newPassword}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>API Usage</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer height="100%" width="100%">
              <BarChart data={usageData}>
                <XAxis dataKey="label" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#0071e3" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Button disabled={saving} type="submit">
          {saving ? "Saving..." : "Save Settings"}
        </Button>
      </form>
    </main>
  );
}
