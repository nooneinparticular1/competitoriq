const ANALYSIS_DAILY_LIMIT_KEY = "analysis_daily_limit";

export async function ensureAppSettingsTable(db: D1Database): Promise<void> {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS app_settings (
         key TEXT PRIMARY KEY,
         value TEXT NOT NULL,
         updated_at TEXT NOT NULL DEFAULT (datetime('now'))
       )`,
    )
    .run();
}

function parsePositiveInt(value: string | null | undefined): number | null {
  if (!value) {
    return null;
  }

  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return null;
  }

  return parsed;
}

export async function getAnalysisDailyLimit(db: D1Database): Promise<number | null> {
  await ensureAppSettingsTable(db);

  const row = await db
    .prepare("SELECT value FROM app_settings WHERE key = ?")
    .bind(ANALYSIS_DAILY_LIMIT_KEY)
    .first<{ value: string }>();

  return parsePositiveInt(row?.value);
}

export async function setAnalysisDailyLimit(db: D1Database, limit: number | null): Promise<number | null> {
  await ensureAppSettingsTable(db);

  const normalized = limit !== null && limit > 0 ? Math.floor(limit) : null;
  const storedValue = normalized === null ? "0" : String(normalized);

  await db
    .prepare(
      `INSERT INTO app_settings (key, value, updated_at)
       VALUES (?, ?, datetime('now'))
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')`,
    )
    .bind(ANALYSIS_DAILY_LIMIT_KEY, storedValue)
    .run();

  return normalized;
}
