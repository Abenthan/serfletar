# Progreso del proyecto — Serfletar

> Acta de estado · 2026-11-24 (revisión: **cambio de alcance B0–B4, blog editorial con imágenes**; antes cierre de F7, F6 con `/admin/blog`, `zod` v4.6.7, smoke test F1, `diseño.md`, ajustes de frontend, desbloqueo de F0 e implementación de F2/F3/F5/F6 público)
> Antes de tocar código: `agents.md`, **`diseño.md` (norma obligatoria)**, `Frontend/AGENTS.md`, `borradores/README.md` y `C:\Users\Usuario\.opencode\plan\plan.md` (plan canónico único).

## Reanudación — primera comprobación de la próxima sesión

**Punto de pausa: 2026-11-24.** Los cambios de esta sesión están **commiteados localmente** en `main` (ver `git log -1 --oneline`); **NO se ha hecho push**. `origin` = `https://github.com/Abenthan/serfletar.git` y `main` sigue por delante → **decidir el push al reanudar**. Plan canónico único en `C:\Users\Usuario\.opencode\plan\plan.md`.

**Incluido en el commit local**:
- **F7**: canal de denuncias completo (radicado, anonimato, adjuntos, `/admin/denuncias`, auditoría y retención por anonimización).
- **B0–B4**: blog editorial de revista + biblioteca de imágenes `/media/<clave>` (subida desde `/admin/blog`, sin deploy).
- **Navbar**: orden `Inicio → Servicios → Nosotros → Blog → Contacto` (`NAV_LINKS` en `siteData.ts`); el footer ya tenía ese orden.
- Documentación viva actualizada (`diseño.md`, `agents.md`, `Frontend/AGENTS.md`, `DB/*`, `Frontend/README.md`, esta acta).

**NO incluido, trabajo del cliente — no tocar sin preguntar**: el archivo untracked `borradores/02-distribucion-corporativa-valle-de-aburra.md` y los cambios en la BD dev descritos más abajo.

**Validación ya hecha (no repetir)**: `lint` + `build` frontend ✅ · `build` + `test` backend ✅ **37/37** · `npm audit --omit=dev` ✅ **0 vulnerabilidades** (⚠️ el `npm audit` completo del frontend reporta **13 avisos solo de dev**; ver «Entorno y límites») · `docker compose … config -q` dev/prod ✅ · `health` ✅ · E2E completo de F7 y de B1–B4 dentro del contenedor ✅ (con limpieza: 0 datos de prueba). El `api` dev corre con `zod@4.6.7`; si cambian dependencias, usar `--renew-anon-volumes` (`agents.md` §4).

**Entorno vivo**: stack **dev** (`serfletar-dev`) con 3 contenedores `Up` (`db` healthy). Vite `:5173`, API `:3000`, Postgres `:5432`. Migraciones aplicadas: `001_init.sql`, `002_denuncias.sql` y **`003_blog_media.sql`**. Volúmenes `denuncia_adjuntos_dev` y **`blog_media_dev`** (0 ficheros tras la limpieza). El stack prod está **bajado**; su volumen `pgdata` se conserva. `docker compose -f … config -q` valida en dev y prod.

> ⚠️ **Estado de la BD dev (trabajo del cliente, NO restaurar sin preguntar)**: durante la revisión local se eliminó el post `distribucion-corporativa-valle-de-aburra` y se pasó a `draft` `modalidades-dta-y-otm` (24-11 11:36). Quedan **4 posts (3 publicados + 1 borrador)**, 0 contactos, 0 denuncias, 0 imágenes en `blog_media`. Por eso el sitemap devuelve **16 `<loc>`** ahora; el sitemap es **13 rutas fijas + N artículos publicados** (18 con los 5 aprobados). Los `.md` de `DB/seeds/blog/` siguen intactos en disco. Para restaurar: `npm run seed:blog` (reinserta el seed borrado) y republicar el borrador desde `/admin/blog`.

**Claves externas: AÚN NO CONFIGURADAS.** `.env` y `.env.prod` están sincronizados con `.env.example` (18 claves, sin BOM, sin las `SMTP_*` legacy): `RESEND_API_KEY`, `TURNSTILE_SITE_KEY` y `TURNSTILE_SECRET_KEY` **existen pero están vacías**; `MAIL_FROM` usa el valor de plantilla. En **dev** el backend omite envío/verificación con warning (modo degradado); en **prod falla cerrado** → **no desplegar**. El widget de Turnstile no se renderiza hasta que exista la site key. `.env.prod` conserva 4 `CHANGE_ME` (`POSTGRES_PASSWORD`, `DATABASE_URL`, `JWT_SECRET`, `ADMIN_PASSWORD`).

