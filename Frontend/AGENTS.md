# AGENTS.md — Guía del proyecto

## Proyecto

Sitio corporativo multipágina de **Serfletar S.A.S.** (transporte de carga terrestre y logística, Colombia, B2B). Rediseño del WordPress actual (`serfletar.com`). La home es la landing de una sola página; el resto de rutas se añaden por fases.

- **Frontend**: React 19 + TypeScript 6 + Vite 8 (ESM, `"type": "module"`).
- **Backend**: Node.js 22 + Express + TypeScript; **PostgreSQL 16**.
- **Repo git**: monorepo en la **raíz** (`Backend/`, `DB/`, `Frontend/` hermanos).
- **Idioma**: español (Colombia), acentos correctos. `index.html` declara `lang="es"`.
- **Diseño**: **`diseño.md`** (raíz) es la **norma obligatoria** para landings, `/nosotros` y blog. `agents.md` también lo exige.
- **Contenido aprobado**: `SERVICE_CONTENT` (5 landings vigentes según el portafolio), la sección de 10 clientes y los 5 artículos de `DB/seeds/blog/` están aprobados y aplicados. `borradores/` es el registro de lo aprobado. Misión/Visión vienen del portafolio (2026-11-24); los teléfonos del PDF **no** se adoptaron.
- **Empresa: Serfletar S.A.S.** (nombre histórico; los textos del sitio siguen usando «Serfletar»). **Dominio canónico: `sfttransportes.com`** por decisión de gerencia (2026-12-11), para posicionar SFT. `serfletar.com` y los `www` redirigen 301 a `https://sfttransportes.com{uri}`; el correo sale por `no-reply@sfttransportes.com`. No cambiar nombres visibles ni JSON-LD a SFT sin decisión expresa del cliente.
- **Estado**: F1, F4, compose, **F2, F3, F5, F6 (público + `/admin/blog`) y F7 (denuncias + `/admin/denuncias`)** implementados; **producción desplegada** en el VPS (Docker Compose + Caddy) con Resend/Turnstile activos y contacto E2E verificado (2026-12-04). **F8 casi cerrado** (backups programados, B5, jurídica y prerender pendientes). `npm run lint` y `npm run build` pasan y `npm audit` completo está en 0. Ver `PROGRESO.md` y `agents.md`. Plan canónico único en `C:\Users\Usuario\.opencode\plan\plan.md`.

> ✅ **Deuda ortográfica resuelta en F8**: los textos de `Hero`, `Header`, `Services`, `WhyChooseUs` y `About` se corrigieron y se centralizaron en `siteData.ts` (`HERO`, `HEADER`, `SERVICES_SECTION`, `WHY_SECTION` y `ABOUT`). Todo texto visible nuevo debe vivir en `siteData.ts`, con acentos correctos.

## Comandos

Frontend, **desde `Frontend/`**:

```bash
npm ci
npm run dev       # servidor de desarrollo
npm run build     # tsc -b && vite build -> dist/
npm run lint      # eslint . (flat config, ignora dist/)
npm run preview
```

Backend, **desde `Backend/`**: `npm ci`, `npm run build`, `npm test`, `npm run dev`, `npm run migrate`, `npm run create:admin`, `npm run seed:blog`, `npm run retention:denuncias`.

Siempre `npm run lint` + `npm run build` tras tocar el frontend y `npm run build` + `npm test` tras tocar el backend.

### Docker / despliegue

Dos compose en la raíz, siempre con `-f`:

```bash
docker compose -f docker-compose.dev.yml up --build -d --wait
docker compose -f docker-compose.prod.yml up --build -d --wait
```

**Producción corre en el VPS** (`179.197.85.143`, `/var/www/serfletar`): Caddy hace `reverse_proxy` a `127.0.0.1:8086`, donde publica nginx. El frontend se compila **dentro de la imagen**; nunca ejecutar `npm run build` en el host ni recargar Caddy para desplegar. Actualización: `git fetch origin` + `git reset --hard origin/main` + `docker compose -f docker-compose.prod.yml up -d --build --wait` (ver `server.md` §5).

| | dev | prod |
|---|---|---|
| Frontend | Vite `:5173` | nginx `dist/` en `127.0.0.1:8086` (Caddy delante) |
| API | `tsx watch` `:3000` | `node dist/server.js` (interno) |
| Postgres | `:5432` publicado | solo red interna |
| Volumen | `pgdata_dev` | `pgdata` |
| Env | `.env` / `development` | `.env.prod` / `production` (en el VPS, `600`) |

