CREATE TABLE IF NOT EXISTS schema_migrations (
  filename   TEXT PRIMARY KEY,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS admin_users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  rol           TEXT NOT NULL DEFAULT 'admin',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contactos (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre            TEXT NOT NULL,
  empresa           TEXT,
  email             TEXT NOT NULL,
  telefono          TEXT,
  mensaje           TEXT NOT NULL,
  servicio_slug     TEXT,
  consentimiento    BOOLEAN NOT NULL DEFAULT false,
  consentimiento_at TIMESTAMPTZ,
  ip_hash           TEXT,
  origen            TEXT,
  estado            TEXT NOT NULL DEFAULT 'nuevo',
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS contactos_created_at_idx ON contactos (created_at DESC);

CREATE TABLE IF NOT EXISTS denuncias (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  radicado    TEXT NOT NULL UNIQUE,
  tipo        TEXT NOT NULL,
  anonimo     BOOLEAN NOT NULL DEFAULT false,
  descripcion TEXT NOT NULL,
  estado      TEXT NOT NULL DEFAULT 'recibido',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS denuncias_radicado_idx ON denuncias (radicado);

CREATE TABLE IF NOT EXISTS denuncia_eventos (
  id          BIGSERIAL PRIMARY KEY,
  denuncia_id UUID NOT NULL REFERENCES denuncias (id) ON DELETE RESTRICT,
  actor       TEXT NOT NULL,
  accion      TEXT NOT NULL,
  detalle     JSONB,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS denuncia_eventos_denuncia_idx
  ON denuncia_eventos (denuncia_id, created_at);

CREATE TABLE IF NOT EXISTS denuncia_adjuntos (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  denuncia_id UUID NOT NULL REFERENCES denuncias (id) ON DELETE RESTRICT,
  storage_key TEXT NOT NULL,
  mime        TEXT NOT NULL,
  size        BIGINT NOT NULL,
  sha256      TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS posts (
  slug         TEXT PRIMARY KEY,
  title        TEXT NOT NULL,
  excerpt      TEXT NOT NULL DEFAULT '',
  body_md      TEXT NOT NULL,
  author       TEXT NOT NULL DEFAULT '',
  image        TEXT,
  tags         TEXT[] NOT NULL DEFAULT '{}',
  status       TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  published_at TIMESTAMPTZ,
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS posts_status_published_idx
  ON posts (status, published_at DESC);

CREATE OR REPLACE FUNCTION deny_immutable_mutation() RETURNS TRIGGER AS $$
BEGIN
  RAISE EXCEPTION 'denuncia_eventos es inmutable: solo se permiten INSERT';
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS denuncia_eventos_immutable ON denuncia_eventos;

CREATE TRIGGER denuncia_eventos_immutable
  BEFORE UPDATE OR DELETE ON denuncia_eventos
  FOR EACH ROW EXECUTE FUNCTION deny_immutable_mutation();
