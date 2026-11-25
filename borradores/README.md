# Borradores de contenido — Serfletar

> **Estado: APROBADOS POR EL CLIENTE el 2026-11-20 y ya aplicados al proyecto** (el aviso de confidencialidad se aplicó en F7 el 2026-11-23).
> Esta carpeta se conserva como registro de lo que se aprobó. El contenido definitivo vive en `siteData.ts` (`SERVICE_CONTENT` y `DENUNCIAS`), `Frontend/src/pages/ServiceLanding.tsx`, `Frontend/src/pages/Denuncias.tsx` y `DB/seeds/blog/`.

## Qué se aprobó y dónde quedó

| Borrador | Destino definitivo |
|---|---|
| `landings.md` (registro histórico de 9 textos; hoy **5 vigentes** según el portafolio) | `Frontend/src/data/siteData.ts` → `SERVICE_CONTENT`; consumidos por `ServiceLanding.tsx` |
| `blog/*.md` (5 artículos) | `DB/seeds/blog/*.md` → importados a `posts` con `npm run seed:blog` (`count: 5`) |
| `aviso-confidencialidad.md` | `Frontend/src/data/siteData.ts` → `DENUNCIAS.notice`, mostrado en `Denuncias.tsx`; retención por anonimización en `Backend/src/services/denuncias.ts` y `anonymizeExpired.ts` |

## Reglas que se aplicaron al redactar

- Solo datos reales y confirmados: los 9 `SERVICES[]` (`title` / `description`), `ABOUT`, `COVERAGE_CITIES`, `+15 años` y las cifras confirmadas (`+100 vehículos`, `100% territorio`, `24/7`).
- **Sin** casos de éxito, certificaciones de la empresa, precios, normas, plazos, coberturas nuevas ni estadísticas inventadas. Los **10 clientes** y el detalle de capacidades (montacargas, grúas, puertos) se aprobaron aparte el 2026-11-24 desde el portafolio actualizado.
- Español (Colombia) con acentos correctos, tono comercial B2B.
- Los artículos omiten `image` en el frontmatter: no hay imagen real de blog y la guía prohíbe placeholders.

## Actualización desde el portafolio (2026-11-24)

El cliente indicó que el **Portafolio Serfletar Actualizado** es la fuente más reciente de la empresa. Se aprobaron y aplicaron:

- **Misión y Visión**: reemplazadas por las del portafolio (la Visión fija el horizonte 2028).
- **Servicios vigentes**: solo los 5 del portafolio. Se retiraron del sitio las landings de `modalidad-dta`, `modalidad-otm`, `contenedores-vacios` y `poliza-amparo-mercancias` (de `SERVICES`, `SERVICE_CONTENT`, `FOOTER.servicesLinks` y del sitemap). Se conservan los slugs de los 5 restantes por estabilidad de URL.
- **Sección de clientes**: 10 logos reales (`Frontend/public/images/clientes/*.webp`), extraídos del PDF, con `alt` descriptivo.
- **Enfoque B2B**: se mantiene; no se incorporó «B2C» aunque el PDF lo menciona.
- **«Paqueteo»** y **«profesionales integrales en logística»**: incluidos en `ABOUT`, `HERO` y el footer tal como aparecen en el PDF.
- **Detalle de `SERVICE_CONTENT`**: 1 origen→1 destino / 1 origen→3 destinos, puertos de Buenaventura y Cartagena, desconsolidación en patio de maniobras, carga suelta, protocolos de seguridad y conteo, montacargas de 2,5 a 25 t, grúas de 20 a 100 t, estibadores, patines, cama baja, planchón, formación y certificación de operadores, y «tripulación» en vez de «conductor».
- **Datos de contacto**: **sin cambios**. El cliente confirmó que los correctos son los que ya tiene el sitio (`+57 301 385 06 85`, sin teléfono fijo). Se descartan `604 322 5344`, `301 781 7691` y el placeholder `www.sitioincreible.com` del PDF.

> ⚠️ **Pendiente de decisión**: el artículo `03-modalidades-dta-y-otm.md` sigue en `DB/seeds/blog/` y en `borradores/blog/`. En la BD dev está en `draft` por decisión del cliente, pero si se publica haría referencia a servicios ya retirados. No se ha borrado nada sin autorización.

## Temas del blog (aprobados)

1. Cómo elegir el transporte de carga masiva para tu operación
2. Distribución corporativa: claves para entregas puntuales en el Valle de Aburrá
3. Modalidades DTA y OTM: cuándo usar cada una en tu cadena logística *(⚠️ referencia servicios retirados del sitio el 2026-11-24; pendiente de decisión del cliente)*
4. Desembalaje de contenedores (ITR): qué implica para tu importación
5. Por qué una flota propia y fidelizada reduce riesgos en tu operación

## Nota sobre el rebranding

`serfletar.com` y `sfttransportes.com` son **la misma empresa**: la marca Serfletar está siendo reemplazada por **SFT**. Eso explica el flip 3D del header (`logo1` = Serfletar, `logo2` = SFT) y que el correo transaccional salga por `sfttransportes.com`. Los textos aprobados mantienen «Serfletar» porque el sitio aún se publica bajo esa marca; cuando se cierre el rebranding habrá que revisar nombres, JSON-LD y el nombre visible del remitente.
