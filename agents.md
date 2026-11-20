# agents.md — Guía del monorepo Serfletar

> Punto de entrada para agentes que trabajan desde la **raíz** del repositorio.
> **Complementa, no sustituye**, a `Frontend/AGENTS.md` (guía canónica del frontend) y al plan completo.
> **`diseño.md` es la norma obligatoria de diseño** para landings de servicio, `/nosotros` y blog.
> **`borradores/` contiene propuestas PENDIENTES DE APROBACIÓN**: no son datos reales publicados.

## 1. Lee esto antes de tocar código

1. `PROGRESO.md` (raíz) — acta de estado, desbloqueo de F0, smoke test de F1 y backlog.
2. **`diseño.md` (raíz) — OBLIGATORIO antes de crear o modificar cualquier página**.
3. `Frontend/AGENTS.md` — convenciones del frontend. **Obligatorio antes de editar `Frontend/`**.
4. **`borradores/README.md`** — contenido propuesto (9 landings, 5 artículos, aviso de confidencialidad) y reglas de no publicación.
5. `C:\Users\Usuario\.opencode\plan\plan.md` — plan completo, **única copia canónica** (se eliminó el `plan.md` duplicado de la raíz).
6. `Frontend/README.md` y `DB/README.md` — resumen de cada raíz.

**Jerarquía**: el plan manda en alcance/fases; `Frontend/AGENTS.md` en frontend; `diseño.md` en diseño de páginas; `PROGRESO.md` es la foto más reciente. Este archivo es el índice del monorepo.

> No crees `Frontend/agents.md`: en Windows colisionaría con `Frontend/AGENTS.md`.

## 2. Qué es este proyecto

Rediseño del sitio corporativo de **Serfletar S.A.S.** (transporte de carga terrestre y logística, Colombia; B2B) como **monorepo de tres raíces hermanas**.

| Raíz | Stack | Contenido |
|---|---|---|
| `Frontend/` | React 19 + TypeScript 6 + Vite 8 (ESM) | SPA con `react-router-dom` 7; nginx en prod, Vite en dev |
| `Backend/` | Node 22 + Express 4 + TypeScript 5.7 (`NodeNext`/ESM) | API `/api/*`, sitemap dinámico, auth compartida, migrador |
| `DB/` | Solo SQL + scripts `.sh` | `migrations/`, `seeds/blog/`, `backup/` |
| *(raíz)* | Docker CLI 29 / Compose v5 / PostgreSQL 16 | 2 compose, `.gitignore`, `.env.example`, `PROGRESO.md`, `agents.md`, `diseño.md`, `borradores/` |

- **El repo git está en la raíz**; no busques otro `.git`.
- **Idioma**: español (Colombia), acentos correctos. `index.html` declara `lang="es"`.
- **Red**: en prod solo `:8086`; en dev se exponen `:5173`, `:3000`, `:5432`.
- **Dos dominios distintos**: el **sitio** se publica en `serfletar.com` (`SITE_URL`, canonical, SEO), pero el **correo transaccional sale por `sfttransportes.com`**. No confundirlos.

## 3. Reglas inviolables

- **Seguir `diseño.md`** en toda página nueva o rediseñada.
- **No inventar datos.** `siteData.ts` es la fuente. Las cifras `+15 años`, `+100 vehículos`, `100% territorio` y `24/7` están **confirmadas por el cliente (2026-11-20)** y pueden usarse. Los **borradores** son propuestas: no tratarlos como datos reales ni publicarlos sin aprobación.
- **No copiar `borradores/blog/*.md` a `DB/seeds/blog/`**: `npm run seed:blog` los publicaría con `status = published`.
- **No añadir comentarios al código** salvo que se pida. Conservar el marcador `PLACEHOLDER` de `Contact.tsx`.
- **Secrets**: `.env.example` es la única plantilla versionada; `.env` / `.env.prod` están gitignorados. Nunca commitear secretos ni pedirlos por chat.
- **Nombres de código en inglés; texto visible en español.**
- **F7 siempre al final** y detrás del aval legal (ya concedido, pero se implementa en su fase).
- Antes de cerrar un cambio: `lint`+`build` en frontend; `build`+`test` en backend; `docker compose config` si se toca un compose.
- **No ejecutar `npm audit fix --force`**: `nodemailer` y `zod` tienen 2 high cuyo arreglo son majors con breaking changes.

