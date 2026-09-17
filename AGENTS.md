# AGENTS.md — Guía del proyecto

## Proyecto

Landing page corporativa de una sola página para **Serfletar S.A.S.** (transporte de carga terrestre y logística en Colombia). Rediseño del sitio WordPress actual (`serfletar.com`).

- **Framework**: React 19 + TypeScript + Vite 8
- **Lenguaje del contenido**: Español (Colombia) — todo el texto de la UI debe mantener acentos y ortografía correcta (no se usa la forma sin acentos del placeholder original).

## Comandos

```bash
npm run dev      # servidor de desarrollo
npm run build    # compilación de producción (tsc -b && vite build)
npm run lint     # eslint
npm run preview  # previsualizar build
```

Siempre ejecutar `npm run lint` y `npm run build` después de modificar código.

## Estructura

- `src/data/siteData.ts` — **única fuente de contenido** (empresa, servicios, secciones, footer). Editar aquí para cambiar textos, sin tocar componentes.
- `src/components/<Sección>/` — cada sección tiene su `.tsx` y `.css` propio.
- `src/styles/variables.css` — tokens de diseño (colores, tipografía, espaciado).
- `src/styles/global.css` — estilos base y utilidades (`.container`, `.btn`, `.section-label`, etc.).
- `public/images/` — logo1.svg, logo2.svg, fotoHero.png, favicon.svg.
- `index.html` — meta tags SEO (título, descripción, Open Graph).

## Convenciones

- **No agregar comentarios** al código salvo que se pida.
- Los componentes siguen el patrón: sección con `id` de ancla, `container`, `section-label`, `section-title`.
- El footer usa `FOOTER.legal[]` para enlaces externos legales (PDFs del sitio actual) con `external: true`.
- Usar los tokens CSS de `variables.css`, no colores hardcodeados (marca: `#EF7B21`).
- Respetar el patrón de componentes default-export por carpeta.

## Contenido y datos del cliente

- Los datos provienen del sitio real `serfletar.com` (tel `(604) 322 53 44`, WhatsApp `300 966 66 19`, dirección Carrera 46 #32-90 Medellín, 9 servicios, +15 años).
- **Placeholders pendientes de confirmar con el cliente** (marcados en `siteData.ts`):
  - Correo electrónico (`contacto@serfletar.com` no publicado en el sitio actual).
  - Cifras exactas de vehículos, ciudades y clientes.
- No inventar datos de contacto ni estadísticas de la empresa.