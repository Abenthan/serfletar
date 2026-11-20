# Progreso del proyecto — Serfletar

> Acta de estado para continuar en otra sesión · 2026-11-20 (revisión: smoke test F1, confirmaciones F0 parciales y `diseño.md`)
> Antes de tocar código, leer `agents.md` (guía del monorepo), **`diseño.md` (norma obligatoria de diseño para landings y blog)**, `Frontend/AGENTS.md` (convenciones) y `C:\Users\Usuario\.opencode\plan\plan.md` (plan completo, **única copia canónica**).

## Resumen

Rediseño del sitio de **Serfletar S.A.S.** en un **monorepo** con tres raíces: `Frontend/` (React 19 + Vite 8 + TS), `Backend/` (Node 22 + Express + TS) y `DB/` (solo SQL). PostgreSQL 16 en Docker. El repo git está en la **raíz** (se movió desde `Frontend/` conservando el historial, `git log --follow` funciona).

## Estado de fases

| Fase | Estado | Nota |
|---|---|---|
| **F0** Confirmaciones del cliente | ⛔ **Parcialmente confirmado** | Correos y dominio confirmados el 2026-11-20; faltan SMTP, textos, aval legal, cifras, redes y Satrack |
| **F1** Monorepo + cimiento backend/DB | ✅ | **Smoke test con Docker OK en dev + prod (2026-11-20)** |
| **F4** Router SPA + SEO por ruta | ✅ | `lint`/`build` OK; rutas profundas sirven `index.html` |
| Compose dev/prod | ✅ | Ambos `docker compose config` válidos y ambos levantan los 3 servicios |
| **F2** API de contacto | ⚪ Pendiente | Requiere SMTP (F0) para el criterio «llega el correo» |
| **F3** Frontend de contacto | ⚪ Pendiente | Depende de F2 |
| **F5** 9 landings de servicio | ⚪ Pendiente | Stubs creados en F4; requiere textos (F0) y las normas de `diseño.md` |
| **F6** Blog opción C | ⚪ Pendiente | Stubs creados; requiere 5 artículos (F0) y las normas de `diseño.md` |
| **F7** Denuncias | ⚪ Pendiente | Stub creado; requiere aval legal (F0) |
| **F8** Cierre/auditoría | ⚪ Pendiente | — |

## Confirmaciones de F0 recibidas (2026-11-20)

| Dato | Valor confirmado | Uso |
|---|---|---|
| Correo del formulario de contacto | `comercial@serfletar.com` | `CONTACT_TO_EMAIL` / `COMPANY.email` (F2/F3) |
| Correo del formulario de denuncias | `victor.vasquez@serfletar.com` | F7, **tras aval legal** |
| Dominio definitivo | `serfletar.com` → `https://serfletar.com` | Canonical, `SITE_URL`, `robots.txt`, JSON-LD |
| WhatsApp (sección de contacto) | `3013850685` → `+57 301 385 06 85` | `COMPANY.whatsapp` |
| Teléfono fijo `+57 604 322 53 44` | **Ya no se usa → retirar** | Ver ajustes de frontend, punto 6 |

**Sigue pendiente de F0**: proveedor/credenciales SMTP + SPF/DKIM/DMARC; textos de las 9 landings y los 5 artículos; aval legal + responsable del canal de denuncias y retención (Ley 1581/2012); cifras exactas; 4 redes sociales reales; integración Satrack; CAPTCHA (Turnstile). Ver §10 del plan.

> Los datos están **confirmados pero pendientes de aplicar** en `siteData.ts`, `src/lib/seo.ts`, `Contact.tsx` y `Footer.tsx`. `.env.example` ya se actualizó; `.env` y `.env.prod` son gitignorados y deben actualizarse a mano en cada entorno.

## Ajustes de frontend acordados (2026-11-20, pendientes de implementar)

Norma completa en **`diseño.md`** (raíz del repo). Resumen y alcance técnico:

