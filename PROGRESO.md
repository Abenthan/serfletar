# Progreso del proyecto — Serfletar

> Acta de estado · 2026-11-21 (revisión: **cierre de F6 con `/admin/blog` y migración a `zod` v4.6.7**; antes smoke test F1, `diseño.md`, ajustes de frontend, desbloqueo de F0 e implementación de F2/F3/F5/F6 público)
> Antes de tocar código: `agents.md`, **`diseño.md` (norma obligatoria)**, `Frontend/AGENTS.md`, `borradores/README.md` y `C:\Users\Usuario\.opencode\plan\plan.md` (plan canónico único).

## Reanudación — primera comprobación de la próxima sesión

**Estado guardado**: working tree **limpio**, rama `main`. Últimos commits: `34474a7` (`zod` v4.6.7 + `z.flattenError`, audit limpio), `b60d06b` (F6 `/admin/blog`), `c745bf6` (acta anterior). `origin` existe (`https://github.com/Abenthan/serfletar.git`) pero **`main` no está sincronizado** (`git status -sb` muestra los commits pendientes) → **no se ha hecho push**; decidirlo al reanudar. Plan canónico único en `C:\Users\Usuario\.opencode\plan\plan.md`.

**Validación ya hecha (no repetir)**: `lint` + `build` frontend ✅ · `build` + `test` backend ✅ **14/14** · `npm audit` y `--omit=dev` ✅ **0 vulnerabilidades** · `docker compose … config -q` dev/prod ✅ · `health` ✅ · sitemap **17** `<loc>` · E2E de `/admin/blog` y de `zod` v4 dentro del contenedor ✅. El `api` dev corre con `zod@4.6.7`; si cambian dependencias, usar `--renew-anon-volumes` (`agents.md` §4).

**Entorno vivo**: stack **dev** (`serfletar-dev`) con 3 contenedores `Up` (`db` healthy). Vite `:5173`, API `:3000`, Postgres `:5432`. Volumen `pgdata_dev` con **5 artículos publicados, 1 admin y 0 contactos**. El stack prod está **bajado**; su volumen `pgdata` se conserva. `docker compose -f … config -q` valida en dev y prod.

**Claves externas: AÚN NO CONFIGURADAS.** `.env` y `.env.prod` están sincronizados con `.env.example` (18 claves, sin BOM, sin las `SMTP_*` legacy): `RESEND_API_KEY`, `TURNSTILE_SITE_KEY` y `TURNSTILE_SECRET_KEY` **existen pero están vacías**; `MAIL_FROM` usa el valor de plantilla. En **dev** el backend omite envío/verificación con warning (modo degradado); en **prod falla cerrado** → **no desplegar**. El widget de Turnstile no se renderiza hasta que exista la site key. `.env.prod` conserva 4 `CHANGE_ME` (`POSTGRES_PASSWORD`, `DATABASE_URL`, `JWT_SECRET`, `ADMIN_PASSWORD`).

**Orden de arranque:**

1. `docker info` y `docker compose -f docker-compose.dev.yml ps`.
2. `curl.exe -s http://localhost:5173/api/health` → `{"ok":true,"db":"up"}`.
3. **Si el cliente ya dejó las claves en `.env` / `.env.prod`, recrear el contenedor** (el `env_file` se lee al crearlo; un `restart` NO basta). Al cambiar `env_file`, Compose recrea también `db`; el volumen nombrado conserva los datos:
   ```bash
   docker compose -f docker-compose.dev.yml up -d --force-recreate api
   ```
4. Comprobar `GET /api/config` → debe devolver la site key, y hacer un `POST /api/contactos` real para verificar que **llega el correo** a `comercial@serfletar.com` (criterio F2 pendiente de cerrar). Borrar después el registro de prueba.
5. Si las claves siguen sin estar, seguir en modo degradado y avanzar con código que no dependa de ellas.

> **No repetir** el smoke test de F1, la validación de F2/F3/F5/F6 ni la migración a `zod` v4: están hechas y registradas más abajo. Solo revalidar si cambia la infraestructura o llegan las claves.

