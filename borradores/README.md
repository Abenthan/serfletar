# Borradores de contenido — Serfletar

> **Estado: PROPUESTA PENDIENTE DE APROBACIÓN DEL CLIENTE (2026-11-20).**
> Estos textos **no son datos reales publicados**: son borradores redactados por el desarrollador para que el cliente los revise, corrija y apruebe.
> Autorizado por el cliente el 2026-11-20, **tono comercial**.

## Reglas aplicadas

- Redactados **solo** a partir de contenido ya existente y confirmado: los 9 `SERVICES[]` (`title` / `description`), `ABOUT` (historia, misión, visión, valores), `COVERAGE_CITIES`, `+15 años` y las cifras confirmadas por el cliente (`+100 vehículos`, `100% territorio`, `24/7`, `+15 años`).
- **No se han inventado**: clientes, casos de éxito, certificaciones, precios, normas, plazos, coberturas nuevas ni estadísticas.
- Español (Colombia), acentos correctos, tono comercial B2B.
- Los artículos **omiten `image` en el frontmatter** a propósito: no existe aún una imagen real de blog y la guía (`DB/seeds/blog/README.md`) prohíbe placeholders. Se añadirá cuando el cliente aporte las imágenes.

## Contenido

| Archivo | Qué contiene |
|---|---|
| `landings.md` | Borradores de las **9 landings de servicio**: H1, subtítulo, párrafos, beneficios, CTA y meta `title` / `description` por ruta |
| `blog/*.md` | **5 artículos** con frontmatter válido, listos para copiar a `DB/seeds/blog/` tras aprobación |
| `aviso-confidencialidad.md` | Aviso de confidencialidad del canal de denuncias + política de retención sugerida |

## ⚠️ No publicar todavía

- **NO** copiar `blog/*.md` a `DB/seeds/blog/`: `npm run seed:blog` los insertaría con `status = published` y aparecerían en línea sin aprobación.
- **NO** pegar todavía los textos de `landings.md` en `siteData.ts` ni en `Frontend/src/pages/ServiceLanding.tsx`.
- Cuando el cliente apruebe (total o por partes), se mueven a su destino definitivo y se actualiza `PROGRESO.md`.

## Temas propuestos para el blog

1. Cómo elegir el transporte de carga masiva para tu operación
2. Distribución corporativa: claves para entregas puntuales en el Valle de Aburrá
3. Modalidades DTA y OTM: cuándo usar cada una en tu cadena logística
4. Desembalaje de contenedores (ITR): qué implica para tu importación
5. Por qué una flota propia y fidelizada reduce riesgos en tu operación

## Cómo aprobar

Basta con indicar qué textos se aprueban, corregir los que se quieran cambiar o sustituir los temas del blog. También se puede aprobar por partes (por ejemplo, primero las 9 landings y después los artículos).
