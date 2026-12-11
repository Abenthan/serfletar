# Progreso del proyecto — Serfletar

> Acta de estado · 2026-12-04 (revisión: **backend desplegado en producción con Docker Compose, Resend/Turnstile configurados y formulario de contacto verificado de extremo a extremo**; antes heroes con imagen en las 5 landings, navbar por ruta (A3), 404 con Header/Footer, portafolio actualizado y F8 técnico en curso)
> Antes de tocar código: `agents.md`, **`diseño.md` (norma obligatoria)**, `Frontend/AGENTS.md`, `borradores/README.md` y `C:\Users\Usuario\.opencode\plan\plan.md` (plan canónico único).

## Reanudación — primera comprobación de la próxima sesión

**Punto de pausa: 2026-12-04.** Todo el trabajo está **commiteado y pusheado**: `main` = `origin/main` = **`303a74b`**. Producción (`sfttransportes.com`, Hostinger VPS) corre **Docker Compose** (frontend nginx + API + PostgreSQL) detrás de Caddy, con **Resend y Turnstile configurados**, y el **formulario de contacto verificado de extremo a extremo** (fila en `contactos` + correo aceptado por Resend). `origin` = `https://github.com/Abenthan/serfletar.git`. Plan canónico único en `C:\Users\Usuario\.opencode\plan\plan.md`.

**Blog con filtros (2026-12-11)**:
- `/blog`: filtro por los 5 servicios (solo aparecen los que tienen artículos), buscador sin tildes (título, resumen, etiquetas), orden recientes/antiguos, contador de resultados, «Limpiar filtros», tiempo de lectura en tarjetas y artículo, y `Cta` al final. Estado en la URL (`?tema=&q=&orden=`); canonical sigue en `/blog`.
- Frontmatter `servicio` (validado contra los 5 slugs) → `posts.service_slug` (`DB/migrations/004_blog_temas.sql`, que también asigna el tema a los artículos existentes y corrige las tildes de sus etiquetas). El artículo muestra su servicio en el rail con enlace al filtro y a la landing; los relacionados priorizan el mismo servicio.
- `flota-propia-y-fidelizada` quedó en `vehiculo-con-conductor` (asignación a confirmar con el cliente); DTA/OTM sin tema (solo en «Todos»); `carga-extradimensionada-…` en `servicios-integrales-carga`.
- Encabezado de `/blog` compactado (H1 + subtítulo con los filtros dentro) y eliminado el artículo destacado: grid uniforme 3/2/1 columnas.
- Validado: `lint` + `build` frontend ✅ y `build` + `test` backend ✅ **38/38**.

**Vistas legales (2026-12-05)**:
- Los 3 PDF (SARLAFT, Código de ética y Política de tratamiento de datos) se copiaron a `Frontend/public/legal/` y se sirven desde el propio sitio, sin depender de `serfletar.com/wp-content/`.
- Nueva ruta `/legal/:slug` (`LegalDocument.tsx`): `Header`/`Footer`, `useSeo` con JSON-LD `WebPage` + `BreadcrumbList`, metadatos (código, versión, fecha), resumen, navegación entre documentos, visor de PDF embebido y descarga. Datos en `LEGAL_DOCUMENTS` (`siteData.ts`).
- `FOOTER.legal` y los enlaces de consentimiento de `Contact.tsx`/`Denuncias.tsx` apuntan a las rutas internas. Sitemap: **12 rutas fijas + N publicados** (17 con los 5 artículos).
- Validado: `lint` + `build` frontend ✅ y `build` + `test` backend ✅ **37/37**. **Pendiente**: desplegar a producción.

**Commit `b4473ce` — heroes con imagen en las 5 landings**:
- Imagen a sangre de toda la sección (`service-hero--media`), overlay y `Header` transparente vía `SERVICE_CONTENT[slug].image`; sin imagen el hero sigue siendo solo texto.
- WebP limpios 1600×900 sin metadatos para las 5 landings + `og:image` y JSON-LD `Service`.
- **Despliegue a producción hecho el 2026-12-03**: repo del VPS actualizado a `b4473ce`, build en `/var/www/serfletar/Frontend/dist`, Caddy apuntando a ese `dist` y recargado. Verificado: 5 landings y 5 imágenes `200`, bundle `index-B12Kxubj.js`.
- Documentación actualizada (`diseño.md`, `Frontend/AGENTS.md`, `server.md`, esta acta y `prompt_imagenes.md`). Ver sección «Heroes con imagen y despliegue a producción (2026-12-03)».

