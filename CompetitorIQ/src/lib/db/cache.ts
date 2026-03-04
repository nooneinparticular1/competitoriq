export async function getCached<T>(db: D1Database, key: string): Promise<T | null> {
  const row = await db
    .prepare(
      'SELECT cache_value FROM api_cache WHERE cache_key = ? AND expires_at > datetime("now")',
    )
    .bind(key)
    .first<{ cache_value: string }>();

  return row ? (JSON.parse(row.cache_value) as T) : null;
}

export async function setCache(
  db: D1Database,
  key: string,
  value: unknown,
  source: string,
  ttlSeconds: number,
): Promise<void> {
  await db
    .prepare(
      "INSERT OR REPLACE INTO api_cache (cache_key, cache_value, source, expires_at) VALUES (?, ?, ?, datetime('now', '+' || ? || ' seconds'))",
    )
    .bind(key, JSON.stringify(value), source, ttlSeconds)
    .run();
}

export async function cleanExpiredCache(db: D1Database): Promise<void> {
  await db.prepare("DELETE FROM api_cache WHERE expires_at < datetime('now')").run();
}
