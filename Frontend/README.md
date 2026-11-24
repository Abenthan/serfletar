# Serfletar — Sitio Web (Rediseño)

Landing page corporativa para **Serfletar S.A.S.**, empresa colombiana de transporte de carga terrestre y logística. Propuesta de rediseño del sitio actual (`serfletar.com`), construida con React + TypeScript + Vite.

## Contenido

- **Empresa**: Serfletar S.A.S., más de 15 años de experiencia, flota propia y fidelizada de toda denominación.
- **Servicios**: 9 servicios reales con textos aprobados (carga masiva, distribución corporativa, ITR, DTA y OTM, contenedores vacíos, vehículo con conductor, servicios integrales y póliza de amparo).
- **Blog**: 5 artículos aprobados y publicados desde `DB/seeds/blog/`.
- **Contacto**: correo `comercial@serfletar.com`, WhatsApp `+57 301 385 06 85`, dirección Carrera 46 #32-90 Medellín. Sin teléfono fijo.
- **Cifras**: `+15 años`, `+100 vehículos`, `100% territorio`, `24/7`, confirmadas.
- **Legal**: SARLAFT, código de ética, política de tratamiento de datos y formulario de denuncias.

Toda la información editable está en `src/data/siteData.ts` (`SERVICE_CONTENT` incluye los 9 textos de landing).

## Secciones

1. Header / menú
2. Hero
3. Servicios (9)
4. Por qué elegirnos
5. Cobertura nacional
6. CTA
7. Contacto (formulario funcional + correo + WhatsApp)
8. Footer

Páginas propias: `/nosotros`, 9 landings `/servicios/<slug>`, `/blog`, `/blog/<slug>`, `/denuncias` y los paneles `/admin/blog` y `/admin/denuncias`. **Todas son páginas reales**; ya no quedan stubs. El blog usa diseño editorial con portada e imágenes interiores subidas desde el panel (`/media/<clave>`), sin deploy.

> `Nosotros` y `Tracking` se retiraron del home: la primera pasó a `/nosotros` y la segunda queda fuera del alcance actual (Satrack próximamente).

## Arquitectura

Monorepo con tres raíces: `Frontend/` (este proyecto), `Backend/` (API Express + TS), `DB/` (solo SQL). `borradores/` guarda el registro del contenido aprobado. Los compose, el `.gitignore` y `.env.example` están en la raíz.

| Pieza | Estado |
|---|---|
| `POST /api/contactos` | ✅ Zod + rate-limit + honeypot + Turnstile + Resend |
| `lib/api.ts` + `Contact.tsx` | ✅ formulario funcional con estados, consentimiento y `aria-live` |
| `GET /api/blog*` | ✅ solo `published`, con `image` e `image_alt` |
| `BlogIndex` / `BlogPost` | ✅ diseño editorial de revista, `useSeo`, `BlogPosting` con imagen absoluta, Markdown sanitizado con figuras y pies |
| `GET /media/:key` | ✅ imágenes del blog servidas desde volumen, caché inmutable |
| `GET /sitemap.xml` | ✅ 13 rutas fijas + N artículos publicados (18 con los 5 aprobados) |
| `/api/admin/posts` + `GET /api/admin/session` | ✅ `requireAdmin`, `multer` + `gray-matter` + Zod, HTML crudo eliminado |
| `AdminBlog` | ✅ guardia de sesión, listado, edición, `draft/published`, borrado, vista previa y biblioteca de imágenes |
| `GET/POST/DELETE /api/admin/media` | ✅ allowlist MIME + magic bytes, biblioteca global con guardia de referencias |
| `POST /api/denuncias` + `GET /api/denuncias/:radicado` | ✅ radicado, anonimato, adjuntos con allowlist MIME + magic bytes, honeypot, Turnstile y correo solo con metadatos |
| `Denuncias.tsx` | ✅ aviso aprobado, radicado y consulta de estado con `aria-live` |
| `/api/admin/denuncias` + `AdminDenuncias` | ✅ filtros, descarga de evidencias, cambio de estado, auditoría y retención por anonimización |
| `GET /api/admin/contactos` | ✅ listado de leads protegido |

