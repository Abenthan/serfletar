# AGENTS.md — Guía del proyecto

## Proyecto

Sitio corporativo multipágina de **Serfletar S.A.S.** (transporte de carga terrestre y logística, Colombia, B2B). Rediseño del WordPress actual (`serfletar.com`). La home es la landing de una sola página; el resto de rutas se añaden por fases.

- **Frontend**: React 19 + TypeScript 6 + Vite 8 (ESM, `"type": "module"`).
- **Backend**: Node.js 22 + Express + TypeScript; **PostgreSQL 16**.
- **Repo git**: monorepo en la **raíz** (`Backend/`, `DB/`, `Frontend/` hermanos).
- **Idioma**: español (Colombia), acentos correctos. `index.html` declara `lang="es"`.
- **Diseño**: **`diseño.md`** (raíz) es la **norma obligatoria** para landings, `/nosotros` y blog. `agents.md` también lo exige.
- **Contenido aprobado**: `SERVICE_CONTENT` (9 landings) y los 5 artículos de `DB/seeds/blog/` están aprobados y aplicados. `borradores/` es solo el registro de lo aprobado.
- **Rebranding**: `serfletar.com` y `sfttransportes.com` son la misma empresa; Serfletar → **SFT**. Explica el flip del logo y el dominio de envío.
- **Estado**: F1, F4, compose, **F2, F3, F5 y F6 (público + `/admin/blog`)** implementados. `npm run lint` y `npm run build` pasan. Ver `PROGRESO.md` y `agents.md`. Plan canónico único en `C:\Users\Usuario\.opencode\plan\plan.md`.

> ⚠️ **Deuda ortográfica**: `siteData.ts` y `Contact.tsx` están corregidos, pero quedan textos sin acentos en `Hero.tsx` (`Logistica`), `About.tsx` (`Logistica`), `Header.tsx` (`Menu de navegacion`), `WhyChooseUs`, `Coverage`, `Services`, `CTA` y `Footer`. Al editar un componente, corrígelos y muévelos a `siteData.ts`.

## Comandos

Frontend, **desde `Frontend/`**:

```bash
npm ci
npm run dev       # servidor de desarrollo
npm run build     # tsc -b && vite build -> dist/
npm run lint      # eslint . (flat config, ignora dist/)
npm run preview
```

Backend, **desde `Backend/`**: `npm ci`, `npm run build`, `npm test`, `npm run dev`, `npm run migrate`, `npm run create:admin`, `npm run seed:blog`.

Siempre `npm run lint` + `npm run build` tras tocar el frontend y `npm run build` + `npm test` tras tocar el backend.

### Docker / despliegue

Dos compose en la raíz, siempre con `-f`:

```bash
docker compose -f docker-compose.dev.yml up --build -d --wait
docker compose -f docker-compose.prod.yml up --build -d
```

| | dev | prod |
|---|---|---|
| Frontend | Vite `:5173` | nginx `dist/` `:8086` |
| API | `tsx watch` `:3000` | `node dist/server.js` (interno) |
| Postgres | `:5432` publicado | solo red interna |
| Volumen | `pgdata_dev` | `pgdata` |
| Env | `.env` / `development` | `.env.prod` / `production` |

En dev `VITE_API_PROXY=http://api:3000` proxía `/api` y `/sitemap.xml`; fuera de Docker `vite.config.ts` usa `http://localhost:3000`. Bind mounts con volúmenes anónimos para `/app/node_modules` y `CHOKIDAR_USEPOLLING=true` (Windows).

`.env.example` es la plantilla tracked; `.env`/`.env.prod` están gitignorados. **Sustituir todos los `CHANGE_ME` de `.env.prod` y servir HTTPS antes de desplegar**; añadir además `RESEND_API_KEY` y las claves de Turnstile. Los scripts `DB/backup/*.sh` aceptan `COMPOSE_FILE`.

## Estructura

