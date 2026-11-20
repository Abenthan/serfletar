# AGENTS.md — Guía del proyecto

## Proyecto

Sitio corporativo multipágina para **Serfletar S.A.S.** (transporte de carga terrestre y logística en Colombia). Rediseño del sitio WordPress actual (`serfletar.com`). Audiencia B2B. La home es la landing de una sola página; el resto de rutas (`/nosotros`, 9 landings de servicio, blog, denuncias, admin) se añaden por fases.

- **Frontend**: React 19 + TypeScript 6 + Vite 8 (ESM, `"type": "module"`).
- **Backend**: Node.js 22 + Express + TypeScript; **PostgreSQL 16**.
- **Repo git**: **monorepo en la raíz** del workspace (`Backend/`, `DB/` y `Frontend/` son hermanos). El `.git` se movió desde `Frontend/` conservando el historial.
- **Idioma**: español (Colombia). `index.html` declara `lang="es"` y todo el texto visible debe llevar acentos y ortografía correcta.
- **Diseño**: **`diseño.md`** (raíz del repo) es la **norma obligatoria** para landings de servicio, `/nosotros` y el blog: navbar y footer compartidos, tokens de `variables.css`, estructura y `useSeo()` por ruta. `agents.md` también lo exige.
- **Contenido propuesto**: **`borradores/`** (raíz) tiene 9 landings, 5 artículos y el aviso de confidencialidad como **propuestas pendientes de aprobación**. No son datos reales publicados; ver `borradores/README.md` antes de usarlos.
- **Estado**: F1 (smoke test en Docker dev + prod), compose dev/prod, F4 (router SPA) y los ajustes de diseño del 2026-11-20 implementados. **F0 desbloqueado** el 2026-11-20. `npm run lint` y `npm run build` pasan sin errores. Ver `PROGRESO.md` y `agents.md`. Plan canónico único en `C:\Users\Usuario\.opencode\plan\plan.md`.

> ⚠️ **Deuda ortográfica conocida**: `siteData.ts` está corregido y `Contact.tsx` ya usa `Correo electrónico` / `Ubicación`, pero quedan textos hardcodeados **sin acentos** en otros componentes (`Hero.tsx`: `Logistica`, `About.tsx`: `Logistica`, `Header.tsx`: `Menu de navegacion`, `WhyChooseUs`, `Coverage`, `Services`, `CTA` y `Footer`). Al editar un componente, corrígelos y muévelos a `siteData.ts`.

## Comandos

Frontend, **desde `Frontend/`**:

```bash
npm ci            # instalar dependencias (package-lock.json)
npm run dev       # servidor de desarrollo
npm run build     # tsc -b && vite build  ->  dist/
npm run lint      # eslint . (flat config, ignora dist/)
npm run preview   # previsualizar el build
```

Backend, **desde `Backend/`**:

```bash
npm ci
npm run dev           # tsx watch src/server.ts
npm run build         # tsc -> dist/
npm run migrate       # aplica DB/migrations/*.sql
npm run create:admin  # crea/actualiza el admin desde .env
npm run seed:blog     # importa DB/seeds/blog/*.md a posts
npm test
```

Siempre ejecutar `npm run lint` y `npm run build` tras tocar el frontend, y `npm run build` + `npm test` tras tocar el backend.

### Docker / despliegue

Hay **dos compose independientes** en la raíz del workspace; se ejecutan desde ahí y siempre con `-f`:

```bash
docker compose -f docker-compose.dev.yml up --build -d --wait   # desarrollo
docker compose -f docker-compose.prod.yml up --build -d         # produccion
```

| | `docker-compose.dev.yml` | `docker-compose.prod.yml` |
|---|---|---|
| Proyecto | `serfletar-dev` | `serfletar-prod` |
| Frontend | Vite dev server `:5173` (`Dockerfile.dev` + bind mount) | nginx sirviendo `dist/` en `:8086` |
| API | `tsx watch` `:3000` (`Dockerfile.dev` + bind mount) | `node dist/server.js` `:3000` (interno) |
| Postgres | `:5432` publicado para herramientas locales | solo red interna |
| Volumen BD | `pgdata_dev` | `pgdata` |
| Restart | no | `unless-stopped` |
| Env | `.env` | `.env.prod` |
| `NODE_ENV` | `development` | `production` |

En desarrollo, `VITE_API_PROXY=http://api:3000` hace que Vite proxie `/api` y `/sitemap.xml` al contenedor de la API; fuera de Docker, `vite.config.ts` usa `http://localhost:3000`. Los bind mounts usan volúmenes anónimos para `/app/node_modules` y `CHOKIDAR_USEPOLLING=true` (necesario con mounts de Windows).

