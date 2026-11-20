# diseño.md — Guía de diseño (Serfletar)

> **Norma obligatoria** para toda página nueva: landings de servicio, `/nosotros`, blog y cualquier otra ruta.
> `agents.md` (§1, §3 y §7) exige seguir este documento antes de crear o modificar interfaces.
> Aprobado por el cliente e **implementado el 2026-11-20**. Este documento es la norma vigente y describe el estado actual del frontend; las secciones de F5/F6/F7 que aún son stubs se indican expresamente.

## 1. Principios

1. **Una sola identidad visual.** Todas las páginas comparten `Header`, `Footer`, tokens, tipografía y componentes. Ninguna landing «reinventa» el diseño.
2. **Navbar y footer en todas las rutas.** Decisión del cliente: las landings de servicio tienen **la misma estructura del home, es decir navbar, footer y diseño**. Interpretación aplicada: mismo `Header`, mismo `Footer`, mismos tokens y mismos patrones de sección; **no** implica replicar todas las secciones del home dentro de cada landing.
3. **Contenido desde `siteData.ts`.** No inventar textos, cifras, correos ni artículos. Los datos confirmados están en `PROGRESO.md`.
4. **Español (Colombia) con acentos correctos.** Corregir la deuda ortográfica al tocar un componente (`Telefono` → `Teléfono`, `Correo electronico` → `Correo electrónico`, `Ubicacion` → `Ubicación`, …).
5. **SEO por ruta.** Toda página llama `useSeo()` con `title`, `description` y `path` únicos.
6. **Accesibilidad.** Consultar las skills locales (`accessibility`, `seo`, `react-best-practices`, `frontend-design`). Respetar `prefers-reduced-motion`, `aria-live` en formularios, `alt` descriptivos y contraste AA.

## 2. Layout compartido

Toda página sigue esta forma (referencia: `Frontend/src/pages/Home.tsx`):

```tsx
export default function MiPagina() {
  useSeo({ title: '...', description: '...', path: '/...' });
  return (
    <>
      <Header />
      <main> ... </main>
      <Footer />
    </>
  );
}
```

- `Header` lee `NAV_LINKS` y `COMPANY` de `siteData.ts`; `Footer` lee `FOOTER`. No duplicar enlaces a mano.
- `ScrollManager` (en `App.tsx`) gestiona el scroll a anclas y al tope en cada navegación.
- Enlaces internos: `<Link to={homeAnchor(href)}>` (`#x` → `/#x`). Externos: `<a target="_blank" rel="noopener noreferrer">`. **Nunca** `<a href="#...">`.
- Registrar la ruta en `App.tsx` y, si aplica, en `GET /sitemap.xml` del backend y en `FOOTER.quickLinks` / `FOOTER.servicesLinks`.
- Páginas de administración y el 404 llevan `noindex`.

## 3. Sistema visual

| Elemento | Fuente |
|---|---|
| Color de marca | `--color-primary: #EF7B21` (`src/styles/variables.css`) |
| Grises, texto, bordes, sombras | tokens de `variables.css` |
| Tipografía | Inter (`--font-family`), escala `--font-size-*` |
| Espaciado | `--section-padding: 80px 0` (60px en móvil), `--container-max: 1200px` |
| Contenedor | `.container` |
| Botones | `.btn` + `.btn-primary` / `.btn-secondary` / `.btn-outline` / `.btn-white` |
| Encabezados de sección | `.section-label`, `.section-title`, `.section-subtitle` |
| Breakpoint | `@media (max-width: 768px)` |

- **No usar colores hardcodeados**, salvo las excepciones ya existentes (`global.css` con `rgba(255,255,255,…)` y `Coverage.css` con `rgba(0,0,0,0.1)`).
- CSS por componente con nomenclatura **BEM-ish** (`bloque__elemento`); cada `.tsx` importa su propio `.css`.
- Componentes funcionales con **default export** por carpeta.
- Iconos SVG inline. En `Services.tsx` el `Record` `icons` está claveado por `service.icon`: al añadir un servicio hay que añadir su entrada o el icono no se renderiza.
- Imágenes reales, nombre descriptivo y WebP sin metadatos. **No añadir `loading="lazy"` al hero**: es el LCP.

