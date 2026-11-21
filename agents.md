# agents.md — Guía del monorepo Serfletar

> Punto de entrada para agentes que trabajan desde la **raíz**.
> Complementa a `Frontend/AGENTS.md` y al plan. **`diseño.md` es la norma obligatoria de diseño** para landings, `/nosotros` y blog. `borradores/` guarda el registro de lo aprobado (ya aplicado).

## 1. Lee esto antes de tocar código

1. `PROGRESO.md` — **empezar por la sección «Reanudación»**; después acta, estado de fases y backlog.
2. **`diseño.md` — OBLIGATORIO antes de crear/modificar cualquier página**.
3. `Frontend/AGENTS.md` — convenciones del frontend.
4. `borradores/README.md` — contenido aprobado y su destino.
5. `C:\Users\Usuario\.opencode\plan\plan.md` — plan completo, **única copia canónica**.
6. `Frontend/README.md`, `DB/README.md`.

**Jerarquía**: plan → alcance/fases; `Frontend/AGENTS.md` → frontend; `diseño.md` → diseño; `PROGRESO.md` → foto actual.

> No crees `Frontend/agents.md` (en Windows colisionaría con `Frontend/AGENTS.md`).

## 2. Qué es este proyecto

Rediseño del sitio de **Serfletar S.A.S.** (transporte de carga y logística, Colombia, B2B) en monorepo de tres raíces.

| Raíz | Stack |
|---|---|
| `Frontend/` | React 19 + TS 6 + Vite 8 (ESM), `react-router-dom` 7 |
| `Backend/` | Node 22 + Express 4 + TS 5.7 (`NodeNext`/ESM) |
| `DB/` | Solo SQL + scripts `.sh` |
| *(raíz)* | Compose dev/prod, PostgreSQL 16, `.env.example`, `PROGRESO.md`, `agents.md`, `diseño.md`, `borradores/` |

- **Repo git en la raíz**. Idioma español (Colombia) con acentos.
- Red: prod solo `:8086`; dev `:5173`, `:3000`, `:5432`.
- **Rebranding en curso**: `serfletar.com` y `sfttransportes.com` son **la misma empresa**; Serfletar → **SFT**. Explica el flip del logo y que el correo salga por `sfttransportes.com`.
- **No confundir**: `SITE_URL=https://serfletar.com` (canonical/SEO) ≠ dominio de envío `sfttransportes.com`.

## 3. Reglas inviolables

- **Seguir `diseño.md`** en toda página.
- **No inventar datos.** `siteData.ts` es la fuente. Cifras `+15 años`, `+100 vehículos`, `100% territorio`, `24/7` **confirmadas**. `SERVICE_CONTENT` y los 5 artículos están **aprobados**.
- **No añadir comentarios al código** salvo que se pida.
- **Secrets**: `.env.example` es la única plantilla versionada; `.env`/`.env.prod` gitignorados. Nunca commitear ni pedir claves por chat.
- Nombres de código en inglés; texto visible en español.
- **F7 siempre al final** y detrás del aval legal (ya concedido).
- Antes de cerrar: `lint`+`build` frontend; `build`+`test` backend; `docker compose config` si se toca un compose.
- **`zod` v4 (≥4.6.6) instalado**: `npm audit` limpio. No usar `npm audit fix --force`; las migraciones con breaking changes se hacen de forma deliberada.

## 4. Comandos

```bash
# Frontend/
npm ci && npm run lint && npm run build

# Backend/
npm ci && npm run build && npm test
npm run seed:blog

# Raíz, SIEMPRE con -f
docker compose -f docker-compose.dev.yml up --build -d --wait
docker compose -f docker-compose.prod.yml up --build -d

# Tras cambiar dependencias del backend: renueva el volumen anonimo /app/node_modules
docker compose -f docker-compose.dev.yml up -d --build --force-recreate --renew-anon-volumes api
```

Comprobaciones: `:8086/api/health` → `{"ok":true,"db":"up"}`; `:5432` inaccesible en prod; Vite `:5173` en dev.

| | dev | prod |
|---|---|---|
| Frontend | Vite `:5173` | nginx `dist/` `:8086` |
| API | `tsx watch` `:3000` | `node dist/server.js` (interno) |
| Postgres | `:5432` publicado | solo red interna |
| Volumen | `pgdata_dev` | `pgdata` |

