# AGENTS.md — Guía del proyecto

## Proyecto

Sitio corporativo multipágina para **Serfletar S.A.S.** (transporte de carga terrestre y logística en Colombia). Rediseño del sitio WordPress actual (`serfletar.com`). Audiencia B2B. La home es la landing de una sola página; el resto de rutas (`/nosotros`, 9 landings de servicio, blog, denuncias, admin) se añaden por fases.

- **Frontend**: React 19 + TypeScript 6 + Vite 8 (ESM, `"type": "module"`).
- **Backend**: Node.js 22 + Express + TypeScript; **PostgreSQL 16**.
- **Repo git**: **monorepo en la raíz** del workspace (`Backend/`, `DB/` y `Frontend/` son hermanos). El `.git` se movió desde `Frontend/` conservando el historial.
- **Idioma**: español (Colombia). `index.html` declara `lang="es"` y todo el texto visible debe llevar acentos y ortografía correcta.
- **Diseño**: **`diseño.md`** (raíz del repo) es la **norma obligatoria** para landings de servicio, `/nosotros` y el blog: navbar y footer compartidos, tokens de `variables.css`, estructura y `useSeo()` por ruta. Léelo antes de crear o modificar cualquier página; `agents.md` también lo exige.
- **Estado**: F1 (cimiento, con smoke test en Docker dev + prod), compose dev/prod, F4 (router SPA) y los **ajustes de diseño aprobados el 2026-11-20** implementados. `npm run lint` y `npm run build` pasan sin errores. Ver `PROGRESO.md` (acta, confirmaciones F0 y backlog) y `agents.md` (guía del monorepo). Plan canónico único en `C:\Users\Usuario\.opencode\plan\plan.md`.

> ⚠️ **Deuda ortográfica conocida**: `siteData.ts` está corregido y `Contact.tsx` ya usa `Correo electrónico` / `Ubicación`, pero quedan textos hardcodeados **sin acentos** en otros componentes (`Hero.tsx`: `Logistica`, `About.tsx`: `Logistica`, `Header.tsx`: `Menu de navegacion`, `WhyChooseUs`, `Coverage`, `Services`, `CTA` y `Footer`). Al editar un componente, corrige esos textos y no introduzcas otros sin acentos.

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

`.env.example` es la plantilla (tracked); `.env` y `.env.prod` están excluidos en el `.gitignore` raíz. **Sustituir todos los `CHANGE_ME` de `.env.prod` y servir HTTPS antes de desplegar** (`COOKIE_SECURE=true`). Actualizar además `CONTACT_TO_EMAIL` en ambos `.env*` a `comercial@serfletar.com`.

Los scripts `DB/backup/*.sh` aceptan `COMPOSE_FILE` (por defecto `docker-compose.prod.yml`).

## Estructura

