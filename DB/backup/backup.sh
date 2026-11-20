#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/../.."

COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"
STAMP="$(date +%Y%m%d-%H%M%S)"
TARGET="DB/backups/serfletar-${STAMP}.dump"

mkdir -p DB/backups

docker compose -f "${COMPOSE_FILE}" exec -T db pg_dump \
  -U "${POSTGRES_USER:-serfletar}" \
  -d "${POSTGRES_DB:-serfletar}" \
  -Fc > "${TARGET}"

echo "Backup creado: ${TARGET}"