| # | Decisión | Implicaciones en código |
|---|---|---|
| 1 | Las 9 landings de servicio tienen **la misma estructura del home: navbar, footer y diseño** | `Header`/`Footer` compartidos, tokens de `variables.css`, `useSeo()` por ruta; F5 |
| 2 | Crear `diseño.md` como guía de diseño para próximas landings y el blog | ✅ Hecho |
| 3 | `agents.md` debe indicar que se sigan las normas de `diseño.md` | ✅ Hecho (§1, §3 y §7) |
| 4 | Quitar la sección **Nosotros** del home y crear una landing `/nosotros` | Mover `About` a su propia página; `NAV_LINKS[1]` y `FOOTER.quickLinks[2]`: `#nosotros` → `/nosotros`; registrar ruta en `App.tsx` y sitemap |
| 5 | Quitar la sección **Tracking** (se desarrollará próximamente; hoy no se tiene) | Retirar `<Tracking />` de `Home.tsx`, `TRACKING` de `siteData.ts` y el ancla `#seguimiento`; no dejar UI inerte |
| 6 | En Contacto, quitar el teléfono fijo; correo `comercial@serfletar.com`; WhatsApp `3013850685` | Eliminar `COMPANY.phone` y sus usos; `COMPANY.whatsapp` → `+57 301 385 06 85`; limpiar **los dos** teléfonos hardcodeados en `src/lib/seo.ts` |

> **No se ha tocado código frontend en esta sesión**: son decisiones aprobadas y documentadas, listas para implementar. Interpretación del punto 1: navbar + footer + diseño compartidos, **no** replicar todas las secciones del home dentro de cada landing (§1 de `diseño.md`). Confirmar si se esperaba otra cosa.

## Smoke test de F1 (ejecutado 2026-11-20)

El daemon de Docker ya estaba operativo. Se probaron **los dos stacks**; se hizo `down` de prod (sin `-v`, se conserva `pgdata`) antes de levantar dev.

**Producción** — `docker compose -f docker-compose.prod.yml up --build -d` desde la raíz:

- 3 contenedores arriba (`api`/`db` healthy); solo `:8086` publicado.
- `:8086/api/health` → `{"ok":true,"db":"up"}`; `127.0.0.1:5432` inaccesible.
- `001_init.sql` aplicada y registrada en `schema_migrations`; 7 tablas y trigger `denuncia_eventos_immutable`.
- `GET /sitemap.xml`, `HEAD /blog/mi-post` (200 `index.html` vía `try_files`), headers de nginx + Helmet, `robots.txt`, caché de `/images/`.
- Login sin body → 400; con usuario inexistente → 401.

**Desarrollo** — `docker compose -f docker-compose.dev.yml up --build -d --wait`:

- Volumen `pgdata_dev` **vacío** → el migrador aplicó `001_init.sql` desde cero (prueba del diseño sin `initdb.d`).
- Vite `:5173`, API `:3000` y Postgres `:5432` publicados; `:5173/api/health` y `:3000/api/health` → `db:up` (`VITE_API_PROXY` OK).
- SPA fallback de Vite en `/blog/mi-post`; sitemap con `<loc>http://localhost:5173/</loc>` (`SITE_URL` de `.env`).
- `npm run create:admin` → 1 admin; **login de éxito** → `200 {"ok":true}` + cookie `admin_token` (`HttpOnly`, `SameSite=Strict`, 8 h, sin `Secure` porque `COOKIE_SECURE=false`). JWT verificado: `rol=admin`, `exp-iat=28800`.
- `npm run seed:blog` → 0 artículos insertados (`posts` vacía; no se inventaron datos).

Verificado también en local tras los fixes: `npm run build` + `npm test` en `Backend/` (3/3) y `npm run lint` + `npm run build` en `Frontend/`.

## Hallazgos del smoke test

**Resueltos en esta sesión:**

