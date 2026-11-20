# agents.md — Guía del monorepo Serfletar

> Punto de entrada para agentes que trabajan desde la **raíz** del repositorio.
> **Complementa, no sustituye**, a `Frontend/AGENTS.md` (guía canónica del frontend) y al plan completo.
> **`diseño.md` es la norma obligatoria de diseño** para landings de servicio, `/nosotros` y blog: este archivo exige seguirla (§1, §3 y §7).

## 1. Lee esto antes de tocar código

1. `PROGRESO.md` (raíz) — acta de estado, confirmaciones F0, smoke test de F1 y backlog.
2. **`diseño.md` (raíz) — OBLIGATORIO antes de crear o modificar cualquier página** (landings de servicio, `/nosotros`, blog y nuevas rutas): navbar/footer compartidos, tokens, estructura y SEO por ruta.
3. `Frontend/AGENTS.md` — convenciones del frontend (componentes, CSS, anclas, SEO, logo, mapa). **Obligatorio antes de editar `Frontend/`**.
4. `C:\Users\Usuario\.opencode\plan\plan.md` — plan completo: F0–F8, arquitectura, modelo de datos, API, riesgos y decisiones cerradas. **Única copia canónica** (se eliminó el `plan.md` duplicado de la raíz).
5. `Frontend/README.md` y `DB/README.md` — resumen de cada raíz.

**Jerarquía ante contradicciones**: el plan manda en alcance/fases; `Frontend/AGENTS.md` manda en frontend; **`diseño.md` manda en diseño de páginas**; `PROGRESO.md` es la foto más reciente del estado. Este archivo es el índice del monorepo.

> No crees `Frontend/agents.md`: en Windows (FS insensible a mayúsculas) colisionaría con `Frontend/AGENTS.md` y podrías sobrescribir la guía existente.

## 2. Qué es este proyecto

Rediseño del sitio corporativo de **Serfletar S.A.S.** (transporte de carga terrestre y logística, Colombia; audiencia B2B), organizado como **monorepo de tres raíces hermanas**.

| Raíz | Stack | Contenido |
|---|---|---|
| `Frontend/` | React 19 + TypeScript 6 + Vite 8 (ESM) | SPA con `react-router-dom` 7; nginx en prod, Vite en dev |
| `Backend/` | Node 22 + Express 4 + TypeScript 5.7 (`NodeNext`/ESM) | API `/api/*`, sitemap dinámico, auth compartida, migrador |
| `DB/` | Solo SQL + scripts `.sh` | `migrations/`, `seeds/blog/`, `backup/` |
| *(raíz)* | Docker CLI 29 / Compose v5 / PostgreSQL 16 | 2 compose, `.gitignore`, `.env.example`, `PROGRESO.md`, `agents.md`, `diseño.md` |

- **El repo git está en la raíz** (se movió desde `Frontend/` conservando el historial; `git log --follow` funciona). No busques ni inicialices otro `.git`.
- **Idioma**: español (Colombia), acentos y ortografía correctos en todo texto visible. `index.html` declara `lang="es"`.
- **Red**: en prod solo se publica `:8086`; `api:3000` y `db:5432` quedan en la red interna (la BD no es alcanzable desde el host). En dev se exponen `:5173`, `:3000` y `:5432`.

## 3. Reglas inviolables

- **Seguir `diseño.md`** en toda página nueva o rediseñada: layout `Header / main / Footer`, tokens de `variables.css`, `useSeo()` por ruta y las estructuras aprobadas para landings, `/nosotros` y blog.
- **No inventar datos.** Nada de correos, cifras, textos de landings, artículos, URLs de redes ni ejemplos «de relleno». `siteData.ts` es la fuente del contenido real; los datos confirmados están en `PROGRESO.md`.
- **No añadir comentarios al código** salvo que se pida. Conservar el marcador `PLACEHOLDER` de `Contact.tsx` y los `TODO` de `siteData.ts`.
- **Secrets**: `.env.example` es la única plantilla versionada; `.env` (dev) y `.env.prod` (prod) están gitignorados. Nunca commitear secretos ni escribir valores reales en archivos tracked.
- **Nombres de código en inglés; texto visible en español.**
- **F0 es bloqueante** (parcialmente confirmado): no publicar textos/artículos ni avanzar F2/F3/F5/F6/F7 sin las confirmaciones que faltan. **F7 (denuncias) siempre al final y detrás del aval legal.**
- Antes de dar por terminado un cambio: `lint` + `build` en frontend; `build` + `test` en backend; `docker compose config` si se toca un compose.
- **No ejecutar `npm audit fix --force`**: hay 2 high en `nodemailer` y `zod` cuyo arreglo son saltos de major con breaking changes (ver §9). Planificarlo como tarea propia.

