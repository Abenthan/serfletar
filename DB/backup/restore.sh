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

docker compose -f "${COMPOSE_FILE}" exec -T db pg_restore \
  -U "${POSTGRES_USER:-serfletar}" \
  -d "${POSTGRES_DB:-serfletar}" \
  --clean --if-exists < "${DUMP}"

echo "Restore completado desde: ${DUMP}"
