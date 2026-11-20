# Progreso del proyecto — Serfletar

> Acta de estado para continuar en otra sesión · 2026-11-20 (revisión: smoke test F1, `diseño.md`, ajustes de frontend y **desbloqueo de F0**)
> Antes de tocar código, leer `agents.md` (guía del monorepo), **`diseño.md` (norma obligatoria de diseño)**, `Frontend/AGENTS.md` (convenciones), **`borradores/README.md` (contenido pendiente de aprobación)** y `C:\Users\Usuario\.opencode\plan\plan.md` (plan completo, **única copia canónica**).

## Resumen

Rediseño del sitio de **Serfletar S.A.S.** en un **monorepo** con tres raíces: `Frontend/` (React 19 + Vite 8 + TS), `Backend/` (Node 22 + Express + TS) y `DB/` (solo SQL). PostgreSQL 16 en Docker. El repo git está en la **raíz** (se movió desde `Frontend/` conservando el historial, `git log --follow` funciona).

## Estado de fases

| Fase | Estado | Nota |
|---|---|---|
| **F0** Confirmaciones del cliente | ✅ **Desbloqueado** | Quedan solo 4 menores no bloqueantes (ver sección propia) |
| **F1** Monorepo + cimiento backend/DB | ✅ | **Smoke test con Docker OK en dev + prod (2026-11-20)** |
| **F4** Router SPA + SEO por ruta | ✅ | `lint`/`build` OK; rutas profundas sirven `index.html` |
| Compose dev/prod | ✅ | Ambos `docker compose config` válidos y ambos levantan los 3 servicios |
| **F2** API de contacto | 🟡 Listo para arrancar | Falta elegir proveedor transaccional + API key del dominio de envío |
| **F3** Frontend de contacto | ⚪ Pendiente | Depende de F2 |
| **F5** 9 landings de servicio | 🟡 Estructura + borradores | Header/Footer, `useSeo`, `Service`+`BreadcrumbList`, 9 URLs en sitemap; **borradores pendientes de aprobación** |
| **F6** Blog opción C | 🟡 Borradores listos | 5 artículos propuestos en `borradores/blog/`; **no copiar a `DB/seeds/blog/` sin aprobación** |
| **F7** Denuncias | 🟡 Aval legal concedido | Responsable, anonimato, aviso y retención definidos; se implementa **al final**, como manda el plan |
| **F8** Cierre/auditoría | ⚪ Pendiente | — |

## Desbloqueo de F0 (2026-11-20)

### Confirmaciones cerradas

| Ítem | Decisión | Aplicado en |
|---|---|---|
| Dominio definitivo | `serfletar.com` → `https://serfletar.com` | canonical, `SITE_URL`, `robots.txt`, `siteData.ts`, JSON-LD |
| Correo de contacto | `comercial@serfletar.com` | `COMPANY.email`, `CONTACT_TO_EMAIL`, JSON-LD de `seo.ts` e `index.html` |
| Correo de denuncias | `victor.vasquez@serfletar.com` | `REPORT_TO_EMAIL` en `.env.example`; F7 |
| WhatsApp | `+57 301 385 06 85` | `COMPANY.whatsapp` → `wa.me/573013850685` |
| Teléfono fijo | Retirado (`+57 604 322 53 44`) | `siteData.ts`, `Footer.tsx`, `Contact.tsx`, `seo.ts`, `index.html` |
| **Cifras** | **Confirmadas por el cliente**: `+15 años`, `+100 vehículos`, `100% territorio`, `24/7` | Dejan de ser «referenciales»; eliminado el `TODO` de `siteData.ts` |
| Satrack / Tracking | Retirado del alcance actual | `Tracking.tsx`/`.css`, `TRACKING` y ancla `#seguimiento` eliminados |
| **Textos** | Cliente autoriza al desarrollador a redactar borradores, **tono comercial** | `borradores/landings.md` (9) y `borradores/blog/*.md` (5) |
| **Aval legal del canal** | Concedido | Ver detalle más abajo |

### Envío de correos (decisión nueva)

No se usa Microsoft 365 para salir porque el cliente **no tiene acceso a la administración M365 de `serfletar.com`**. Se usa **`sfttransportes.com` como dominio remitente** (el cliente sí controla su DNS y puede configurar SPF/DKIM/DMARC). Los **destinatarios no cambian**: `comercial@serfletar.com` y `victor.vasquez@serfletar.com`.

- Un **solo remitente** (`no-reply@sfttransportes.com`) sirve para ambos formularios. No se crean buzones `contacto@` ni `denuncias@`.
- Modelo equivalente al de Resend que planteó el cliente: **servicio de envío transaccional con dominio verificado por DNS**, sin buzón de salida.
- `SMTP_FROM` en `.env.example` pasa a `Serfletar Web <no-reply@sfttransportes.com>`. Las variables `SMTP_*` quedan **pendientes de sustituir** por `MAIL_API_KEY` / `MAIL_FROM` cuando se elija el proveedor.
- **Pendiente (no bloquea el código)**: elegir Resend / SendGrid / Amazon SES, verificar el dominio en DNS (SPF + DKIM + DMARC) y colocar la API key en `.env` / `.env.prod` (**nunca en archivos versionados ni por chat**).
- Recomendación: avisar a quien administre los buzones M365 de `serfletar.com` para que no marque el remitente externo como spam; usar un nombre visible honesto («Serfletar Web» / «Canal de denuncias Serfletar»).