**Producción con backend (2026-12-04)** — commit `303a74b`:
- **Docker en el VPS** (Ubuntu 26.04.1 LTS) instalado desde apt: `docker.io 29.1.3`, `docker-compose-v2 2.40.3`, `docker-buildx 0.30.1`. El intento previo con `get.docker.com` falló porque se ejecutó por error en Git Bash de Windows, no en el servidor.
- **`docker-compose.prod.yml`**: frontend nginx + API + PostgreSQL 16; el frontend publica **`127.0.0.1:8086`** y Caddy hace `reverse_proxy` con `X-Real-IP`. `COOKIE_SECURE=true` y HTTPS de Caddy.
- **`.env.prod` generado en el VPS** (600, fuera de git) con `POSTGRES_PASSWORD`, `DATABASE_URL`, `JWT_SECRET` y `ADMIN_PASSWORD` nuevos. Admins: `serfletar.nube@gmail.com` y `sig@serfletar.com`; 5 artículos sembrados.
- **Resend**: dominio `sfttransportes.com` verificado (MX `send` → `feedback.forge.rmta.net`, SPF en `send`, DKIM `resend._domainkey`, DMARC `p=none`). **Turnstile** con `sfttransportes.com`, `www` y `localhost`.
- **Formulario verificado E2E**: `POST /api/contactos` real → fila en `contactos` (`78cc7283…`) y log `correo enviado` a `comercial@serfletar.com`. Un POST con token Turnstile inválido devuelve `400` sin insertar.
- **Dominio**: `SITE_URL`, canonical, `og:url`, JSON-LD, `robots.txt` y sitemap usan **`https://sfttransportes.com`** (canónico por decisión de gerencia, 2026-12-11). Caddy redirige 301 `serfletar.com`, `www.serfletar.com` y `www.sfttransportes.com`. Las redirecciones llevan `Cache-Control: max-age=604800` para que un cambio futuro no quede atrapado en la caché de los navegadores.
- **`Frontend/nginx.conf`**: reenvía `X-Forwarded-For`/`X-Real-IP` de Caddy sin añadir el salto de nginx, para que el rate-limit y Turnstile usen la IP real.
- **`submitContact`**: exige `application/json`; una respuesta HTML ya no se interpreta como envío exitoso.

**Commit `ddc3caf`** (sesión anterior):
- **Navbar por ruta (A3)**: `DARK_HERO_PATHS` + `useLocation()` + prop `solid` en `Header`; transparente solo en `/`, sólido en el resto. `BlogPost` recupera el transparente cuando el artículo tiene portada (B5).
- **404 con `Header` y `Footer`** (layout compartido de `diseño.md` §2).
- Documentación viva actualizada (`diseño.md`, `agents.md`, `Frontend/AGENTS.md`, esta acta).

**Commit `df53c75`**:
- **Portafolio actualizado**: solo **5 servicios vigentes** (retirados DTA, OTM, contenedores vacíos y póliza de amparo), Misión/Visión del PDF, «Paqueteo» y «profesionales integrales en logística», `SERVICE_CONTENT` con todo el detalle real y **enfoque B2B** mantenido.
- **Sección de clientes**: 10 logos WebP extraídos del PDF, con `alt`, en el home (`Clients/`).
- **F8 técnico**: backup/restore de BD + volúmenes `blog_media*` y `denuncia_adjuntos*` probado, `npm audit` completo en 0, deuda ortográfica centralizada en `siteData.ts`, limpieza de assets sin uso y corrección de `og:image` obsoleto.
- **Ajuste de `/nosotros`**: espaciado de valores, misión y visión corregido (reglas CSS que estaban encerradas por error en un `@media`).
- **Teléfonos/WhatsApp sin cambios** (los del sitio son los correctos); descartados los del PDF y `www.sitioincreible.com`.
- `README.md` raíz, `.gitattributes` y toda la documentación viva al día.

**Commit anterior** (`3a14ad6`): F7 (denuncias), B0–B4 (blog editorial con imágenes) y orden del navbar.

**NO incluido, trabajo del cliente — no tocar sin preguntar**: el archivo untracked `borradores/02-distribucion-corporativa-valle-de-aburra.md` y los cambios en la BD dev descritos más abajo.

**Validación ya hecha (no repetir)**: `lint` + `build` frontend ✅ (Vite 8.3.8, **64 módulos**) · `build` + `test` backend ✅ **37/37** · `npm audit` completo y `--omit=dev` ✅ **0 vulnerabilidades** · `docker compose … config -q` dev/prod ✅ · `health` ✅ · E2E de F7 y B1–B4 ✅ (con limpieza: 0 datos de prueba) · ciclo backup/restore de BD + 2 volúmenes ✅ · sitemap con **15 `<loc>`** en dev y **17 en producción** ✅ · `/nosotros` y los 10 logos servidos ✅ · **contacto E2E en producción ✅ (2026-12-04)**. El `api` dev corre con `zod@4.6.7`; si cambian dependencias, usar `--renew-anon-volumes` (`agents.md` §4). Solo revalidar si cambia la infraestructura.

**Entorno vivo**: stack **dev** (`serfletar-dev`) con 3 contenedores `Up` (`db` healthy). Vite `:5173`, API `:3000`, Postgres `:5432`. Migraciones aplicadas: `001_init.sql`, `002_denuncias.sql` y **`003_blog_media.sql`**. Volúmenes `denuncia_adjuntos_dev` y **`blog_media_dev`** (0 ficheros tras la limpieza). **Producción** (`serfletar-prod`) en el VPS con 3 contenedores `healthy`: frontend en `127.0.0.1:8086`, API y DB solo en la red interna. `docker compose -f … config -q` valida en dev y prod.