**Sin imágenes reales (B5 pendiente)**: el diseño de revista degrada a hero y tarjetas **tipográficos**. Los 5 artículos aprobados siguen sin portada. **No usar placeholders**.

**Orden de arranque:**

1. `git status -sb` + `git log -1 --oneline` para confirmar el punto de pausa.
2. `docker info` y `docker compose -f docker-compose.dev.yml ps`.
3. `curl.exe -s http://localhost:5173/api/health` → `{"ok":true,"db":"up"}`.
4. **Si el cliente ya dejó las claves en `.env` / `.env.prod`, recrear el contenedor** (el `env_file` se lee al crearlo; un `restart` NO basta). Al cambiar `env_file`, Compose recrea también `db`; el volumen nombrado conserva los datos:
   ```bash
   docker compose -f docker-compose.dev.yml up -d --force-recreate api
   ```
5. Comprobar `GET /api/config` → debe devolver la site key, y hacer un `POST /api/contactos` real para verificar que **llega el correo** a `comercial@serfletar.com` (criterio F2 pendiente de cerrar). Borrar después el registro de prueba.
6. Si las claves siguen sin estar, seguir en modo degradado y avanzar con código que no dependa de ellas.

> **No repetir** el smoke test de F1, la validación de F2/F3/F5/F6/F7/B0–B4 ni la migración a `zod` v4: están hechas y registradas más abajo. Solo revalidar si cambia la infraestructura o llegan las claves.

**Siguiente trabajo (en orden)**:
1. Decidir el **push** de los commits pendientes.
2. Decidir si se **restaura la BD dev** y qué hacer con el `.md` suelto de `borradores/` (ambos son trabajo del cliente).
3. **B5**: recibir imágenes reales WebP sin metadatos, `alt` y pies de foto; re-subir los 5 artículos con portada desde `/admin/blog`.
4. Claves **Resend/Turnstile** + DNS (`sfttransportes.com`) y aviso al admin M365; sustituir los 4 `CHANGE_ME` de `.env.prod` y servir HTTPS.
5. **Revisión final de jurídica** del aviso de denuncias.
6. **F8**: auditoría SEO/a11y, backup+restore probado (incluye `blog_media` y `denuncia_adjuntos`), prerender, documentación y smoke test en `:8086`.

## Resumen

Rediseño del sitio de **Serfletar S.A.S.** en monorepo de tres raíces: `Frontend/` (React 19 + Vite 8 + TS), `Backend/` (Node 22 + Express + TS), `DB/` (solo SQL). PostgreSQL 16 en Docker, repo git en la raíz.

> **Rebranding**: `serfletar.com` y `sfttransportes.com` son **la misma empresa**; la marca Serfletar está siendo reemplazada por **SFT**. Explica el flip 3D del header (`logo1` viejo / `logo2` nuevo) y que el correo salga por `sfttransportes.com`. El sitio sigue publicándose como Serfletar hasta que se cierre el cambio de marca.

## Estado de fases

| Fase | Estado | Nota |
|---|---|---|
| **F0** Confirmaciones | ✅ **Desbloqueado** | Solo quedan claves/verificación externas y redes |
| **F1** Cimiento backend/DB | ✅ | Smoke test OK en dev + prod |
| **F4** Router SPA + SEO | ✅ | `lint`/`build` OK |
| Compose dev/prod | ✅ | Ambos levantan los 3 servicios |
| **F2** API de contacto | ✅ | `POST /api/contactos` con Resend, Zod, rate-limit, honeypot y Turnstile |
| **F3** Frontend de contacto | ✅ | `lib/api.ts` + `Contact.tsx` funcional con estados, consentimiento y `aria-live` |
| **F5** 9 landings | ✅ | Estructura + **textos aprobados** aplicados desde `SERVICE_CONTENT` |
| **F6** Blog opción C | ✅ **Cerrado** | 5 artículos publicados, `GET /api/blog*`, `BlogIndex`/`BlogPost`, `BlogPosting`, sitemap dinámico y **`/admin/blog` + `/api/admin/posts`** (publicación `.md` sin deploy) |
| **F7** Denuncias | ✅ **Cerrado** | Radicado, anonimato, adjuntos, consulta de estado, panel `/admin/denuncias`, auditoría inmutable y retención por anonimización. Ver sección F7 |
| **F8** Cierre/auditoría | ⚪ Pendiente | — |

## Decisiones de F0 (2026-11-20)