En dev `VITE_API_PROXY=http://api:3000` proxía `/api` y `/sitemap.xml`; fuera de Docker `vite.config.ts` usa `http://localhost:3000`. Bind mounts con volúmenes anónimos para `/app/node_modules` y `CHOKIDAR_USEPOLLING=true` (Windows).

> ⚠️ **Volumen anónimo de `node_modules`**: si aparece `Failed to resolve import "dompurify"` (o `marked`, `react`, etc.) en Vite dentro del contenedor, el volumen está desactualizado aunque la imagen tenga el paquete. Renovarlo con `docker compose -f docker-compose.dev.yml up -d --force-recreate --renew-anon-volumes --wait`. Aplica igual que en el backend tras cambiar dependencias.

`.env.example` es la plantilla tracked; `.env`/`.env.prod` están gitignorados. **En producción ya está desplegado y con las claves puestas** (Resend/Turnstile, 2026-12-04); en local `.env` sigue sin claves externas (modo degradado). Los scripts `DB/backup/*.sh` aceptan `COMPOSE_FILE`.

## Estructura

- `src/main.tsx` — `createRoot` + `StrictMode`; importa `index.css`.
- `src/App.tsx` — `BrowserRouter` + `Routes` + `ScrollManager`. Rutas: `/`, `/nosotros`, `/servicios/:slug`, `/blog`, `/blog/:slug`, `/denuncias`, `/legal/:slug`, `/admin/login`, `/admin/blog`, `/admin/denuncias`, `*`.
- `src/pages/Home.tsx` — `Header → main(Hero, Services, WhyChooseUs, Clients, Coverage, Cta, Contact) → Footer`. Sin `About` ni `Tracking`.
- `src/components/Header/Header.tsx` — `useLocation()` + `DARK_HERO_PATHS` deciden si el navbar arranca **transparente** (solo `/`) o **sólido** (resto); prop opcional `solid` para que `BlogPost` recupere el transparente con portada. El estado sólido reutiliza `.header--scrolled` (fondo blanco, enlaces y burger oscuros). El scroll siempre fuerza sólido.
- `src/components/Clients/Clients.tsx` — sección de los 10 clientes del portafolio, con logos WebP en `public/images/clientes/`, `alt` y `loading="lazy"`. Datos en `CLIENTS` / `CLIENTS_SECTION`.
- `src/pages/Nosotros.tsx` — reutiliza `About` + `Cta`, `useSeo`, JSON-LD `Organization`.
- `src/pages/ServiceLanding.tsx` — 9 rutas reales: `SERVICE_CONTENT`, `useSeo` por ruta, `Service` + `BreadcrumbList`, otros servicios, `Cta`, `Contact`. Hero con imagen opcional (`SERVICE_CONTENT[slug].image`) a sangre, como fondo de toda la sección, con overlay y `Header` transparente (patrón `solid={!content.image}`); sin `image`, solo texto y `Header` sólido. Slug inválido → «Servicio no encontrado» con `noindex`.
- `src/pages/LegalDocument.tsx` — `/legal/:slug`: `Header`/`Footer`, `useSeo` y JSON-LD `WebPage` + `BreadcrumbList`. Muestra los 3 documentos legales (`LEGAL_DOCUMENTS` en `siteData.ts`) con resumen, metadatos (código/versión/fecha), visor de PDF embebido (`<object>`), descarga y apertura en pestaña nueva. Los PDF están en `public/legal/`. Slug inválido → «Documento no encontrado» con `noindex`.
- `src/pages/BlogIndex.tsx` / `BlogPost.tsx` — diseño editorial de revista: *masthead* compacto (H1 + subtítulo + buscador/orden/filtros), grid uniforme de 3 columnas sin artículo destacado (2026-12-11), hero de portada (o variante tipográfica sin imagen), rail lateral, capitular, figuras con pie, citas y relacionados. Consumen `GET /api/blog*`, `useSeo` y `BlogPosting` con imagen absoluta. El índice filtra por los 5 servicios (`BLOG_THEMES` en `siteData.ts`, frontmatter `servicio`), busca sin tildes y ordena; el estado vive en la URL (`?tema=&q=&orden=`) y el canonical sigue siendo `/blog`. Helpers en `src/lib/blog.ts`.
- `src/components/BlogCard/BlogCard.tsx` — tarjeta compartida por el índice y los relacionados, con portada opcional.
- `src/lib/markdown.ts` — `renderMarkdown()` y `stripFrontmatter()`; renderer de `Marked` que produce `<figure>/<figcaption>` y `DOMPurify` con allowlist de `src` (`/media/<clave>`) y sin `srcset`. Reusado por `BlogPost.tsx` y la vista previa de `AdminBlog.tsx`.
- `src/pages/` — además `AdminBlog`, `AdminDenuncias` y `AdminLogin` (funcionales), `NotFound` y `PlaceholderPage`. `Denuncias` ya es la página real. Estilos compartidos en `pages.css`.
- `src/lib/api.ts` — `submitContact`, `getPublicConfig`, `getBlogPosts`, `getBlogPost`, `submitReport`, `getReportStatus`, funciones admin del blog y de denuncias (`getAdminSession`, `adminLogout`, `getAdminPosts`, `createAdminPost`, `updateAdminPost`, `deleteAdminPost`, `getAdminReports`, `updateAdminReportEstado`, `anonymizeAdminReport`, `adminAttachmentUrl`, `getAdminContacts`) y de medios (`listAdminMedia`, `uploadAdminMedia`, `deleteAdminMedia`) **aisladas**; cambiar endpoint/proveedor no toca componentes. `ApiError` conserva el `status` para redirigir al login en un `401` o mostrar «no encontrado» en un `404`.
- `src/lib/turnstile.ts` — hook `useTurnstile()` compartido por `Contact.tsx` y `Denuncias.tsx` (site key por `GET /api/config`, script explícito y lectura del token).
- `src/lib/anchors.ts` — `homeAnchor()`: `#x` → `/#x`, deja intactas las rutas absolutas.
- `src/lib/seo.ts` — `useSeo()` y `organizationJsonLd` (con `email`, sin teléfono). El `<script id="seo-jsonld">` de `index.html` se actualiza por ruta.
- `src/index.css` — **solo** `@import './styles/global.css';`.
- `src/data/siteData.ts` — fuente de contenido: `COMPANY` (sin `phone`), `NAV_LINKS`, `HERO`, `HEADER`, `SERVICES` (5 vigentes), `SERVICES_SECTION`, **`SERVICE_CONTENT`** (5 textos del portafolio), `WHY_CHOOSE_US`, `WHY_SECTION`, cobertura, `ABOUT` (misión y visión del portafolio), `CTA`, `SERVICE_LANDING`, `NOSOTROS`, `CONTACT`, **`DENUNCIAS`** (aviso aprobado y etiquetas), `BLOG`, `FOOTER`, `CLIENTS_SECTION`, `CLIENTS` (10 logos) y `DARK_HERO_PATHS` (rutas con hero oscuro). Cifras confirmadas.
- `src/components/<Sección>/` — 9 secciones con su `.tsx` y `.css` (sin `Tracking/`). **`Contact/Contact.tsx` es funcional**: estados, consentimiento, honeypot, Turnstile, `aria-live`.
- `src/styles/variables.css` — tokens (`#EF7B21`, Inter, espaciado, sombras, radios, breakpoint 768px).
- `src/styles/global.css` — Inter, reset, utilidades (`.container`, `.btn*`, `.section-*`).
- `public/images/` — `logo1.svg` (Serfletar), `logo2.svg` (SFT), `transporte-carga-terrestre-colombia.webp` (Hero del home) y las 5 imágenes de landing: `servicio-carga-masiva.webp`, `distribucion-corporativa.webp`, `desembalaje-contenedores-itr.webp`, `servicios-integrales-carga.webp` y `vehiculo-con-conductor.webp`.
- `public/robots.txt` — bloquea `/api/` y `/admin/`; **sitemap dinámico** vía Express (12 rutas fijas + N artículos publicados; **17 URLs en producción**). Canonical `https://sfttransportes.com/` (URL única en `COMPANY.siteUrl`, exportada como `SITE_URL` en `src/lib/seo.ts`).
- `index.html` — meta de fallback, canonical, JSON-LD `Organization` con `email` y sin teléfono.
- Favicon (2026-12-11): «S» blanca de `logo1.svg` sobre cuadrado naranja `#EF7B21`. Archivos en `public/`: `favicon.svg`, `favicon.ico` (16/32/48), `apple-touch-icon.png` (180, sin transparencia), `icon-192.png`, `icon-512.png` y `site.webmanifest`. Si cambia el logo, regenerarlos desde el mismo trazado.
- `eslint.config.js` — flat config, `globalIgnores(['dist'])`.
- `tsconfig.json` — referencias a `tsconfig.app.json` / `tsconfig.node.json`; `noUnusedLocals`, `verbatimModuleSyntax`, `erasableSyntaxOnly`, `jsx: react-jsx` → usar `import type` / `type`.
- `skills-lock.json` / `.agents/skills/` — 10 skills locales; consultar antes de cambios de UI/SEO.
- `nginx.conf` — `try_files`, `proxy_pass /api/`, `/media/` y `/sitemap.xml`, headers, gzip. `vite.config.ts` proxía también `/media` en dev.
- Dependencias de contenido: `marked`, `dompurify`.