> ⚠️ **Estado de la BD dev (trabajo del cliente, NO restaurar sin preguntar)**: durante la revisión local se eliminó el post `distribucion-corporativa-valle-de-aburra` y se pasó a `draft` `modalidades-dta-y-otm` (24-11 11:36). Quedan **4 posts (3 publicados + 1 borrador)**, 0 contactos, 0 denuncias, 0 imágenes en `blog_media`. Por eso el sitemap devuelve **15 `<loc>`** ahora; el sitemap es **12 rutas fijas + N artículos publicados** (17 con los 5 aprobados). Los `.md` de `DB/seeds/blog/` siguen intactos en disco. Para restaurar: `npm run seed:blog` (reinserta el seed borrado) y republicar el borrador desde `/admin/blog`.

**Claves externas: CONFIGURADAS EN PRODUCCIÓN (2026-12-04).** El `.env.prod` del VPS tiene `RESEND_API_KEY`, `TURNSTILE_SITE_KEY` y `TURNSTILE_SECRET_KEY` reales (nunca versionadas) y secretos propios generados en el servidor. El dominio `sfttransportes.com` está verificado en Resend (SPF/DKIM/DMARC propagados) y el widget de Turnstile cubre `sfttransportes.com`, `www` y `localhost`. **En local** `.env` sigue con las claves vacías (modo degradado con warning) y `.env.prod` local conserva secretos propios sin claves externas. En producción ya **no** falla cerrado. Pendiente confirmar que M365 de `serfletar.com` entregue el remitente `no-reply@sfttransportes.com` en la bandeja (puede requerir regla de transporte).

**Imágenes**: los **10 logos de clientes** ya están (WebP extraídos del portafolio) y **las 5 landings de servicio** usan imagen como fondo a sangre de toda la sección: `servicio-carga-masiva.webp`, `distribucion-corporativa.webp`, `desembalaje-contenedores-itr.webp`, `servicios-integrales-carga.webp` y `vehiculo-con-conductor.webp` (imagen opcional por `SERVICE_CONTENT[slug].image`, con overlay y `Header` transparente). **B5 sigue pendiente**: el diseño de revista del blog degrada a hero y tarjetas **tipográficos**; los 5 artículos aprobados siguen sin portada. **No usar placeholders**.

**Orden de arranque:**

1. `git status -sb` + `git log -1 --oneline` para confirmar el punto de pausa.
2. `docker info` y `docker compose -f docker-compose.dev.yml ps`.
3. `curl.exe -s http://localhost:5173/api/health` → `{"ok":true,"db":"up"}`.
4. **En producción las claves ya están puestas.** Si cambian, editar `/var/www/serfletar/.env.prod` y recrear el API (el `env_file` se lee al crear el contenedor; `restart` no basta):
   ```bash
   docker compose -f docker-compose.prod.yml up -d --force-recreate api
   ```
5. Comprobar en el VPS `curl -s http://127.0.0.1:8086/api/config` → site key, y `docker compose logs api` → `correo enviado`. El E2E de contacto en producción ya está verificado (2026-12-04); borrar los contactos de prueba que queden.
6. Pendiente inmediato: programar backups, confirmar entrega en M365 y revisar jurídica de denuncias.

> **No repetir** el smoke test de F1, la validación de F2/F3/F5/F6/F7/B0–B4 ni la migración a `zod` v4: están hechas y registradas más abajo. Solo revalidar si cambia la infraestructura o llegan las claves.

**Trabajo de esta sesión: COMMITEADO Y DESPLEGADO.** Commit `303a74b`, ver «Producción con backend (2026-12-04)». **La BD dev y el `.md` suelto siguen sin tocar**, por decisión del cliente.

**Siguiente trabajo (en orden)**:
1. ✅ **Backend desplegado en producción** (2026-12-04): `main` = `origin/main` = `303a74b`, Docker Compose + Caddy, claves activas y contacto E2E verificado. En cada cambio: `git push` + `git pull` en el VPS + `docker compose -f docker-compose.prod.yml up -d --build --wait` (ver `server.md` §5).
2. **Backups programados**: cron diario de `DB/backup/backup.sh` + retención de 30 días; probar un restore en una BD temporal.
3. **Entrega de correo**: confirmar que `comercial@serfletar.com` recibe `no-reply@sfttransportes.com`; si cae en cuarentena, pedir al admin de M365 una regla de transporte/remitentes seguros.
4. **Revisión final de jurídica** del aviso de denuncias antes de difundir el canal (el backend ya está activo).
5. Cerrar **F8**: decisión sobre prerender, contraste AA y smoke test final ya cubierto; **B5** sigue pendiente de imágenes reales del cliente.
6. ~~Recuperar el DNS de `serfletar.com`~~: hecho 2026-12-11; gerencia decidió mantener `sfttransportes.com` como canónico y `serfletar.com` redirige.
7. Reiniciar el VPS en ventana de mantenimiento para cargar el kernel pendiente (`7.0.0-44`).
8. Resolver flecos de contenido: artículo `03-modalidades-dta-y-otm.md`, «Tecnología de rastreo», Buenaventura y clientes en `/nosotros`; decidir sobre la BD dev y el `.md` suelto de `borradores/` (trabajo del cliente).

## Resumen

