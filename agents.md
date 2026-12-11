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
- Red: prod solo `:8086` (en el VPS, **`127.0.0.1`** con Caddy delante); dev `:5173`, `:3000`, `:5432`.
- **Empresa: Serfletar S.A.S.** (nombre histórico; los textos del sitio siguen usando «Serfletar»). **Dominio canónico: `sfttransportes.com`** por decisión de gerencia (2026-12-11), para posicionar SFT. `serfletar.com` y los `www` redirigen 301 a `https://sfttransportes.com{uri}`; el correo sale por `no-reply@sfttransportes.com`. No cambiar nombres visibles ni JSON-LD a SFT sin decisión expresa del cliente. El flip del logo alterna ambas marcas; el JSON-LD declara `alternateName` «SFT Transportes» y «SFT».
- **No confundir**: `SITE_URL` es el canonical/SEO y el dominio de envío es `sfttransportes.com`. **`SITE_URL=https://sfttransportes.com`** (canónico definitivo por decisión de gerencia, 2026-12-11; ese mismo día `serfletar.com` lo fue unas horas). Caddy redirige 301 `serfletar.com`, `www.serfletar.com` y `www.sfttransportes.com` a `https://sfttransportes.com{uri}`. La URL del frontend vive solo en `COMPANY.siteUrl` (exportada como `SITE_URL` en `src/lib/seo.ts`).

## 3. Reglas inviolables

- **Seguir `diseño.md`** en toda página.
- **No inventar datos.** `siteData.ts` es la fuente. Cifras `+15 años`, `+100 vehículos`, `100% territorio`, `24/7` **confirmadas**. `SERVICE_CONTENT` y los 5 artículos están **aprobados**.
- **No añadir comentarios al código** salvo que se pida.
- **Secrets**: `.env.example` es la única plantilla versionada; `.env`/`.env.prod` gitignorados. Nunca commitear ni pedir claves por chat.
- Nombres de código en inglés; texto visible en español.
- **F7 se implementó al final** y detrás del aval legal (ya concedido); queda pendiente la revisión final de jurídica antes de activar el canal en producción.
- Antes de cerrar: `lint`+`build` frontend; `build`+`test` backend; `docker compose config` si se toca un compose.
- **`zod` v4 (≥4.6.6) instalado**: `npm audit` limpio. No usar `npm audit fix --force`; las migraciones con breaking changes se hacen de forma deliberada.

## 4. Comandos

```bash
# Frontend/
npm ci && npm run lint && npm run build

# Backend/
npm ci && npm run build && npm test
npm run seed:blog
npm run retention:denuncias   # en prod: node dist/db/anonymizeExpired.js

# Raíz, SIEMPRE con -f
docker compose -f docker-compose.dev.yml up --build -d --wait
docker compose -f docker-compose.prod.yml up --build -d

# Tras cambiar dependencias de CUALQUIER servicio (frontend o backend):
# renueva los volumenes anonimos /app/node_modules o el contenedor conserva la version anterior
docker compose -f docker-compose.dev.yml up -d --build --force-recreate --renew-anon-volumes
# Si solo cambio un servicio, se puede acotar: ... --renew-anon-volumes frontend | api
```

Comprobaciones: `:8086/api/health` → `{"ok":true,"db":"up"}`; `:5432` inaccesible en prod; Vite `:5173` en dev.

**Producción = VPS Hostinger** (`179.197.85.143`, `/var/www/serfletar`): Caddy (`80/443`, TLS automático) → `reverse_proxy 127.0.0.1:8086` → nginx → `/api` al contenedor `api`. El frontend se compila dentro de la imagen. Despliegue: `git fetch origin` + `git reset --hard origin/main` + `docker compose -f docker-compose.prod.yml up -d --build --wait`. **No** hacer `npm run build` en el host. Ver `server.md` §3–§5.

| | dev | prod |
|---|---|---|
| Frontend | Vite `:5173` | nginx `dist/` en `127.0.0.1:8086` |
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
  - `GET /sitemap.xml` → **12 rutas fijas + N artículos publicados** (17 con los 5 aprobados); consulta `posts` y **tolera fallo de BD**
  - `GET /media/:key` → imagen del blog (público, caché inmutable); **no** bajo `/api/` porque `robots.txt` lo bloquea
  - `GET /api/config` → `{ turnstileSiteKey }` (solo clave pública)
  - `POST /api/contactos` → Zod + rate-limit(10/15 min) + honeypot + Turnstile + `INSERT` (`ip_hash` SHA-256, consentimiento con timestamp) + Resend → `201 {ok,id}`
  - `POST /api/denuncias` → Zod + rate-limit + honeypot + Turnstile + radicado `DEN-AAAA-000000` + hasta 3 adjuntos (2 MB, allowlist MIME + magic bytes) + correo **solo con metadatos** → `201 {ok,radicado}`
  - `GET /api/denuncias/:radicado` → solo estado y fechas
  - `GET /api/blog`, `GET /api/blog/:slug` → solo `published`
  - `POST /api/admin/login` → JWT cookie `admin_token` (8 h, `requireAdmin`)
  - `/api/admin/posts`, `/api/admin/media`, `/api/admin/denuncias`, `/api/admin/contactos` → protegidos con `requireAdmin`
