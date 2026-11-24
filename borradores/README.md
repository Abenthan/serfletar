# Borradores de contenido — Serfletar

> **Estado: APROBADOS POR EL CLIENTE el 2026-11-20 y ya aplicados al proyecto** (el aviso de confidencialidad se aplicó en F7 el 2026-11-23).
> Esta carpeta se conserva como registro de lo que se aprobó. El contenido definitivo vive en `siteData.ts` (`SERVICE_CONTENT` y `DENUNCIAS`), `Frontend/src/pages/ServiceLanding.tsx`, `Frontend/src/pages/Denuncias.tsx` y `DB/seeds/blog/`.

## Qué se aprobó y dónde quedó

| Borrador | Destino definitivo |
|---|---|
| `landings.md` (9 textos, tono comercial) | `Frontend/src/data/siteData.ts` → `SERVICE_CONTENT`; consumidos por `ServiceLanding.tsx` |
| `blog/*.md` (5 artículos) | `DB/seeds/blog/*.md` → importados a `posts` con `npm run seed:blog` (`count: 5`) |
| `aviso-confidencialidad.md` | `Frontend/src/data/siteData.ts` → `DENUNCIAS.notice`, mostrado en `Denuncias.tsx`; retención por anonimización en `Backend/src/services/denuncias.ts` y `anonymizeExpired.ts` |

## Reglas que se aplicaron al redactar

- Solo datos reales y confirmados: los 9 `SERVICES[]` (`title` / `description`), `ABOUT`, `COVERAGE_CITIES`, `+15 años` y las cifras confirmadas (`+100 vehículos`, `100% territorio`, `24/7`).
- **Sin** clientes, casos de éxito, certificaciones, precios, normas, plazos, coberturas nuevas ni estadísticas inventadas.
- Español (Colombia) con acentos correctos, tono comercial B2B.
- Los artículos omiten `image` en el frontmatter: no hay imagen real de blog y la guía prohíbe placeholders.

## Temas del blog (aprobados)

1. Cómo elegir el transporte de carga masiva para tu operación
2. Distribución corporativa: claves para entregas puntuales en el Valle de Aburrá
3. Modalidades DTA y OTM: cuándo usar cada una en tu cadena logística
4. Desembalaje de contenedores (ITR): qué implica para tu importación
5. Por qué una flota propia y fidelizada reduce riesgos en tu operación

## Nota sobre el rebranding

`serfletar.com` y `sfttransportes.com` son **la misma empresa**: la marca Serfletar está siendo reemplazada por **SFT**. Eso explica el flip 3D del header (`logo1` = Serfletar, `logo2` = SFT) y que el correo transaccional salga por `sfttransportes.com`. Los textos aprobados mantienen «Serfletar» porque el sitio aún se publica bajo esa marca; cuando se cierre el rebranding habrá que revisar nombres, JSON-LD y el nombre visible del remitente.