## 4. Comandos (respeta el directorio de trabajo)

```bash
# Frontend — desde Frontend/
npm ci && npm run lint && npm run build
npm run dev       # Vite :5173   ·   npm run preview

# Backend — desde Backend/
npm ci && npm run build && npm test
npm run dev           # tsx watch src/server.ts (:3000)
npm run migrate       # aplica DB/migrations/*.sql
npm run create:admin  # crea/actualiza el admin desde .env
npm run seed:blog     # importa DB/seeds/blog/*.md -> posts

# Stacks — desde la RAÍZ, SIEMPRE con -f
docker compose -f docker-compose.dev.yml up --build -d --wait
docker compose -f docker-compose.prod.yml up --build -d
```

Comprobaciones: `:8086/api/health` → `{"ok":true,"db":"up"}` (o `503` con `db:"down"`); `:5432` **no** accesible desde el host en prod; Vite dev en `:5173` y Postgres en `:5432` en dev.

| | dev (`serfletar-dev`) | prod (`serfletar-prod`) |
|---|---|---|
| Frontend | Vite `:5173` (`Dockerfile.dev` + bind mount) | nginx sirviendo `dist/` en `:8086` |
| API | `tsx watch` `:3000` (bind mount) | `node dist/server.js` `:3000` (interno) |
| Postgres | `:5432` publicado | solo red interna |
| Volumen BD | `pgdata_dev` | `pgdata` |
| Env / `NODE_ENV` | `.env` / `development` | `.env.prod` / `production` |
| Restart | no | `unless-stopped` |

En dev, `VITE_API_PROXY=http://api:3000` hace que Vite proxie `/api` y `/sitemap.xml` al contenedor de la API; fuera de Docker, `vite.config.ts` usa `http://localhost:3000`. Los bind mounts usan volúmenes anónimos para `/app/node_modules` y `CHOKIDAR_USEPOLLING=true` (necesario con mounts de Windows).

**Antes de desplegar**: sustituir **todos** los `CHANGE_ME` de `.env.prod`, servir HTTPS y activar `COOKIE_SECURE=true`.

> La shell es **Windows PowerShell 5.1**: `&&` no es válido como separador. Usa `;` y comprueba `$LASTEXITCODE` (los scripts de `npm` sí usan `&&` internamente porque corren bajo `cmd.exe`).

## 5. Backend (`Backend/`)

- **ESM `NodeNext`**: los imports locales llevan extensión `.js` (`import { env } from './config/env.js'`), `import type` para tipos, `strict: true`. `tsc -p tsconfig.json` → `dist/`. El `tsconfig.node.json` del frontend **no** cubre este código: el backend tiene el suyo propio.
- **Arquitectura por capas** `routes/ → controllers/ → services/ → repositories/`. Hoy solo existen `routes/`, `db/`, `config/` y `middleware/`; mantén esa dirección al añadir endpoints.
- **Zod en las fronteras** (`safeParse`), **consultas parametrizadas siempre** (`$1, $2…`, nunca concatenación), `asyncHandler` + `HttpError` y `errorHandler` centralizado con forma `{ error, message, details }`. El 404 es `{error:'not_found', message:'Ruta no encontrada'}`.
- `createApp()` ya monta `app.set('trust proxy', 1)`, `app.disable('x-powered-by')`, `helmet`, `cors({ origin: env.SITE_URL, credentials: true })`, `express.json({ limit: '100kb' })` y `cookie-parser`. **`trust proxy` es imprescindible**: `nginx.conf` envía `X-Forwarded-For` y sin él `express-rate-limit` agrupa a todos los clientes bajo la IP del proxy. No quitarlo. `server.ts` aplica migraciones al arrancar y hace cierre graceful (`SIGTERM`/`SIGINT` + `pool.end()`).
- `config/env.ts` carga `../.env` respecto al cwd y valida con Zod; `required()` **lanza en producción** si falta una variable. `SITE_URL` alimenta CORS y el canonical del sitemap. Dentro del contenedor las variables llegan por `env_file`, no por ese archivo.
- **Auth compartida** (F1; la reusan el blog F6 y denuncias F7): tabla `admin_users`, `bcryptjs`, JWT de 8 h en cookie `httpOnly` `admin_token` (`sameSite: strict`, `secure` según `COOKIE_SECURE`), `requireAdmin` en `middleware/auth.ts` y `POST /api/admin/login` con rate-limit (20 / 15 min). Proteger con `requireAdmin` **todo** `/api/admin/*` nuevo. Login de éxito verificado contra Postgres en el smoke test.
- **Migraciones**: `runMigrations()` corre al arrancar; lee `migrations/*.sql` en orden alfabético, aplica cada una **una sola vez** en transacción y la registra en `schema_migrations`. **Nunca** usar `/docker-entrypoint-initdb.d` (la imagen de Postgres solo lo ejecuta con datadir vacío). El compose monta `./DB:/db:ro` y `MIGRATIONS_DIR` se resuelve por candidatos.
- Tests con el runner nativo de Node (`node --test tests/*.test.js`); `npm test` compila antes (3/3 en verde).
- `routes/sitemap.ts` mantiene `serviceSlugs` con los 9 slugs y `publishedPaths` = `/`, `/nosotros` y las 9 rutas de servicio (**11 URLs**). F6/F7 añadirán `/blog` y `/denuncias`.