## Backend, DB y blog

- Express + TS por capas, Zod en fronteras, `pino`, `helmet`, `cors`, `cookie-parser`, error handler centralizado.
- **Auth compartida**: `admin_users` + JWT en cookie `httpOnly` `admin_token`, `requireAdmin`, `POST /api/admin/login`.
- Endpoints: `GET /api/health`, `GET /api/config` (site key pública de Turnstile), `POST /api/contactos`, `POST /api/denuncias`, `GET /api/denuncias/:radicado`, `GET /api/blog`, `GET /api/blog/:slug`, `GET /media/:key` (público, caché inmutable), `GET /sitemap.xml` (**12 rutas fijas + N artículos publicados**), `POST /api/admin/login`, `GET /api/admin/session`, `POST /api/admin/logout`, `GET/POST/PUT/DELETE /api/admin/posts`, `GET/POST/DELETE /api/admin/media`, `GET /api/admin/denuncias`, `PATCH /api/admin/denuncias/:id/estado`, `POST /api/admin/denuncias/:id/anonimizar`, `GET /api/admin/denuncias/:id/adjuntos/:key` y `GET /api/admin/contactos` (todos `/api/admin/*` protegidos con `requireAdmin`). Tests backend **38/38**.
- `POST /api/contactos`: Zod, rate-limit, honeypot, Turnstile, `ip_hash`, consentimiento con timestamp y correo por **Resend** (un solo remitente `no-reply@sfttransportes.com`; `CONTACT_TO_EMAIL=comercial@serfletar.com`, `REPORT_TO_EMAIL=victor.vasquez@serfletar.com`). Sin claves, en dev omite con warning y en prod **falla cerrado**.
- `DB/` solo SQL: `001_init.sql`, `002_denuncias.sql`, `003_blog_media.sql`, `DB/seeds/blog/*.md` (**5 artículos aprobados**), backups. Datos en vivo en volúmenes Docker (`pgdata*`, `denuncia_adjuntos*`, `blog_media*`). `posts` tiene `image` e `image_alt`; `blog_media` es la biblioteca global de imágenes.
- `npm run seed:blog` excluye `README.md` y es idempotente.
- ⚠️ `denuncia_eventos.denuncia_id` tiene `ON DELETE RESTRICT` → retención por anonimización. Ver `borradores/aviso-confidencialidad.md`.