`.env.example` es la plantilla (tracked); `.env` y `.env.prod` están excluidos en el `.gitignore` raíz. **Sustituir todos los `CHANGE_ME` de `.env.prod` y servir HTTPS antes de desplegar** (`COOKIE_SECURE=true`). Actualizar además `CONTACT_TO_EMAIL` / `REPORT_TO_EMAIL` en ambos `.env*`.

Los scripts `DB/backup/*.sh` aceptan `COMPOSE_FILE` (por defecto `docker-compose.prod.yml`).

## Estructura

- `src/main.tsx` — punto de entrada (`createRoot` + `StrictMode`); importa `index.css`.
- `src/App.tsx` — `<BrowserRouter>` + `<Routes>` + `ScrollManager`. Rutas: `/`, `/nosotros`, `/servicios/:slug`, `/blog`, `/blog/:slug`, `/denuncias`, `/admin/login`, `/admin/blog`, `*`.
- `src/pages/Home.tsx` — la landing: `Header` -> `<main>` con `Hero, Services, WhyChooseUs, Coverage, Cta, Contact` -> `Footer`. **Ya no incluye `About` ni `Tracking`**.
- `src/pages/Nosotros.tsx` — landing real de `/nosotros`: reutiliza `About` + `Cta`, con Header/Footer, `useSeo` y JSON-LD `Organization`.
- `src/pages/ServiceLanding.tsx` — landing real de las 9 rutas: Header/Footer, `useSeo` por ruta, JSON-LD `Service` + `BreadcrumbList`, hero, tarjetas con los otros 8 servicios, `Cta` y `Contact`. Slug inexistente → «Servicio no encontrado» con `noindex`.
- `src/pages/` — además: `AdminLogin` (funcional), `NotFound`, `PlaceholderPage` y los **stubs** de F6/F7 (`BlogIndex`, `BlogPost`, `Denuncias`, `AdminBlog`). Estilos compartidos en `pages.css` (`.page-shell`, `.page-main`, `.service-hero`, `.service-detail`).
- `src/lib/anchors.ts` — `homeAnchor()`: `#servicios` -> `/#servicios`, deja intactas las rutas absolutas (`/nosotros`).
- `src/lib/seo.ts` — `useSeo()` y `organizationJsonLd`. El `<script id="seo-jsonld">` de `index.html` se reutiliza por ruta. El JSON-LD usa `email: comercial@serfletar.com`, sin teléfono.
- `src/index.css` — **solo** `@import './styles/global.css';`. No añadir reglas aquí.
- `src/data/siteData.ts` — **fuente principal de contenido** (empresa, navegación, hero, 9 servicios, diferenciales, ciudades, about, CTA, `SERVICE_LANDING`, `NOSOTROS`, formulario, footer). `COMPANY` ya **no tiene `phone`**; `NAV_LINKS[1]` y `FOOTER.quickLinks[2]` apuntan a `/nosotros`; se eliminó `TRACKING`. Las cifras están **confirmadas por el cliente**.
- `src/components/<Sección>/` — cada sección tiene su `.tsx` y `.css` propio (**9 secciones**: Header, Hero, Services, WhyChooseUs, Coverage, About, CTA, Contact, Footer). `Tracking/` se eliminó.
- `src/styles/variables.css` — tokens (marca `#EF7B21`, Inter, espaciado, sombras, radios, breakpoint 768px).
- `src/styles/global.css` — Inter desde Google Fonts, importa `variables.css`, reset y utilidades (`.container`, `.btn*`, `.section-label/title/subtitle`).
- `src/assets/` — `hero.png`, `react.svg`, `vite.svg`: restos de la plantilla Vite, **sin usar**.
- `public/images/` — `logo1.svg` (logo viejo), `logo2.svg` (logo nuevo), `transporte-carga-terrestre-colombia.webp` (Hero). Ver *Rotación temporal de logo*.
- `public/favicon.svg`, `public/icons.svg` (sin usar).
- `public/robots.txt` — bloquea `/api/` y `/admin/`, apunta al sitemap. **`sitemap.xml` lo sirve Express** por `proxy_pass`. Dominio canónico confirmado `https://serfletar.com/`.
- `index.html` — meta SEO estáticos de fallback, canonical y JSON-LD `Organization` con `id="seo-jsonld"`. Usa `email`, **sin teléfono** ni redes.
- `eslint.config.js` — flat config con `globalIgnores(['dist'])`.
- `tsconfig.json` — referencias a `tsconfig.app.json` y `tsconfig.node.json`; activos `noUnusedLocals`, `verbatimModuleSyntax`, `erasableSyntaxOnly`, `jsx: react-jsx` → usar `import type`.
- `skills-lock.json` / `.agents/skills/` — 10 skills locales; consultar antes de cambios de UI/SEO.
- `README.md` — resumen comercial y pendientes. `dist/` y `node_modules/` ignorados.
- `nginx.conf` — `try_files` (SPA), `proxy_pass /api/` y `/sitemap.xml`, `client_max_body_size`, headers y gzip.