- `src/main.tsx` — punto de entrada (`createRoot` + `StrictMode`); importa `index.css`.
- `src/App.tsx` — `<BrowserRouter>` + `<Routes>` + `ScrollManager` (scroll a anclas y al tope en cada navegación). Rutas: `/`, `/nosotros`, `/servicios/:slug`, `/blog`, `/blog/:slug`, `/denuncias`, `/admin/login`, `/admin/blog`, `*`.
- `src/pages/Home.tsx` — la landing: `Header` -> `<main>` con `Hero, Services, WhyChooseUs, Coverage, Cta, Contact` -> `Footer`. **Ya no incluye `About` ni `Tracking`**.
- `src/pages/Nosotros.tsx` — landing real de `/nosotros`: reutiliza `About` + `Cta`, con Header/Footer, `useSeo` y JSON-LD `Organization`.
- `src/pages/ServiceLanding.tsx` — landing real de las 9 rutas de servicio: `Header`/`Footer`, `useSeo` por ruta, JSON-LD `Service` + `BreadcrumbList`, hero, tarjetas con los otros 8 servicios, `Cta` y `Contact`. Slug inexistente → página «Servicio no encontrado» con `noindex`.
- `src/pages/` — además: `AdminLogin` (funcional), `NotFound`, `PlaceholderPage` y los **stubs** de F6/F7 (`BlogIndex`, `BlogPost`, `Denuncias`, `AdminBlog`). Estilos compartidos en `pages.css` (`.page-shell`, `.page-main`, `.service-hero`, `.service-detail`).
- `src/lib/anchors.ts` — `homeAnchor()`: `#servicios` -> `/#servicios`, deja intactas las rutas absolutas (`/nosotros`).
- `src/lib/seo.ts` — `useSeo()` (title, description, OG, canonical, robots, JSON-LD) y `organizationJsonLd`. El `<script id="seo-jsonld">` de `index.html` se reutiliza/actualiza por ruta. El JSON-LD usa `email: comercial@serfletar.com` en lugar de teléfono.
- `src/index.css` — **solo** `@import './styles/global.css';`. No añadir reglas aquí.
- `src/data/siteData.ts` — **fuente principal de contenido** (empresa, navegación, hero, 9 servicios, diferenciales, ciudades, about, CTA, `SERVICE_LANDING`, `NOSOTROS`, formulario, footer). `COMPANY` ya **no tiene `phone`**; `NAV_LINKS[1]` y `FOOTER.quickLinks[2]` apuntan a `/nosotros`; se eliminó `TRACKING`. El objetivo es editar textos aquí sin tocar componentes; ver *Estado actual* más abajo, hoy no es la única fuente.
- `src/components/<Sección>/` — cada sección tiene su `.tsx` y `.css` propio (**9 secciones**: Header, Hero, Services, WhyChooseUs, Coverage, About, CTA, Contact, Footer). `Tracking/` se eliminó.
- `src/styles/variables.css` — tokens de diseño (marca `#EF7B21`, grises, tipografía Inter, espaciado, sombras, radios, breakpoints `@media (max-width: 768px)`).
- `src/styles/global.css` — carga Inter desde Google Fonts, importa `variables.css`, reset y utilidades (`.container`, `.btn` + `.btn-primary` / `.btn-secondary` / `.btn-outline` / `.btn-white`, `.section-label`, `.section-title`, `.section-subtitle`).
- `src/assets/` — `hero.png`, `react.svg`, `vite.svg`: restos de la plantilla Vite, **sin usar**.
- `public/images/` — `logo1.svg` (**logo viejo**: cara `old` del header, Footer y About), `logo2.svg` (**logo nuevo**: cara `new` del header), `transporte-carga-terrestre-colombia.webp` (Hero; WebP lossy 1535x1024, sin metadatos ICC/XMP). Ver *Rotación temporal de logo*.
- `public/favicon.svg` — ícono del sitio. `public/icons.svg` — sprite de la plantilla Vite, **sin usar**.
- `public/robots.txt` — permite `/`, bloquea `/api/` y `/admin/` y apunta al sitemap. **`sitemap.xml` ya no es estático**: lo sirve Express (`GET /sitemap.xml`) mediante `proxy_pass`. Dominio canónico confirmado `https://serfletar.com/`.
- `index.html` — meta tags SEO estáticos de fallback (título, descripción, keywords, Open Graph, `theme-color`, `lang="es"`), `<link rel="canonical">` y JSON-LD `Organization` con `id="seo-jsonld"` (lo actualiza `useSeo`). El JSON-LD usa `email` y **no** incluye teléfono ni las redes sociales (`href="#"`).
- `eslint.config.js` — flat config (`@eslint/js`, `typescript-eslint`, `react-hooks`, `react-refresh`), `globalIgnores(['dist'])`.
- `tsconfig.json` — referencias a `tsconfig.app.json` (`src`) y `tsconfig.node.json` (`vite.config.ts`); `tsc -b` valida ambos. Activos `noUnusedLocals`, `verbatimModuleSyntax`, `erasableSyntaxOnly`, `jsx: react-jsx` => usar `import type` para los tipos.
- `skills-lock.json` / `.agents/skills/` — 10 skills locales del proyecto (accessibility, seo, react-best-practices, vite, frontend-design, etc.). Consultarlas antes de cambios de UI/SEO.
- `README.md` — resumen comercial y lista de pendientes. `dist/` y `node_modules/` están ignorados por git.
- `nginx.conf` — `try_files` (SPA), `proxy_pass /api/` y `/sitemap.xml`, `client_max_body_size`, headers de seguridad y gzip. Lo copia el `Dockerfile` a `/etc/nginx/conf.d/default.conf`.