## 4. Estructura del home

Orden anterior: `Hero → Services → WhyChooseUs → Coverage → Tracking → About → Cta → Contact`.

**Orden implementado (2026-11-20):**

```
Header
main
  Hero
  Services
  WhyChooseUs
  Coverage
  Cta
  Contact          ← sin teléfono fijo
Footer
```

- `About` se retiró del home y vive en la landing propia `/nosotros`.
- `Tracking` se retiró por completo (se desarrollará próximamente); se eliminaron `Tracking.tsx`, `Tracking.css`, `TRACKING` de `siteData.ts` y el ancla `#seguimiento`. No queda UI inerte.

## 5. Landings de servicio (×9)

Ruta `/servicios/:slug`. Los 9 `slug` son la fuente en `SERVICES[].slug` (`siteData.ts`), ya reutilizados por `FOOTER.servicesLinks` y por `Backend/src/routes/sitemap.ts`.

Estructura implementada en `Frontend/src/pages/ServiceLanding.tsx`:

```
Header                          ← compartido
main
  .service-hero                  (.section-label + h1 + descripción real + 2 CTA)
  .service-detail                ("Otros servicios": 8 tarjetas con datos reales)
  Cta                            → /#contacto  vía homeAnchor()
  Contact                        ← compartido, sin teléfono fijo
Footer                          ← compartido
```

- `useSeo()` con `title`/`description` **únicos por servicio**, `path: '/servicios/<slug>'`, `image` real y `jsonLd` con `@graph` de `Service` + `BreadcrumbList`.
- Canonical y `og:image` usan el dominio confirmado `https://serfletar.com`.
- Slug inexistente → página «Servicio no encontrado» con `noindex`, Header/Footer y salida al home.
- Las 9 URLs ya están en el sitemap dinámico.
- **Sin textos de relleno**: hasta que lleguen los textos de F0 solo se usa la información real ya presente en `SERVICES[]` (`title` y `description`) y las etiquetas de UI en `SERVICE_LANDING`.

## 6. Landing «Nosotros» (`/nosotros`)

Implementada en `Frontend/src/pages/Nosotros.tsx`:

- Misma estructura compartida (Header + Footer + diseño), con `<main className="page-main">` para compensar el header fijo.
- Contenido: reutiliza `ABOUT` de `siteData.ts` (párrafos, misión, visión y valores) mediante el componente `About`, más `Cta`. Es contenido real, no inventado.
- `useSeo()`: título y descripción propios (`NOSOTROS` en `siteData.ts`), `path: '/nosotros'` y JSON-LD `Organization` (`organizationJsonLd`).
- **Navegación actualizada**: `NAV_LINKS[1]` y `FOOTER.quickLinks[2]` son `/nosotros`. Al ser ruta absoluta, `homeAnchor()` la deja intacta y funciona desde cualquier subpágina.
- Ruta registrada en `App.tsx` y en el sitemap.

## 7. Blog (pendiente de F6, seguir esta norma)

- `/blog` (`BlogIndex`) y `/blog/:slug` (`BlogPost`) consumirán `GET /api/blog` (solo `status = published`). Hoy son stubs `PlaceholderPage`.
- Misma cabecera y pie que el resto del sitio; tarjetas con los mismos tokens, radios y sombras.
- `useSeo()` por ruta: `type: 'article'` en el detalle, `og:image` real y JSON-LD **`BlogPosting`**.
- El Markdown se **sanitiza antes de renderizar**; no insertar HTML procedente del `.md`.
- `/admin/blog` mantiene el diseño base, con `noindex` y `useSeo` propio.
- **No crear artículos de ejemplo**: `DB/seeds/blog/` sigue vacía hasta F0.