## Backend, DB y blog (F1)

- `Backend/` — Express + TS por capas, Zod en fronteras, `pino`, `helmet`, `cors`, `cookie-parser`, error handler centralizado. `server.ts` aplica migraciones al arrancar.
- **Auth compartida**: `admin_users` + JWT en cookie `httpOnly` (`admin_token`), `requireAdmin`, `POST /api/admin/login` con rate-limit. La reusan F6 y F7.
- `DB/` — **solo SQL**: `001_init.sql`, `seeds/blog/*.md`, scripts de backup. Datos en vivo en el volumen Docker.
- Endpoints públicos de F1: `GET /api/health`, `GET /sitemap.xml` (**11 URLs**: `/`, `/nosotros`, 9 servicios). Faltan `/api/contactos`, `/api/denuncias`, `/api/blog`, `/api/admin/posts`.
- **Blog (opción C)**: `.md` → `/admin/blog` → `gray-matter` → `posts.body_md`. Los **5 borradores** están en `borradores/blog/` y **NO** deben copiarse a `DB/seeds/blog/` sin aprobación (`seed:blog` los publicaría). Formato del frontmatter en `DB/seeds/blog/README.md`.
- `.env.example` en la raíz documenta todas las variables. El **correo transaccional sale por `sfttransportes.com`** (no confundir con `SITE_URL=https://serfletar.com`); `CONTACT_TO_EMAIL=comercial@serfletar.com` y `REPORT_TO_EMAIL=victor.vasquez@serfletar.com`.
- Plan completo en `C:\Users\Usuario\.opencode\plan\plan.md`.

## Convenciones

- **No agregar comentarios** al código salvo que se pida. Excepción: conservar el marcador `PLACEHOLDER` de `Contact.tsx`.
- Componentes funcionales con **default export** por carpeta. Ojo: `CTA/CTA.tsx` exporta `Cta`.
- Nombres de código en inglés; texto visible en español.
- CSS BEM-ish (`bloque__elemento`) + utilidades globales. Cada `.tsx` importa su propio `.css`.
- Usar los tokens de `variables.css`, no colores hardcodeados (marca `#EF7B21`). Excepciones: `global.css` con `rgba(255,255,255,...)`, `Coverage.css` con `rgba(0,0,0,0.1)`.
- Iconos SVG inline. En `Services.tsx` el `Record` `icons` está claveado por `service.icon`: al añadir un servicio hay que añadir su entrada.
- Enlaces externos siempre con `target="_blank" rel="noopener noreferrer"`.
- `FOOTER.copyright` usa `new Date().getFullYear()`; no fijar el año.

### Anclas de navegación

`NAV_LINKS` y `FOOTER.quickLinks` guardan anclas (`#inicio`, `#servicios`, `#contacto`) y la ruta absoluta `/nosotros`. **Nunca `<a href="#...">`**: usar `<Link to={homeAnchor(href)}>`. Anclas definidas: `#inicio`, `#servicios`, `#por-que`, `#contacto`. **Coverage y CTA no tienen `id`**; créalo antes de enlazarlas. Ya **no existen** `#nosotros` ni `#seguimiento`. El scroll suave lo da `global.css` y `ScrollManager`.

### Router y SEO por ruta (F4)

- Todo enlace interno con `<Link>`; externos con `rel="noopener noreferrer"`.
- Cada página llama a `useSeo()` con `title`, `description`, `path` y opcionalmente `image`, `type`, `noindex`, `jsonLd`. Admin y 404 llevan `noindex`.
- `index.html` mantiene meta estáticos de fallback; prerender se evalúa en F8.
- `FOOTER.servicesLinks` son `{label, href}` con las 9 rutas; `SERVICES[].slug` es la fuente. `FOOTER.legal[3]` (`/denuncias`) es interno.
- `nginx.conf` con `try_files` permite recargar rutas profundas sin 404.
- Los stubs de F6/F7 usan `PlaceholderPage` con datos reales; **no añadir contenido inventado**. Los borradores de `borradores/` son propuestas, no contenido publicable.

