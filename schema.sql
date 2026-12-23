CREATE TABLE IF NOT EXISTS votes (
  visitor_id TEXT NOT NULL,
  round TEXT NOT NULL,
  design_id TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (visitor_id, round)
);