## Backend, DB y blog (F1)

- `Backend/` — Express + TypeScript por capas (`routes/ · controllers/ · services/ · repositories/`), Zod en las fronteras, `pino`, `helmet`, `cors`, `cookie-parser` y error handler centralizado. `src/server.ts` aplica las migraciones al arrancar y escucha en `:3000`.
- **Auth compartida**: `admin_users` + JWT en cookie `httpOnly` (`admin_token`), `requireAdmin` en `src/middleware/auth.ts` y `POST /api/admin/login` con rate-limit. La reusan el blog (F6) y denuncias (F7).
- `DB/` — **solo SQL**: `migrations/001_init.sql` (`contactos`, `denuncias`, `denuncia_eventos` **inmutable por trigger**, `denuncia_adjuntos`, `posts`, `admin_users`, `schema_migrations`), `seeds/blog/*.md` y scripts de backup. Los datos en vivo van al volumen Docker `pgdata`, **nunca** a `DB/`.
- Endpoints públicos de F1: `GET /api/health` y `GET /sitemap.xml`. El resto (`/api/contactos`, `/api/denuncias`, `/api/blog`, `/api/admin/posts`) llega en F2/F6/F7. **`GET /sitemap.xml` lista 11 URLs**: `/`, `/nosotros` y las 9 `/servicios/<slug>`; F6/F7 añadirán `/blog` y `/denuncias`.
- **Blog (opción C)**: el administrador publica desde `/admin/blog` subiendo un `.md`; `gray-matter` parsea el frontmatter y el cuerpo va a `posts.body_md`. Los 5 artículos iniciales se entregan como `.md` en `DB/seeds/blog/` (formato documentado en su `README.md`). **No crear artículos de ejemplo**: aplica la regla de no inventar datos.
- `.env.example` en la raíz documenta todas las variables; hay una copia `.env` (dev) y otra `.env.prod` (prod), ambas gitignoradas. `Backend/src/config/env.ts` las valida al arranque (estricto en producción). Plan completo en `C:\Users\Usuario\.opencode\plan\plan.md`.

## Convenciones

- **No agregar comentarios** al código salvo que se pida. Excepción: conservar el marcador `PLACEHOLDER` de `Contact.tsx` y los `TODO` de `siteData.ts`.
- Componentes funcionales con **default export** por carpeta. Ojo: `CTA/CTA.tsx` exporta `Cta` (nombre distinto al archivo) y se importa con ese nombre.
- Nombres de código en inglés; texto visible en español.
- CSS con nomenclatura BEM-ish (`bloque__elemento`, p. ej. `services__card`, `service-detail__card`) + utilidades globales. Cada `.tsx` importa su propio `.css`.
- Usar los tokens de `variables.css`, no colores hardcodeados (marca: `#EF7B21`). Excepciones ya presentes: `global.css` usa `rgba(255,255,255,...)` y `Coverage.css` un `drop-shadow` con `rgba(0,0,0,0.1)`.
- Iconos SVG inline por componente. En `Services.tsx` el `Record` `icons` está claveado por `service.icon`: **al añadir un servicio hay que añadir su entrada** o el icono no se renderiza.
- Enlaces externos siempre con `target="_blank"` + `rel="noopener noreferrer"`. El footer usa `FOOTER.legal[]` con `external: true` para los documentos del sitio actual.
- `FOOTER.copyright` calcula el año con `new Date().getFullYear()`; no fijar el año a mano.

