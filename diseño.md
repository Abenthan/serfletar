# diseño.md — Guía de diseño (Serfletar)

> **Norma obligatoria** para toda página nueva: landings de servicio, `/nosotros`, blog y cualquier otra ruta.
> `agents.md` (§1, §3 y §7) exige seguir este documento antes de crear o modificar interfaces.
> Aprobado por el cliente el **2026-11-20**. Las decisiones marcadas como **«pendiente de aplicar»** aún no están en el código: este documento es la especificación a implementar, no una descripción del estado actual.

## 1. Principios

1. **Una sola identidad visual.** Todas las páginas comparten `Header`, `Footer`, tokens, tipografía y componentes. Ninguna landing «reinventa» el diseño.
2. **Navbar y footer en todas las rutas.** Decisión del cliente: las landings de servicio tienen **la misma estructura del home, es decir navbar, footer y diseño**. Interpretación acordada: mismo `Header`, mismo `Footer`, mismos tokens y mismos patrones de sección; **no** implica replicar todas las secciones del home dentro de cada landing.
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

Orden actual en `Home.tsx`: `Hero → Services → WhyChooseUs → Coverage → Tracking → About → Cta → Contact`.

**Orden acordado (pendiente de aplicar):**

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

- **Se retira `About` del home** y pasa a una landing propia `/nosotros`.
- **Se retira `Tracking`**: se desarrollará próximamente, pero hoy no se tiene. No dejar sección, ancla ni enlace visible apuntando a seguimiento.

## 5. Landings de servicio (×9)

Ruta `/servicios/:slug`. Los 9 `slug` son la fuente en `SERVICES[].slug` (`siteData.ts`), ya reutilizados por `FOOTER.servicesLinks`.

Estructura mínima de cada landing:

```
Header                          ← compartido
main
  Encabezado del servicio        (.section-label + .section-title + .section-subtitle)
  Contenido del servicio         (desde SERVICES[]; textos definitivos pendientes de F0)
  Bloque de beneficios / detalle (mismos componentes y tokens del home)
  CTA                            → /#contacto  vía homeAnchor()
  Contacto                       ← compartido, sin teléfono fijo
Footer                          ← compartido
```

- `useSeo()` con `title`/`description` **únicos por servicio**, `path: '/servicios/<slug>'`, `image` real y `jsonLd` de tipo `Service` + `BreadcrumbList`.
- Canonical y `og:image` usan el dominio confirmado `https://serfletar.com`.
- Añadir la URL al sitemap dinámico (F5).
- **Sin textos de relleno**: hasta que lleguen los textos de F0 solo se usa la información real ya presente en `SERVICES[]`.

## 6. Landing «Nosotros» (`/nosotros`)

- Misma estructura compartida (Header + Footer + diseño).
- Contenido: reutilizar `ABOUT` de `siteData.ts` (párrafos, misión, visión y valores) — es contenido real, no inventado.
- `useSeo()`: título y descripción propios, `path: '/nosotros'`, JSON-LD a definir (`Organization` / `AboutPage`).
- **Actualizar la navegación**: `NAV_LINKS[1]` y `FOOTER.quickLinks[2]` pasan de `#nosotros` a `/nosotros`. Al ser ruta absoluta, `homeAnchor()` la deja intacta y funciona desde cualquier subpágina.
- Registrar la ruta en `App.tsx` y en el sitemap.

## 7. Blog

- `/blog` (`BlogIndex`) y `/blog/:slug` (`BlogPost`) consumen `GET /api/blog` (solo `status = published`).
- Misma cabecera y pie que el resto del sitio; tarjetas con los mismos tokens, radios y sombras.
- `useSeo()` por ruta: `type: 'article'` en el detalle, `og:image` real y JSON-LD **`BlogPosting`**.
- El Markdown se **sanitiza antes de renderizar**; no insertar HTML procedente del `.md`.
- `/admin/blog` mantiene el diseño base, con `noindex` y `useSeo` propio.
- **No crear artículos de ejemplo**: `DB/seeds/blog/` sigue vacía hasta F0.

## 8. Contacto (datos confirmados, pendientes de aplicar)

| Dato | Valor confirmado | Dónde aplicarlo |
|---|---|---|
| Correo del formulario de contacto | `comercial@serfletar.com` | `COMPANY.email`, `CONTACT_TO_EMAIL` (`.env.example`, `.env`, `.env.prod`) |
| Correo del formulario de denuncias | `victor.vasquez@serfletar.com` | F7, **tras aval legal** |
| WhatsApp | `+57 301 385 06 85` (cliente: `3013850685`) | `COMPANY.whatsapp` → `wa.me/573013850685` |
| Teléfono fijo `+57 604 322 53 44` | **RETIRAR** | `COMPANY.phone`, `Footer.tsx`, `Contact.tsx` y `src/lib/seo.ts` |
| Dominio | `serfletar.com` (`https://serfletar.com`) | `SITE_URL`, `siteUrl`, canonical, JSON-LD y `robots.txt` |

- Al retirar el teléfono fijo, limpiar también `organizationJsonLd.telephone` y `contactPoint.telephone` en `src/lib/seo.ts`, donde está **hardcodeado en dos lugares**.
- Mantener el formato `+57 ...`: los enlaces `tel:` y `wa.me` eliminan los caracteres no numéricos.
- Formulario: estados `idle | sending | success | error` con `aria-live="polite"`, checkbox de autorización de tratamiento de datos y `servicio_slug` oculto al venir de una landing.
- Corregir al tocarlo: `Telefono` → `Teléfono`, `Correo electronico` → `Correo electrónico`, `Ubicacion` → `Ubicación`.

## 9. Secciones retiradas / fuera de alcance ahora

- `Tracking` (`Tracking.tsx`, `TRACKING` en `siteData.ts`, ancla `#seguimiento`): **retirado** hasta nuevo aviso. No mostrar UI inerte.
- `About` del home: se mueve a `/nosotros`.
- Satrack, redes sociales reales y cifras exactas: siguen pendientes de F0; los 4 enlaces del footer siguen siendo `href="#"`.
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
- `PROGRESO.md` (raíz) — acta de estado, confirmaciones F0 y backlog de estos ajustes.
- `C:\Users\Usuario\.opencode\plan\plan.md` — plan completo (**única copia canónica**; se eliminó el `plan.md` duplicado de la raíz).
- `Frontend/.agents/skills/` — skills locales de accessibility, seo, react-best-practices, vite y frontend-design.