- `src/main.tsx` — `createRoot` + `StrictMode`; importa `index.css`.
- `src/App.tsx` — `BrowserRouter` + `Routes` + `ScrollManager`. Rutas: `/`, `/nosotros`, `/servicios/:slug`, `/blog`, `/blog/:slug`, `/denuncias`, `/admin/login`, `/admin/blog`, `*`.
- `src/pages/Home.tsx` — `Header → main(Hero, Services, WhyChooseUs, Coverage, Cta, Contact) → Footer`. Sin `About` ni `Tracking`.
- `src/pages/Nosotros.tsx` — reutiliza `About` + `Cta`, `useSeo`, JSON-LD `Organization`.
- `src/pages/ServiceLanding.tsx` — 9 rutas reales: `SERVICE_CONTENT`, `useSeo` por ruta, `Service` + `BreadcrumbList`, otros servicios, `Cta`, `Contact`. Slug inválido → «Servicio no encontrado» con `noindex`.
- `src/pages/BlogIndex.tsx` / `BlogPost.tsx` — consumen `GET /api/blog*`; tarjetas, `BlogPosting`, Markdown con **`marked` + `DOMPurify`** (sanitizado).
- `src/pages/` — además `AdminBlog` y `AdminLogin` (funcionales), `NotFound`, `PlaceholderPage` y el **stub** `Denuncias`. Estilos compartidos en `pages.css`.
- `src/lib/api.ts` — `submitContact`, `getPublicConfig`, `getBlogPosts`, `getBlogPost` y las funciones admin (`getAdminSession`, `adminLogout`, `getAdminPosts`, `createAdminPost`, `updateAdminPost`, `deleteAdminPost`) **aisladas**; cambiar endpoint/proveedor no toca componentes. `ApiError` conserva el `status` para redirigir al login en un `401`.
- `src/lib/anchors.ts` — `homeAnchor()`: `#x` → `/#x`, deja intactas las rutas absolutas.
- `src/lib/seo.ts` — `useSeo()` y `organizationJsonLd` (con `email`, sin teléfono). El `<script id="seo-jsonld">` de `index.html` se actualiza por ruta.
- `src/index.css` — **solo** `@import './styles/global.css';`.
- `src/data/siteData.ts` — fuente de contenido: `COMPANY` (sin `phone`), `NAV_LINKS`, `SERVICES`, **`SERVICE_CONTENT`** (9 textos aprobados), `WHY_CHOOSE_US`, cobertura, `ABOUT`, `CTA`, `SERVICE_LANDING`, `NOSOTROS`, `CONTACT`, `BLOG`, `FOOTER`. Cifras confirmadas.
- `src/components/<Sección>/` — 9 secciones con su `.tsx` y `.css` (sin `Tracking/`). **`Contact/Contact.tsx` es funcional**: estados, consentimiento, honeypot, Turnstile, `aria-live`.
- `src/styles/variables.css` — tokens (`#EF7B21`, Inter, espaciado, sombras, radios, breakpoint 768px).
- `src/styles/global.css` — Inter, reset, utilidades (`.container`, `.btn*`, `.section-*`).
- `public/images/` — `logo1.svg` (Serfletar), `logo2.svg` (SFT), `transporte-carga-terrestre-colombia.webp` (Hero).
- `public/robots.txt` — bloquea `/api/` y `/admin/`; **sitemap dinámico** vía Express (17 URLs). Dominio canónico `https://serfletar.com/`.
- `index.html` — meta de fallback, canonical, JSON-LD `Organization` con `email` y sin teléfono.
- `eslint.config.js` — flat config, `globalIgnores(['dist'])`.
- `tsconfig.json` — referencias a `tsconfig.app.json` / `tsconfig.node.json`; `noUnusedLocals`, `verbatimModuleSyntax`, `erasableSyntaxOnly`, `jsx: react-jsx` → usar `import type` / `type`.
- `skills-lock.json` / `.agents/skills/` — 10 skills locales; consultar antes de cambios de UI/SEO.
- `nginx.conf` — `try_files`, `proxy_pass /api/` y `/sitemap.xml`, headers, gzip.
- Dependencias de contenido: `marked`, `dompurify`.

## Backend, DB y blog

