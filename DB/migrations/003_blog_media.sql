CREATE TABLE IF NOT EXISTS blog_media (
  storage_key TEXT PRIMARY KEY,
  mime        TEXT NOT NULL,
  size        BIGINT NOT NULL,
  sha256      TEXT NOT NULL,
  width       INTEGER,
  height      INTEGER,
  alt         TEXT NOT NULL DEFAULT '',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE posts
  ADD COLUMN IF NOT EXISTS image_alt TEXT NOT NULL DEFAULT '';
