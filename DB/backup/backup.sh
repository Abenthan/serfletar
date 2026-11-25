#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/../.."

COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"
STAMP="$(date +%Y%m%d-%H%M%S)"
PREFIX="DB/backups/serfletar-${STAMP}"
DUMP="${PREFIX}.dump"
BLOG_MEDIA_ARCHIVE="${PREFIX}-blog-media.tar.gz"
ADJUNTOS_ARCHIVE="${PREFIX}-denuncia-adjuntos.tar.gz"

mkdir -p DB/backups

docker compose -f "${COMPOSE_FILE}" exec -T db pg_dump \
  -U "${POSTGRES_USER:-serfletar}" \
  -d "${POSTGRES_DB:-serfletar}" \
  -Fc > "${DUMP}"

docker compose -f "${COMPOSE_FILE}" exec -T api tar -czf - -C /app/storage/blog-media . > "${BLOG_MEDIA_ARCHIVE}"
docker compose -f "${COMPOSE_FILE}" exec -T api tar -czf - -C /app/storage/denuncias . > "${ADJUNTOS_ARCHIVE}"

echo "Backup creado: ${DUMP}"
echo "Volúmenes: ${BLOG_MEDIA_ARCHIVE} · ${ADJUNTOS_ARCHIVE}"