| Ítem | Decisión |
|---|---|
| Dominio del sitio | `serfletar.com` → `https://serfletar.com` |
| Correo de contacto | `comercial@serfletar.com` (`CONTACT_TO_EMAIL`) |
| Correo de denuncias | `victor.vasquez@serfletar.com` (`REPORT_TO_EMAIL`) — responsable: Víctor Vásquez, coordinador administrativo |
| WhatsApp | `+57 301 385 06 85`; teléfono fijo retirado |
| Cifras | **Confirmadas**: `+15 años`, `+100 vehículos`, `100% territorio`, `24/7` |
| Textos | Borradores redactados por el desarrollador, **aprobados** por el cliente, tono comercial |
| Satrack / Tracking | Retirado del alcance actual |
| Proveedor de correo | **Resend** con dominio remitente `sfttransportes.com` (mismo grupo; el cliente controla su DNS) |
| CAPTCHA | **Sí**, Cloudflare Turnstile |
| Redes sociales | Pendientes (footer sigue con `href="#"`) |
| Aval legal | Concedido: anonimato permitido, aviso redactado, retención sugerida, publicación autorizada |

### Modelo de correo

Un **solo remitente** `no-reply@sfttransportes.com` envía a ambos destinatarios; `Reply-To` es el correo del visitante. No se crean buzones nuevos. `SITE_URL` (`serfletar.com`) sigue siendo el canonical/SEO; `sfttransportes.com` es **solo** el dominio de envío.

## Implementación F2/F3/F5/F6 (2026-11-20)

### Backend

- **Eliminado `nodemailer`** (`npm uninstall`): Resend se usa por **API HTTP con `fetch`** nativo de Node 22 → sin SMTP, sin dependencia vulnerable. `npm audit --omit=dev` pasó de 2 a **1 high** (solo `zod`).
- `config/env.ts`: `CONTACT_TO_EMAIL`, `REPORT_TO_EMAIL`, `MAIL_FROM`, `RESEND_API_KEY`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`.
- `schemas/contacto.schema.ts`: Zod con `consentimiento: literal(true)`, honeypot y token de Turnstile.
- `services/mailer.ts`: `POST https://api.resend.com/emails`; sin API key en desarrollo advierte y omite el envío, en **producción falla cerrado**.
- `services/turnstile.ts`: verificación en `siteverify`; sin secret en desarrollo omite con warning, en producción falla cerrado.
- `routes/contactos.ts`: rate-limit 10/15 min, honeypot (respuesta falsa sin insertar), `INSERT` con `ip_hash` SHA-256, consentimiento con timestamp, correo con `Reply-To`, `201 {ok, id}`.
- `routes/config.ts`: `GET /api/config` expone solo la **site key pública** de Turnstile (así no hacen falta variables `VITE_*` ni build args).
- `routes/blog.ts`: `GET /api/blog` y `GET /api/blog/:slug`, solo `status = published`.
- `routes/sitemap.ts`: ahora consulta `posts` y **tolera fallo de BD** (devuelve las rutas estáticas). 17 URLs en ese momento: `/`, `/nosotros`, `/blog`, 9 servicios y 5 artículos (**hoy 18**, al añadir `/denuncias` en F7).
- `app.ts`: monta `/api/config`, `/api/contactos`, `/api/blog` (además de los anteriores). `trust proxy: 1` conservado.
- Tests: **5/5** (`health.test.js` + `contacto.test.js`).

### Frontend

- `lib/api.ts`: `submitContact`, `getPublicConfig`, `getBlogPosts`, `getBlogPost` aislados (plan §6).
- `Contact.tsx`: formulario funcional con `name`/`required`/`type`, estados `idle|sending|success|error`, `aria-live="polite"`, checkbox de autorización enlazado al PDF legal, `servicio_slug` oculto desde la landing, honeypot y widget de Turnstile cargado dinámicamente.
- `SERVICE_CONTENT` en `siteData.ts`: los 9 textos aprobados (H1, subtítulo, párrafos, beneficios y meta por ruta) consumidos por `ServiceLanding.tsx`.
- `BlogIndex.tsx` / `BlogPost.tsx`: Header/Footer, `useSeo()` por ruta, tarjetas, JSON-LD **`BlogPosting`** y Markdown renderizado con **`marked` + `DOMPurify`** (sanitizado antes de `dangerouslySetInnerHTML`).
- `pages.css`: estilos para copy de landings, formulario, blog y `prefers-reduced-motion`.
- Dependencias nuevas: `marked`, `dompurify`.

### Seeds

Los 5 artículos aprobados se copiaron de `borradores/blog/` a `DB/seeds/blog/` y se publicaron con `npm run seed:blog` → **`count: 5`**, `posts = 5`, `status = published`.

### Validación extremo a extremo (stack dev)