### Canal de denuncias — aval legal

- **Responsable**: Víctor Vásquez, coordinador administrativo, único con acceso a los reportes.
- **Anonimato**: permitido (el modelo ya lo soporta con `anonimo bool`).
- **Aviso de confidencialidad**: redactado en `borradores/aviso-confidencialidad.md`, con autorización de publicación concedida.
- **Retención sugerida** (a confirmar por jurídica): 12 meses desde el cierre del caso para descripción y adjuntos; 24 meses para leads; auditoría sin datos personales.
- ⚠️ **Restricción técnica**: `denuncia_eventos.denuncia_id` tiene `ON DELETE RESTRICT` y la tabla es inmutable por trigger → la retención debe implementarse como **anonimización**, no como borrado de la fila. Detalle en `borradores/aviso-confidencialidad.md`.
- El correo de notificación debe llevar **solo metadatos** (radicado, tipo, fecha, enlace al panel), nunca el contenido sensible ni adjuntos.

### Menores aún abiertos (no bloquean fases)

1. Elegir proveedor transaccional para `sfttransportes.com` y configurar SPF/DKIM/DMARC + API key.
2. **Aprobar** los borradores de 9 landings y 5 artículos (o corregirlos).
3. **CAPTCHA**: decidir si se usa Cloudflare Turnstile (recomendado; honeypot + rate-limit ya previstos).
4. **Redes sociales** reales del footer (hoy `href="#"`). El cliente las deja pendientes.

## Borradores de contenido (pendientes de aprobación)

Carpeta **`borradores/`** (raíz del repo):

| Archivo | Contenido |
|---|---|
| `README.md` | Estado, reglas aplicadas, índice y **advertencia de no publicar** |
| `landings.md` | 9 landings: H1, subtítulo, párrafos, beneficios, CTA y meta `title`/`description` |
| `blog/*.md` | 5 artículos con frontmatter válido (sin `image`: no hay imagen real aún) |
| `aviso-confidencialidad.md` | Aviso del canal + retención + restricción técnica del esquema |

Reglas aplicadas: solo datos reales/confirmados (`SERVICES`, `ABOUT`, cobertura, cifras ya aprobadas); **sin** clientes, casos de éxito, certificaciones, precios ni cifras nuevas; español colombiano con acentos; tono comercial.

> ⚠️ **NO copiar `borradores/blog/*.md` a `DB/seeds/blog/`**: `npm run seed:blog` los publicaría con `status = published`. Solo se mueven cuando el cliente apruebe.

**Temas propuestos para el blog**: (1) cómo elegir transporte de carga masiva, (2) distribución corporativa en el Valle de Aburrá, (3) modalidades DTA y OTM, (4) desembalaje de contenedores ITR, (5) flota propia y fidelizada.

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

## Ajustes de frontend (implementados 2026-11-20)

Norma completa en **`diseño.md`**.

| # | Decisión | Estado |
|---|---|---|
| 1 | 9 landings con navbar, footer y diseño del home | ✅ `ServiceLanding.tsx`: Header/Footer, tokens, `useSeo`, `Service`+`BreadcrumbList`, otros servicios, `Cta`, `Contact` |
| 2 | `diseño.md` como guía de diseño | ✅ |
| 3 | `agents.md` remite a `diseño.md` | ✅ (§1, §3, §7, §10) |
| 4 | Quitar Nosotros del home → `/nosotros` | ✅ `Nosotros.tsx`, ruta en `App.tsx` y sitemap, nav → `/nosotros` |
| 5 | Quitar Tracking | ✅ Eliminados componente, CSS, `TRACKING` y ancla `#seguimiento` |
| 6 | Contacto sin teléfono fijo, correo y WhatsApp nuevos | ✅ Aplicado en 5 archivos; acentos corregidos |

**Home**: `Hero → Services → WhyChooseUs → Coverage → Cta → Contact`. **Sitemap**: 11 URLs (`/`, `/nosotros`, 9 `/servicios/<slug>`); F6/F7 añadirán `/blog` y `/denuncias`.

**Validación**: `npm run lint` + `npm run build` en `Frontend/` (56 módulos) y `npm run build` + `npm test` en `Backend/` (3/3). Recarga directa de `/nosotros` y `/servicios/<slug>` → 200. Sin referencias residuales a lo retirado.

## Hallazgos del smoke test

**Resueltos:**

- `ERR_ERL_UNEXPECTED_X_FORWARDED_FOR` → añadido `app.set('trust proxy', 1)` en `Backend/src/app.ts`.
- `seedBlog.ts` trataba `README.md` como artículo → ahora lo excluye y cuenta solo procesados.

**Pendientes:**

