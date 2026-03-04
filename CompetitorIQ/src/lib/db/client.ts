import { getCloudflareContext } from "@opennextjs/cloudflare";

export function getDbOrThrow(): D1Database {
  const context = getCloudflareContext();
  const db = (context.env as CloudflareEnv & { DB?: D1Database }).DB;

  if (!db) {
    throw new Error("Cloudflare D1 binding DB is not available");
  }

  return db;
}