`VITE_API_PROXY=http://api:3000` proxía `/api` y `/sitemap.xml`. Bind mounts con volúmenes anónimos y `CHOKIDAR_USEPOLLING=true`.

> Windows PowerShell 5.1: `&&` no válido → `;` + `$LASTEXITCODE`.

## 5. Backend (`Backend/`)

- ESM `NodeNext`: imports con `.js`, `import type`, `strict`, `tsconfig.json` propio.
- Capas `routes/ → controllers/ → services/ → repositories/`; hoy `routes/`, `schemas/`, `services/`, `db/`, `config/`, `middleware/`.
- Zod en fronteras, consultas parametrizadas, `asyncHandler` + `HttpError`, `errorHandler` `{ error, message, details }`.
- `app.ts` monta `app.set('trust proxy', 1)` (**no quitar**), helmet, cors(`SITE_URL`), `express.json({limit:'100kb'})`, cookie-parser y:
  - `GET /api/health`
  - `GET /sitemap.xml` → 17 URLs (`/`, `/nosotros`, `/blog`, 9 servicios, 5 posts); consulta `posts` y **tolera fallo de BD**
  - `GET /api/config` → `{ turnstileSiteKey }` (solo clave pública)
  - `POST /api/contactos` → Zod + rate-limit(10/15 min) + honeypot + Turnstile + `INSERT` (`ip_hash` SHA-256, consentimiento con timestamp) + Resend → `201 {ok,id}`
  - `GET /api/blog`, `GET /api/blog/:slug` → solo `published`
  - `POST /api/admin/login` → JWT cookie `admin_token` (8 h, `requireAdmin`)
