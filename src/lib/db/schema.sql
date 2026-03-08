CREATE TABLE users (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'analyst' CHECK (role IN ('admin', 'analyst', 'viewer')),
  locale TEXT NOT NULL DEFAULT 'de' CHECK (locale IN ('de', 'en')),
  ai_provider TEXT NOT NULL DEFAULT 'gemini' CHECK (ai_provider IN ('gemini', 'openai', 'anthropic', 'deepseek')),
  ai_model TEXT NOT NULL DEFAULT 'gemini-2.5-flash',
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE invite_codes (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  code TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'analyst' CHECK (role IN ('admin', 'analyst', 'viewer')),
  max_uses INTEGER NOT NULL DEFAULT 1,
  used_count INTEGER NOT NULL DEFAULT 0,
  created_by TEXT NOT NULL REFERENCES users(id),
  expires_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE sessions (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT UNIQUE NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE businesses (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  business_type_code TEXT NOT NULL,
  business_type_label_de TEXT NOT NULL,
  business_type_label_en TEXT NOT NULL,
  website_url TEXT,
  google_place_id TEXT,
  address TEXT NOT NULL,
  lat REAL NOT NULL,
  lng REAL NOT NULL,
  search_radius_minutes INTEGER NOT NULL DEFAULT 15,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE competitors (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  business_id TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  google_place_id TEXT NOT NULL,
  name TEXT NOT NULL,
  address TEXT,
  lat REAL NOT NULL,
  lng REAL NOT NULL,
  website_url TEXT,
  phone TEXT,
  rating REAL,
  total_reviews INTEGER,
  price_level INTEGER,
  business_status TEXT,
  opening_hours TEXT,
  drive_time_seconds INTEGER,
  drive_distance_meters INTEGER,
  is_manually_added INTEGER NOT NULL DEFAULT 0,
  is_excluded INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(business_id, google_place_id)
);

CREATE TABLE competitor_reviews (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  competitor_id TEXT NOT NULL REFERENCES competitors(id) ON DELETE CASCADE,
  google_place_id TEXT NOT NULL,
  author_name TEXT,
  rating INTEGER NOT NULL,
  text TEXT,
  language TEXT,
  publish_time TEXT,
  fetched_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE business_reviews (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  business_id TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  google_place_id TEXT NOT NULL,
  author_name TEXT,
  rating INTEGER NOT NULL,
  text TEXT,
  language TEXT,
  publish_time TEXT,
  fetched_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE analyses (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  business_id TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'collecting', 'analyzing', 'complete', 'failed')),
  progress INTEGER NOT NULL DEFAULT 0,
  progress_message TEXT,
  overview_json TEXT,
  positioning_json TEXT,
  satisfaction_json TEXT,
  offerings_json TEXT,
  recommendations_json TEXT,
  competitor_details_json TEXT,
  ai_provider TEXT NOT NULL,
  ai_model TEXT NOT NULL,
  tokens_used INTEGER DEFAULT 0,
  error_message TEXT,
  started_at TEXT,
  completed_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE api_cache (
  cache_key TEXT PRIMARY KEY,
  cache_value TEXT NOT NULL,
  source TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE app_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE rate_limits (
  key TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0,
  reset_at TEXT NOT NULL
);

CREATE INDEX idx_api_cache_expires ON api_cache(expires_at);
CREATE INDEX idx_competitors_business ON competitors(business_id);
CREATE INDEX idx_analyses_business ON analyses(business_id);
CREATE INDEX idx_competitor_reviews_competitor ON competitor_reviews(competitor_id);
CREATE INDEX idx_business_reviews_business ON business_reviews(business_id);