Rediseño del sitio de **Serfletar S.A.S.** en monorepo de tres raíces: `Frontend/` (React 19 + Vite 8 + TS), `Backend/` (Node 22 + Express + TS), `DB/` (solo SQL). PostgreSQL 16 en Docker, repo git en la raíz.

> **Empresa: Serfletar S.A.S.** (nombre histórico; los textos del sitio siguen usando «Serfletar»). **Dominio canónico: `sfttransportes.com`** por decisión de gerencia (2026-12-11), para posicionar SFT. `serfletar.com` y los `www` redirigen 301 a `https://sfttransportes.com{uri}`; el correo sale por `no-reply@sfttransportes.com`. No cambiar nombres visibles ni JSON-LD a SFT sin decisión expresa del cliente. (Aclarado por el cliente el 2026-12-11.) El flip 3D del header alterna ambas marcas.

## Estado de fases

| Fase | Estado | Nota |
|---|---|---|
| **F0** Confirmaciones | ✅ **Desbloqueado** | Claves Resend/Turnstile y DNS resueltos; quedan redes sociales y el canonical final `serfletar.com` |
| **F1** Cimiento backend/DB | ✅ | Smoke test OK en dev + prod |
| **F4** Router SPA + SEO | ✅ | `lint`/`build` OK |
| Compose dev/prod | ✅ | Dev local y **prod en el VPS con Docker** (2026-12-04) |
| **F2** API de contacto | ✅ | `POST /api/contactos` con Resend, Zod, rate-limit, honeypot y Turnstile. **E2E real en producción verificado (2026-12-04)** |
| **F3** Frontend de contacto | ✅ | `lib/api.ts` + `Contact.tsx` funcional con estados, consentimiento y `aria-live` |
| **F5** 5 landings | ✅ | Estructura + **textos del portafolio actualizado** aplicados desde `SERVICE_CONTENT` (4 landings retiradas el 2026-11-24) |
| **F6** Blog opción C | ✅ **Cerrado** | 5 artículos publicados, `GET /api/blog*`, `BlogIndex`/`BlogPost`, `BlogPosting`, sitemap dinámico y **`/admin/blog` + `/api/admin/posts`** (publicación `.md` sin deploy) |
| **F7** Denuncias | ✅ **Cerrado** | Radicado, anonimato, adjuntos, consulta de estado, panel `/admin/denuncias`, auditoría inmutable y retención por anonimización. Ver sección F7 |
| **F8** Cierre/auditoría | 🔶 **Casi cerrado** | Backups (BD + 2 volúmenes) y restore probados, `npm audit` completo en 0, ortografía, limpieza, `og:image`, espaciado de `/nosotros`, **navbar por ruta + 404** corregidos y **smoke test en producción ✅ (2026-12-04)**. Faltan B5 (imágenes reales), revisión jurídica, prerender (decisión), backups programados y confirmación de entrega en M365 |
| **Portafolio (2026-11-24)** | ✅ | 5 servicios vigentes, misión/visión, «Paqueteo», 10 clientes y `SERVICE_CONTENT` con el detalle real. Enfoque B2B mantenido y teléfonos sin cambios |

## Decisiones de F0 (2026-11-20)

| Ítem | Decisión |
|---|---|
| Dominio del sitio | `https://sfttransportes.com` (canónico por decisión de gerencia, 2026-12-11); `serfletar.com` redirige 301 |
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

Un **solo remitente** `no-reply@sfttransportes.com` envía a ambos destinatarios; `Reply-To` es el correo del visitante. No se crean buzones nuevos. `SITE_URL` y el canonical/SEO usan `https://sfttransportes.com` (decisión de gerencia 2026-12-11), el mismo dominio del remitente; `serfletar.com` redirige 301.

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
- `routes/sitemap.ts`: ahora consulta `posts` y **tolera fallo de BD** (devuelve las rutas estáticas). 17 URLs en ese momento: `/`, `/nosotros`, `/blog`, 9 servicios y 5 artículos (**hoy 12 rutas fijas + N publicados**, tras añadir `/denuncias` en F7, las 3 vistas legales y reducir los servicios a 5 con el portafolio).
- `app.ts`: monta `/api/config`, `/api/contactos`, `/api/blog` (además de los anteriores). `trust proxy: 1` conservado.
- Tests: **5/5** (`health.test.js` + `contacto.test.js`).

### Frontend

- `lib/api.ts`: `submitContact`, `getPublicConfig`, `getBlogPosts`, `getBlogPost` aislados (plan §6).
- `Contact.tsx`: formulario funcional con `name`/`required`/`type`, estados `idle|sending|success|error`, `aria-live="polite"`, checkbox de autorización enlazado al PDF legal, `servicio_slug` oculto desde la landing, honeypot y widget de Turnstile cargado dinámicamente.
- `SERVICE_CONTENT` en `siteData.ts`: los 5 textos del portafolio actualizado (H1, subtítulo, párrafos, beneficios y meta por ruta) consumidos por `ServiceLanding.tsx`.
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

## Navbar por ruta y 404 (2026-11-25)

> Corrección solicitada por el cliente: en `/nosotros` y las demás páginas sin hero oscuro, los enlaces del navbar (blancos sobre fondo transparente) eran invisibles hasta hacer scroll. El header estaba pensado para el hero oscuro de la home.