| Comprobación | Resultado |
|---|---|
| `npm run lint` + `npm run build` (Frontend) | ✅ 59 módulos |
| `npm run build` + `npm test` (Backend) | ✅ 5/5 |
| `GET /api/config` | `{"turnstileSiteKey":null}` (sin claves aún) |
| `GET /api/blog` | 5 artículos, acentos correctos en BD |
| `GET /sitemap.xml` | 17 `<loc>` |
| `POST /api/contactos` válido | `201 {"ok":true,"id":"…"}` → 1 fila en `contactos` con `ip_hash` |
| `POST /api/contactos` con honeypot | `201 {"ok":true,"id":null}` → **no inserta** |
| Logs | `RESEND_API_KEY ausente… (modo desarrollo)` y `to: comercial@serfletar.com` |

> Se actualizaron `.env` y `.env.prod` (gitignorados, sin tocar secretos) con `CONTACT_TO_EMAIL` y `REPORT_TO_EMAIL`, y se recreó el contenedor `api` para que tomara el cambio.

## Implementación F6 — panel de administración (2026-11-21)

### Backend

- `routes/adminPosts.ts` montado en `/api/admin/posts`, con `requireAdmin` en todo el router: `GET /` (listado con `body_md`), `POST /` (`201`, `ON CONFLICT` → `409`), `PUT /:slug` (exige que el `slug` del frontmatter coincida con la ruta; `404` si no existe) y `DELETE /:slug` (borrado definitivo; el sitemap se actualiza solo al consultar `published`).
- `routes/auth.ts`: `GET /api/admin/session` (protegido, para la guardia del panel) y `POST /api/admin/logout` (limpia la cookie `admin_token`). El JWT es *stateless*: el logout borra la cookie, **no revoca el token** hasta su expiración (8 h).
- `schemas/post.schema.ts`: Zod para `status` y frontmatter (`title`, `slug` kebab-case, `excerpt`, `author`, `image`, `tags`, `date` como `string` o `Date` de YAML), con normalización de los tipos que devuelve `gray-matter`.
- `services/markdown.ts`: `stripRawHtml()` elimina HTML crudo y comentarios del cuerpo, preservando bloques de código e inline code. Defensa en profundidad: `BlogPost.tsx` ya sanitiza con `marked` + `DOMPurify` al renderizar.
- Subida con `multer` (`memoryStorage`, 512 KB, 1 archivo, allowlist MIME + extensión `.md`) o `body_md` por texto; `gray-matter` separa frontmatter y cuerpo; consultas parametrizadas; `published_at` se preserva al republicar.
- Tests: **14/14** (9 nuevos en `tests/adminPosts.test.js`, sin depender de BD).

### Frontend

- `lib/api.ts`: `ApiError`, `getAdminSession`, `adminLogout`, `getAdminPosts`, `createAdminPost`, `updateAdminPost` y `deleteAdminPost` aislados, con `credentials: 'include'`.
- `AdminBlog.tsx` sustituye al stub: guardia de sesión (`→ /admin/login` si `401`), listado con estado, **Editar** (reconstruye el `.md` desde las columnas), **Publicar/Despublicar**, **Eliminar** con confirmación inline, formulario con archivo `.md` o textarea, selector `draft/published`, vista previa con `marked` + `DOMPurify` y `aria-live`. `noindex` y sin Header/Footer (como `AdminLogin`).
- Estilos `.admin__*` en `pages.css` con tokens, responsive 768 px y `prefers-reduced-motion`.

### Validación extremo a extremo (stack dev)

| Comprobación | Resultado |
|---|---|
| `GET /api/admin/session` y `/api/admin/posts` sin cookie | `401` |
| Login real + `GET /api/admin/session` / `GET /api/admin/posts` | `200` / 5 artículos |
| `POST` multipart `.md` en `draft` | `201`, **no** aparece en `GET /api/blog` |
| `PUT` a `published` | `200`, `GET /api/blog/:slug` `200`, sitemap **18** `<loc>` |
| `PUT` con `slug` del frontmatter distinto de la ruta | `400` |
| `DELETE` | `200`, sitemap de vuelta a **17** `<loc>` |
| `POST /api/admin/logout` | `200` con `Set-Cookie` de borrado |
| HTML crudo (`<script>`, `<b>`) en el cuerpo | eliminado; `<b>` dentro de bloque de código **conservado** |
| Limpieza | 0 artículos de prueba, **5 posts** intactos |
| `lint` + `build` (Frontend) / `build` + `test` (Backend) | ✅ / ✅ 14/14 |
| `docker compose … config -q` (dev y prod) | ✅ |

## Migración a `zod` v4 (2026-11-21)

