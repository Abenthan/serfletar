# Artículos iniciales del blog

Coloca aquí los archivos `.md` de los **artículos reales** aprobados por el cliente. No se incluyen artículos de ejemplo ni contenido inventado (regla de `AGENTS.md`: *no inventar datos*).

`npm run seed:blog` (en `Backend/`) lee todos los `*.md` de esta carpeta, parsea el frontmatter y los inserta en la tabla `posts` con `status = published`. Es idempotente: `ON CONFLICT (slug) DO NOTHING`.

## Formato del frontmatter

```md
---
title: "Título del artículo"
slug: "titulo-del-articulo"
date: 2026-11-19
modified: 2026-11-19
author: "Equipo Serfletar"
excerpt: "Resumen breve para el listado y para og:description."
image: /images/blog/ejemplo.webp
tags: [transporte, logistica]
---

Cuerpo del artículo en **Markdown**.
```

| Campo | Obligatorio | Uso |
|---|---|---|
| `title` | sí | `posts.title`, `<title>` y `og:title` |
| `slug` | sí | Clave primaria y URL `/blog/<slug>`; debe ser único |
| `date` | no | `published_at` (por defecto `now()`) |
| `modified` | no | Documental; `updated_at` lo gestiona la API |
| `author` | no | `posts.author` y `BlogPosting.author` |
| `excerpt` | no | Listado y meta description |
| `image` | no | Portada: `/media/<clave>` (o URL absoluta); alimenta `og:image`, JSON-LD y el hero |
| `image_alt` | no | Texto alternativo de la portada |
| `servicio` | no | Tema/filtro del blog: uno de los 5 slugs de servicio vigentes (`posts.service_slug`) |
| `tags` | no | Lista de etiquetas |

## Imágenes en el cuerpo y portada

Las imágenes se suben desde **`/admin/blog` → Biblioteca de imágenes** (`POST /api/admin/media`) y se sirven por `GET /media/<clave>`. No se añaden archivos a esta carpeta ni a `Frontend/public/`: así se mantiene la publicación **sin deploy**.

```md
---
title: "Título del artículo"
slug: "titulo-del-articulo"
image: "/media/72db5461-67fb-46ba-abe6-71c9dd0feaef.png"
image_alt: "Vehículo de carga en ruta"
---

Párrafo de entrada.

![Vehículo de carga en ruta](/media/72db5461-67fb-46ba-abe6-71c9dd0feaef.webp "Pie de foto opcional")
```

- La sintaxis `![alt](url "pie")` genera `<figure>` + `<figcaption>` en el artículo.
- Solo se admiten `src` bajo `/media/` (WebP, PNG o JPEG); el HTML crudo se elimina por seguridad.
- Usa siempre `alt` descriptivo. **Sin placeholders**: si no hay imagen real, omite `image` y la portada usa la variante tipográfica.
- Las imágenes son una biblioteca **global reutilizable**; no se pueden borrar mientras algún artículo las referencie.

## Publicación posterior

A partir de la entrega, el administrador **no edita esta carpeta**: publica desde `/admin/blog` subiendo un `.md` con el mismo formato. El contenido queda en Postgres; esta carpeta solo sirve para la carga inicial. Los 5 artículos aprobados omiten `image` porque aún no se han entregado imágenes reales.
