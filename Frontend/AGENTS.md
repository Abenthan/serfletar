# AGENTS.md — Guía del proyecto

## Proyecto

Landing page corporativa de una sola página para **Serfletar S.A.S.** (transporte de carga terrestre y logística en Colombia). Rediseño del sitio WordPress actual (`serfletar.com`). Audiencia B2B.

- **Framework**: React 19 + TypeScript 6 + Vite 8 (ESM, `"type": "module"`).
- **Repo git**: está en `Frontend/` (no en la carpeta padre).
- **Idioma**: español (Colombia). `index.html` declara `lang="es"` y todo el texto visible debe llevar acentos y ortografía correcta.
- **Estado**: sitio estático sin backend. `npm run lint` y `npm run build` pasan sin errores.

> ⚠️ **Deuda ortográfica conocida**: `siteData.ts` ya está corregido, pero varios componentes tienen texto hardcodeado **sin acentos** (`logistica`, `disenos`, `informacion`, `Telefono`, `Correo electronico`, `Ubicacion`, `Por que elegirnos`, `Menu de navegacion`, `Anos`, `Tecnologia`, `Atencion`, ...). Al editar un componente, corrige esos textos y no introduzcas otros sin acentos.

## Comandos

```bash
npm ci            # instalar dependencias (package-lock.json)
npm run dev       # servidor de desarrollo
npm run build     # tsc -b && vite build  ->  dist/
npm run lint      # eslint . (flat config, ignora dist/)
npm run preview   # previsualizar el build
```

Siempre ejecutar `npm run lint` y `npm run build` después de modificar código.

### Docker / despliegue

`Dockerfile` es multi-stage (`node:22-alpine` compila -> `nginx:1.27-alpine` sirve `dist/`). `docker-compose.yml` expone el sitio en el puerto **8086** del host (`8086:80`), contenedor `serfletar-frontend`.

```bash
docker compose up --build -d
```

No hay `nginx.conf` propio: se usa la configuración por defecto de nginx (solo archivos estáticos).

## Estructura

- `src/main.tsx` — punto de entrada (`createRoot` + `StrictMode`); importa `index.css`.
- `src/App.tsx` — componente raíz que ensambla todas las secciones en orden: `Header` -> `<main>` (Hero, Services, WhyChooseUs, Coverage, Tracking, About, CTA, Contact) -> `Footer`.
- `src/index.css` — **solo** `@import './styles/global.css';`. No añadir reglas aquí.
- `src/data/siteData.ts` — **fuente principal de contenido** (empresa, navegación, hero, 9 servicios, diferenciales, ciudades, tracking, about, CTA, formulario, footer). El objetivo es editar textos aquí sin tocar componentes; ver *Estado actual* más abajo, hoy no es la única fuente.
- `src/components/<Sección>/` — cada sección tiene su `.tsx` y `.css` propio (10 secciones: Header, Hero, Services, WhyChooseUs, Coverage, Tracking, About, CTA, Contact, Footer).
- `src/styles/variables.css` — tokens de diseño (marca `#EF7B21`, grises, tipografía Inter, espaciado, sombras, radios, breakpoints `@media (max-width: 768px)`).
- `src/styles/global.css` — carga Inter desde Google Fonts, importa `variables.css`, reset y utilidades (`.container`, `.btn` + `.btn-primary` / `.btn-secondary` / `.btn-outline` / `.btn-white`, `.section-label`, `.section-title`, `.section-subtitle`).
- `src/assets/` — `hero.png`, `react.svg`, `vite.svg`: restos de la plantilla Vite, **sin usar**.
- `public/images/` — `logo1.svg` (**logo viejo**: cara `old` del header, Footer y About), `logo2.svg` (**logo nuevo**: cara `new` del header), `transporte-carga-terrestre-colombia.webp` (Hero; WebP lossy 1535x1024, sin metadatos ICC/XMP). Ver *Rotación temporal de logo*.
- `public/favicon.svg` — ícono del sitio. `public/icons.svg` — sprite de la plantilla Vite, **sin usar**.
- `public/robots.txt` / `public/sitemap.xml` — rastreo e índice de URLs. Dominio canónico `https://serfletar.com/`; actualizar si se publica en otra URL.
- `index.html` — meta tags SEO (título, descripción, keywords, Open Graph, `theme-color`, `lang="es"`), `<link rel="canonical">` y JSON-LD `Organization`. No incluir el correo placeholder ni las redes sociales (`href="#"`) en el JSON-LD.
- `eslint.config.js` — flat config (`@eslint/js`, `typescript-eslint`, `react-hooks`, `react-refresh`), `globalIgnores(['dist'])`.
- `tsconfig.json` — referencias a `tsconfig.app.json` (`src`) y `tsconfig.node.json` (`vite.config.ts`); `tsc -b` valida ambos. Activos `noUnusedLocals`, `verbatimModuleSyntax`, `erasableSyntaxOnly`, `jsx: react-jsx` => usar `import type` para los tipos.
- `skills-lock.json` / `.agents/skills/` — 10 skills locales del proyecto (accessibility, seo, react-best-practices, vite, frontend-design, etc.). Consultarlas antes de cambios de UI/SEO.
- `README.md` — resumen comercial y lista de pendientes. `dist/` y `node_modules/` están ignorados por git.