- `ERR_ERL_UNEXPECTED_X_FORWARDED_FOR`: `nginx.conf` envía `X-Forwarded-For` pero Express no confiaba en el proxy, así que `express-rate-limit` agrupaba a todos los clientes bajo la IP de nginx. Añadido `app.set('trust proxy', 1)` en `Backend/src/app.ts`. En dev no se reproducía (el proxy de Vite no añade la cabecera), pero el fix es necesario para producción y para los rate-limits de F2/F6/F7. Verificado con una petición con `X-Forwarded-For` simulado: 401 y sin warning.
- `seedBlog.ts` trataba `DB/seeds/blog/README.md` como artículo (warning `frontmatter incompleto` y `count: 1` engañoso). Ahora excluye `README.md` del glob `*.md` y cuenta solo los artículos procesados (`count: 0`).

**Pendientes (no bloquean F1):**

- `npm audit` → **2 high**: `nodemailer ^6.10.0` (fix `10.6.1`, major) y `zod ^3.24.1` (fix `4.6.7`, major). **No aplicar `npm audit fix --force` a ciegas**: Zod v4 cambia `parsed.error.flatten()` (usado en `routes/auth.ts`) y nodemailer v10 rompe API. Planificar antes de **F2**, que es donde se usa nodemailer.
- `Frontend/public/robots.txt` apunta a `https://serfletar.com/sitemap.xml` mientras el sitemap dinámico usa `SITE_URL` (`http://localhost:5173/` en dev). El dominio ya está confirmado, así que es correcto en producción.
- `.env.prod` sigue con `CHANGE_ME` en `POSTGRES_PASSWORD`, `DATABASE_URL`, `JWT_SECRET` y `ADMIN_PASSWORD`, y `COOKIE_SECURE=true`: **no desplegar** sin sustituirlos y servir HTTPS.
- En dev `:3000` está expuesto al host: con `trust proxy: 1`, una cabecera `X-Forwarded-For` falsificada podría evadir el rate-limit. Es un entorno de desarrollo; en prod `:3000` no se publica.
- El volumen `serfletar-prod_pgdata` sigue existiendo (solo esquema, 0 filas). Para limpiarlo: `docker volume rm serfletar-prod_pgdata`.

## Pendiente de F0 (aún sin confirmar)

- Proveedor/credenciales **SMTP** + SPF/DKIM/DMARC (o decidir Resend / SendGrid).
- Textos de las **9 landings** y los **5 artículos** del blog.
- **Aval legal + responsable del canal de denuncias** y política de retención de datos (Ley 1581/2012), y quién accede a los reportes.
- Cifras exactas de vehículos, ciudades y clientes.
- 4 redes sociales reales del footer (hoy `href="#"`).
- Integración Satrack / seguimiento (hoy retirado del home).
- CAPTCHA (Cloudflare Turnstile, §10 del plan).

## Comandos

```bash
# Frontend (desde Frontend/)
npm ci && npm run lint && npm run build

# Backend (desde Backend/)
npm ci && npm run build && npm test

# Stacks (desde la RAÍZ, siempre con -f)
docker compose -f docker-compose.dev.yml up --build -d --wait
docker compose -f docker-compose.prod.yml up --build -d
```

Comprobaciones: `:8086/api/health` → `{"ok":true,"db":"up"}`; `:5432` inaccesible desde el host en prod; Vite dev en `:5173` y Postgres en `:5432` en dev.

## Entorno y límites conocidos

- Node 24 / npm 11 en local; contenedores con Node 22. La shell es Windows PowerShell 5.1: **`&&` no es válido**, usar `;` con `$LASTEXITCODE` (los scripts de npm sí lo usan internamente vía `cmd.exe`).
- Docker CLI 29 / Compose v5 / daemon operativo. Ambos stacks se ejecutan **siempre con `-f`** desde la raíz; no existe `docker-compose.yml` por defecto.
- `.env.example` (tracked) es la plantilla; `.env` (dev: sin `CHANGE_ME`, `COOKIE_SECURE=false`, `SITE_URL=http://localhost:5173`) y `.env.prod` (prod: con `CHANGE_ME`) están gitignorados. **Sustituir todos los `CHANGE_ME` de `.env.prod` y servir HTTPS antes de desplegar**.
- Al ser SPA, el `<title>` del HTML estático es el de la home hasta que JS ejecuta `useSeo`. Riesgo documentado en §9 del plan; prerender se evalúa en F8.
- El sitemap dinámico de F1 solo lista `/`; F5/F6 añadirán servicios y posts.
- En dev `server.ts` **no falla** si las migraciones fallan (solo `logger.warn`) y `/api/health` hace únicamente `SELECT 1`: verificar siempre `schema_migrations` con `psql`, no basta con `db:up`.
- En la imagen de producción **no está `tsx`** (`npm ci --omit=dev`): usar `node dist/db/createAdmin.js` / `node dist/db/seedBlog.js` dentro del contenedor, no `npm run create:admin` / `npm run seed:blog`.
- **Unificación documental (2026-11-20)**: se eliminó el `plan.md` duplicado de la raíz. Queda **una sola copia canónica** del plan en `C:\Users\Usuario\.opencode\plan\plan.md`; su cabecera está actualizada. `PROGRESO.md` es el acta, `agents.md` la guía del monorepo y `diseño.md` la norma de diseño.

