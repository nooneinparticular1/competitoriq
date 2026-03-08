"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type UserItem = {
  id: string;
  email: string;
  name: string;
  role: "admin" | "analyst" | "viewer";
  isActive: boolean;
  lastActivity: string | null;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [savingUserId, setSavingUserId] = useState<string | null>(null);

  async function loadUsers() {
    setError(null);
    const response = await fetch("/api/admin/users");
    const data = (await response.json()) as {
      users?: UserItem[];
      error?: { message?: string };
    };

    if (!response.ok) {
      throw new Error(data.error?.message ?? "Failed to load users");
    }

    setUsers(data.users ?? []);
  }

  useEffect(() => {
    void loadUsers().catch((loadError: unknown) => {
      setError(loadError instanceof Error ? loadError.message : "Failed to load users");
    });
  }, []);

  async function updateUser(userId: string, payload: { role?: UserItem["role"]; isActive?: boolean }) {
    setSavingUserId(userId);
    setError(null);
    try {
      const response = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, ...payload }),
      });

      const data = (await response.json()) as { error?: { message?: string } };
      if (!response.ok) {
        throw new Error(data.error?.message ?? "Failed to update user");
      }

      await loadUsers();
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Failed to update user");
    } finally {
      setSavingUserId(null);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-4 p-6">
      <h1 className="text-3xl font-semibold tracking-tight">User Management</h1>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      <Card>
        <CardHeader>
          <CardTitle>Users</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {users.map((user) => (
            <div
              className="grid gap-3 rounded-lg border border-border p-3 md:grid-cols-[2fr_2fr_1fr_1fr_auto] md:items-center"
              key={user.id}
            >
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
              <p className="text-sm text-muted-foreground">
                Last active: {user.lastActivity ? new Date(user.lastActivity).toLocaleString() : "-"}
              </p>
              <Select
                onValueChange={(value: UserItem["role"]) => {
                  void updateUser(user.id, { role: value });
                }}
                value={user.role}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="analyst">Analyst</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm">{user.isActive ? "Active" : "Inactive"}</p>
              <Button
                disabled={savingUserId === user.id}
                onClick={() => {
                  void updateUser(user.id, { isActive: !user.isActive });
                }}
                size="sm"
                variant="outline"
              >
                {user.isActive ? "Deactivate" : "Activate"}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </main>
  );
}