## 4. Comandos (respeta el directorio de trabajo)

```bash
# Frontend — desde Frontend/
npm ci && npm run lint && npm run build
npm run dev       # Vite :5173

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

Comprobaciones: `:8086/api/health` → `{"ok":true,"db":"up"}`; `:5432` inaccesible en prod; Vite `:5173` y Postgres `:5432` en dev.

| | dev (`serfletar-dev`) | prod (`serfletar-prod`) |
|---|---|---|
| Frontend | Vite `:5173` (bind mount) | nginx `dist/` en `:8086` |
| API | `tsx watch` `:3000` | `node dist/server.js` (interno) |
| Postgres | `:5432` publicado | solo red interna |
| Volumen | `pgdata_dev` | `pgdata` |
| Env | `.env` / `development` | `.env.prod` / `production` |

En dev, `VITE_API_PROXY=http://api:3000` proxía `/api` y `/sitemap.xml`. Bind mounts con volúmenes anónimos para `node_modules` y `CHOKIDAR_USEPOLLING=true`.

**Antes de desplegar**: sustituir **todos** los `CHANGE_ME` de `.env.prod`, servir HTTPS, `COOKIE_SECURE=true`, y actualizar `CONTACT_TO_EMAIL` / `REPORT_TO_EMAIL` en `.env` y `.env.prod`.

> Shell: **Windows PowerShell 5.1**, `&&` no es válido → usar `;` y comprobar `$LASTEXITCODE`.

## 5. Backend (`Backend/`)

- **ESM `NodeNext`**: imports locales con extensión `.js`, `import type`, `strict: true`, `tsconfig.json` propio.
- **Capas** `routes/ → controllers/ → services/ → repositories/` (hoy solo `routes/`, `db/`, `config/`, `middleware/`).
- **Zod en las fronteras** (`safeParse`), **consultas parametrizadas siempre**, `asyncHandler` + `HttpError` y `errorHandler` con `{ error, message, details }`.
- `createApp()` monta `app.set('trust proxy', 1)` (**no quitar**: `nginx.conf` envía `X-Forwarded-For`), `x-powered-by` desactivado, `helmet`, `cors({ origin: env.SITE_URL, credentials: true })`, `express.json({ limit: '100kb' })`, `cookie-parser`.
- `config/env.ts` valida variables con Zod; `required()` lanza en producción. Dentro del contenedor llegan por `env_file`.
- **Auth compartida**: `admin_users`, `bcryptjs`, JWT 8 h en cookie `httpOnly` `admin_token`, `requireAdmin`, `POST /api/admin/login` con rate-limit 20/15 min. Proteger **todo** `/api/admin/*` nuevo.
- **Migraciones**: `runMigrations()` al arrancar, una sola vez por archivo, en transacción, registradas en `schema_migrations`. Nunca `initdb.d`.
- Tests con `node --test` (3/3 en verde).
- `routes/sitemap.ts`: `serviceSlugs` (9) + `publishedPaths` = `/`, `/nosotros`, 9 `/servicios/<slug>` → **11 URLs**. F6/F7 añadirán `/blog` y `/denuncias`.

**Endpoints existentes**: `GET /api/health`, `GET /sitemap.xml`, `POST /api/admin/login`.
**Pendientes**: `/api/contactos` (F2), `/api/blog` + `/api/admin/posts` (F6), `/api/denuncias` y resto de `/api/admin/*` (F7).

**Correo (F2/F7)**: un **solo remitente** `no-reply@sfttransportes.com` envía a `CONTACT_TO_EMAIL=comercial@serfletar.com` y `REPORT_TO_EMAIL=victor.vasquez@serfletar.com`. `Reply-To` = correo del visitante. Las variables `SMTP_*` de `.env.example` son provisionales: al elegir proveedor transaccional (Resend/SendGrid/SES) se sustituyen por `MAIL_API_KEY` / `MAIL_FROM`. El correo de denuncias **nunca** debe incluir contenido sensible ni adjuntos, solo radicado/tipo/fecha/enlace al panel.

