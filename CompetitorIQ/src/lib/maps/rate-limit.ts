const DAILY_BUDGET = Number.parseInt(process.env.GOOGLE_MAPS_DAILY_BUDGET ?? "500", 10);

export async function checkGoogleMapsQuota(
  db: D1Database,
): Promise<{ allowed: boolean; remaining: number }> {
  const today = new Date().toISOString().split("T")[0];
  const key = `google_maps:${today}`;

  const row = await db.prepare("SELECT count FROM rate_limits WHERE key = ?").bind(key).first<{ count: number }>();
  const count = row?.count ?? 0;

  return {
    allowed: count < DAILY_BUDGET,
    remaining: Math.max(0, DAILY_BUDGET - count),
  };
}

export async function incrementGoogleMapsUsage(db: D1Database, amount = 1): Promise<void> {
  const today = new Date().toISOString().split("T")[0];
  const key = `google_maps:${today}`;
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

  await db
    .prepare(
      `INSERT INTO rate_limits (key, count, reset_at) VALUES (?, ?, ?)
       ON CONFLICT(key) DO UPDATE SET count = count + ?`,
    )
    .bind(key, amount, tomorrow, amount)
    .run();
}
