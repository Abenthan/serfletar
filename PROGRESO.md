# Progreso del proyecto — Serfletar

> Acta de estado para continuar en otra sesión · 2026-11-20 (revisión: smoke test de F1 ejecutado)
> Antes de tocar código, leer `agents.md` (guía del monorepo), `Frontend/AGENTS.md` (convenciones) y `C:\Users\Usuario\.opencode\plan\plan.md` (plan completo).

## Resumen

Rediseño del sitio de **Serfletar S.A.S.** en un **monorepo** con tres raíces: `Frontend/` (React 19 + Vite 8 + TS), `Backend/` (Node 22 + Express + TS) y `DB/` (solo SQL). PostgreSQL 16 en Docker. El repo git está en la **raíz** (se movió desde `Frontend/` conservando el historial, `git log --follow` funciona).

## Estado de fases

| Fase | Estado | Nota |
|---|---|---|
| **F0** Confirmaciones del cliente | ⛔ **Bloqueante** | Sin esto no se puede cerrar F2/F3/F5/F6/F7 |
| **F1** Monorepo + cimiento backend/DB | ✅ | **Smoke test con Docker OK en dev + prod (2026-11-20)** |
| **F4** Router SPA + SEO por ruta | ✅ | `lint`/`build` OK; rutas profundas sirven `index.html` |
| Compose dev/prod | ✅ | Ambos `docker compose config` válidos y ambos levantan los 3 servicios |
| **F2** API de contacto | ⚪ Pendiente | Requiere SMTP (F0) para el criterio «llega el correo» |
| **F3** Frontend de contacto | ⚪ Pendiente | Depende de F2 |
| **F5** 9 landings de servicio | ⚪ Pendiente | Stubs creados en F4; requiere textos (F0) |
| **F6** Blog opción C | ⚪ Pendiente | Stubs creados; requiere 5 artículos (F0) |
| **F7** Denuncias | ⚪ Pendiente | Stub creado; requiere aval legal (F0) |
| **F8** Cierre/auditoría | ⚪ Pendiente | — |

## Smoke test de F1 (ejecutado 2026-11-20)

El daemon de Docker ya estaba operativo. Se probaron **los dos stacks**; se hizo `down` de prod (sin `-v`, se conserva `pgdata`) antes de levantar dev.

**Producción** — `docker compose -f docker-compose.prod.yml up --build -d` desde la raíz:

- 3 contenedores arriba (`api`/`db` healthy); solo `:8086` publicado.
- `:8086/api/health` → `{"ok":true,"db":"up"}`; `127.0.0.1:5432` inaccesible.
- `001_init.sql` aplicada y registrada en `schema_migrations`; 7 tablas y trigger `denuncia_eventos_immutable`.
- `GET /sitemap.xml`, `HEAD /blog/mi-post` (200 `index.html` vía `try_files`), headers de nginx + Helmet, `robots.txt`, caché de `/images/`.
- Login sin body → 400; con usuario inexistente → 401.

**Desarrollo** — `docker compose -f docker-compose.dev.yml up --build -d --wait`:

- Volumen `pgdata_dev` **vacío** → el migrador aplicó `001_init.sql` desde cero (prueba del diseño sin `initdb.d`).
- Vite `:5173`, API `:3000` y Postgres `:5432` publicados; `:5173/api/health` y `:3000/api/health` → `db:up` (`VITE_API_PROXY` OK).
- SPA fallback de Vite en `/blog/mi-post`; sitemap con `<loc>http://localhost:5173/</loc>` (`SITE_URL` de `.env`).
- `npm run create:admin` → 1 admin; **login de éxito** → `200 {"ok":true}` + cookie `admin_token` (`HttpOnly`, `SameSite=Strict`, 8 h, sin `Secure` porque `COOKIE_SECURE=false`). JWT verificado: `rol=admin`, `exp-iat=28800`.
- `npm run seed:blog` → 0 artículos insertados (`posts` vacía; no se inventaron datos).

Verificado también en local tras los fixes: `npm run build` + `npm test` en `Backend/` (3/3) y `npm run lint` + `npm run build` en `Frontend/`.

## Hallazgos del smoke test

**Resueltos en esta sesión:**

- `ERR_ERL_UNEXPECTED_X_FORWARDED_FOR`: `nginx.conf` envía `X-Forwarded-For` pero Express no confiaba en el proxy, así que `express-rate-limit` agrupaba a todos los clientes bajo la IP de nginx. Añadido `app.set('trust proxy', 1)` en `Backend/src/app.ts`. En dev no se reproducía (el proxy de Vite no añade la cabecera), pero el fix es necesario para producción y para los rate-limits de F2/F6/F7. Verificado con una petición con `X-Forwarded-For` simulado: 401 y sin warning.
- `seedBlog.ts` trataba `DB/seeds/blog/README.md` como artículo (warning `frontmatter incompleto` y `count: 1` engañoso). Ahora excluye `README.md` del glob `*.md` y cuenta solo los artículos procesados (`count: 0`).

**Pendientes (no bloquean F1):**

- `npm audit` → **2 high**: `nodemailer ^6.10.0` (fix `10.6.1`, major) y `zod ^3.24.1` (fix `4.6.7`, major). **No aplicar `npm audit fix --force` a ciegas**: Zod v4 cambia `parsed.error.flatten()` (usado en `routes/auth.ts`) y nodemailer v10 rompe API. Planificar antes de **F2**, que es donde se usa nodemailer.
- `Frontend/public/robots.txt` apunta a `https://serfletar.com/sitemap.xml` mientras el sitemap dinámico usa `SITE_URL` (`http://localhost:5173/` en dev). Es el dominio canónico hardcodeado, no un fallo de infraestructura.
- `.env.prod` sigue con `CHANGE_ME` en `POSTGRES_PASSWORD`, `DATABASE_URL`, `JWT_SECRET` y `ADMIN_PASSWORD`, y `COOKIE_SECURE=true`: **no desplegar** sin sustituirlos y servir HTTPS.
- En dev `:3000` está expuesto al host: con `trust proxy: 1`, una cabecera `X-Forwarded-For` falsificada podría evadir el rate-limit. Es un entorno de desarrollo; en prod `:3000` no se publica.
- El volumen `serfletar-prod_pgdata` sigue existiendo (solo esquema, 0 filas). Para limpiarlo: `docker volume rm serfletar-prod_pgdata`.