**Alcance del bug**: `/nosotros`, `/servicios/:slug` (incluido «servicio no encontrado»), `/blog`, `/blog/:slug` sin portada y `/denuncias` arrancan con `main.page-main` / heroes sobre `--bg-primary` o `--bg-secondary`. En móvil también fallaba el **botón hamburguesa** (blanco). Los paneles `/admin/*` no se ven afectados porque no montan `Header`. `logo1.svg` (bloque naranja) y `logo2.svg` (gris con *pill* blanco) sí son legibles sobre fondo blanco, así que no hubo que cambiarlos.

**Solución A3 (aprobada)**:
- `siteData.ts`: `DARK_HERO_PATHS: readonly string[] = ['/']` — rutas con hero oscuro.
- `Header.tsx`: `useLocation()` + prop opcional `solid`; `isSolid = scrolled || (solid ?? !DARK_HERO_PATHS.includes(pathname))`. **No se crea ningún estilo nuevo**: se reutiliza `.header--scrolled` (fondo blanco 0.97 + blur + sombra, enlaces y burger oscuros). El scroll sigue forzando el estado sólido en la home.
- `BlogPost.tsx`: `<Header solid={!coverUrl} />` → con portada (B5) recupera el navbar transparente sobre `.post-hero--cover`; sin portada, sólido. Mientras se carga el post el header es sólido y hace una transición suave de 250 ms si aparece una portada.
- `NotFound.tsx`: ahora monta `Header` y `Footer` (cumple `diseño.md` §2). Mantiene `main.page-shell`, que ya compensa el header fijo; el navbar sale sólido automáticamente porque su `pathname` no es `/`.

**Validación**: `lint` ✅ · `build` ✅ (Vite 8.3.8, 63 módulos) · módulos servidos por Vite con la nueva lógica ✅ · `/`, `/nosotros`, `/blog`, `/blog/<slug>`, `/denuncias` y una ruta inexistente → `200` ✅. Queda pendiente la **revisión visual** en navegador (escritorio y <768 px), que no se puede hacer desde este entorno.

**Observación sin cambio**: `NotFound.tsx` llama a `useSeo({ path: '/' })`, así que el canonical del 404 apunta a `/`. No se tocó por estar fuera del alcance; conviene decidirlo en F8.

## Ajuste de `/nosotros` (2026-11-25)

> Corrección de espaciado solicitada por el cliente: «las secciones de valores, misión y visión están muy juntos, separarlos algo».

**Causa**: en `Frontend/src/components/About/About.css`, las reglas `.about__mission`, `.about__mission-title`, `.about__mission-title:not(:first-child)` y `.about__mission-text` estaban **encerradas por error dentro de `@media (max-width: 1024px)`**. Como `global.css` aplica `margin: 0` a todo, en escritorio esas reglas no se aplicaban y los tres bloques quedaban sin separación.

**Corrección**: se sacaron las reglas al nivel superior (aplican en todos los anchos) y se aumentó la separación: `56px` entre valores y misión, `36px` entre Misión y Visión y `12px` entre título y texto; en móvil se suaviza a `40px` / `28px`. `.about__visual { order: -1 }` sigue solo dentro del media query. Sin cambios de tokens ni de contenido.

**Validación**: `lint` ✅ · `build` ✅ (Vite 8.3.8, 63 módulos) · reglas confirmadas fuera del `@media` en el CSS compilado.

## Heroes con imagen y despliegue a producción (2026-12-03)

**Heroes de las 5 landings**: `ServiceLanding.tsx` soporta `SERVICE_CONTENT[slug].image` (`{ src, alt }`): la imagen cubre toda la sección como fondo a sangre (`service-hero--media`), con overlay y `Header` transparente; sin `image`, el hero es solo texto. Se añadieron las 5 imágenes con sus `alt` aprobados:
`servicio-carga-masiva.webp`, `distribucion-corporativa.webp`, `desembalaje-contenedores-itr.webp`, `servicios-integrales-carga.webp` y `vehiculo-con-conductor.webp` (WebP limpios 1600×900, calidad 85, solo chunk `VP8`, sin metadatos; en `Frontend/public/images/`). Cada imagen alimenta también `og:image` y el `image` del JSON-LD `Service`.

**Producción (Hostinger VPS, Caddy)**: el repo del servidor estaba en `8166e2a` (estructura plana anterior). Se actualizó con `git fetch origin && git reset --hard origin/main` a `b4473ce`; `npm ci && npm run build` en `/var/www/serfletar/Frontend` (Node `v22.23.5`); el `Caddyfile` pasó de `root * /var/www/serfletar/dist` a `root * /var/www/serfletar/Frontend/dist` (backup previo) y `systemctl reload caddy` → `CADDY_OK`. **`server.md` quedó actualizado** con la ruta nueva y los comandos de deploy.

**Verificado en producción**: las 5 landings `200`; las 5 imágenes `200 image/webp`; bundle `index-B12Kxubj.js`; captura real de `/servicios/vehiculo-con-conductor` con hero a sangre y header transparente. `npm audit` del build reporta 1 vulnerabilidad crítica en dependencias de desarrollo (no afecta el estático servido); Caddy avisó que el `Caddyfile` no está formateado (solo estilo).