## 8. Contacto (datos confirmados y aplicados)

| Dato | Valor | Dónde se aplicó |
|---|---|---|
| Correo del formulario de contacto | `comercial@serfletar.com` | `COMPANY.email`, `CONTACT_TO_EMAIL` (`.env.example`), JSON-LD de `seo.ts` e `index.html` |
| Correo del formulario de denuncias | `victor.vasquez@serfletar.com` | Registrado en `PROGRESO.md` para F7, **tras aval legal** |
| WhatsApp | `+57 301 385 06 85` (cliente: `3013850685`) | `COMPANY.whatsapp` → `wa.me/573013850685` |
| Teléfono fijo `+57 604 322 53 44` | **Retirado** | `COMPANY.phone` eliminado; limpiados `Footer.tsx`, `Contact.tsx` y los **dos** teléfonos de `src/lib/seo.ts` e `index.html` |
| Dominio | `serfletar.com` (`https://serfletar.com`) | `SITE_URL`, `siteUrl`, canonical, JSON-LD y `robots.txt` |

- El `ContactPoint` del JSON-LD usa ahora `email` en lugar de `telephone`.
- Mantener el formato `+57 ...`: los enlaces `tel:` y `wa.me` eliminan los caracteres no numéricos.
- Corregidos al tocar `Contact.tsx`: `Correo electrónico` y `Ubicación`; también el crédito del footer (`Logística`).
- `.env` y `.env.prod` son gitignorados: **actualizar a mano** su `CONTACT_TO_EMAIL` antes de F2.
- **Pendiente F3**: estados `idle | sending | success | error` con `aria-live="polite"`, checkbox de autorización de tratamiento de datos y `servicio_slug` oculto al venir de una landing. El formulario hoy sigue siendo visual (`PLACEHOLDER`).

## 9. Secciones retiradas / fuera de alcance ahora

- `Tracking`: retirado por completo (archivos, datos y ancla eliminados). Se desarrollará próximamente; Satrack sigue pendiente de F0.
- `About` del home: movido a `/nosotros`.
- 4 redes sociales reales y cifras exactas: siguen pendientes de F0; los enlaces del footer siguen siendo `href="#"`.
- Logo: flip 3D transitorio en el header (`logo1` viejo / `logo2` nuevo) mientras se aprueba el rebranding; ver `Frontend/AGENTS.md` antes de tocarlo.

## 10. Checklist para una página nueva

1. ¿Sigue el layout `Header / main / Footer` y usa los tokens de `variables.css`?
2. ¿Llama a `useSeo()` con `title`, `description` y `path` únicos y el JSON-LD correcto?
3. ¿Está registrada en `App.tsx`, en la navegación y en el sitemap?
4. ¿Todos los enlaces internos usan `<Link>` + `homeAnchor()` y los externos `rel="noopener noreferrer"`?
5. ¿El contenido viene de `siteData.ts` / de la API y **no** es inventado?
6. ¿Acentos correctos, `alt` descriptivos, `prefers-reduced-motion` y contraste AA?
7. `npm run lint` + `npm run build` en `Frontend/`; recarga directa de la ruta sin 404.

## 11. Fuentes relacionadas

- `agents.md` (raíz) — guía del monorepo y **obligatoriedad de este documento**.
- `Frontend/AGENTS.md` — convenciones detalladas del frontend (componentes, CSS, anclas, SEO, logo, mapa de cobertura).
- `PROGRESO.md` (raíz) — acta de estado, confirmaciones F0 y backlog.
- `C:\Users\Usuario\.opencode\plan\plan.md` — plan completo (**única copia canónica**; se eliminó el `plan.md` duplicado de la raíz).
- `Frontend/.agents/skills/` — skills locales de accessibility, seo, react-best-practices, vite y frontend-design.