## Bloqueos de F0 (pedir al cliente)

- Correo destino **real** (hoy `contacto@serfletar.com` es placeholder).
- Proveedor/credenciales **SMTP** + SPF/DKIM/DMARC.
- Textos de las **9 landings** y los **5 artículos** del blog.
- **Aval legal + responsable del canal de denuncias** y política de retención de datos (Ley 1581/2012).
- Dominio definitivo (hay 7 URLs hardcodeadas con `https://serfletar.com/`).
- Menores: cifras exactas, redes sociales reales del footer, integración Satrack.

## Comandos

```bash
# Frontend (desde Frontend/)
npm ci && npm run lint && npm run build

# Backend (desde Backend/)
npm ci && npm run build && npm test

# Stacks (desde la RAÍZ, siempre con -f)
docker compose -f docker-compose.dev.yml up --build -d --wait
docker compose -f docker-compose.prod.yml up --build -d
```

Comprobaciones: `:8086/api/health` → `{"ok":true,"db":"up"}`; `:5432` inaccesible desde el host en prod; Vite dev en `:5173` y Postgres en `:5432` en dev.

## Entorno y límites conocidos

- Node 24 / npm 11 en local; contenedores con Node 22. La shell es Windows PowerShell 5.1: **`&&` no es válido**, usar `;` con `$LASTEXITCODE` (los scripts de npm sí lo usan internamente vía `cmd.exe`).
- Docker CLI 29 / Compose v5 / daemon operativo. Ambos stacks se ejecutan **siempre con `-f`** desde la raíz; no existe `docker-compose.yml` por defecto.
- `.env.example` (tracked) es la plantilla; `.env` (dev: sin `CHANGE_ME`, `COOKIE_SECURE=false`, `SITE_URL=http://localhost:5173`) y `.env.prod` (prod: con `CHANGE_ME`) están gitignorados. **Sustituir todos los `CHANGE_ME` de `.env.prod` y servir HTTPS antes de desplegar**.
- Al ser SPA, el `<title>` del HTML estático es el de la home hasta que JS ejecuta `useSeo`. Riesgo documentado en §9 del plan; prerender se evalúa en F8.
- El sitemap dinámico de F1 solo lista `/`; F5/F6 añadirán servicios y posts.
- En dev `server.ts` **no falla** si las migraciones fallan (solo `logger.warn`) y `/api/health` hace únicamente `SELECT 1`: verificar siempre `schema_migrations` con `psql`, no basta con `db:up`.
- En la imagen de producción **no está `tsx`** (`npm ci --omit=dev`): usar `node dist/db/createAdmin.js` / `node dist/db/seedBlog.js` dentro del contenedor, no `npm run create:admin` / `npm run seed:blog`.

## Decisiones clave ya tomadas

- **Blog = opción C**: el administrador sube un `.md` desde `/admin/blog` → `gray-matter` parsea el frontmatter → tabla `posts` de Postgres → publicación **sin deploy**. Strapi queda como escalado futuro, no se monta ahora.
- **Auth compartida** (`admin_users` + JWT en cookie `httpOnly`, `requireAdmin`) construida en F1; la reusan el blog (F6) y denuncias (F7). `AdminLogin` ya existe en F4.
- `DB/` solo SQL; datos en vivo en volúmenes `pgdata_dev` / `pgdata`. Migrador propio con `schema_migrations` (no `initdb.d`, que solo corre con datadir vacío). `denuncia_eventos` es inmutable por trigger.
- Enlaces internos con `<Link to={homeAnchor(...)}>` (`#x` → `/#x`); externos con `target="_blank" rel="noopener noreferrer"`.
- Logo: flip 3D transitorio en el header (`logo1` viejo / `logo2` nuevo) mientras se aprueba el rebranding.

## Lo que AÚN no existe en el código

- `Frontend`: `Contact.tsx` sigue con `onSubmit={(e) => e.preventDefault()}`; no hay `lib/api.ts`; las páginas de servicio/blog/denuncias/admin-blog son **stubs** `PlaceholderPage` (navegables, sin contenido definitivo).
- `Backend`: solo `/api/health`, `/sitemap.xml`, `/api/admin/login`. Faltan `/api/contactos`, `/api/blog`, `/api/admin/posts`, `/api/denuncias` y el resto de `/api/admin/*`.
- `posts` vacía; **no se crearon artículos de ejemplo** (regla de no inventar datos). Formato del frontmatter en `DB/seeds/blog/README.md`.
- Los 4 enlaces de redes sociales del footer siguen siendo `href="#"`.

## Siguiente paso recomendado

1. **F0 sigue siendo el bloqueante**: pedir correo real, SMTP, textos de 9 landings + 5 artículos, aval legal/retención, dominio, cifras y redes.
2. Planificar la actualización de `nodemailer` y `zod` (majors con breaking changes) **antes de F2**.
3. **F2 → F3** (formulario de contacto) en cuanto haya correo/SMTP, o **F5/F6** en cuanto lleguen los textos.
4. **F7 al final**, siempre detrás del aval legal.
5. F8: auditoría SEO, backups probados, documentación y smoke test final.
