#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -ne 1 ]; then
  echo "Uso: ./DB/backup/restore.sh DB/backups/serfletar-YYYYMMDD-HHMMSS.dump" >&2
  exit 1
fi

DUMP="$1"
if [ ! -f "${DUMP}" ]; then
  echo "No existe el archivo: ${DUMP}" >&2
  exit 1
fi

cd "$(dirname "$0")/../.."

COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"
PREFIX="${DUMP%.dump}"
BLOG_MEDIA_ARCHIVE="${PREFIX}-blog-media.tar.gz"
ADJUNTOS_ARCHIVE="${PREFIX}-denuncia-adjuntos.tar.gz"

for ARCHIVE in "${BLOG_MEDIA_ARCHIVE}" "${ADJUNTOS_ARCHIVE}"; do
  if [ ! -f "${ARCHIVE}" ]; then
    echo "Falta el respaldo del volumen: ${ARCHIVE}" >&2
    exit 1
  fi
done

restore_volume() {
  local archive="$1"
  local dir="$2"
  docker compose -f "${COMPOSE_FILE}" exec -T api find "${dir}" -mindepth 1 -delete
  docker compose -f "${COMPOSE_FILE}" exec -T api tar -xzf - -C "${dir}" < "${archive}"
}

docker compose -f "${COMPOSE_FILE}" exec -T db pg_restore \
  -U "${POSTGRES_USER:-serfletar}" \
  -d "${POSTGRES_DB:-serfletar}" \
  --clean --if-exists < "${DUMP}"

restore_volume "${BLOG_MEDIA_ARCHIVE}" /app/storage/blog-media
restore_volume "${ADJUNTOS_ARCHIVE}" /app/storage/denuncias

echo "Restore completado desde: ${DUMP}"