Seguridad al implementar: rate-limit + honeypot en POST públicos, `multer` con allowlist MIME, adjuntos fuera del webroot y con hash, **sanitizar** Markdown, no loguear contenido de denuncias ni datos personales (IP en hash).

## 6. DB (`DB/`)

- **Solo SQL y scripts**; datos en vivo en volúmenes Docker, jamás en `DB/`.
- `001_init.sql`: `schema_migrations`, `admin_users`, `contactos`, `denuncias`, `denuncia_eventos` (**inmutable** por trigger), `denuncia_adjuntos`, `posts`.
- `posts`: `slug` PK, `status draft|published`, `body_md` íntegro. `GET /api/blog*` solo `published`.
- **Blog = opción C**: `.md` → `/admin/blog` → `gray-matter` → `posts` → publicación sin deploy. Strapi solo como escalado futuro.
- `npm run seed:blog` es idempotente, **excluye `README.md`** y cuenta solo procesados. **No crear artículos de ejemplo**: los 5 están en `borradores/blog/` como propuestas.
- ⚠️ `denuncia_eventos.denuncia_id` tiene `ON DELETE RESTRICT` → la retención de denuncias debe hacerse por **anonimización**, no borrando la fila. Ver `borradores/aviso-confidencialidad.md`.
- `backup/*.sh` aceptan `COMPOSE_FILE`; probar restore en F8.

## 7. Frontend (`Frontend/`)

> **`diseño.md` es la norma obligatoria**; este resumen no la sustituye. Convenciones detalladas en `Frontend/AGENTS.md`.

- `App.tsx`: rutas `/`, `/nosotros`, `/servicios/:slug`, `/blog`, `/blog/:slug`, `/denuncias`, `/admin/login`, `/admin/blog`, `*`.
- `Home.tsx`: `Hero → Services → WhyChooseUs → Coverage → Cta → Contact` (sin `About` ni `Tracking`).
- `Nosotros.tsx` reutiliza `About` + `Cta`; `ServiceLanding.tsx` es la landing real de las 9 rutas con `useSeo`, `Service`+`BreadcrumbList`, `Cta` y `Contact`.
- Enlaces internos `<Link to={homeAnchor(href)}>`; externos `rel="noopener noreferrer"`. Nunca `<a href="#...">`.
- `useSeo()` por ruta; `noindex` en admin/404. `index.html` mantiene meta de fallback.
- `siteData.ts` fuente de contenido; `variables.css` tokens (`#EF7B21`); CSS BEM-ish; default export.
- `nginx.conf`: `try_files`, `proxy_pass /api/` y `/sitemap.xml`, headers, gzip.
- Skills locales en `Frontend/.agents/skills/`: consultar antes de cambios de UI/SEO.

## 8. Estado y fases (2026-11-20)

| Fase | Estado | Nota |
|---|---|---|
| **F0** Confirmaciones del cliente | ✅ **Desbloqueado** | Quedan 4 menores no bloqueantes |
| **F1** Monorepo + cimiento | ✅ | Smoke test OK en dev + prod |
| **F4** Router SPA + SEO | ✅ | `lint`/`build` OK |
| Compose dev/prod | ✅ | Ambos levantan los 3 servicios |
| **F2** API de contacto | 🟡 | Falta proveedor transaccional + API key |
| **F3** Frontend de contacto | ⚪ | Depende de F2 |
| **F5** 9 landings | 🟡 | Estructura lista; borradores pendientes de aprobación |
| **F6** Blog opción C | 🟡 | 5 borradores listos; no publicar sin aprobación |
| **F7** Denuncias | 🟡 | Aval legal concedido; implementar al final |
| **F8** Cierre/auditoría | ⚪ | — |

### Cierre de F0 y borradores (2026-11-20)

**Confirmado**: dominio `serfletar.com`; correos `comercial@` / `victor.vasquez@`; WhatsApp `+57 301 385 06 85`; teléfono fijo retirado; **cifras ya válidas**; Satrack retirado; textos autorizados en tono comercial; responsable del canal, anonimato, aviso, retención y publicación del canal de denuncias concedidos.

