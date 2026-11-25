# Serfletar — Rediseño del sitio corporativo

Rediseño del sitio de **Serfletar S.A.S.** (transporte de carga terrestre y logística, Colombia, B2B) en un monorepo de tres raíces: `Frontend/` (React 19 + TS + Vite), `Backend/` (Node 22 + Express + TS) y `DB/` (solo SQL y scripts). PostgreSQL 16 en Docker. Repo git en la raíz.

> **Rebranding en curso**: `serfletar.com` y `sfttransportes.com` son la misma empresa; Serfletar está siendo reemplazada por **SFT**. El flip 3D del logo es transitorio y el correo transaccional sale por `sfttransportes.com`. El sitio sigue publicándose como Serfletar.

## Documentación

| Archivo | Para qué |
|---|---|
| `PROGRESO.md` | **Acta de estado**. Empezar por «Reanudación». Estado de fases, decisiones y backlog |
| `agents.md` | Guía del monorepo, reglas inviolables y trampas conocidas |
| `diseño.md` | **Norma obligatoria de diseño** para landings, `/nosotros` y blog |
| `Frontend/AGENTS.md` | Convenciones del frontend |
| `Frontend/README.md` · `DB/README.md` | Detalle de cada raíz |
| `borradores/README.md` | Registro del contenido aprobado y su destino |
| `C:\Users\Usuario\.opencode\plan\plan.md` | Plan completo (única copia canónica) |

## Arranque rápido

Desde la **raíz**, siempre con `-f`:

```bash
docker compose -f docker-compose.dev.yml up --build -d --wait
```

Comprobaciones: `http://localhost:5173` (Vite) y `http://localhost:5173/api/health` → `{"ok":true,"db":"up"}`. En dev se publican `:5173`, `:3000` y `:5432`; en producción solo `:8086` y la BD queda en red interna.

```bash
# Frontend/
npm ci && npm run lint && npm run build

# Backend/
npm ci && npm run build && npm test
```

Tras cambiar dependencias de cualquier servicio en dev, reconstruir con `--force-recreate --renew-anon-volumes`: el volumen anónimo de `/app/node_modules` conserva la versión anterior.

## Backups

```bash
./DB/backup/backup.sh                                   # producción por defecto
COMPOSE_FILE=docker-compose.dev.yml ./DB/backup/backup.sh
./DB/backup/restore.sh DB/backups/serfletar-AAAAmmdd-HHMMSS.dump
```

Cada copia produce el `.dump` de PostgreSQL y dos `.tar.gz` con los volúmenes de imágenes del blog y de adjuntos de denuncias. El restore exige los tres y vacía los volúmenes antes de extraer. Detalles en `DB/README.md`.

## Estado

F0–F7 y el rediseño editorial del blog (B0–B4) están **implementados y validados**: **5 landings vigentes** (portafolio actualizado), sección de 10 clientes, formulario de contacto, blog con panel `/admin/blog`, canal de denuncias con `/admin/denuncias`, sitemap dinámico y SEO por ruta. **F8 está en curso** (auditoría, backups y cierre).

Antes de desplegar en producción faltan, y dependen del cliente: claves de **Resend** y **Turnstile** con el DNS de `sfttransportes.com` verificado, las **imágenes reales del blog** (B5), la **revisión final de jurídica** del canal de denuncias, las redes sociales y sustituir los `CHANGE_ME` de `.env.prod` sirviendo HTTPS. Sin las claves, en desarrollo el backend omite envío/verificación con *warning*, pero **en producción falla cerrado**.

`.env.example` es la única plantilla versionada; `.env` y `.env.prod` están gitignorados. **Nunca** versionar claves ni pedirlas por chat.