- **`zod@4.6.7`** instalado de forma deliberada (`npm install zod@^4.6.7`), **sin** `npm audit fix --force`. `npm audit` y `npm audit --omit=dev` → **0 vulnerabilidades** (era 1 `high` por `<4.6.6`).
- v4 elimina `ZodError.prototype.flatten()`: los tres usos (`routes/auth.ts`, `routes/contactos.ts` y `routes/adminPosts.ts`) pasan a **`z.flattenError(error)`**, que conserva el mismo shape `{ formErrors, fieldErrors }` en las respuestas `400`.
- `z.string().email()` y `z.string().url()` siguen funcionando (marcados como *deprecated* en v4); `tsc` compila sin cambios adicionales.
- Tests **14/14** y E2E en dev con la versión nueva: `400` con `fieldErrors` (sin `500`), login, sesión, alta/publicación/borrado de posts y sitemap 17 ↔ 18.
- ⚠️ **Trampa operativa**: en dev `api` usa un volumen anónimo para `/app/node_modules`. Recrear el contenedor con `--build` **no** renueva ese volumen, así que el runtime seguía con `zod@3` y `z.flattenError` lanzaba `TypeError` → `500`. Tras cambiar dependencias hay que usar:
  ```bash
  docker compose -f docker-compose.dev.yml up -d --build --force-recreate --renew-anon-volumes api
  ```
  Verificado con `docker exec serfletar-api-dev node -e "console.log(require('zod/package.json').version)"` → `4.6.7`.

## Implementación F7 — Canal de denuncias (2026-11-23)

### Backend y BD

- **`DB/migrations/002_denuncias.sql`**: secuencia `denuncia_radicado_seq` y columnas nuevas en `denuncias` (`nombre`, `email`, `telefono`, `consentimiento`, `consentimiento_at`, `ip_hash`, `closed_at`, `anonimizado_at`) + índices de estado y retención. Aplicada en el stack dev (`schema_migrations` = 2).
- **`POST /api/denuncias`** (público): Zod v4, rate-limit 10/15 min, honeypot (respuesta falsa sin insertar), Turnstile, `ip_hash` SHA-256, consentimiento con timestamp, hasta **3 adjuntos de 2 MB** con allowlist MIME + extensión + **verificación de bytes mágicos**, y radicado atómico `DEN-AAAA-000000` vía `nextval`. Transacción única para denuncia + evento + adjuntos; si falla, rollback y borrado de ficheros. Correo a `REPORT_TO_EMAIL` **solo con metadatos** (radicado, tipo, fecha), sin contenido ni adjuntos.
- **`GET /api/denuncias/:radicado`** (público, rate-limit 30/15 min): devuelve **solo** radicado, estado y fechas.
- **`/api/admin/denuncias`** (🔒 `requireAdmin`): `GET /` listado con filtro por estado, adjuntos y eventos agregados; `PATCH /:id/estado` (`recibido|en_revision|cerrado`, escribe en `denuncia_eventos` y fija `closed_at` al cerrar); `POST /:id/anonimizar`; `GET /:id/adjuntos/:key` descarga autenticada (`Cache-Control: no-store`, `Content-Disposition: attachment`).
- **`/api/admin/contactos`** (🔒): listado de leads que también estaba pendiente en el plan §4.
- **`services/denuncias.ts`**: `anonymizeReport()` borra adjuntos (fila + fichero), vacía descripción y datos de contacto, marca `anonimizado_at` y conserva `denuncia_eventos` (trigger inmutable, `ON DELETE RESTRICT`). **`services/attachments.ts`**: almacenamiento fuera del webroot, nombre UUID aleatorio, `sha256`, modo `0600`.
- **`requireAdmin`** ahora expone el payload del JWT en `res.locals.admin` para el `actor` de la auditoría.
- **`errorHandler`**: los errores de parseo de JSON (`statusCode` 4xx) ya no se convierten en `500`.
- **Sitemap**: añadida `/denuncias` → **18 `<loc>`**.
- **Retención**: `Backend/src/db/anonymizeExpired.ts` + `npm run retention:denuncias` (en prod, `node dist/db/anonymizeExpired.js`) anonimiza los casos con `closed_at` de hace **12 meses**, según `borradores/aviso-confidencialidad.md`. Probado en dev.

### Frontend

- **`Denuncias.tsx`** sustituye al stub: `Header / main / Footer`, `useSeo`, aviso aprobado, tipo, descripción, **opción anónima**, contacto opcional, adjuntos, consentimiento enlazado al PDF legal, honeypot y Turnstile (hook compartido `lib/turnstile.ts`, reusado por `Contact.tsx`). Muestra el **radicado** y permite **consultar el estado** con `aria-live`.
- **`AdminDenuncias.tsx`** (`/admin/denuncias`, `noindex`, guardia de sesión): filtros, detalle, descarga de evidencias, cambio de estado, anonimización con confirmación y sección de contactos. Enlace cruzado con `/admin/blog`.
- `lib/api.ts`: funciones aisladas `submitReport`, `getReportStatus`, `getAdminReports`, `updateAdminReportEstado`, `anonymizeAdminReport`, `adminAttachmentUrl`, `getAdminContacts`. `DENUNCIAS` en `siteData.ts` con el texto aprobado; estilos `.denuncia__*` y `.admin__card*` en `pages.css`.