- `npm audit` → **2 high**: `nodemailer ^6.10.0` (fix `10.6.1`, major) y `zod ^3.24.1` (fix `4.6.7`, major). **No hacer `npm audit fix --force`**. Si se adopta un proveedor transaccional con API HTTP (Resend/SES), se puede **eliminar `nodemailer` por completo** y resolver una de las dos sin migración mayor. Zod v4 cambia `parsed.error.flatten()` (usado en `routes/auth.ts`).
- `.env.prod` sigue con `CHANGE_ME` en `POSTGRES_PASSWORD`, `DATABASE_URL`, `JWT_SECRET` y `ADMIN_PASSWORD`, y `COOKIE_SECURE=true`: **no desplegar** sin sustituirlos y servir HTTPS. Actualizar además `CONTACT_TO_EMAIL` / `REPORT_TO_EMAIL` en `.env` y `.env.prod` (gitignorados).
- En dev `:3000` está expuesto al host: con `trust proxy: 1`, un `X-Forwarded-For` falsificado puede evadir el rate-limit. En prod `:3000` no se publica.
- Volumen `serfletar-prod_pgdata` aún existe (solo esquema, 0 filas): `docker volume rm serfletar-prod_pgdata` para limpiarlo.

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

- Node 24 / npm 11 en local; contenedores con Node 22. La shell es Windows PowerShell 5.1: **`&&` no es válido**, usar `;` con `$LASTEXITCODE`.
- Docker CLI 29 / Compose v5 / daemon operativo. Ambos stacks **siempre con `-f`** desde la raíz; no existe `docker-compose.yml` por defecto.
- `.env.example` (tracked) es la plantilla; `.env` (dev) y `.env.prod` (prod) están gitignorados. **Sustituir todos los `CHANGE_ME` de `.env.prod` y servir HTTPS antes de desplegar**.
- Al ser SPA, el `<title>` del HTML estático es el de la home hasta que JS ejecuta `useSeo`. Prerender se evalúa en F8.
- En dev `server.ts` **no falla** si las migraciones fallan y `/api/health` hace solo `SELECT 1`: verificar siempre `schema_migrations` con `psql`.
- En la imagen de producción **no está `tsx`**: usar `node dist/db/createAdmin.js` / `node dist/db/seedBlog.js`.
- El sitio se publica en `serfletar.com`, pero el **correo transaccional sale por `sfttransportes.com`**. No confundir `SITE_URL` (canonical/SEO) con el dominio de envío.
- **Unificación documental**: se eliminó el `plan.md` duplicado de la raíz. Plan canónico único en `C:\Users\Usuario\.opencode\plan\plan.md`.

## Decisiones clave ya tomadas

- **Blog = opción C**: `.md` → `/admin/blog` → `gray-matter` → `posts` → publicación sin deploy. Strapi solo como escalado futuro.
- **Auth compartida** (`admin_users` + JWT en cookie `httpOnly`, `requireAdmin`), reusada por F6 y F7.
- `DB/` solo SQL; volúmenes `pgdata_dev` / `pgdata`; migrador propio con `schema_migrations`; `denuncia_eventos` inmutable por trigger.
- Enlaces internos con `<Link to={homeAnchor(...)}>`; externos con `rel="noopener noreferrer"`.
- **Diseño**: navbar/footer compartidos, tokens de `variables.css`, `useSeo()` por ruta. Norma en `diseño.md`.
- **Contenido**: no inventar datos; los borradores son propuestas hasta aprobación.
- Logo: flip 3D transitorio en el header mientras se aprueba el rebranding.

## Lo que AÚN no existe en el código

- `Frontend`: `Contact.tsx` sigue con `onSubmit={(e) => e.preventDefault()}`; no hay `lib/api.ts`; `BlogIndex`, `BlogPost`, `Denuncias` y `AdminBlog` son stubs. `/nosotros` y las 9 `ServiceLanding` sí son páginas reales (con contenido provisional de `SERVICES[]`).
- `Backend`: solo `/api/health`, `/sitemap.xml`, `/api/admin/login`. Faltan `/api/contactos`, `/api/blog`, `/api/admin/posts`, `/api/denuncias` y el resto de `/api/admin/*`.
- `posts` vacía; **sin artículos de ejemplo**. Formato del frontmatter en `DB/seeds/blog/README.md`.
- Los 4 enlaces de redes del footer siguen `href="#"`.
- El aviso de confidencialidad y `REPORT_TO_EMAIL` están documentados, pero **no implementados** en `Denuncias.tsx` (F7).

## Siguiente paso recomendado

1. **Elegir proveedor transaccional** para `sfttransportes.com` (recomendación: Resend), verificar SPF/DKIM/DMARC y poner la API key en `.env` / `.env.prod`. → desbloquea F2.
2. **Aprobar o corregir** los borradores de 9 landings y 5 artículos. → desbloquea F5/F6.
3. Decidir CAPTCHA y, si se adopta API HTTP de correo, **quitar `nodemailer`** y planificar Zod v4 con tests.
4. **F2 → F3** (formulario de contacto extremo a extremo).
5. **F5 → F6** con contenido aprobado; **F7 al final** con el aviso ya redactado.
6. **F8**: auditoría SEO/a11y, backup+restore probado, documentación y smoke test final.