### Rotación temporal de logo (rebranding)

`Header.tsx` alterna `logo1.svg` (viejo) y `logo2.svg` (nuevo) cada **3000 ms** con flip 3D. Estado **transitorio** mientras se aprueba la nueva imagen; solo rota el header.

- `.header__logo-flip` tiene **ancho fijo (230px)** para que el header no salte.
- `logo2.svg` es gris `#605C5B` sobre fondo transparente: necesita el *pill* blanco de `.header__logo-img--new`. **No usarlo sin ese respaldo sobre fondos oscuros**.
- `PREFERS_REDUCED_MOTION` detiene el intervalo; el `setInterval` se limpia en cleanup por `StrictMode`.
- Accesibilidad: `aria-label` en el `<a>`, `alt=""` + `aria-hidden="true"` en ambas caras.
- **Para cerrar el rebranding**: fijar `showNewLogo = true`, quitar el `setInterval`, migrar Footer y About a una variante apta para fondos oscuros y eliminar el flip.

### Mapa de cobertura

`Coverage.tsx` dibuja la silueta real de Colombia (100 vértices) y 12 puntos de ciudad en `viewBox="0 0 200 280"`.

- `COVERAGE_MAP_POINTS` guarda lat/lon reales, `hub: true` solo en Medellín. `COVERAGE_CITIES` tiene 13 chips; `'Otra ciudad'` **no** tiene punto.
- `COLOMBIA_OUTLINE` y `project()` usan la misma proyección equirectangular (`MAP_BOUNDS`, `MAP_SCALE`, `MAP_OFFSET_X/Y`). Si se regenera el path, actualizar esas constantes.
- El SVG mantiene `aria-hidden="true"`; la información la aportan el `<ul>` semántico, el `h2` y los stats.
- El pulso del hub usa `@keyframes coverage-pulse` y respeta `prefers-reduced-motion`.

## Contenido y datos del cliente

- **Confirmados (2026-11-20)**: `COMPANY.email = 'comercial@serfletar.com'`, `COMPANY.whatsapp = '+57 301 385 06 85'`, `COMPANY.addressFull = 'Carrera 46 #32-90, Medellín, Antioquia, Colombia'`, dominio `https://serfletar.com`, 9 servicios, +15 años. **Ya no existe `COMPANY.phone`**. Mantener `+57 ...`: `wa.me` elimina no numéricos.
- **Cifras confirmadas por el cliente**: `+15 años`, `+100 vehículos`, `100% territorio`, `24/7`. Pueden usarse en textos; ya no son «referenciales».
- Correo de denuncias: `victor.vasquez@serfletar.com` (responsable: Víctor Vásquez, coordinador administrativo).
- **No inventar datos**: nada de clientes, casos de éxito, certificaciones, precios ni cifras nuevas. Los borradores de `borradores/` son propuestas hasta aprobación.

### Estado actual / pendientes (no asumir que funcionan)

- **Formulario de contacto**: `Contact.tsx` solo hace `onSubmit={(e) => e.preventDefault()}`. Faltan `POST /api/contactos` (F2) y el componente funcional (F3).
- **Seguimiento**: la sección `Tracking` se eliminó; Satrack queda fuera del alcance actual.
- **Redes sociales del footer**: los 4 enlaces son `href="#"`; el cliente las deja pendientes.
- **Texto hardcodeado**: labels, títulos, subtítulos, `alt` y crédito viven en los componentes. Al tocarlos, muévelos a `siteData.ts` y corrige acentos.
- **Borradores**: 9 landings + 5 artículos + aviso de confidencialidad en `borradores/`, **pendientes de aprobación**. No publicar.
- **Rotación de logo**: transitoria; ver sección propia.
- **Stubs de F6/F7**: `BlogIndex`, `BlogPost`, `Denuncias`, `AdminBlog` usan `PlaceholderPage`. `Nosotros`, `ServiceLanding` y `AdminLogin` son funcionales.
- **Limpieza opcional**: `src/assets/*` y `public/icons.svg` sin usar.
- **SEO ya implementado**: `useSeo` por ruta, `noindex` en admin/404, `robots.txt`, sitemap dinámico (11 URLs), JSON-LD `Organization` / `Service` + `BreadcrumbList`, WebP sin metadatos.
- **SEO pendiente (opcional)**: Analytics / Search Console, `LocalBusiness`, `lastmod` del sitemap. No añadir `loading="lazy"` al hero: es el LCP.