### Anclas de navegación

`NAV_LINKS` y `FOOTER.quickLinks` guardan anclas (`#inicio`, `#servicios`, `#contacto`) y la ruta absoluta `/nosotros`. **Nunca enlazar con `<a href="#...">`**: usar `<Link to={homeAnchor(href)}>`, que convierte las anclas en `/#...` y deja intactas las rutas para que funcionen desde cualquier subpágina. Anclas definidas: `#inicio` (Hero), `#servicios` (Services), `#por-que` (WhyChooseUs), `#contacto` (Contact). **Coverage y CTA no tienen `id`**; créalo antes de enlazarlas. Ya **no existen** `#nosotros` ni `#seguimiento`. El scroll suave lo da `global.css` y `ScrollManager` (`useLocation` + `scrollIntoView`).

### Router y SEO por ruta (F4)

- Todo enlace interno va con `<Link>` de `react-router-dom`; los externos siguen siendo `<a target="_blank" rel="noopener noreferrer">`.
- Cada página llama a `useSeo()` con `title`, `description`, `path` y opcionalmente `image`, `type`, `noindex` y `jsonLd`. Las páginas de administración y el 404 llevan `noindex`.
- `index.html` mantiene meta estáticos como fallback para crawlers que no ejecutan JS; `useSeo` los sobrescribe en cliente. Si se exige HTML prerenderizado, evaluarlo en F8.
- `FOOTER.servicesLinks` son objetos `{label, href}` con las 9 rutas `/servicios/<slug>`; `SERVICES[].slug` es la fuente de esos slugs. `FOOTER.legal[3]` (`/denuncias`) ya es interno (`external: false`).
- El `nginx.conf` con `try_files` es lo que permite recargar directamente `/blog/mi-articulo` sin 404.
- Los stubs de F6/F7 usan `PlaceholderPage` con datos reales de `siteData.ts` cuando existen; **no añadir contenido inventado**. `Nosotros` y `ServiceLanding` ya son páginas definitivas en estructura.

### Rotación temporal de logo (rebranding)

`Header.tsx` alterna `logo1.svg` (viejo) y `logo2.svg` (nuevo) cada **3000 ms** con un flip 3D (`Header.css`: `.header__logo-flip`, `rotateY`, `backface-visibility`). Es un estado **transitorio** mientras se aprueba la nueva imagen corporativa; solo rota el header (Footer y About siguen con `logo1.svg`).

- El contenedor `.header__logo-flip` tiene **ancho fijo (230px)** para que el header no salte: `logo1` es 5,57:1 y `logo2` 1,64:1 (~3,4x más estrecho a igual altura). No se pueden igualar en un header de 72px.
- `logo2.svg` lleva la marca gris `#605C5B` sobre fondo transparente: necesita el *pill* blanco de `.header__logo-img--new` para verse sobre el hero oscuro. **No usar `logo2.svg` sin ese respaldo sobre fondos oscuros** (footer `#333`) ni sobre el gradiente naranja de About (su barra naranja se funde).
- `PREFERS_REDUCED_MOTION` (constante de módulo) detiene el intervalo y deja el logo nuevo fijo; el CSS también anula la transición. El `setInterval` se limpia en el cleanup por `StrictMode`.
- Accesibilidad: `aria-label` en el `<a>` y `alt=""` + `aria-hidden="true"` en ambas caras (un solo nombre anunciado al girar).
- **Para cerrar el rebranding**: fijar `showNewLogo = true` y quitar el `setInterval` en `Header.tsx`; después migrar Footer y About a una variante del logo nuevo apta para fondos oscuros y eliminar el flip.

### Mapa de cobertura

`Coverage.tsx` dibuja una **silueta real de Colombia** (contorno continental de Natural Earth, 100 vértices) y **12 puntos de ciudad** sobre ella, en `viewBox="0 0 200 280"`. Sustituye al "radar/gota" abstracto anterior.

