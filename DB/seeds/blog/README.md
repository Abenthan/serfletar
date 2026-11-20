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
| `image` | no | `og:image` (usar imagen real, no placeholder) |
| `tags` | no | Lista de etiquetas |

## Publicación posterior

A partir de la entrega, el administrador **no edita esta carpeta**: publica desde `/admin/blog` subiendo un `.md` con el mismo formato. El contenido queda en Postgres; esta carpeta solo sirve para la carga inicial.