- **Sin `nodemailer`**: Resend por `fetch` a `https://api.resend.com/emails`. `services/mailer.ts` y `services/turnstile.ts` **omiten con warning en desarrollo si faltan claves y fallan cerrado en producción**.
- `env.ts`: `CONTACT_TO_EMAIL`, `REPORT_TO_EMAIL`, `MAIL_FROM`, `DENUNCIAS_STORAGE_DIR`, `BLOG_MEDIA_DIR`, `RESEND_API_KEY`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`.
- Auth compartida reusada por F6/F7; `requireAdmin` deja el payload en `res.locals.admin`; migrador propio con `schema_migrations`.
- Tests `node --test`: **38/38** (`health.test.js`, `contacto.test.js`, `adminPosts.test.js`, `denuncias.test.js`, `blogMedia.test.js`, `markdown.test.js`).
- Retención: `npm run retention:denuncias` (prod: `node dist/db/anonymizeExpired.js`) anonimiza casos cerrados hace 12 meses.

Seguridad: rate-limit + honeypot en POST públicos, `multer` con allowlist MIME, adjuntos fuera del webroot, **sanitizar Markdown**, no loguear contenido sensible (IP en hash). **`denuncia_eventos` es inmutable**: la retención se hace por anonimización, no borrando la fila.

## 6. DB (`DB/`)

- Solo SQL; datos en volúmenes Docker.
- `001_init.sql`: `schema_migrations`, `admin_users`, `contactos`, `denuncias`, `denuncia_eventos` (**inmutable**), `denuncia_adjuntos`, `posts`.
- `002_denuncias.sql`: secuencia `denuncia_radicado_seq`, columnas de contacto/consentimiento/retención en `denuncias` e índices.
- `003_blog_media.sql`: tabla `blog_media` (biblioteca global de imágenes) y columna `posts.image_alt`.
- `004_blog_temas.sql`: columna `posts.service_slug` (tema del blog), asignación de los artículos existentes y tildes de etiquetas.
- `posts`: `slug` PK, `status draft|published`, `body_md`. **5 artículos publicados** desde `DB/seeds/blog/*.md` (`seed:blog` → `count: 5`).
- `seedBlog.ts` excluye `README.md` y cuenta solo procesados.
- ⚠️ `denuncia_eventos.denuncia_id` tiene `ON DELETE RESTRICT` y trigger inmutable → retención de denuncias por **anonimización**, no borrado. Ver `borradores/aviso-confidencialidad.md`.
- Adjuntos en volúmenes `denuncia_adjuntos_dev` / `denuncia_adjuntos` (`/app/storage/denuncias`) e imágenes del blog en `blog_media_dev` / `blog_media` (`/app/storage/blog-media`), fuera del webroot. **Ambos entran en el backup/restore** (F8).
- `backup/*.sh` generan `.dump` + dos `.tar.gz` y aceptan `COMPOSE_FILE` y `POSTGRES_DB`; el restore vacía cada volumen antes de extraer. Probado en F8 contra una BD temporal, sin tocar la de desarrollo. Requieren el stack levantado (`exec -T db` / `exec -T api`). `.gitattributes` fija `eol=lf` para los `.sh`.

## 7. Frontend (`Frontend/`)

> **`diseño.md` es la norma**. Convenciones en `Frontend/AGENTS.md`.

- Rutas: `/`, `/nosotros`, `/servicios/:slug`, `/blog`, `/blog/:slug`, `/denuncias`, `/legal/:slug`, `/admin/login`, `/admin/blog`, `/admin/denuncias`, `*`; admin y 404 con `noindex`. El 404 monta `Header`/`Footer` como el resto de rutas públicas.
- `LegalDocument.tsx`: `/legal/:slug` con `Header`/`Footer`, `useSeo` y JSON-LD `WebPage` + `BreadcrumbList`; visor de PDF embebido, descarga y navegación entre los 3 documentos (`LEGAL_DOCUMENTS` en `siteData.ts`). Los PDF viven en `public/legal/`.
- **Navbar por ruta**: `Header` es transparente solo en las rutas de `DARK_HERO_PATHS` (hoy `/`); en el resto arranca con el estado sólido `.header--scrolled` para que los enlaces blancos no sean ilegibles sobre fondos claros. `BlogPost` usa `solid={!coverUrl}` para volver al transparente cuando el artículo tiene portada (B5). Consumo de `useLocation()`, sin estilos nuevos.
- `Home.tsx`: `Hero → Services → WhyChooseUs → Clients → Coverage → Cta → Contact`.
- `Clients.tsx`: sección de los 10 clientes del portafolio (`CLIENTS` / `CLIENTS_SECTION` en `siteData.ts`); logos WebP en `public/images/clientes/`.
- `lib/api.ts`: `submitContact`, `getPublicConfig`, `getBlogPosts`, `getBlogPost`, `submitReport`, `getReportStatus` y las funciones admin del blog y de denuncias (aisladas, plan §6).
- `lib/turnstile.ts`: hook compartido por `Contact.tsx` y `Denuncias.tsx`.
- `Contact.tsx`: **formulario funcional** con estados `idle|sending|success|error`, `aria-live`, consentimiento, `servicio_slug` oculto, honeypot y Turnstile dinámico.
- `Denuncias.tsx`: aviso aprobado, anonimato, adjuntos, radicado, consulta de estado y `aria-live`.
- `AdminDenuncias.tsx`: panel con filtro, detalle, descarga de evidencias, cambio de estado, anonimización y contactos.
- `ServiceLanding.tsx`: usa `SERVICE_CONTENT` (5 textos del portafolio), `useSeo` por ruta, JSON-LD `Service` + `BreadcrumbList`.
- `BlogIndex`/`BlogPost`: diseño editorial de revista (masthead compacto con buscador y filtros, grid uniforme de 3 columnas sin destacado, hero de portada o variante tipográfica, rail, capitular, figuras con pie, relacionados); `useSeo` y `BlogPosting` con imagen absoluta; `BlogCard` compartido. `/blog` tiene buscador sin tildes, orden y filtro por los 5 servicios (`BLOG_THEMES`), sincronizados en la URL (`?tema=&q=&orden=`); el tema sale del frontmatter `servicio` → `posts.service_slug` (`004_blog_temas.sql`, validado contra los 5 slugs) y la API calcula `reading_minutes`.
- `lib/markdown.ts`: renderer de `Marked` → `<figure>/<figcaption>` y `DOMPurify` con allowlist de `src` (`/media/<clave>`), sin `srcset`.
- `AdminBlog.tsx`: biblioteca de imágenes (`/api/admin/media`), inserción en el `.md`, selector de portada y `image_alt`.
- Enlaces internos `<Link to={homeAnchor()}>`; externos `rel="noopener noreferrer"`. Nunca `<a href="#...">`.
- `useSeo()` por ruta; `noindex` en admin/404. `index.html` con meta de fallback.
- `siteData.ts` fuente; `variables.css` tokens (`#EF7B21`); CSS BEM-ish; default export.
- `nginx.conf`: `try_files`, `proxy_pass /api/` y `/sitemap.xml`, headers, gzip.
- `pages.css`: estilos de landings, formulario y blog, con `prefers-reduced-motion`.

## 8. Estado y fases (2026-12-04)

| Fase | Estado |
|---|---|
| **F0** | ✅ Desbloqueado |
| **F1 / F4 / Compose** | ✅ |
| **F2** API de contacto | ✅ **E2E real en producción (2026-12-04)** |
| **F3** Frontend de contacto | ✅ |
| **F5** 5 landings | ✅ (textos del portafolio actualizado) |
| **F6** Blog | ✅ Público + `/admin/blog` (publicación `.md` sin deploy) |
| **F7** Denuncias | ✅ Radicado, anonimato, adjuntos, panel admin, auditoría y retención |
| **B0–B4** Blog editorial | ✅ Diseño de revista + biblioteca de imágenes `/media/` sin deploy; **B5 (imágenes reales) pendiente del cliente** |
| **F8** Cierre | 🔶 Casi cerrado | Backups (BD + 2 volúmenes) y restore probados, `npm audit` completo en 0, deuda ortográfica corregida, limpieza de assets, `og:image`, espaciado de `/nosotros`, navbar por ruta y 404 corregidos, **smoke test en producción ✅ (2026-12-04)**. Faltan B5, jurídica, prerender (decisión), backups programados y entrega en M365 |

**Decisiones F0**: dominio canónico `sfttransportes.com` (decisión de gerencia 2026-12-11; `serfletar.com` redirige); `comercial@` / `victor.vasquez@`; WhatsApp `+57 301 385 06 85`; cifras confirmadas; textos aprobados; Satrack retirado; **Resend** con `sfttransportes.com` (verificado, claves puestas en producción); **Turnstile sí**; redes pendientes; aval legal concedido.

**Decisiones B0**: imágenes por volumen + `GET /media/<clave>` (no `/api/` por `robots.txt`), biblioteca global reutilizable, diseño de revista con degradación tipográfica sin portada, sin placeholders.

**Decisiones del portafolio (2026-11-24)**: el PDF «Portafolio Serfletar Actualizado» es la fuente más reciente. Solo **5 servicios vigentes** (retirados DTA, OTM, contenedores vacíos y póliza de amparo); **Misión/Visión** reemplazadas por las del PDF; sección de **10 clientes** con logos WebP; «Paqueteo» y «profesionales integrales en logística» incorporados; **enfoque B2B** mantenido (sin B2C); **teléfonos y WhatsApp sin cambios** (los del sitio son los correctos); descartados `604 322 5344`, `301 781 7691` y el placeholder `www.sitioincreible.com`. El sitemap pasa a **12 rutas fijas + N publicados**. Ver `borradores/README.md`.

**Orden recomendado**: cerrar F8 técnico → backups programados + confirmación de entrega en M365 → revisión de jurídica → imágenes reales (B5).

## 9. Trampas conocidas

- **Claves externas ya configuradas en producción** (2026-12-04): Resend y Turnstile activos en el `.env.prod` del VPS, dominio `sfttransportes.com` verificado (SPF/DKIM/DMARC) y contacto E2E probado. En **local** siguen vacías: en dev se omite envío/verificación con warning; **en prod falla cerrado** si faltan. Pendiente confirmar que M365 de `serfletar.com` entrega `no-reply@sfttransportes.com` (posible regla de transporte).
- `.env.prod` del VPS: secretos propios generados en el servidor, `600`, fuera de git. **No** quedan `CHANGE_ME` en producción; `COOKIE_SECURE=true` exige HTTPS (Caddy).
- **`npm audit` completo: 0 vulnerabilidades** en Frontend (tras `npm audit fix` en F8, sin `--force`) y `--omit=dev`: 0 en Backend. En dev, si cambia una dependencia hay que reconstruir con `--renew-anon-volumes`: el volumen anónimo de `/app/node_modules` conserva la versión anterior y provoca errores en runtime.
- En dev `server.ts` no falla si migraciones fallan y `/api/health` hace solo `SELECT 1`: verificar `schema_migrations` (`001_init.sql`, `002_denuncias.sql` y `003_blog_media.sql`).
- En imagen prod no hay `tsx`: `node dist/db/*.js`.
- En dev `:3000` expuesto: `X-Forwarded-For` falsificado puede evadir rate-limit (solo dev).
- SPA: `<title>` estático hasta `useSeo`; prerender en F8.
- **Retención de denuncias**: no borrar filas de `denuncias` ni de `denuncia_eventos`; usar `POST /api/admin/denuncias/:id/anonimizar` o `npm run retention:denuncias`.
- **Imágenes del blog**: servir siempre por `/media/` (no `/api/`, que `robots.txt` bloquea); el borrado de `blog_media` devuelve `409` si un artículo referencia la clave. El sitemap es **12 rutas fijas + N publicados**: el número de `<loc>` cambia al publicar/despublicar.
- Los 4 enlaces de redes del footer son `href="#"`.
- Deuda ortográfica **corregida en F8**: `Hero`, `Header`, `Services`, `WhyChooseUs` y `About`; los textos se centralizaron en `siteData.ts` (`HERO`, `HEADER`, `SERVICES_SECTION`, `WHY_SECTION`, `ABOUT`). Al añadir texto visible, hacerlo siempre desde `siteData.ts`.
- `Frontend/src/assets/*` y `public/icons.svg` se eliminaron en F8 (sin referencias). `.gitattributes` evita que `core.autocrlf=true` rompa los `.sh` en Windows.
- Logo: flip 3D que alterna Serfletar y SFT (convivencia de marcas).

## 10. Checklist antes de cerrar un cambio

1. ¿Leí `PROGRESO.md`, `diseño.md`, `Frontend/AGENTS.md` y el plan?
2. ¿Depende de F0? → parar y pedir confirmación; no inventar datos.
3. ¿Sigue `diseño.md` (layout, tokens, `useSeo`, `homeAnchor`)?
4. `npm run lint` + `npm run build` en `Frontend/`; `npm run build` + `npm test` en `Backend/`.
5. `docker compose -f <archivo> config` si toqué un compose; verificar `schema_migrations` y health.
6. Sin secretos, sin datos inventados, sin comentarios nuevos; español con acentos.
7. Actualizar `PROGRESO.md` si cambió el estado de una fase.
