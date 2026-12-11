# diseño.md — Guía de diseño (Serfletar)

> **Norma obligatoria** para toda página nueva: landings de servicio, `/nosotros`, blog y cualquier otra ruta. `agents.md` (§1, §3, §7) exige seguirla.
> Aprobada e **implementada el 2026-11-20** (panel `/admin/blog` el 2026-11-21; canal de denuncias el 2026-11-23; diseño editorial con imágenes el 2026-11-24). Describe el estado actual; lo que sigue pendiente (F8, imágenes reales y redes) se indica expresamente.
> **Empresa: Serfletar S.A.S.** (nombre histórico; los textos del sitio siguen usando «Serfletar»). **Dominio canónico: `sfttransportes.com`** por decisión de gerencia (2026-12-11), para posicionar SFT. `serfletar.com` y los `www` redirigen 301 a `https://sfttransportes.com{uri}`; el correo sale por `no-reply@sfttransportes.com`. No cambiar nombres visibles ni JSON-LD a SFT sin decisión expresa del cliente. El flip del header (`logo1`/`logo2`) alterna ambas marcas; los textos usan «Serfletar».

## 1. Principios

1. **Una sola identidad visual**: `Header`, `Footer`, tokens, tipografía y componentes compartidos.
2. **Navbar y footer en todas las rutas**: las landings tienen la misma estructura del home (navbar, footer y diseño), **no** una réplica de todas sus secciones.
3. **Contenido desde `siteData.ts`**: no inventar datos; los textos aprobados viven en `SERVICE_CONTENT` y los 5 artículos en `DB/seeds/blog/`.
4. **Español (Colombia) con acentos**: corregir la deuda ortográfica al tocar un componente.
5. **SEO por ruta**: `useSeo()` con `title`, `description` y `path` únicos.
6. **Accesibilidad**: skills locales (`accessibility`, `seo`, `react-best-practices`, `frontend-design`), `prefers-reduced-motion`, `aria-live`, `alt` descriptivos, contraste AA.

## 2. Layout compartido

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

- `Header` lee `NAV_LINKS`/`COMPANY`; `Footer` lee `FOOTER`. No duplicar enlaces.
- **Navbar por ruta**: `Header` arranca **transparente** solo en las rutas con hero oscuro (`DARK_HERO_PATHS` en `siteData.ts`; hoy solo `/`). En el resto usa el estado **sólido** (`.header--scrolled`: fondo blanco, enlaces y burger oscuros) desde el primer render, porque el texto blanco sería ilegible sobre fondos claros. El scroll siempre fuerza el estado sólido. `BlogPost` pasa `solid={!coverUrl}` para recuperar el navbar transparente cuando el artículo tiene portada (B5).
- `ScrollManager` (`App.tsx`) gestiona scroll a anclas y al tope.
- Enlaces internos `<Link to={homeAnchor(href)}>` (`#x` → `/#x`); externos `<a target="_blank" rel="noopener noreferrer">`. **Nunca** `<a href="#...">`.
- Registrar la ruta en `App.tsx`, en `GET /sitemap.xml` y en `FOOTER.quickLinks` / `servicesLinks` si aplica.
- Admin y 404 llevan `noindex`; el **404 incluye `Header` y `Footer`** como cualquier otra ruta pública.

## 3. Sistema visual

| Elemento | Fuente |
|---|---|
| Marca | `--color-primary: #EF7B21` (`variables.css`) |
| Grises, texto, bordes, sombras | tokens de `variables.css` |
| Tipografía | Inter, escala `--font-size-*` |
| Espaciado | `--section-padding: 80px 0` (60px móvil), `--container-max: 1200px` |
| Contenedor / botones | `.container`, `.btn` + variantes |
| Encabezados | `.section-label`, `.section-title`, `.section-subtitle` |
| Breakpoint | `@media (max-width: 768px)` |

- Sin colores hardcodeados (excepciones: `global.css` `rgba(255,255,255,…)`, `Coverage.css` `rgba(0,0,0,0.1)`).
- CSS por componente, nomenclatura **BEM-ish**; cada `.tsx` importa su `.css`.
- Componentes funcionales con default export.
- Iconos SVG inline; en `Services.tsx` el `Record` `icons` va por `service.icon`.
- Imágenes reales y WebP sin metadatos. **No `loading="lazy"` en el hero** (es el LCP).