- Express + TS por capas, Zod en fronteras, `pino`, `helmet`, `cors`, `cookie-parser`, error handler centralizado.
- **Auth compartida**: `admin_users` + JWT en cookie `httpOnly` `admin_token`, `requireAdmin`, `POST /api/admin/login`.
- Endpoints: `GET /api/health`, `GET /api/config` (site key pública de Turnstile), `POST /api/contactos`, `GET /api/blog`, `GET /api/blog/:slug`, `GET /sitemap.xml` (17 URLs), `POST /api/admin/login`, `GET /api/admin/session`, `POST /api/admin/logout` y `GET/POST/PUT/DELETE /api/admin/posts` (protegidos con `requireAdmin`). **Pendientes**: `/api/denuncias` y resto de `/api/admin/*` (F7).
- `POST /api/contactos`: Zod, rate-limit, honeypot, Turnstile, `ip_hash`, consentimiento con timestamp y correo por **Resend** (un solo remitente `no-reply@sfttransportes.com`; `CONTACT_TO_EMAIL=comercial@serfletar.com`, `REPORT_TO_EMAIL=victor.vasquez@serfletar.com`). Sin claves, en dev omite con warning y en prod **falla cerrado**.
- `DB/` solo SQL: `001_init.sql`, `DB/seeds/blog/*.md` (**5 artículos publicados**), backups. Datos en vivo en volúmenes Docker.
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
- Cada página llama `useSeo()` con `title`, `description`, `path` y opcionalmente `image`, `type`, `noindex`, `jsonLd`. Admin y 404 → `noindex`.
- JSON-LD: `Organization` (home/nosotros), `Service` + `BreadcrumbList` (landings), `BlogPosting` (posts).
- `index.html` mantiene meta de fallback; prerender se evalúa en F8.
- `FOOTER.servicesLinks` son `{label, href}` con las 9 rutas; `SERVICES[].slug` es la fuente. `FOOTER.legal[3]` (`/denuncias`) es interno.
- `nginx.conf` con `try_files` permite recargar rutas profundas sin 404.

### Rotación temporal de logo (rebranding a SFT)

`Header.tsx` alterna `logo1.svg` (Serfletar) y `logo2.svg` (SFT) cada **3000 ms** con flip 3D. Estado **transitorio**; solo rota el header.

- `.header__logo-flip` tiene ancho fijo **230px** para que el header no salte.
- `logo2.svg` es gris `#605C5B` y necesita el *pill* blanco de `.header__logo-img--new`. No usarlo sin ese respaldo sobre fondos oscuros.
- `PREFERS_REDUCED_MOTION` detiene el intervalo; cleanup por `StrictMode`.
- Accesibilidad: `aria-label` en el `<a>`, `alt=""` + `aria-hidden="true"` en ambas caras.
- **Para cerrar el rebranding**: fijar `showNewLogo = true`, quitar el `setInterval`, migrar Footer y About y revisar nombres/JSON-LD/`MAIL_FROM`.

### Mapa de cobertura

`Coverage.tsx`: silueta real de Colombia (100 vértices) + 12 puntos, `viewBox="0 0 200 280"`. `COVERAGE_MAP_POINTS` con lat/lon reales, `hub: true` solo en Medellín; `COVERAGE_CITIES` tiene 13 chips e incluye `'Otra ciudad'` sin punto. `COLOMBIA_OUTLINE` y `project()` comparten proyección equirectangular (`MAP_BOUNDS`, `MAP_SCALE`, `MAP_OFFSET_X/Y`). SVG con `aria-hidden="true"`; pulso con `@keyframes coverage-pulse` y `prefers-reduced-motion`.

## Contenido y datos del cliente

- **Confirmados**: `comercial@serfletar.com`, `+57 301 385 06 85`, `Carrera 46 #32-90, Medellín`, dominio `https://serfletar.com`, 9 servicios, +15 años. **Sin `COMPANY.phone`**.
- **Cifras confirmadas**: `+15 años`, `+100 vehículos`, `100% territorio`, `24/7`.
- Correo de denuncias: `victor.vasquez@serfletar.com` (Víctor Vásquez, coordinador administrativo).
- **No inventar datos**: los borradores ya están aprobados y aplicados; no añadir clientes, certificaciones ni cifras nuevas.

### Estado actual / pendientes

- **Stubs**: `Denuncias` usa `PlaceholderPage`. `Nosotros`, `ServiceLanding`, `BlogIndex`, `BlogPost`, `AdminLogin` y `AdminBlog` son reales.
- **Claves externas pendientes**: `RESEND_API_KEY`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` y verificación DNS de `sfttransportes.com` (SPF/DKIM/DMARC). Sin ellas, dev omite envío/verificación con warning; **prod falla cerrado**.
- **F7 denuncias** sin implementar.
- **Redes sociales**: 4 enlaces `href="#"`, pendientes.
- **Satrack**: fuera del alcance actual.
- **Deuda ortográfica** residual; corregir al tocar cada componente.
- **Limpieza opcional**: `src/assets/*` y `public/icons.svg` sin usar.
- **SEO pendiente (opcional)**: Analytics/GSC, `LocalBusiness`, `lastmod` del sitemap. No `loading="lazy"` en el hero (LCP).