**Siguiente trabajo**: F7 → F8. Ver *Pendientes*.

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
| **F7** Denuncias | 🟡 Aval concedido | Aviso y retención aprobados; se implementa **al final** |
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
- `routes/sitemap.ts`: ahora consulta `posts` y **tolera fallo de BD** (devuelve las rutas estáticas). 17 URLs: `/`, `/nosotros`, `/blog`, 9 servicios y 5 artículos.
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

## Borradores

`borradores/` se conserva como registro de lo aprobado: `README.md`, `landings.md`, `blog/*.md`, `aviso-confidencialidad.md`. Ya no son «pendientes de aprobación»: están aplicados. Ver `borradores/README.md`.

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

1. **Claves externas** (no bloquean el código, sí el envío real): crear cuenta Resend, verificar `sfttransportes.com` en DNS (SPF/DKIM/DMARC), obtener `RESEND_API_KEY`; crear widget Turnstile y obtener `TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY`. Ponerlas en `.env` / `.env.prod`, **nunca versionadas ni por chat**. Avisar a quien administre los buzones M365 de `serfletar.com` para que permita el remitente externo.
2. **F7**: implementar aviso, anonimato, radicado y retención por **anonimización** (`denuncia_eventos.denuncia_id` tiene `ON DELETE RESTRICT` y trigger inmutable → no se puede borrar la fila). Detalle en `borradores/aviso-confidencialidad.md`.
3. **Redes sociales** del footer.
4. **Rebranding SFT**: cuando se cierre, revisar nombres visibles, JSON-LD, `MAIL_FROM` y el flip del logo.
5. **F8**: auditoría SEO/a11y, backup+restore probado, prerender (decisión), documentación y smoke test final.

## Comandos

```bash
# Frontend (desde Frontend/)
npm ci && npm run lint && npm run build

# Backend (desde Backend/)
npm ci && npm run build && npm test
npm run seed:blog

# Stacks (desde la RAÍZ, siempre con -f)
docker compose -f docker-compose.dev.yml up --build -d --wait
docker compose -f docker-compose.prod.yml up --build -d
```

## Entorno y límites conocidos

- Windows PowerShell 5.1: **`&&` no es válido** → `;` + `$LASTEXITCODE`. Los scripts npm sí lo usan vía `cmd.exe`.
- Docker CLI 29 / Compose v5 / daemon operativo. Siempre `-f`; no hay `docker-compose.yml` por defecto.
- `.env.example` es la plantilla tracked; `.env` y `.env.prod` están gitignorados. **Sustituir todos los `CHANGE_ME` de `.env.prod` y servir HTTPS antes de desplegar**.
- En **desarrollo**, sin claves de Resend/Turnstile el backend **omite envío y verificación con warning**; en **producción falla cerrado** (no se puede desplegar sin ellas).
- En dev `server.ts` no falla si las migraciones fallan y `/api/health` hace solo `SELECT 1`: verificar `schema_migrations`.
- En la imagen prod no hay `tsx`: usar `node dist/db/*.js`.
- En dev, `/app/node_modules` es un **volumen anónimo**: al cambiar dependencias hay que reconstruir con `--renew-anon-volumes` o el contenedor conserva la versión anterior (ver sección de `zod` v4).
- En dev `:3000` expuesto: con `trust proxy: 1`, un `X-Forwarded-For` falsificado puede evadir el rate-limit (solo dev).
- SPA: `<title>` estático hasta `useSeo`; prerender en F8.
- `DB/` solo SQL; volúmenes `pgdata_dev` / `pgdata`; migrador propio con `schema_migrations`.
- Plan canónico único en `C:\Users\Usuario\.opencode\plan\plan.md` (se eliminó el duplicado de la raíz).

## Siguiente paso recomendado

1. Aportar las **claves de Resend y Turnstile** y verificar el DNS → el formulario envía correos de verdad (criterio F2 «llega el correo»).
2. **F7** al final con el aval ya concedido.
3. **F8**: auditoría, backups, prerender, documentación y smoke test final.