## 4. Estructura del home

```
Header
main
  Hero
  Services
  WhyChooseUs
  Clients        ← 10 logos reales del portafolio
  Coverage
  Cta
  Contact        ← formulario funcional
Footer
```

`About` se retiró del home → `/nosotros`. `Tracking` se eliminó por completo (componente, CSS, datos y ancla `#seguimiento`); Satrack se desarrollará próximamente.

## 5. Landings de servicio (×5)

Ruta `/servicios/:slug`; slugs en `SERVICES[].slug`, `FOOTER.servicesLinks` y `Backend/src/routes/sitemap.ts`. **Desde el portafolio actualizado (2026-11-24) solo son vigentes 5 servicios**: carga masiva, distribución corporativa, retiro/descontenerización (ITR), servicios integrales a la carga y vehículo de carga con tripulación. Se retiraron DTA, OTM, contenedores vacíos y póliza de amparo.

Estructura implementada en `ServiceLanding.tsx`:

```
Header
main
  .service-hero      etiqueta + H1 + subtítulo + 2 CTA (+ imagen opcional)   ← SERVICE_CONTENT
  .service-copy      párrafos + aside «Por qué con Serfletar» ← SERVICE_CONTENT
  .service-detail    «Otros servicios»: 8 tarjetas con datos reales
  Cta                → /#contacto
  Contact            ← compartido
Footer
```

- `useSeo()` con `metaTitle`/`metaDescription` únicos, `image` real, JSON-LD `@graph` **`Service` + `BreadcrumbList`**.
- **Imagen opcional en el hero**: `SERVICE_CONTENT[slug].image` (`{ src, alt }`) activa el hero con la imagen a sangre como fondo de toda la sección (`service-hero--media`), con overlay oscuro para el texto, `fetchPriority="high"` y sin `loading="lazy"` (es el LCP). El `Header` se vuelve transparente mientras haya imagen (patrón `solid={…}` de `BlogPost`) y pasa a sólido al hacer scroll. Si no hay `image`, el hero sigue siendo solo texto sobre `--bg-secondary` y el `Header` arranca sólido. Hoy la usan las 5 landings: `transporte-carga-masiva` (`/images/servicio-carga-masiva.webp`), `distribucion-corporativa` (`/images/distribucion-corporativa.webp`), `desembalaje-contenedores-itr` (`/images/desembalaje-contenedores-itr.webp`), `servicios-integrales-carga` (`/images/servicios-integrales-carga.webp`) y `vehiculo-con-conductor` (`/images/vehiculo-con-conductor.webp`); cada imagen también alimenta `og:image` y el `image` del JSON-LD `Service`.
- Slug inexistente → «Servicio no encontrado» con `noindex`, Header/Footer.
- Las 5 URLs y `/nosotros` están en el sitemap.
- **Contenido aprobado** en `SERVICE_CONTENT` (`siteData.ts`): desde el portafolio (2026-11-24), con detalle real de cada servicio y sin cifras nuevas. La sección de **clientes** está aprobada aparte (ver §9).

## 6. Landing «Nosotros» (`/nosotros`)

`Nosotros.tsx` reutiliza `About` + `Cta` con `<main className="page-main">` (compensa el header fijo), `useSeo` con `NOSOTROS` y JSON-LD `Organization`. `NAV_LINKS[2]` y `FOOTER.quickLinks[2]` son `/nosotros` (ruta absoluta; `homeAnchor` la deja intacta). Registrada en `App.tsx` y sitemap.

## 7. Blog (F6 + diseño editorial B0–B4)

