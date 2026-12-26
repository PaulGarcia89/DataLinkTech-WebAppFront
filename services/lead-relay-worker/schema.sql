CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY, body TEXT NOT NULL, created INTEGER NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('pending','sending','sent','ignored')),
  attempts INTEGER NOT NULL DEFAULT 0, next_attempt INTEGER NOT NULL DEFAULT 0,
  lease_until INTEGER NOT NULL DEFAULT 0, lease_token TEXT
);
CREATE TABLE IF NOT EXISTS lead_rate (
  bucket TEXT PRIMARY KEY, started INTEGER NOT NULL, count INTEGER NOT NULL CHECK(count >= 0)
);
CREATE INDEX IF NOT EXISTS events_delivery_idx ON events(status,next_attempt,lease_until,created);
CREATE INDEX IF NOT EXISTS events_created_idx ON events(created);
CREATE INDEX IF NOT EXISTS lead_rate_started_idx ON lead_rate(started);
