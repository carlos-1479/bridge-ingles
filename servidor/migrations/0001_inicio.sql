CREATE TABLE codes (
  code TEXT PRIMARY KEY,
  grupo TEXT NOT NULL,
  weekly_limit INTEGER NOT NULL DEFAULT 3,
  active INTEGER NOT NULL DEFAULT 1
);
-- Solo contadores: las conversaciones no se guardan.
CREATE TABLE sessions (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL REFERENCES codes(code),
  topic TEXT NOT NULL,
  lvl INTEGER NOT NULL,
  turns INTEGER NOT NULL DEFAULT 1,
  feedbacks INTEGER NOT NULL DEFAULT 0,
  tokens_in INTEGER NOT NULL DEFAULT 0,
  tokens_out INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
CREATE INDEX sessions_code ON sessions(code, created_at);
CREATE INDEX sessions_date ON sessions(created_at);