### Infraestructura

- Volumen nombrado **`denuncia_adjuntos_dev` / `denuncia_adjuntos`** montado en `/app/storage/denuncias` del servicio `api` en ambos compose; `DENUNCIAS_STORAGE_DIR` se fija en `environment`. `Backend/storage/` (uso local sin Docker) está en `.gitignore`. `nginx.conf` ya permitía 10 MB.

### Validación extremo a extremo (stack dev)

| Comprobación | Resultado |
|---|---|
| `health` y migración `002` | ✅ `{"ok":true,"db":"up"}`, 2 migraciones |
| `POST /api/denuncias` con PDF | `201` `DEN-2026-000002`, 1 fila, 1 adjunto, evento `radicacion` |
| `GET /api/denuncias/:radicado` | Solo estado y fechas |
| Honeypot / MIME no permitido | `201 radicado:null` sin insertar / `400` |
| `GET /api/admin/denuncias` sin y con sesión | `401` / listado completo |
| `PATCH …/estado` → `cerrado` → `en_revision` | `200` + 2 eventos `cambio_estado` |
| Descarga de adjunto autenticada | `200 application/pdf` |
| `POST …/anonimizar` y `retention:denuncias` | Contenido/contacto/adjuntos suprimidos, eventos conservados, **0 ficheros** en el volumen |
| Limpieza | 0 denuncias, 0 eventos, 0 adjuntos, 0 contactos; **5 posts** y **1 admin** intactos; secuencia reiniciada |
| `lint`+`build` (Frontend) / `build`+`test` (Backend) | ✅ / ✅ **28/28** |
| `docker compose … config -q` dev/prod | ✅ |

> El correo de notificación se omite con *warning* en dev (sin `RESEND_API_KEY`); en producción **falla cerrado**.

## Cambio de alcance B0–B4 — Blog editorial con imágenes (2026-11-24)

> Decisiones aprobadas por el cliente: **alojamiento A** (subida desde el panel, sin deploy), **biblioteca global reutilizable**, **diseño de revista tal cual** y **sin imágenes reales aún** (mecanismo y diseño primero, contenido en B5).

### Backend y BD

- **`DB/migrations/003_blog_media.sql`**: tabla `blog_media` (`storage_key`, `mime`, `size`, `sha256`, `width`, `height`, `alt`, `created_at`) y columna `posts.image_alt`. Aplicada en dev (`schema_migrations` = 3).
- **`services/blogMedia.ts`**: allowlist WebP/PNG/JPEG + verificación de magic bytes, máx. 8 imágenes de 4 MB, nombre UUID aleatorio, `sha256`, modo `0600`, fuera del webroot.
- **`GET /media/:key`** (público): sirve la imagen con `Content-Type` y `Cache-Control: public, max-age=31536000, immutable`. **No bajo `/api/`** porque `robots.txt` tiene `Disallow: /api/` y Google no indexaría las imágenes ni el `og:image`.
- **`/api/admin/media`** (🔒): `GET` listado, `POST` subida multipart con `meta` JSON (`alt`, `width`, `height`), `DELETE` con **guardia de referencias** (`409` si algún `posts.image` o `body_md` usa la clave).
- **`adminPosts.ts` / `post.schema.ts` / `blog.ts`**: `image_alt` en frontmatter, `POST/PUT` y en la API pública.
- `nginx.conf` (`location /media/`) y `vite.config.ts` (`'/media': apiProxy`) proxían la nueva ruta. Volúmenes `blog_media_dev` / `blog_media` en `/app/storage/blog-media` en ambos compose; `BLOG_MEDIA_DIR` en `environment`.

### Frontend

- **`lib/markdown.ts`**: instancia propia de `Marked` cuyo renderer de `image` produce `<figure><img><figcaption>` desde `![alt](/media/clave "Pie")`; se desenvuelve el `<p>` generado y `DOMPurify` solo admite `src` bajo `/media/<uuid>.(webp|png|jpg)` (y elimina `srcset`). Reusado por `BlogPost.tsx` y la vista previa de `AdminBlog.tsx`.
- **`BlogPost.tsx`**: hero de portada a sangre (`fetchPriority="high"`, sin lazy) **o variante tipográfica sin imagen**, rail lateral con tags, capitular, citas destacadas, artículos relacionados y `Cta`. `og:image` y `BlogPosting.image` **absolutos**.
- **`BlogIndex.tsx` + `BlogCard`**: *masthead*, artículo destacado a todo el ancho y grid editorial con portada opcional; sin portada se usa un filete de color, **sin placeholders**.
- **`AdminBlog.tsx`**: biblioteca de imágenes (subida con `alt` y dimensiones leídas en el navegador), botón «Insertar» que escribe el Markdown, selector de portada y `image_alt`.
- `pages.css`: `.post-*`, `.blog-masthead__*`, `.blog__card-media`, `.admin__media-*`, breakpoint 768 px y `prefers-reduced-motion`.