**Endpoints existentes** (F1/F4): `GET /api/health`, `GET /sitemap.xml`, `POST /api/admin/login`.
**Pendientes**: `POST /api/contactos` (F2), `/api/blog` + `/api/admin/posts` (F6), `/api/denuncias` y resto de `/api/admin/*` (F7). Detalle en §4 del plan.

Seguridad específica al implementarlos: rate-limit + honeypot en los POST públicos, allowlist MIME y límite de tamaño con `multer`, adjuntos fuera del webroot y con hash, **sanitizar** el Markdown antes de renderizar, no loguear contenido de denuncias ni datos personales (IP en hash, no en claro).

## 6. DB (`DB/`)

- **Solo SQL y scripts.** Los datos en vivo van al volumen Docker (`pgdata_dev` / `pgdata`); jamás bind-mount de `DB/` como datadir ni datos en git.
- `migrations/001_init.sql` crea: `schema_migrations`, `admin_users`, `contactos`, `denuncias`, `denuncia_eventos` (**inmutable**: trigger bloquea `UPDATE`/`DELETE`, solo `INSERT`), `denuncia_adjuntos` y `posts`. El usuario admin se crea **por script** desde `.env`, nunca en un `.sql` versionado.
- `posts`: `slug` como PK, `status` `draft|published`, `body_md` guarda el Markdown íntegro. `GET /api/blog*` debe servir **solo** `published`.
- **Blog = opción C**: el administrador sube un `.md` desde `/admin/blog` → `gray-matter` parsea el frontmatter → tabla `posts` → publicación **sin deploy** (sin git, build ni Docker). Strapi queda como escalado futuro, **no se monta ahora**. Formato del frontmatter en `DB/seeds/blog/README.md`.
- `npm run seed:blog` es idempotente (`ON CONFLICT (slug) DO NOTHING`), **excluye `README.md`** del glob `*.md` y registra solo los artículos procesados. **No crear artículos de ejemplo**: `DB/seeds/blog/` está vacía a la espera de los 5 artículos reales de F0.
- `backup/backup.sh` / `restore.sh` hacen `pg_dump` / `pg_restore` contra el contenedor `db` y aceptan `COMPOSE_FILE` (por defecto `docker-compose.prod.yml`). Probar el restore en F8.

## 7. Frontend (`Frontend/`)

> **`diseño.md` (raíz) es la norma obligatoria de diseño** para landings de servicio, `/nosotros` y blog. Léelo antes de crear o modificar cualquier página; este resumen no lo sustituye.

**Guía canónica de convenciones: `Frontend/AGENTS.md`.** Resumen mínimo:

- `App.tsx` = `BrowserRouter` + `Routes` + `ScrollManager`. Rutas: `/`, `/nosotros`, `/servicios/:slug`, `/blog`, `/blog/:slug`, `/denuncias`, `/admin/login`, `/admin/blog`, `*`.
- `Home.tsx` = `Hero → Services → WhyChooseUs → Coverage → Cta → Contact` (**sin** `About` ni `Tracking`).
- `pages/Nosotros.tsx` reutiliza `About` + `Cta`; `pages/ServiceLanding.tsx` es la landing real de las 9 rutas (Header/Footer, `useSeo`, `Service` + `BreadcrumbList`, otros servicios, `Cta`, `Contact`).
- Enlaces internos con `<Link to={homeAnchor(href)}>` (`#x` → `/#x`); externos con `target="_blank" rel="noopener noreferrer"`. **Nunca** `<a href="#...">`.
- Cada página llama a `useSeo()` (title, description, canonical, OG, JSON-LD; `noindex` en admin y 404). `index.html` conserva meta estáticos de fallback.
- `src/data/siteData.ts` es la fuente de contenido; `src/styles/variables.css` los tokens (marca `#EF7B21`); CSS BEM-ish por componente; componentes funcionales con default export.
- `nginx.conf` (`try_files … /index.html`, `proxy_pass` de `/api/` y `/sitemap.xml`, `client_max_body_size`, headers de seguridad, gzip) es lo que permite recargar rutas profundas sin 404.
- 10 skills locales en `Frontend/.agents/skills/` (react-best-practices, vite, seo, accessibility, frontend-design, etc.): consultarlas antes de cambios de UI/SEO.

## 8. Estado y fases (según `PROGRESO.md`, 2026-11-20)

| Fase | Estado | Nota |
|---|---|---|
| **F0** Confirmaciones del cliente | ⛔ **Parcialmente confirmado** | Correos y dominio aplicados; falta SMTP, textos, aval legal, cifras, redes, Satrack |
| **F1** Monorepo + cimiento backend/DB | ✅ | **Smoke test con Docker OK en dev + prod (2026-11-20)** |
| **F4** Router SPA + SEO por ruta | ✅ | `lint`/`build` OK; rutas profundas sirven `index.html` |
| Compose dev/prod | ✅ | Ambos levantan los 3 servicios (dev con `--wait`, `db` healthy) |
| **F2** API de contacto | ⚪ | Requiere SMTP (F0) para «llega el correo» |
| **F3** Frontend de contacto | ⚪ | Depende de F2 |
| **F5** 9 landings de servicio | 🟡 Estructura lista | Header/Footer, `useSeo`, `Service`+`BreadcrumbList`, 9 URLs en sitemap; faltan textos (F0) |
| **F6** Blog opción C | ⚪ | Stubs; requiere 5 artículos (F0) y `diseño.md` |
| **F7** Denuncias | ⚪ | Stub; requiere aval legal (F0) |
| **F8** Cierre/auditoría | ⚪ | — |

### Confirmaciones F0 y ajustes de diseño (implementados 2026-11-20)

**Datos aplicados**: correo de contacto `comercial@serfletar.com`; correo de denuncias `victor.vasquez@serfletar.com` (registrado para F7, tras aval legal); dominio `serfletar.com` (`https://serfletar.com`); WhatsApp `+57 301 385 06 85`; retirado el teléfono fijo `+57 604 322 53 44` de `siteData.ts`, `Footer.tsx`, `Contact.tsx`, `seo.ts` e `index.html`. `.env`/`.env.prod` locales pueden seguir con el valor antiguo: actualizar a mano antes de F2.

**Ajustes de frontend implementados** (norma completa en `diseño.md`):

1. ✅ `ServiceLanding.tsx` con Header/Footer, tokens, `useSeo()` por ruta y JSON-LD `Service` + `BreadcrumbList`.
2. ✅ `diseño.md` creado como guía de diseño.
3. ✅ `agents.md` remite a `diseño.md` (§1, §3, §7 y §10).
4. ✅ `/nosotros` creada con `About` + `Cta`; `NAV_LINKS[1]` y `FOOTER.quickLinks[2]` → `/nosotros`.
5. ✅ `Tracking` retirado: eliminados `Tracking.tsx`/`Tracking.css`, `TRACKING` y el ancla `#seguimiento`.
6. ✅ Contacto sin teléfono fijo, con correo y WhatsApp nuevos; acentos corregidos.

**Orden recomendado**: cerrar el F0 restante → planificar la actualización de `nodemailer`/`zod` antes de F2 → **F2→F3** (o **F5/F6** en cuanto lleguen los textos) → **F7 al final**, tras el aval legal → **F8**. El smoke test de F1 ya está hecho; no repetirlo salvo que cambie la infraestructura.

## 9. Trampas conocidas (no asumir que funcionan)