## Convenciones

- **No agregar comentarios** al código salvo que se pida.
- Componentes funcionales con **default export**. Ojo: `CTA/CTA.tsx` exporta `Cta`.
- Nombres de código en inglés; texto visible en español.
- CSS BEM-ish + utilidades globales; cada `.tsx` importa su `.css`.
- Usar tokens de `variables.css`, no colores hardcodeados.
- Iconos SVG inline; en `Services.tsx` el `Record` `icons` va por `service.icon`.
- Enlaces externos con `target="_blank" rel="noopener noreferrer"`.
- `FOOTER.copyright` usa `new Date().getFullYear()`.

### Anclas de navegación

`NAV_LINKS` y `FOOTER.quickLinks` tienen anclas (`#inicio`, `#servicios`, `#contacto`), `/nosotros` y `/blog`. **Nunca `<a href="#...">`**: usar `<Link to={homeAnchor(href)}>`. Anclas definidas: `#inicio`, `#servicios`, `#por-que`, `#contacto`. **Coverage y CTA no tienen `id`**; créalo antes de enlazarlas. Ya no existen `#nosotros` ni `#seguimiento`.

### Router y SEO por ruta

- Todo enlace interno con `<Link>`.
- El **404 (`NotFound.tsx`)** también monta `Header` y `Footer` (layout compartido) y lleva `noindex`. Los paneles `/admin/*` son la excepción: sin Header/Footer.
- Cada página llama `useSeo()` con `title`, `description`, `path` y opcionalmente `image`, `type`, `noindex`, `jsonLd`. Admin y 404 → `noindex`.
- JSON-LD: `Organization` (home/nosotros), `Service` + `BreadcrumbList` (landings), `BlogPosting` (posts).
- `index.html` mantiene meta de fallback; prerender se evalúa en F8.
- `FOOTER.servicesLinks` son `{label, href}` con las 9 rutas; `SERVICES[].slug` es la fuente. Los 4 enlaces de `FOOTER.legal` son internos: `/legal/sarlaft`, `/legal/codigo-de-etica`, `/legal/politica-de-tratamiento-de-datos` y `/denuncias`.
- `nginx.conf` con `try_files` permite recargar rutas profundas sin 404.