## Diseño

**`diseño.md`** (raíz) es la norma obligatoria para landings, `/nosotros` y blog: navbar/footer compartidos, tokens de `variables.css`, `useSeo()` por ruta y estructura acordada. `agents.md` y `Frontend/AGENTS.md` remiten a él.

## Scripts

Frontend, desde `Frontend/`:

```bash
npm ci
npm run dev      # Vite :5173
npm run build    # tsc -b && vite build
npm run lint     # eslint
npm run preview
```

Backend, desde `Backend/`: `npm ci`, `npm run build`, `npm test`, `npm run dev`, `npm run migrate`, `npm run create:admin`, `npm run seed:blog`, `npm run retention:denuncias`.

## Despliegue

Dos stacks Compose en la raíz (siempre con `-f`):

```bash
cp .env.example .env
docker compose -f docker-compose.dev.yml up --build -d --wait

cp .env.example .env.prod    # sustituir TODOS los CHANGE_ME
docker compose -f docker-compose.prod.yml up --build -d
```

| | Desarrollo | Producción |
|---|---|---|
| Frontend | Vite `:5173` | nginx `:8086` |
| API | `tsx watch` `:3000` | `node dist/server.js` (interno) |
| Postgres | `:5432` publicado | solo red interna |
| Volumen | `pgdata_dev` | `pgdata` |

`.env` y `.env.prod` están gitignorados. En producción activar HTTPS (`COOKIE_SECURE=true`). `nginx.conf` proxía `/api/` y `/sitemap.xml` y hace de fallback del SPA.

## Confirmaciones del cliente (2026-11-20)

- **Dominio del sitio**: `serfletar.com` (`https://serfletar.com`).
- **Correos**: `comercial@serfletar.com` (contacto) y `victor.vasquez@serfletar.com` (denuncias; responsable Víctor Vásquez, coordinador administrativo).
- **WhatsApp**: `+57 301 385 06 85`; retirado el teléfono fijo.
- **Cifras y textos**: confirmados y aprobados.
- **Rebranding**: `serfletar.com` y `sfttransportes.com` son la **misma empresa**; Serfletar está siendo reemplazada por **SFT**. Explica el flip del logo y el dominio de envío.
- **Envío de correo**: **Resend** con remitente `no-reply@sfttransportes.com` (el cliente controla su DNS). Un solo remitente para ambos formularios; los destinatarios no cambian.
- **CAPTCHA**: Cloudflare Turnstile (sí).
- **Canal de denuncias**: anonimato permitido, aviso redactado, retención sugerida y publicación autorizadas.
- **Satrack**: retirado del alcance actual.

> En desarrollo, sin claves de Resend/Turnstile el backend omite envío y verificación con warning; en producción **falla cerrado**.

## Pendientes

- Crear cuenta **Resend**, verificar `sfttransportes.com` en DNS (SPF/DKIM/DMARC) y obtener `RESEND_API_KEY`; crear el widget **Turnstile** y obtener `TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY`. Ponerlas en `.env` / `.env.prod` (**nunca versionadas ni por chat**) y avisar al administrador M365 de `serfletar.com` para que permita el remitente externo.
- **Revisión final de jurídica** del aviso de confidencialidad antes de activar el canal de denuncias en producción.
- **B5 (cliente)**: aportar imágenes reales WebP sin metadatos, `alt` y pies de foto, y re-subir los 5 artículos con portada desde `/admin/blog`. Hoy el diseño degrada a hero/tarjetas tipográficos; no se usan placeholders.
- **Redes sociales** reales del footer (hoy `href="#"`).
- **Rebranding SFT**: cuando se cierre, revisar nombres visibles, JSON-LD y `MAIL_FROM`.
- **Dependencias de desarrollo**: `npm audit` completo reporta 13 avisos solo en `devDependencies`; `npm audit --omit=dev` está en 0. Resolver con `npm audit fix` (sin `--force`) antes de F8.
- **F8**: auditoría SEO/a11y, backup+restore probado y smoke test final.