- `COVERAGE_MAP_POINTS` (`siteData.ts`) guarda **lat/lon reales** y `hub: true` solo en Medellín (sede, con pulso). `COVERAGE_CITIES` sigue siendo la lista de 13 chips e incluye `'Otra ciudad'`, que **no** tiene punto: es una etiqueta de UI, no una ciudad.
- `COLOMBIA_OUTLINE` (path `d`) y `project()` usan **la misma proyección equirectangular** (`MAP_BOUNDS`, `MAP_SCALE`, `MAP_OFFSET_X/Y`). Si se regenera el path, hay que actualizar esas constantes o los puntos quedarán desalineados. Los 12 puntos están verificados dentro del polígono.
- El SVG mantiene `aria-hidden="true"`: la información la aportan el `<ul>` semántico de ciudades, el `h2` y los stats.
- El pulso del hub usa `@keyframes coverage-pulse` en `Coverage.css` y respeta `prefers-reduced-motion` (se eliminó el `<animate>` SMIL). Colores desde tokens: `--color-primary`, `--color-primary-light`, `--color-white`.

## Contenido y datos del cliente

- Datos confirmados y aplicados (2026-11-20): `COMPANY.email = 'comercial@serfletar.com'`, `COMPANY.whatsapp = '+57 301 385 06 85'`, `COMPANY.addressFull = 'Carrera 46 #32-90, Medellín, Antioquia, Colombia'`, dominio `https://serfletar.com`, 9 servicios, +15 años. **Ya no existe `COMPANY.phone`**. Mantener el formato `+57 ...`: los enlaces `wa.me` eliminan los caracteres no numéricos.
- Correo del formulario de denuncias: `victor.vasquez@serfletar.com` (para F7, tras aval legal).
- **No inventar datos de contacto ni estadísticas de la empresa.** Los valores `+100 vehículos`, `100% territorio` y `24/7` (en `WHY_CHOOSE_US` y en `Coverage.tsx`) son cifras referenciales **sin confirmar**, no datos reales.

### Estado actual / pendientes (no asumir que funcionan)

- **Cifras exactas** de vehículos, ciudades y clientes: sin confirmar.
- **Formulario de contacto**: `Contact.tsx` solo hace `onSubmit={(e) => e.preventDefault()}`. El backend ya existe (F1), pero faltan `POST /api/contactos` (F2) y el componente funcional (F3).
- **Seguimiento**: la sección `Tracking` se eliminó; Satrack se desarrollará próximamente y sigue pendiente de F0.
- **Redes sociales del footer**: los 4 enlaces son `href="#"`; sustituir por URLs reales.
- **Texto hardcodeado**: labels, títulos, subtítulos, textos de features, `alt` y crédito del footer viven en los componentes, no en `siteData.ts`. Al tocarlos, muévelos a `siteData.ts` y corrige los acentos.
- **Rotación de logo en el header**: estado transitorio del rebranding; ver *Rotación temporal de logo*.
- **Stubs de F6/F7**: `BlogIndex`, `BlogPost`, `Denuncias` y `AdminBlog` usan `PlaceholderPage`. Son navegables (no dan 404) pero **no son las páginas definitivas**. `Nosotros`, `ServiceLanding` y `AdminLogin` sí son funcionales.
- **Limpieza opcional**: `src/assets/*` y `public/icons.svg` no están referenciados.
- **SEO ya implementado**: canonical y meta por ruta con `useSeo`, `noindex` en admin/404, `robots.txt`, `sitemap.xml` dinámico vía Express (11 URLs), JSON-LD `Organization` en home/nosotros, `Service` + `BreadcrumbList` en landings, nombre de archivo descriptivo y WebP sin metadatos.
- **SEO pendiente (opcional)**: conectar Analytics / Search Console, ampliar el JSON-LD a `LocalBusiness` y mantener el dominio/`lastmod` del sitemap al publicar. No añadir `loading="lazy"` al hero: es el LCP.
