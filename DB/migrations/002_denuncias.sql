CREATE SEQUENCE IF NOT EXISTS denuncia_radicado_seq START 1;

ALTER TABLE denuncias
  ADD COLUMN IF NOT EXISTS nombre TEXT,
  ADD COLUMN IF NOT EXISTS email TEXT,
  ADD COLUMN IF NOT EXISTS telefono TEXT,
  ADD COLUMN IF NOT EXISTS consentimiento BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS consentimiento_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS ip_hash TEXT,
  ADD COLUMN IF NOT EXISTS closed_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS anonimizado_at TIMESTAMPTZ;

CREATE INDEX IF NOT EXISTS denuncias_estado_created_idx
  ON denuncias (estado, created_at DESC);

CREATE INDEX IF NOT EXISTS denuncias_retencion_idx
  ON denuncias (closed_at)
  WHERE anonimizado_at IS NULL;