### Rotación de logo (Serfletar / SFT)

`Header.tsx` alterna `logo1.svg` (Serfletar) y `logo2.svg` (SFT) cada **3000 ms** con flip 3D para dar visibilidad a SFT junto a Serfletar; solo rota el header.

- `.header__logo-flip` tiene ancho fijo **230px** para que el header no salte.
- `logo2.svg` es gris `#605C5B` y necesita el *pill* blanco de `.header__logo-img--new`. No usarlo sin ese respaldo sobre fondos oscuros.
- `PREFERS_REDUCED_MOTION` detiene el intervalo; cleanup por `StrictMode`.
- Accesibilidad: `aria-label` en el `<a>`, `alt=""` + `aria-hidden="true"` en ambas caras.
- Serfletar sigue siendo la marca principal: no migrar Footer, About ni JSON-LD a SFT sin decisión expresa del cliente.

### Mapa de cobertura

`Coverage.tsx`: silueta real de Colombia (100 vértices) + 12 puntos, `viewBox="0 0 200 280"`. `COVERAGE_MAP_POINTS` con lat/lon reales, `hub: true` solo en Medellín; `COVERAGE_CITIES` tiene 13 chips e incluye `'Otra ciudad'` sin punto. `COLOMBIA_OUTLINE` y `project()` comparten proyección equirectangular (`MAP_BOUNDS`, `MAP_SCALE`, `MAP_OFFSET_X/Y`). SVG con `aria-hidden="true"`; pulso con `@keyframes coverage-pulse` y `prefers-reduced-motion`.

## Contenido y datos del cliente

- **Confirmados**: `comercial@serfletar.com`, `+57 301 385 06 85`, `Carrera 46 #32-90, Medellín`, 5 servicios vigentes, +15 años. Dominio canónico `https://sfttransportes.com` (decisión de gerencia 2026-12-11); `serfletar.com` redirige 301. **Sin `COMPANY.phone`** (los teléfonos del portafolio **no** se adoptaron).
- **Cifras confirmadas**: `+15 años`, `+100 vehículos`, `100% territorio`, `24/7`.
- Correo de denuncias: `victor.vasquez@serfletar.com` (Víctor Vásquez, coordinador administrativo).
- **No inventar datos**: los borradores ya están aprobados y aplicados; no añadir clientes, certificaciones ni cifras nuevas.

### Estado actual / pendientes

- **Todas las páginas son reales**; `PlaceholderPage` solo queda para el 404 y usos futuros.
- **Claves externas configuradas en producción** (2026-12-04): `RESEND_API_KEY`, `TURNSTILE_SITE_KEY` y `TURNSTILE_SECRET_KEY` reales en el `.env.prod` del VPS, dominio `sfttransportes.com` verificado en Resend (SPF/DKIM/DMARC) y contacto E2E verificado. En local siguen vacías (dev omite envío/verificación con warning). Pendiente confirmar que M365 de `serfletar.com` entrega `no-reply@sfttransportes.com`.
- **Revisión final de jurídica** del aviso de confidencialidad antes de activar el canal en producción.
- **B5 pendiente (cliente)**: aportar imágenes reales WebP sin metadatos, `alt` y pies de foto, y re-subir los 5 artículos con portada desde `/admin/blog`. Hoy el diseño degrada a hero/tarjetas tipográficos; **no usar placeholders**.
- **Redes sociales**: 4 enlaces `href="#"`, pendientes.
- **Satrack**: fuera del alcance actual.
- **Auditoría SEO/a11y (F8)**: `useSeo()` ya elimina un `og:image` obsoleto al navegar a una página sin imagen. **Pendiente de decisión**: prerender (el `<title>` es estático hasta que corre JS), `lastmod` en el sitemap, `LocalBusiness` y Analytics/GSC. **Pendiente de cliente/diseño**: contraste AA del texto blanco sobre `--color-primary` (#EF7B21, ≈2,8:1), los 4 enlaces `href="#"` del footer y la mención a «Tecnología de rastreo / Seguimiento satelital» frente a Satrack retirado del alcance. No `loading="lazy"` en el hero (LCP).