**Envío de correos**: sin acceso a la administración M365 de `serfletar.com`, se usa **`sfttransportes.com`** como dominio remitente (el cliente controla su DNS para SPF/DKIM/DMARC). Destinatarios sin cambios. Un solo `no-reply@sfttransportes.com` para ambos formularios; no se crean buzones nuevos.

**Borradores** (`borradores/`): `README.md`, `landings.md` (9), `blog/*.md` (5, sin `image`), `aviso-confidencialidad.md`. Solo datos reales/confirmados, sin clientes, certificaciones ni cifras nuevas. **Pendientes de aprobación**.

**Menores abiertos**: (1) elegir proveedor transaccional + SPF/DKIM/DMARC + API key, (2) aprobar borradores, (3) decidir CAPTCHA (recomendado Turnstile), (4) redes sociales reales del footer.

**Orden recomendado**: elegir proveedor → aprobar borradores → decidir CAPTCHA y dependencias → **F2→F3** → **F5/F6** → **F7 al final** → **F8**.

## 9. Trampas conocidas

- **Docker**: daemon operativo; smoke test hecho en ambos stacks. Siempre `-f`.
- **`.env.prod` con `CHANGE_ME`** y `COOKIE_SECURE=true`: no desplegar sin sustituirlos y servir HTTPS. Actualizar además los correos en `.env` / `.env.prod`.
- **`npm audit`: 2 high** (`nodemailer ^6.10.0`, `zod ^3.24.1`). Si se adopta API HTTP de correo se puede **eliminar `nodemailer`** y resolver una sin migración mayor; Zod v4 cambia `parsed.error.flatten()` (`routes/auth.ts`). No hacer `audit fix --force`.
- En dev `server.ts` no falla si migraciones fallan y `/api/health` solo hace `SELECT 1`: verificar `schema_migrations` con `psql`.
- En la imagen prod no hay `tsx`: usar `node dist/db/*.js`.
- En dev `:3000` expuesto: con `trust proxy: 1`, un `X-Forwarded-For` falsificado puede evadir el rate-limit (solo dev).
- **SPA**: `<title>` estático hasta que `useSeo` ejecuta; prerender en F8.
- **Sitemap**: 11 URLs; F6/F7 añadirán `/blog` y `/denuncias`. `robots.txt` apunta a `https://serfletar.com/sitemap.xml` (dominio confirmado) mientras el sitemap usa `SITE_URL` (`http://localhost:5173/` en dev).
- **Stubs**: `BlogIndex`, `BlogPost`, `Denuncias`, `AdminBlog` usan `PlaceholderPage`. `Nosotros`, `ServiceLanding` y `AdminLogin` son reales.
- `Contact.tsx` sigue con `onSubmit={(e) => e.preventDefault()}`; no existe `lib/api.ts`.
- Los 4 enlaces de redes del footer son `href="#"`.
- **No confundir**: `serfletar.com` = sitio/canonical; `sfttransportes.com` = solo remitente de correo transaccional.
- **Logo**: flip 3D transitorio en el header; ver `Frontend/AGENTS.md`.
- **Deuda ortográfica** residual en `Hero.tsx`, `About.tsx`, `Header.tsx` y otras secciones; corregir al tocar cada componente.
- `Frontend/src/assets/*` y `public/icons.svg` sin usar.

## 10. Checklist antes de cerrar un cambio

1. ¿Leí `PROGRESO.md`, `diseño.md`, `Frontend/AGENTS.md` y `borradores/README.md`?
2. ¿Depende de F0? → **parar y pedir confirmación**; no inventar datos.
3. ¿Los borradores siguen marcados como propuesta y **no** se han copiado a `DB/seeds/blog/`?
4. ¿Sigue `diseño.md` (layout, tokens, `useSeo()`, `homeAnchor()`)?
5. `npm run lint` + `npm run build` en `Frontend/`; `npm run build` + `npm test` en `Backend/`.
6. `docker compose -f <archivo> config` si toqué un compose; verificar `schema_migrations` y health según el stack.
7. Sin secretos, sin datos inventados, sin comentarios nuevos; español con acentos.
8. Actualizar `PROGRESO.md` si cambió el estado de una fase.