### Validación extremo a extremo (stack dev)

| Comprobación | Resultado |
|---|---|
| Migración `003` y columna `image_alt` | ✅ |
| `POST /api/admin/media` con PNG real + `meta` | `201`, 1 fila con `alt`, `width`, `height` |
| `GET /media/<key>` directo y por proxy Vite | `200 image/png` en ambos |
| `POST /api/admin/posts` con portada e imagen con pie | `201`, `image_alt` persistido, sintaxis `![...]` conservada por `stripRawHtml` |
| `GET /api/blog*` | Incluye `image` e `image_alt`; cuerpo con la imagen Markdown |
| `DELETE /api/admin/media/<key>` referenciada | `409` (guardia) |
| Renderer `Marked` | ✅ `<figure>` + `<figcaption>` y sin `<p><figure>` (verificado con script temporal) |
| Módulos nuevos servidos por Vite | ✅ 6/6 sin errores de importación |
| Limpieza | 0 posts de prueba, 0 `blog_media`, 0 ficheros en el volumen, fixture temporal borrada |
| `lint`+`build` / `build`+`test` / `config -q` | ✅ / ✅ **37/37** / ✅ |

> **No se publicó contenido inventado**: los 5 artículos aprobados siguen sin imágenes hasta B5. El diseño degrada correctamente a hero/tarjetas tipográficos.

## Borradores

`borradores/` se conserva como registro de lo aprobado: `README.md`, `landings.md`, `blog/*.md`, `aviso-confidencialidad.md`. Ya no son «pendientes de aprobación»: están aplicados, **incluido el aviso de confidencialidad en F7**. Ver `borradores/README.md`.

## Smoke test de F1 (2026-11-20)

- **Prod** (`docker compose -f docker-compose.prod.yml up --build -d`): 3 contenedores, `:8086/api/health` → `{"ok":true,"db":"up"}`, `:5432` inaccesible, `001_init.sql` aplicada, 7 tablas, trigger inmutable, `try_files`, headers, sitemap, login 400/401.
- **Dev** (`up --build -d --wait`): `pgdata_dev` vacío → migración desde cero; Vite `:5173`, API `:3000`, Postgres `:5432`; `create:admin` y **login de éxito** (`200`, cookie `admin_token` 8 h, JWT `rol=admin`).

## Ajustes de frontend anteriores (2026-11-20)

1. ✅ 9 landings con navbar, footer y diseño del home.
2. ✅ `diseño.md` como guía.
3. ✅ `agents.md` remite a `diseño.md`.
4. ✅ `/nosotros` creada; `About` fuera del home; nav → `/nosotros`.
5. ✅ `Tracking` eliminado (componente, CSS, `TRACKING`, ancla `#seguimiento`).
6. ✅ Contacto sin teléfono fijo, correo y WhatsApp nuevos, acentos corregidos.

**Home**: `Hero → Services → WhyChooseUs → Coverage → Cta → Contact`.

## Pendientes

1. **Claves externas** (no bloquean el código, sí el envío real): crear cuenta Resend, verificar `sfttransportes.com` en DNS (SPF/DKIM/DMARC), obtener `RESEND_API_KEY`; crear widget Turnstile y obtener `TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY`. Ponerlas en `.env` / `.env.prod`, **nunca versionadas ni por chat**. Avisar a quien administre los buzones M365 de `serfletar.com` para que permita el remitente externo. Sin ellas, el correo de **contacto y de denuncias** no sale en producción.
2. **B5 — imágenes reales del blog** (depende del cliente): aportar WebP sin metadatos, `alt` y pies de foto; re-subir los 5 artículos con portada desde `/admin/blog`. Hoy el diseño degrada a variante tipográfica; **no usar placeholders**.
3. **Revisión final de jurídica** del aviso antes de activar el canal en producción (recomendación del propio borrador aprobado).
4. **Restaurar la BD dev si procede**: hay 1 seed eliminado y 1 artículo en borrador por la revisión local (ver «Reanudación»). No se tocó para no sobrescribir trabajo del cliente.
5. **Redes sociales** del footer (4 enlaces `href="#"`).
6. **Rebranding SFT**: cuando se cierre, revisar nombres visibles, JSON-LD, `MAIL_FROM` y el flip del logo.
7. **F8**: auditoría SEO/a11y, backup+restore probado (**incluye `blog_media` y `denuncia_adjuntos`**), prerender (decisión), documentación y smoke test final.
8. **Dependencias de desarrollo del frontend**: `npm audit` completo reporta 13 avisos (9 moderados, 4 altos) en `devDependencies`; `npm audit --omit=dev` sigue en **0**. Resolver con `npm audit fix` (sin `--force`) y reconstruir con `--renew-anon-volumes`.

