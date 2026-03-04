"use client";

import { FormEvent, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type InviteItem = {
  id: string;
  code: string;
  role: "admin" | "analyst" | "viewer";
  maxUses: number;
  usedCount: number;
  expiresAt: string | null;
  createdAt: string;
};

export default function AdminInvitesPage() {
  const [invites, setInvites] = useState<InviteItem[]>([]);
  const [role, setRole] = useState<InviteItem["role"]>("analyst");
  const [maxUses, setMaxUses] = useState("1");
  const [expiresAt, setExpiresAt] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function loadInvites() {
    const response = await fetch("/api/admin/invites");
    const data = (await response.json()) as {
      invites?: InviteItem[];
      error?: { message?: string };
    };

    if (!response.ok) {
      throw new Error(data.error?.message ?? "Failed to load invites");
    }

    setInvites(data.invites ?? []);
  }

  useEffect(() => {
    void loadInvites().catch((fetchError: unknown) => {
      setError(fetchError instanceof Error ? fetchError.message : "Failed to load invites");
    });
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/admin/invites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          maxUses: Number(maxUses),
          expiresAt: expiresAt ? new Date(expiresAt).toISOString() : null,
        }),
      });

      const data = (await response.json()) as { error?: { message?: string } };
      if (!response.ok) {
        throw new Error(data.error?.message ?? "Failed to create invite");
      }

      await loadInvites();
      setMaxUses("1");
      setExpiresAt("");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Failed to create invite");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-6">
      <h1 className="text-3xl font-semibold tracking-tight">Invite Management</h1>

      <Card>
        <CardHeader>
          <CardTitle>Create Invite</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4 md:grid-cols-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label>Role</Label>
              <Select onValueChange={(value: InviteItem["role"]) => setRole(value)} value={role}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="analyst">Analyst</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Max Uses</Label>
              <Input min={1} onChange={(event) => setMaxUses(event.target.value)} type="number" value={maxUses} />
            </div>
            <div className="space-y-2">
              <Label>Expires At</Label>
              <Input
                onChange={(event) => setExpiresAt(event.target.value)}
                type="datetime-local"
                value={expiresAt}
              />
            </div>
            <div className="flex items-end">
              <Button className="w-full" disabled={loading} type="submit">
                {loading ? "Creating..." : "Create Invite"}
              </Button>
            </div>
          </form>
          {error ? <p className="mt-3 text-sm text-destructive">{error}</p> : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Existing Invites</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {invites.map((invite) => (
            <div className="rounded-lg border border-border p-3" key={invite.id}>
              <p className="font-mono text-sm tracking-widest">{invite.code}</p>
              <p className="text-sm text-muted-foreground">
                {invite.role} · used {invite.usedCount}/{invite.maxUses}
              </p>
              <p className="text-xs text-muted-foreground">
                Created: {new Date(invite.createdAt).toLocaleString()} · Expires: {invite.expiresAt ? new Date(invite.expiresAt).toLocaleString() : "never"}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>
    </main>
  );
}