**Comandos de deploy (con el Caddyfile ya apuntando a `Frontend/dist`)**:

```bash
cd /var/www/serfletar && git fetch origin && git reset --hard origin/main
cd /var/www/serfletar/Frontend && npm ci && npm run build
systemctl reload caddy
```

> ⚠️ **Superado el 2026-12-04**: producción ya no sirve `Frontend/dist` con Caddy. Ahora es Docker Compose (nginx + API + PostgreSQL) con Caddy como `reverse_proxy` a `127.0.0.1:8086`; el despliegue se hace con `docker compose -f docker-compose.prod.yml up -d --build --wait`. Ver «Producción con backend (2026-12-04)» y `server.md` §5.

## Actualización de contenido desde el portafolio (2026-11-24)

> El cliente confirmó que el **Portafolio Serfletar Actualizado** (PDF de 12 páginas) es la fuente más reciente de la empresa. Cambios aprobados y aplicados **sin tocar la BD dev ni el `.md` suelto de `borradores/`**. Todo quedó **commiteado localmente** (sin push) el 2026-11-25.

### Decisiones

| Ítem | Decisión |
|---|---|
| Teléfonos / WhatsApp | **Sin cambios**: los del sitio son los correctos (`+57 301 385 06 85`, sin fijo). Descartados `604 322 5344`, `301 781 7691` y el placeholder `www.sitioincreible.com` |
| Misión / Visión | **Reemplazadas** por las del PDF (la Visión fija el horizonte 2028) |
| Servicios | **Solo los 5 del portafolio**; retirados DTA, OTM, contenedores vacíos y póliza de amparo |
| Clientes | **Sección nueva** con 10 logos reales |
| Enfoque | **B2B** mantenido (el PDF menciona B2C, no se incorporó) |
| «Paqueteo» / «profesionales integrales en logística» | Incorporados tal como aparecen en el PDF |
| `SERVICE_CONTENT` | Incorporado **todo** el detalle sugerido del portafolio |

### Cambios de código

- `siteData.ts`: `SERVICES` 9 → 5 y `SERVICE_CONTENT` reescrito con el detalle real (1 origen→1 destino, 1 origen→3 destinos, puertos de Buenaventura y Cartagena, desconsolidación en patio de maniobras, devolución del contenedor vacío, carga suelta, protocolos de seguridad y conteo, montacargas de 2,5 a 25 t, grúas de 20 a 100 t, estibadores, patines, cama baja, planchón, formación y certificación de operadores y «tripulación»). `ABOUT` con misión/visión/paqueteo; nuevos `CLIENTS_SECTION` y `CLIENTS`; actualizados `HERO`, `FOOTER.description`, `FOOTER.servicesLinks`, `BLOG.indexDescription` y la cabecera. **Se conservan los slugs** de los 5 servicios por estabilidad de URL.
- `Clients/Clients.tsx` + `Clients.css`: sección nueva en el home (`Hero → Services → WhyChooseUs → Clients → Coverage → Cta → Contact`), grid de 5 columnas (2 en móvil), `alt`, `loading="lazy"`, tokens y `prefers-reduced-motion`.
- `Frontend/public/images/clientes/*.webp`: 10 logos extraídos del PDF con `pdfjs-dist` + `@napi-rs/canvas`, recortados/compuestos y convertidos a WebP sin metadatos. Se descartaron los 2 logos propios de Serfletar y la tarjeta de visita que acompañaba al de la Alcaldía.
- `Services.tsx`: eliminados los 4 iconos huérfanos (`dta`, `contenedor_vacio`, `otm`, `poliza`).
- `Backend/src/routes/sitemap.ts`: `serviceSlugs` 9 → 5 → **12 rutas fijas + N publicados** (17 con los 5 artículos, 15 con la BD dev actual).
- `index.html`, `lib/seo.ts` y `Home.tsx`: meta descripción, keywords y `Organization.description` sin DTA/OTM y con «paqueteo».

### Validación

`lint` ✅ · `build` ✅ (Vite 8.3.8, **63 módulos**) · `build` + `test` backend ✅ **37/37** · `npm audit --omit=dev` ✅ 0.

> ⚠️ **Pendiente de decisión**: el artículo `03-modalidades-dta-y-otm.md` sigue en `DB/seeds/blog/` y `borradores/blog/`; en la BD dev está en `draft`. Si se publica, haría referencia a servicios ya retirados. No se borró sin autorización.

## F8 técnico — cierre parcial (2026-11-24)

> Sesión **sin tocar la BD dev ni el `.md` suelto** de `borradores/` (decisión del cliente). Cambios **commiteados localmente** el 2026-11-25; los 16 commits quedan locales y sin push.

### Backups con volúmenes (brecha detectada)

`DB/backup/backup.sh` y `restore.sh` solo hacían `pg_dump`/`pg_restore` y **no respaldaban** `blog_media*` ni `denuncia_adjuntos*`, pese a que `agents.md` y `DB/README.md` lo exigían. Cada copia produce ahora tres archivos con el mismo prefijo:

| Archivo | Origen |
|---|---|
| `serfletar-<stamp>.dump` | `pg_dump -Fc` en `db` |
| `serfletar-<stamp>-blog-media.tar.gz` | `tar` de `/app/storage/blog-media` en `api` |
| `serfletar-<stamp>-denuncia-adjuntos.tar.gz` | `tar` de `/app/storage/denuncias` en `api` |

`restore.sh` exige los tres, restaura con `--clean --if-exists` y **vacía cada volumen antes de extraer** (`find … -mindepth 1 -delete`), para no dejar ficheros obsoletos. Acepta `COMPOSE_FILE` y `POSTGRES_DB` (restaurar en otra base sin tocar la de producción) y requiere el stack levantado (`exec -T`). Se añadió `.gitattributes` con `*.sh text eol=lf`: con `core.autocrlf=true` en Windows, git convertiría los scripts a CRLF y bash no los ejecutaría.

**Prueba en dev, sin tocar la BD del cliente**: 1 fichero de prueba en cada volumen → backup → borrado de ambos → `restore.sh` contra una BD temporal `serfletar_f8_restore_test` → **4 posts, 3 migraciones y ambos ficheros restaurados con su contenido**. Limpieza: volúmenes a 0 ficheros, BD temporal eliminada y los tres archivos de copia borrados. `health` sigue `{"ok":true,"db":"up"}` y la BD dev conserva **3 publicados + 1 borrador**.

### Auditoría y limpieza

- `npm audit fix` (sin `--force`) en `Frontend/`: `npm audit` completo y `--omit=dev` → **0 vulnerabilidades** (antes 13 avisos solo en `devDependencies`). `package.json` sin cambios; `package-lock.json` actualizado. `lint` ✅ y `build` ✅ (Vite 8.3.8, 61 módulos).
- **Deuda ortográfica** corregida y centralizada en `siteData.ts`: `Logística` (Hero/About), `Menú de navegación`, `Por qué elegirnos`, `Nuestros números… Años… operación logística`, `diseños`, `Tecnología`, `Atención` y `Protocolos estrictos en cada operación`. Nuevas constantes `HERO.label/imageAlt`, `HEADER`, `SERVICES_SECTION`, `WHY_SECTION` y etiquetas de `ABOUT`; `WhyChooseUs` mapea ahora `WHY_SECTION.features`.
- Eliminados `Frontend/src/assets/{hero.png,react.svg,vite.svg}` y `Frontend/public/icons.svg`: trackeados y sin ninguna referencia real.
- **SEO**: `useSeo()` elimina un `og:image` obsoleto al navegar de un artículo con portada a una página sin imagen (antes quedaba el del post anterior).
- Creado `README.md` en la raíz; actualizados `agents.md`, `Frontend/AGENTS.md`, `Frontend/README.md`, `DB/README.md` y esta acta.

### Hallazgos de la auditoría SEO/a11y (sin cambio, requieren decisión)

| Hallazgo | Situación |
|---|---|
| `<title>` estático hasta que corre `useSeo` | Prerender: decisión pendiente de F8 |
| Sitemap sin `<lastmod>`, sin `LocalBusiness`, sin Analytics/GSC | Opcional; no implementado |
| Texto blanco sobre `--color-primary` `#EF7B21` ≈ **2,8:1** | No alcanza AA (4,5:1); cambiar el token es decisión de diseño/cliente |
| 4 enlaces del footer con `href="#"` | Datos pendientes del cliente y, además, enlaces sin destino |
| `WhyChooseUs` mantiene «Tecnología de rastreo / Seguimiento satelital» | Satrack se retiró del alcance: confirmar con el cliente si el texto sigue vigente |
| `og:image` obsoleto al navegar | ✅ Corregido en esta sesión |

### Queda para cerrar F8

Backups programados con retención, decisión sobre prerender y contraste AA, y lo que depende del cliente: confirmación de entrega en M365, B5, jurídica, redes y recuperar el DNS de `serfletar.com`. El smoke test en producción **ya está hecho** (2026-12-04).

## Borradores

`borradores/` se conserva como registro de lo aprobado: `README.md`, `landings.md`, `blog/*.md`, `aviso-confidencialidad.md`. Ya no son «pendientes de aprobación»: están aplicados, **incluido el aviso de confidencialidad en F7**. Ver `borradores/README.md`.

## Smoke test de F1 (2026-11-20)

- **Prod** (`docker compose -f docker-compose.prod.yml up --build -d`): 3 contenedores, `:8086/api/health` → `{"ok":true,"db":"up"}`, `:5432` inaccesible, `001_init.sql` aplicada, 7 tablas, trigger inmutable, `try_files`, headers, sitemap, login 400/401.
- **Dev** (`up --build -d --wait`): `pgdata_dev` vacío → migración desde cero; Vite `:5173`, API `:3000`, Postgres `:5432`; `create:admin` y **login de éxito** (`200`, cookie `admin_token` 8 h, JWT `rol=admin`).

## Ajustes de frontend anteriores (2026-11-20)