## Comandos

```bash
# Frontend (desde Frontend/)
npm ci && npm run lint && npm run build

# Backend (desde Backend/)
npm ci && npm run build && npm test
npm run seed:blog
npm run retention:denuncias   # en prod: node dist/db/anonymizeExpired.js

# Stacks (desde la RAÍZ, siempre con -f)
docker compose -f docker-compose.dev.yml up --build -d --wait
docker compose -f docker-compose.prod.yml up --build -d
```

## Entorno y límites conocidos

- Windows PowerShell 5.1: **`&&` no es válido** → `;` + `$LASTEXITCODE`. Los scripts npm sí lo usan vía `cmd.exe`. Además, al pasar JSON a `curl.exe` hay que usar `-d "@archivo"`: las comillas se pierden en la línea de comandos.
- Docker CLI 29 / Compose v5 / daemon operativo. Siempre `-f`; no hay `docker-compose.yml` por defecto.
- `.env.example` es la plantilla tracked; `.env` y `.env.prod` están gitignorados. **Sustituir todos los `CHANGE_ME` de `.env.prod` y servir HTTPS antes de desplegar**.
- En **desarrollo**, sin claves de Resend/Turnstile el backend **omite envío y verificación con warning**; en **producción falla cerrado** (no se puede desplegar sin ellas).
- En dev `server.ts` no falla si las migraciones fallan y `/api/health` hace solo `SELECT 1`: verificar `schema_migrations` (deben estar `001_init.sql`, `002_denuncias.sql` y `003_blog_media.sql`).
- **Sitemap dinámico**: 13 rutas fijas + N artículos `published`. El número de `<loc>` cambia al publicar/despublicar; no es una cifra fija (18 con los 5 aprobados, 16 con el estado actual de la BD dev).
- **Imágenes del blog**: ruta pública `/media/<clave>` (no `/api/`, bloqueado por `robots.txt`). Biblioteca global en `blog_media`; borrar una imagen en uso devuelve `409`. Tanto `blog_media` como `denuncia_adjuntos` son volúmenes que deben entrar en el backup de F8.
- **`GET /api/admin/media`** y `GET /media/:key` requieren que el stack tenga el volumen `blog_media*` montado; en ejecución local sin Docker se usa `Backend/storage/` (gitignorado).
- En la imagen prod no hay `tsx`: usar `node dist/db/*.js` (migraciones, seeds y `anonymizeExpired.js`).
- En dev, `/app/node_modules` es un **volumen anónimo en `frontend` y en `api`**: al cambiar dependencias (o al reconstruir el stack) hay que usar `--renew-anon-volumes` o el contenedor conserva los paquetes viejos. Síntoma en frontend: `Failed to resolve import "dompurify"` / `"marked"` en Vite, aunque la imagen sí los tenga. Comando: `docker compose -f docker-compose.dev.yml up -d --force-recreate --renew-anon-volumes --wait`. Ver sección de `zod` v4 para el caso del backend.
- En dev `:3000` expuesto: con `trust proxy: 1`, un `X-Forwarded-For` falsificado puede evadir el rate-limit (solo dev).
- **Adjuntos de denuncias**: volúmenes `denuncia_adjuntos_dev` / `denuncia_adjuntos` en `/app/storage/denuncias`, fuera del webroot. El `env_file` no define la ruta; la fija `environment` en los compose.
- `denuncia_eventos` es inmutable y `ON DELETE RESTRICT` → la retención se hace por **anonimización**, nunca borrando la fila de `denuncias`.
- SPA: `<title>` estático hasta `useSeo`; prerender en F8.
- `DB/` solo SQL; volúmenes `pgdata_dev` / `pgdata`; migrador propio con `schema_migrations`.
- Plan canónico único en `C:\Users\Usuario\.opencode\plan\plan.md` (se eliminó el duplicado de la raíz).

## Siguiente paso recomendado

1. Aportar las **claves de Resend y Turnstile** y verificar el DNS → el formulario de contacto y el aviso de denuncias envían correos de verdad (criterio F2 «llega el correo»).
2. Push de los commits pendientes y revisión de jurídica del aviso.
3. **F8**: auditoría, backups, prerender, documentación y smoke test final.
