const ANALYSIS_LIMIT_TIMEZONE = "Europe/Berlin";

function dayKeyInTimezone(date: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;

  if (!year || !month || !day) {
    return date.toISOString().slice(0, 10);
  }

  return `${year}-${month}-${day}`;
}

function minuteKey(date: Date): string {
  const iso = date.toISOString();
  return iso.slice(0, 16);
}

export async function checkDailyAnalysisLimit(
  db: D1Database,
  userId: string,
  limit = 3,
): Promise<{ allowed: boolean; remaining: number; key: string }> {
  const day = dayKeyInTimezone(new Date(), ANALYSIS_LIMIT_TIMEZONE);
  const key = `user:${userId}:analysis:${day}`;

  const row = await db.prepare("SELECT count FROM rate_limits WHERE key = ?").bind(key).first<{ count: number }>();
  const count = row?.count ?? 0;

  return {
    allowed: count < limit,
    remaining: Math.max(0, limit - count),
    key,
  };
}

export async function incrementDailyAnalysisLimit(db: D1Database, key: string): Promise<void> {
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

  await db
    .prepare(
      `INSERT INTO rate_limits (key, count, reset_at) VALUES (?, 1, ?)
       ON CONFLICT(key) DO UPDATE SET count = count + 1`,
    )
    .bind(key, tomorrow)
    .run();
}

export async function consumeAiCall(
  db: D1Database,
  userId: string,
  limitPerMinute = 10,
): Promise<{ allowed: boolean; remaining: number }> {
  const minute = minuteKey(new Date());
  const key = `user:${userId}:ai:${minute}`;

  const existing = await db.prepare("SELECT count FROM rate_limits WHERE key = ?").bind(key).first<{ count: number }>();
  const count = existing?.count ?? 0;

  if (count >= limitPerMinute) {
    return { allowed: false, remaining: 0 };
  }

  const resetAt = new Date(Date.now() + 60 * 1000).toISOString();
  await db
    .prepare(
      `INSERT INTO rate_limits (key, count, reset_at) VALUES (?, 1, ?)
       ON CONFLICT(key) DO UPDATE SET count = count + 1`,
    )
    .bind(key, resetAt)
    .run();

  return { allowed: true, remaining: Math.max(0, limitPerMinute - (count + 1)) };
}