- **5 artículos aprobados** en `DB/seeds/blog/*.md`, publicados con `npm run seed:blog` (`status = published`).
- `GET /api/blog` y `GET /api/blog/:slug` sirven solo `published` (incluyen `image` e `image_alt`).
- `BlogIndex.tsx`: `page-main` + *masthead* compacto (H1, subtítulo, buscador, orden y filtro por servicio), contador de resultados y grid uniforme de tarjetas `BlogCard` (3/2/1 columnas, **sin destacado** desde 2026-12-11) con portada, fecha, título, excerpt, tags y enlace.
- `BlogPost.tsx`: hero de portada a sangre (o **variante tipográfica** cuando no hay imagen), rail lateral con tags, cuerpo con capitular, figuras con pie, citas destacadas, artículos relacionados y `Cta`. `useSeo` con `type: 'article'`, `og:image` **absoluta** y JSON-LD **`BlogPosting`** con imagen absoluta.
- `lib/markdown.ts`: instancia propia de `Marked` cuyo renderer de `image` genera `<figure><img><figcaption>`; `DOMPurify` con allowlist que solo admite `src` de `/media/<clave>` y elimina `srcset`. El HTML crudo sigue eliminándose en el backend (`stripRawHtml`), pero la sintaxis Markdown de imágenes se conserva.
- Estilos en `pages.css` (`.blog__*`, `.blog-post__*`, `.post-*`) con tokens, breakpoint 768 px y `prefers-reduced-motion`. **Sin `loading="lazy"` en la portada (LCP)**: `fetchPriority="high"`; interiores con `lazy` + `decoding="async"`.
- El sitemap añade `/blog`, `/denuncias`, las 3 rutas legales y los `/blog/<slug>` publicados (**12 rutas fijas + N artículos**; 17 con los 5 aprobados).
- **`/admin/blog`**: panel propio con login compartido, subida de `.md` (`POST/PUT/DELETE /api/admin/posts`), `draft/published`, vista previa, listado y **biblioteca de imágenes**. Publica **sin deploy**; el sitemap dinámico se actualiza solo.

### Imágenes (B0–B4, aprobado el 2026-11-24)

| Decisión | Valor |
|---|---|
| Alojamiento | Volumen nombrado `blog_media_dev` / `blog_media` → `GET /media/<clave>` (público, caché inmutable). **No** bajo `/api/` porque `robots.txt` lo bloquea |
| Subida | `POST /api/admin/media` (multipart, `requireAdmin`), allowlist WebP/PNG/JPEG + magic bytes, máx. 8 de 4 MB; biblioteca **global reutilizable** con borrado protegido por guardia de referencias (`409` si está en uso) |
| Portada | `image: /media/<clave>` + `image_alt` en el frontmatter; el panel ofrece selector y texto alternativo |
| Imágenes interiores | `![Texto alternativo](/media/<clave> "Pie de foto")` → `<figure>` con `<figcaption>` |
| Sin imágenes | Hero y tarjetas **tipográficos** con filete de color. **No usar placeholders**; los 5 artículos aprobados siguen sin imágenes hasta que el cliente las aporte (B5) |

> Dependiente del cliente: imágenes reales **WebP sin metadatos**, `alt` y pies de foto; re-subida de los 5 artículos desde el panel. Norma de `agents.md`: no inventar datos.

## 8. Contacto (formulario funcional, 2026-11-20)

| Dato | Valor |
|---|---|
| Correo | `comercial@serfletar.com` (`COMPANY.email`, `CONTACT_TO_EMAIL`) |
| WhatsApp | `+57 301 385 06 85` → `wa.me/573013850685` |
| Teléfono fijo | Retirado de `siteData.ts`, `Footer.tsx`, `Contact.tsx`, `seo.ts` e `index.html` |
| Dominio sitio | `https://sfttransportes.com` (canonical; `serfletar.com` redirige) |
| Remitente correo | `no-reply@sfttransportes.com` (misma empresa; SFT es el nombre secundario) |

`Contact.tsx` implementa: `name`/`required`/`type` en los 5 campos, estados `idle | sending | success | error` con `aria-live="polite"`, **checkbox de autorización** enlazado al PDF legal, `servicio_slug` oculto desde la landing, **honeypot**, y widget **Cloudflare Turnstile** cargado dinámicamente (la site key pública llega por `GET /api/config`). `lib/api.ts` aísla `submitContact()`.

Corregidos: `Correo electrónico`, `Ubicación`, el crédito `Logística` del footer y, en F8, el resto de la deuda ortográfica de `Hero`, `Header`, `Services`, `WhyChooseUs` y `About`, centralizada en `siteData.ts`.