- **Sin `nodemailer`**: Resend por `fetch` a `https://api.resend.com/emails`. `services/mailer.ts` y `services/turnstile.ts` **omiten con warning en desarrollo si faltan claves y fallan cerrado en producción**.
- `env.ts`: `CONTACT_TO_EMAIL`, `REPORT_TO_EMAIL`, `MAIL_FROM`, `RESEND_API_KEY`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`.
- Auth compartida reusada por F6/F7; migrador propio con `schema_migrations`.
- Tests `node --test`: **14/14** (`health.test.js`, `contacto.test.js`, `adminPosts.test.js`).

**Pendiente**: `/api/denuncias` y resto de `/api/admin/*` (F7). F6 ya expone `/api/admin/posts` (`GET/POST/PUT/DELETE` con `requireAdmin`), `GET /api/admin/session` y `POST /api/admin/logout`.

Seguridad: rate-limit + honeypot en POST públicos, `multer` con allowlist MIME, adjuntos fuera del webroot, **sanitizar Markdown**, no loguear contenido sensible (IP en hash).

## 6. DB (`DB/`)

- Solo SQL; datos en volúmenes Docker.
- `001_init.sql`: `schema_migrations`, `admin_users`, `contactos`, `denuncias`, `denuncia_eventos` (**inmutable**), `denuncia_adjuntos`, `posts`.
- `posts`: `slug` PK, `status draft|published`, `body_md`. **5 artículos publicados** desde `DB/seeds/blog/*.md` (`seed:blog` → `count: 5`).
- `seedBlog.ts` excluye `README.md` y cuenta solo procesados.
- ⚠️ `denuncia_eventos.denuncia_id` tiene `ON DELETE RESTRICT` → retención de denuncias por **anonimización**, no borrado. Ver `borradores/aviso-confidencialidad.md`.
- `backup/*.sh` aceptan `COMPOSE_FILE`; probar restore en F8.

## 7. Frontend (`Frontend/`)

> **`diseño.md` es la norma**. Convenciones en `Frontend/AGENTS.md`.

- Rutas: `/`, `/nosotros`, `/servicios/:slug`, `/blog`, `/blog/:slug`, `/denuncias`, `/admin/login`, `/admin/blog`, `*`.
- `Home.tsx`: `Hero → Services → WhyChooseUs → Coverage → Cta → Contact`.
- `lib/api.ts`: `submitContact`, `getPublicConfig`, `getBlogPosts`, `getBlogPost` y las funciones admin del blog (aisladas, plan §6).
- `Contact.tsx`: **formulario funcional** con estados `idle|sending|success|error`, `aria-live`, consentimiento, `servicio_slug` oculto, honeypot y Turnstile dinámico.
- `ServiceLanding.tsx`: usa `SERVICE_CONTENT` (9 textos aprobados), `useSeo` por ruta, JSON-LD `Service` + `BreadcrumbList`.
- `BlogIndex`/`BlogPost`: consumen la API, `useSeo` y `BlogPosting`; Markdown con **`marked` + `DOMPurify`** (sanitizado).
- Enlaces internos `<Link to={homeAnchor()}>`; externos `rel="noopener noreferrer"`. Nunca `<a href="#...">`.
- `useSeo()` por ruta; `noindex` en admin/404. `index.html` con meta de fallback.
- `siteData.ts` fuente; `variables.css` tokens (`#EF7B21`); CSS BEM-ish; default export.
- `nginx.conf`: `try_files`, `proxy_pass /api/` y `/sitemap.xml`, headers, gzip.
- `pages.css`: estilos de landings, formulario y blog, con `prefers-reduced-motion`.

## 8. Estado y fases (2026-11-20)

| Fase | Estado |
|---|---|
| **F0** | ✅ Desbloqueado |
| **F1 / F4 / Compose** | ✅ |
| **F2** API de contacto | ✅ |
| **F3** Frontend de contacto | ✅ |
| **F5** 9 landings | ✅ (textos aprobados) |
| **F6** Blog | ✅ Público + `/admin/blog` (publicación `.md` sin deploy) |
| **F7** Denuncias | 🟡 Aval concedido, sin implementar |
| **F8** Cierre | ⚪ |

**Decisiones F0**: dominio `serfletar.com`; `comercial@` / `victor.vasquez@`; WhatsApp `+57 301 385 06 85`; cifras confirmadas; textos aprobados; Satrack retirado; **Resend** con `sfttransportes.com`; **Turnstile sí**; redes pendientes; aval legal concedido.

**Orden recomendado**: claves Resend/Turnstile + DNS → F7 → F8.

## 9. Trampas conocidas

- **Claves aún no configuradas**: sin `RESEND_API_KEY` ni `TURNSTILE_SECRET_KEY`, en dev se omite envío/verificación con warning; **en prod falla cerrado**. Hay que verificar `sfttransportes.com` (SPF/DKIM/DMARC) y avisar al admin M365 de `serfletar.com` para que permita el remitente externo.
- `.env.prod` sigue con `CHANGE_ME` y `COOKIE_SECURE=true`: no desplegar sin sustituirlos y servir HTTPS.
- **`npm audit`: 0 vulnerabilidades**. En dev, si cambia una dependencia hay que reconstruir con `--renew-anon-volumes`: el volumen anónimo de `/app/node_modules` conserva la versión anterior y provoca errores en runtime.
- En dev `server.ts` no falla si migraciones fallan y `/api/health` hace solo `SELECT 1`: verificar `schema_migrations`.
- En imagen prod no hay `tsx`: `node dist/db/*.js`.
- En dev `:3000` expuesto: `X-Forwarded-For` falsificado puede evadir rate-limit (solo dev).
- SPA: `<title>` estático hasta `useSeo`; prerender en F8.
- **`Denuncias.tsx` sigue siendo un stub**; `Nosotros`, `ServiceLanding`, `BlogIndex`, `BlogPost`, `AdminLogin` y `AdminBlog` son reales.
- Los 4 enlaces de redes del footer son `href="#"`.
- Deuda ortográfica residual en `Hero.tsx`, `About.tsx`, `Header.tsx` y otras secciones; corregir al tocar cada componente.
- `Frontend/src/assets/*` y `public/icons.svg` sin usar.
- Logo: flip 3D transitorio por el rebranding a SFT.

## 10. Checklist antes de cerrar un cambio

1. ¿Leí `PROGRESO.md`, `diseño.md`, `Frontend/AGENTS.md` y el plan?
2. ¿Depende de F0? → parar y pedir confirmación; no inventar datos.
3. ¿Sigue `diseño.md` (layout, tokens, `useSeo`, `homeAnchor`)?
4. `npm run lint` + `npm run build` en `Frontend/`; `npm run build` + `npm test` en `Backend/`.
5. `docker compose -f <archivo> config` si toqué un compose; verificar `schema_migrations` y health.
6. Sin secretos, sin datos inventados, sin comentarios nuevos; español con acentos.
7. Actualizar `PROGRESO.md` si cambió el estado de una fase.