- **Docker**: CLI 29 + Compose v5 con **daemon operativo** (verificado 2026-11-20). Smoke test ejecutado en **prod** (`:8086/api/health` OK, `:5432` inaccesible) y en **dev** (Vite `:5173`, `:3000`, `:5432` publicados; migraciones desde `pgdata_dev` vacío; login de éxito con cookie). No existe `docker-compose.yml` por defecto: **siempre `-f`**.
- **`.env.prod` contiene `CHANGE_ME`** en `POSTGRES_PASSWORD`, `DATABASE_URL`, `JWT_SECRET` y `ADMIN_PASSWORD`, y `COOKIE_SECURE=true`: sin sustituirlos y sin HTTPS no desplegar. `.env` (dev) sí está limpio (`COOKIE_SECURE=false`, `SITE_URL=http://localhost:5173`).
- **`npm audit`: 2 high** — `nodemailer ^6.10.0` (muchas advisories; fix `10.6.1`) y `zod ^3.24.1` (fix `4.6.7`). Ambos son **majors con breaking changes**: Zod v4 cambia `parsed.error.flatten()` (usado en `routes/auth.ts`). **No hacer `npm audit fix --force`**; planificar antes de F2, que es donde se usa nodemailer.
- **En dev `server.ts` no falla** si las migraciones fallan (solo `logger.warn`) y `/api/health` hace únicamente `SELECT 1`: verificar siempre `schema_migrations` con `psql`, no basta con `db:up`.
- **En la imagen de producción no hay `tsx`** (`npm ci --omit=dev`): ejecutar `node dist/db/createAdmin.js` / `node dist/db/seedBlog.js` dentro del contenedor, no `npm run create:admin` / `npm run seed:blog`.
- **En dev `:3000` está expuesto al host**: con `trust proxy: 1`, un `X-Forwarded-For` falsificado puede evadir el rate-limit. Es un entorno de desarrollo; en prod `:3000` no se publica y todo llega por nginx.
- **SPA**: el `<title>` del HTML estático es el de la home hasta que JS ejecuta `useSeo` (riesgo §9 del plan; prerender se evalúa en F8).
- `GET /sitemap.xml` es dinámico desde Express y lista **11 URLs** (`/`, `/nosotros` y 9 `/servicios/<slug>`); F6/F7 añadirán `/blog` y `/denuncias`. `Frontend/public/robots.txt` es estático y apunta a `https://serfletar.com/sitemap.xml` (dominio confirmado), mientras el sitemap usa `SITE_URL` (`http://localhost:5173/` en dev).
- **Stubs**: `BlogIndex`, `BlogPost`, `Denuncias` y `AdminBlog` usan `PlaceholderPage` (navegables, sin contenido definitivo). `posts` está vacía y **no se crearon artículos de ejemplo**. `AdminLogin`, `Nosotros` y `ServiceLanding` sí son páginas reales.
- `Frontend/src/components/Contact/Contact.tsx` sigue con `onSubmit={(e) => e.preventDefault()}`; **no existe** `Frontend/src/lib/api.ts`.
- Los 4 enlaces de redes del footer son `href="#"`; Satrack sigue pendiente de F0.
- **Logo**: flip 3D transitorio en el header (`logo1` viejo / `logo2` nuevo) mientras se aprueba el rebranding. Ver `Frontend/AGENTS.md` antes de tocarlo.
- **Deuda ortográfica**: quedan textos sin acentos en algunos componentes (`Hero.tsx`, `About.tsx`, `Header.tsx`, …). Al editarlos, corrígelo y muévelo a `siteData.ts`. `Contact.tsx` y el crédito del footer ya están corregidos.
- `Frontend/src/assets/*` y `public/icons.svg` son restos de la plantilla Vite, sin usar.

## 10. Checklist antes de cerrar un cambio

1. ¿Leí `PROGRESO.md`, **`diseño.md`** (si toco páginas), `Frontend/AGENTS.md` (si toco frontend) y el plan?
2. ¿Depende de F0? → **parar y pedir confirmación al cliente**; no inventar datos.
3. ¿Sigue `diseño.md` (layout compartido, tokens, `useSeo()`, enlaces con `homeAnchor()`)?
4. `npm run lint` + `npm run build` en `Frontend/`; `npm run build` + `npm test` en `Backend/`.
5. `docker compose -f <archivo> config` si toqué un compose; verificar `schema_migrations` con `psql` y `:8086/api/health` / `:5173/api/health` según el stack.
6. Sin secretos, sin datos inventados, sin comentarios nuevos; texto en español con acentos.
7. Actualizar `PROGRESO.md` si cambió el estado de una fase o apareció un hallazgo.