1. ✅ 5 landings con navbar, footer y diseño del home (las 4 retiradas se conservan solo en `borradores/landings.md`).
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
6. ~~Rebranding SFT~~: descartado. Serfletar es la marca principal; SFT figura como `alternateName` en el JSON-LD (2026-12-11).
7. **F8 (lo que queda)**: smoke test final en `:8086`, decisión sobre prerender, contraste AA del token `--color-primary`, `lastmod`/`LocalBusiness`/Analytics (opcional) y confirmar con el cliente el texto de «Tecnología de rastreo» frente a Satrack retirado. **Ya hecho**: backup+restore con `blog_media` y `denuncia_adjuntos` probado, auditoría SEO/a11y, `npm audit` en 0, ortografía, limpieza de assets, `og:image` y documentación (ver sección «F8 técnico»).
8. ✅ **Dependencias de desarrollo del frontend**: resuelto con `npm audit fix` (sin `--force`); `npm audit` completo y `--omit=dev` en **0 vulnerabilidades**. Si se cambian dependencias, reconstruir con `--renew-anon-volumes`.
9. **Artículo DTA/OTM**: `DB/seeds/blog/03-modalidades-dta-y-otm.md` y `borradores/blog/03-modalidades-dta-y-otm.md` siguen en disco (en `draft` en la BD dev) pese a que esos servicios se retiraron del sitio. Decidir si se conserva, se reescribe o se retira; no se borró sin autorización.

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
docker compose -f docker-compose.prod.yml up --build -d --wait
```

> En producción (VPS), el despliegue se hace desde el repo del servidor: `git fetch origin` + `git reset --hard origin/main` + `docker compose -f docker-compose.prod.yml up -d --build --wait` (ver `server.md` §5).

## Entorno y límites conocidos

- Windows PowerShell 5.1: **`&&` no es válido** → `;` + `$LASTEXITCODE`. Los scripts npm sí lo usan vía `cmd.exe`. Además, al pasar JSON a `curl.exe` hay que usar `-d "@archivo"`: las comillas se pierden en la línea de comandos.
- **`bash` en este equipo es WSL2**, no Git Bash: las rutas Windows van por `/mnt/c/…` y `/mnt/d/…`, y `docker` no está en el PATH de WSL (sí `docker.exe` por interop). Para ejecutar los `.sh` que llaman a Docker desde WSL hace falta un shim `docker` → `docker.exe`. `.gitattributes` fija `eol=lf` en los `.sh` porque `core.autocrlf=true` rompería bash con CRLF.
- Docker CLI 29.1.3 / Compose 2.40.3 / Buildx 0.30.1 en el VPS (Ubuntu 26.04.1 LTS), instalados desde apt. Siempre `-f`; no hay `docker-compose.yml` por defecto.
- **SSH al VPS (`179.197.85.143`)**: el puerto 22 está filtrado por el firewall de Hostinger para IPs no autorizadas (80/443 sí abren). El despliegue del 2026-12-04 se hizo desde la **terminal del navegador de hPanel**. Para entrar por SSH hay que añadir la IP de origen como regla de entrada TCP 22. Hostname `srv2102989`, usuario `root`, repo en `/var/www/serfletar`.
- `.env.example` es la plantilla tracked; `.env` y `.env.prod` están gitignorados. El `.env.prod` del VPS ya tiene secretos propios y las claves de Resend/Turnstile (`600`, fuera de git); **no quedan `CHANGE_ME` en producción**.
- En **desarrollo**, sin claves de Resend/Turnstile el backend **omite envío y verificación con warning**; en **producción** ya están puestas y el flujo E2E está verificado (2026-12-04).
- En dev `server.ts` no falla si las migraciones fallan y `/api/health` hace solo `SELECT 1`: verificar `schema_migrations` (deben estar `001_init.sql`, `002_denuncias.sql` y `003_blog_media.sql`).
- **Sitemap dinámico**: 12 rutas fijas + N artículos `published`. El número de `<loc>` cambia al publicar/despublicar; no es una cifra fija (17 con los 5 aprobados, 15 con el estado actual de la BD dev).
- **Imágenes del blog**: ruta pública `/media/<clave>` (no `/api/`, bloqueado por `robots.txt`). Biblioteca global en `blog_media`; borrar una imagen en uso devuelve `409`. `blog_media` y `denuncia_adjuntos` **ya entran** en el backup/restore (F8, probado): cada copia genera `.dump` + dos `.tar.gz` y el restore vacía los volúmenes antes de extraer.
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

1. ✅ **Backend desplegado en producción** (2026-12-04): commit `303a74b`, Docker Compose + Caddy, Resend/Turnstile activos y contacto E2E verificado. En cada cambio, `git push` y actualizar el VPS con `server.md` §5.
2. **Backups programados**: cron diario con retención de 30 días y prueba de restore en BD temporal.
3. **Entrega de correo**: confirmar que `comercial@serfletar.com` recibe `no-reply@sfttransportes.com`; si cae en cuarentena, pedir regla de transporte en M365.
4. **Revisión de jurídica** del aviso de denuncias antes de difundir el canal (el backend ya está activo).
5. **B5** (imágenes reales del blog), contraste AA y decisión sobre prerender.
6. Reiniciar el VPS para el kernel pendiente (`7.0.0-44`).
