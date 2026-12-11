# Serfletar — Sitio Web (Rediseño)

Landing page corporativa para **Serfletar S.A.S.**, empresa colombiana de transporte de carga terrestre y logística. Propuesta de rediseño del sitio actual (`serfletar.com`), construida con React + TypeScript + Vite.

## Contenido

- **Empresa**: Serfletar S.A.S., más de 15 años de experiencia, flota propia y fidelizada de toda denominación.
- **Servicios**: 5 servicios vigentes según el portafolio actualizado (transporte de carga masiva, distribución corporativa B2B, retiro y descontenerización ITR, servicios integrales a la carga y vehículo de carga con tripulación). Se retiraron DTA, OTM, contenedores vacíos y póliza de amparo.
- **Clientes**: 10 logos reales del portafolio (Inder, Alcaldía de Medellín, FedEx, 4-72, MT Montacargas y Transportes, Estra, Corbeta, Procables, Domina Entrega Total y Familia), en WebP con `alt` descriptivo.
- **Blog**: 5 artículos aprobados y publicados desde `DB/seeds/blog/`.
- **Contacto**: correo `comercial@serfletar.com`, WhatsApp `+57 301 385 06 85`, dirección Carrera 46 #32-90 Medellín. Sin teléfono fijo.
- **Cifras**: `+15 años`, `+100 vehículos`, `100% territorio`, `24/7`, confirmadas.
- **Legal**: SARLAFT, código de ética, política de tratamiento de datos y formulario de denuncias.

Toda la información editable está en `src/data/siteData.ts` (`SERVICE_CONTENT` incluye los 5 textos de landing, `CLIENTS` los 10 logos y `ABOUT` la misión y visión del portafolio).

## Secciones

1. Header / menú
2. Hero
3. Servicios (5 vigentes)
4. Por qué elegirnos
5. Clientes (10 logos reales del portafolio)
6. Cobertura nacional
7. CTA
8. Contacto (formulario funcional + correo + WhatsApp)
9. Footer

Páginas propias: `/nosotros`, 5 landings `/servicios/<slug>`, `/blog`, `/blog/<slug>`, `/denuncias` y los paneles `/admin/blog` y `/admin/denuncias`. **Todas son páginas reales**; ya no quedan stubs. El blog usa diseño editorial con portada e imágenes interiores subidas desde el panel (`/media/<clave>`), sin deploy.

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
| `GET /sitemap.xml` | ✅ 12 rutas fijas + N artículos publicados (17 con los 5 aprobados) |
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

cp .env.example .env.prod    # generar secretos propios; en el VPS ya está configurado
docker compose -f docker-compose.prod.yml up --build -d --wait
```

| | Desarrollo | Producción |
|---|---|---|
| Frontend | Vite `:5173` | nginx `127.0.0.1:8086` (Caddy delante) |
| API | `tsx watch` `:3000` | `node dist/server.js` (interno) |
| Postgres | `:5432` publicado | solo red interna |
| Volumen | `pgdata_dev` | `pgdata` |

`.env` y `.env.prod` están gitignorados. En producción activar HTTPS (`COOKIE_SECURE=true`). `nginx.conf` proxía `/api/`, `/media/` y `/sitemap.xml` y hace de fallback del SPA.

**Producción real** (VPS Hostinger, `/var/www/serfletar`): Caddy → `reverse_proxy 127.0.0.1:8086`. El frontend se compila dentro de la imagen nginx; para actualizar, `git fetch origin`, `git reset --hard origin/main` y `docker compose -f docker-compose.prod.yml up -d --build --wait`. Ver `server.md`.

## Confirmaciones del cliente (2026-11-20)

- **Dominio del sitio**: `https://sfttransportes.com` (canónico por decisión de gerencia, 2026-12-11). `serfletar.com`, `www.serfletar.com` y `www.sfttransportes.com` redirigen 301 a él.
- **Correos**: `comercial@serfletar.com` (contacto) y `victor.vasquez@serfletar.com` (denuncias; responsable Víctor Vásquez, coordinador administrativo).
- **WhatsApp**: `+57 301 385 06 85`; retirado el teléfono fijo.
- **Cifras y textos**: confirmados y aprobados.
- **Marcas**: **Empresa: Serfletar S.A.S.** (nombre histórico; los textos del sitio siguen usando «Serfletar»). **Dominio canónico: `sfttransportes.com`** por decisión de gerencia (2026-12-11), para posicionar SFT. `serfletar.com` y los `www` redirigen 301 a `https://sfttransportes.com{uri}`; el correo sale por `no-reply@sfttransportes.com`. No cambiar nombres visibles ni JSON-LD a SFT sin decisión expresa del cliente.
- **Envío de correo**: **Resend** con remitente `no-reply@sfttransportes.com` (el cliente controla su DNS). Un solo remitente para ambos formularios; los destinatarios no cambian.
- **CAPTCHA**: Cloudflare Turnstile (sí).
- **Canal de denuncias**: anonimato permitido, aviso redactado, retención sugerida y publicación autorizadas.
- **Satrack**: retirado del alcance actual.

> En desarrollo, sin claves de Resend/Turnstile el backend omite envío y verificación con warning; en producción **ya están configuradas** (2026-12-04) y el flujo E2E está verificado.

## Pendientes

- Crear cuenta **Resend**, verificar `sfttransportes.com` en DNS (SPF/DKIM/DMARC) y obtener `RESEND_API_KEY`; crear el widget **Turnstile** y obtener `TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY`. Ponerlas en `.env` / `.env.prod` (**nunca versionadas ni por chat**) y avisar al administrador M365 de `serfletar.com` para que permita el remitente externo.
- **Revisión final de jurídica** del aviso de confidencialidad antes de activar el canal de denuncias en producción.
- **B5 (cliente)**: aportar imágenes reales WebP sin metadatos, `alt` y pies de foto, y re-subir los 5 artículos con portada desde `/admin/blog`. Hoy el diseño degrada a hero/tarjetas tipográficos; no se usan placeholders.
- **Redes sociales** reales del footer (hoy `href="#"`).
- **Dependencias de desarrollo**: resuelto en F8 con `npm audit fix` (sin `--force`); `npm audit` completo y `--omit=dev` están en **0 vulnerabilidades**.
- **F8**: en curso. Backup+restore de la BD **y de los volúmenes** `blog_media*` / `denuncia_adjuntos*` probado en dev, deuda ortográfica corregida y centralizada en `siteData.ts`, limpieza de assets sin uso, `og:image` obsoleto, espaciado de `/nosotros`, navbar por ruta y 404 corregidos. Faltan prerender (decisión), contraste AA (decisión de diseño), claves externas, B5, revisión de jurídica y smoke test final en `:8086`.
- **Artículo DTA/OTM**: `DB/seeds/blog/03-modalidades-dta-y-otm.md` sigue en los seeds (en `draft` en la BD dev). Referencia servicios ya retirados del sitio; decidir si se conserva, se reescribe o se retira.