## Convenciones

- **No agregar comentarios** al código salvo que se pida. Excepción: conservar los marcadores `TODO` / `PLACEHOLDER` ya existentes en `siteData.ts`, `Tracking.tsx` y `Contact.tsx` hasta resolverlos.
- Componentes funcionales con **default export** por carpeta. Ojo: `CTA/CTA.tsx` exporta `Cta` (nombre distinto al archivo) y `App.tsx` lo importa con ese nombre.
- Nombres de código en inglés; texto visible en español.
- CSS con nomenclatura BEM-ish (`bloque__elemento`, p. ej. `services__card`, `footer__social-link`) + utilidades globales. Cada `.tsx` importa su propio `.css`.
- Usar los tokens de `variables.css`, no colores hardcodeados (marca: `#EF7B21`). Excepciones ya presentes: `global.css` usa `rgba(255,255,255,...)` y `Coverage.css` un `drop-shadow` con `rgba(0,0,0,0.1)`.
- Iconos SVG inline por componente. En `Services.tsx` el `Record` `icons` está claveado por `service.icon`: **al añadir un servicio hay que añadir su entrada** o el icono no se renderiza.
- Enlaces externos siempre con `target="_blank"` + `rel="noopener noreferrer"`. El footer usa `FOOTER.legal[]` con `external: true` para los documentos del sitio actual.
- `FOOTER.copyright` calcula el año con `new Date().getFullYear()`; no fijar el año a mano.

### Anclas de navegación

`NAV_LINKS` apunta a `#inicio`, `#nosotros`, `#servicios`, `#contacto`. Anclas definidas: `#inicio` (Hero), `#servicios` (Services), `#por-que` (WhyChooseUs), `#seguimiento` (Tracking), `#nosotros` (About), `#contacto` (Contact). **Coverage y CTA no tienen `id`**; créalo antes de enlazarlas. El scroll suave lo da `global.css` (`scroll-behavior: smooth`).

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

- Datos reales de `serfletar.com`: `COMPANY.phone = '+57 604 322 53 44'`, `COMPANY.whatsapp = '+57 300 966 66 19'`, `COMPANY.addressFull = 'Carrera 46 #32-90, Medellín, Antioquia, Colombia'`, 9 servicios, +15 años. Mantener el formato `+57 ...`: los enlaces `tel:` y `wa.me` eliminan los caracteres no numéricos.
- **No inventar datos de contacto ni estadísticas de la empresa.** Los valores `+100 vehículos`, `100% territorio` y `24/7` (en `WHY_CHOOSE_US` y en `Coverage.tsx`) son cifras referenciales **sin confirmar**, no datos reales.

### Estado actual / pendientes (no asumir que funcionan)

- **Correo**: `contacto@serfletar.com` es placeholder; el sitio actual no publica correo.
- **Cifras exactas** de vehículos, ciudades y clientes: sin confirmar.
- **Formulario de contacto**: `Contact.tsx` solo hace `onSubmit={(e) => e.preventDefault()}`. No envía nada; falta backend o servicio de email.
- **Seguimiento**: `Tracking.tsx` es únicamente UI (input y botón inertes), pendiente de integrar Satrack.
- **Redes sociales del footer**: los 4 enlaces son `href="#"`; sustituir por URLs reales.
- **Texto hardcodeado**: labels, títulos, subtítulos, textos de features, `alt` y crédito del footer viven en los componentes, no en `siteData.ts`. Al tocarlos, muévelos a `siteData.ts`.
- **Rotación de logo en el header**: estado transitorio del rebranding; ver *Rotación temporal de logo*.
- **Limpieza opcional**: `src/assets/*` y `public/icons.svg` no están referenciados.
- **SEO ya implementado**: canonical, `robots.txt`, `sitemap.xml`, JSON-LD `Organization`, nombre de archivo descriptivo y WebP sin metadatos.
- **SEO pendiente (opcional)**: conectar Analytics / Search Console, ampliar el JSON-LD a `LocalBusiness` y mantener el dominio/`lastmod` del sitemap al publicar. No añadir `loading="lazy"` al hero: es el LCP.