> `CONTACT.form`, `BLOG` y `SERVICE_LANDING` centralizan las etiquetas de UI en `siteData.ts`.

## 9. Estado de las secciones (retiradas, pendientes e implementadas)

- `Tracking`: eliminado por completo. Satrack pendiente de F0.
- `About` del home: movido a `/nosotros`.
- **Clientes**: sección propia en el home (`Clients/`), con 10 logos reales extraídos del portafolio, en WebP, con `alt` descriptivo, `loading="lazy"` y `prefers-reduced-motion`. Datos en `CLIENTS` / `CLIENTS_SECTION` (`siteData.ts`).
- 4 redes sociales: pendientes; los enlaces del footer siguen `href="#"`.
- Logo: flip 3D que alterna Serfletar y SFT (convivencia de marcas).

### Canal de denuncias (F7, implementado el 2026-11-23)

`Denuncias.tsx` sigue la norma de esta guía: `Header / main / Footer`, `<main className="page-main">`, `useSeo({ path: '/denuncias' })`, tokens de `variables.css` y estilos BEM-ish `.denuncia__*` en `pages.css` con `prefers-reduced-motion`.

```
Header
main
  .denuncia-hero        etiqueta + H1 + subtítulo
  .denuncia-body        aviso aprobado (aside) + formulario (grid 0.8/1.2)
  .denuncia-lookup      consulta de estado por radicado
Footer
```

- Contenido desde `DENUNCIAS` (`siteData.ts`): aviso de confidencialidad aprobado en `borradores/aviso-confidencialidad.md`, responsable del canal y etiquetas. **Sin datos inventados**.
- Formulario: tipo, descripción, anonimato, contacto opcional, adjuntos, consentimiento enlazado al PDF legal, honeypot y Turnstile (`lib/turnstile.ts` compartido con `Contact.tsx`). Estados con `aria-live="polite"`.
- Al enviar muestra el **radicado**; la consulta devuelve solo estado y fechas. Registrada en `App.tsx` y en el sitemap; el enlace ya existía en `FOOTER.legal[3]`.
- **`/admin/denuncias`** es un panel propio con `noindex` y sin Header/Footer (como `/admin/blog` y `/admin/login`): guardia de sesión, filtros, detalle, descarga de evidencias, cambio de estado, anonimización y contactos. Reutiliza los estilos `.admin__*`.

### Vistas legales (2026-12-05)

`/legal/:slug` (`LegalDocument.tsx`) sirve los 3 documentos legales aprobados: SARLAFT, Código de ética y Política de tratamiento de datos. Sigue el layout `Header / main / Footer`, `useSeo` con JSON-LD `WebPage` + `BreadcrumbList`, hero con metadatos (código, versión, fecha) y layout de dos columnas: navegación lateral entre documentos y visor de PDF embebido con descarga. Los PDF originales viven en `public/legal/` y se sirven desde el propio sitio; `FOOTER.legal` y los consentimientos de `Contact`/`Denuncias` apuntan a estas rutas internas. Contenido en `LEGAL_DOCUMENTS` (`siteData.ts`), sin inventar datos.

## 10. Checklist para una página nueva

1. ¿Layout `Header / main / Footer` y tokens de `variables.css`?
2. ¿`useSeo()` con `title`/`description`/`path` únicos y JSON-LD correcto?
3. ¿Registrada en `App.tsx`, navegación y sitemap?
4. ¿Enlaces internos con `<Link>` + `homeAnchor()` y externos con `rel="noopener noreferrer"`?
5. ¿Contenido de `siteData.ts` / API, **no inventado**?
6. ¿Acentos, `alt`, `prefers-reduced-motion`, contraste AA?
7. ¿Navbar legible en esa ruta (transparente solo con hero oscuro, sólido en el resto)?
8. `npm run lint` + `npm run build`; recarga directa sin 404.

## 11. Fuentes relacionadas

`agents.md` · `Frontend/AGENTS.md` · `PROGRESO.md` · `borradores/README.md` · `C:\Users\Usuario\.opencode\plan\plan.md` (única copia canónica) · `Frontend/.agents/skills/`.