## Decisiones clave ya tomadas

- **Blog = opción C**: el administrador sube un `.md` desde `/admin/blog` → `gray-matter` parsea el frontmatter → tabla `posts` de Postgres → publicación **sin deploy**. Strapi queda como escalado futuro, no se monta ahora.
- **Auth compartida** (`admin_users` + JWT en cookie `httpOnly`, `requireAdmin`) construida en F1; la reusan el blog (F6) y denuncias (F7). `AdminLogin` ya existe en F4.
- `DB/` solo SQL; datos en vivo en volúmenes `pgdata_dev` / `pgdata`. Migrador propio con `schema_migrations` (no `initdb.d`, que solo corre con datadir vacío). `denuncia_eventos` es inmutable por trigger.
- Enlaces internos con `<Link to={homeAnchor(...)}>` (`#x` → `/#x`); externos con `target="_blank" rel="noopener noreferrer"`.
- **Diseño (2026-11-20)**: navbar y footer compartidos en todas las rutas; tokens de `variables.css`; `useSeo()` por ruta. Norma completa en `diseño.md`.
- Logo: flip 3D transitorio en el header (`logo1` viejo / `logo2` nuevo) mientras se aprueba el rebranding.

## Lo que AÚN no existe en el código

- `Frontend`: `Contact.tsx` sigue con `onSubmit={(e) => e.preventDefault()}`; no hay `lib/api.ts`; las páginas de servicio/blog/denuncias/admin-blog son **stubs** `PlaceholderPage` (navegables, sin contenido definitivo). **No existe `/nosotros`** y el home sigue incluyendo `About` y `Tracking`.
- **Datos de contacto nuevos sin aplicar**: `siteData.ts` sigue con `contacto@serfletar.com`, `+57 604 322 53 44` y `+57 300 966 66 19`; `src/lib/seo.ts` tiene el teléfono fijo hardcodeado en `organizationJsonLd.telephone` y `contactPoint.telephone`. Ver `diseño.md` §8.
- `Backend`: solo `/api/health`, `/sitemap.xml`, `/api/admin/login`. Faltan `/api/contactos`, `/api/blog`, `/api/admin/posts`, `/api/denuncias` y el resto de `/api/admin/*`.
- `posts` vacía; **no se crearon artículos de ejemplo** (regla de no inventar datos). Formato del frontmatter en `DB/seeds/blog/README.md`.
- Los 4 enlaces de redes sociales del footer siguen siendo `href="#"`.

## Siguiente paso recomendado

1. **Implementar los ajustes de frontend acordados** siguiendo `diseño.md` (puntos 1, 4, 5 y 6; los 2 y 3 ya están hechos).
2. **Cerrar el F0 restante**: SMTP, textos de 9 landings + 5 artículos, aval legal/retención, cifras, redes y Satrack.
3. Planificar la actualización de `nodemailer` y `zod` (majors con breaking changes) **antes de F2**.
4. **F2 → F3** (formulario de contacto) en cuanto haya correo/SMTP; **F5/F6** en cuanto lleguen los textos, siempre con `diseño.md`.
5. **F7 al final**, siempre detrás del aval legal.
6. F8: auditoría SEO, backups probados, documentación y smoke test final.
