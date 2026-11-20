# Progreso del proyecto — Serfletar

> Acta de estado para continuar en otra sesión · 2026-11-19
> Antes de tocar código, leer `Frontend/AGENTS.md` (convenciones) y `C:\Users\Usuario\.opencode\plan\plan.md` (plan completo).

## Resumen

Rediseño del sitio de **Serfletar S.A.S.** en un **monorepo** con tres raíces: `Frontend/` (React 19 + Vite 8 + TS), `Backend/` (Node 22 + Express + TS) y `DB/` (solo SQL). PostgreSQL 16 en Docker. El repo git está en la **raíz** (se movió desde `Frontend/` conservando el historial, `git log --follow` funciona).

## Estado de fases

| Fase | Estado | Nota |
|---|---|---|
| **F0** Confirmaciones del cliente | ⛔ **Bloqueante** | Sin esto no se puede cerrar F2/F3/F5/F6/F7 |
| **F1** Monorepo + cimiento backend/DB | ✅ | Validado en estático; **falta smoke test con Docker** |
| **F4** Router SPA + SEO por ruta | ✅ | `lint`/`build` OK; rutas profundas sirven `index.html` |
| Compose dev/prod | ✅ | Ambos `docker compose config` válidos |
| **F2** API de contacto | ⚪ Pendiente | Requiere SMTP (F0) para el criterio «llega el correo» |
| **F3** Frontend de contacto | ⚪ Pendiente | Depende de F2 |
| **F5** 9 landings de servicio | ⚪ Pendiente | Stubs creados en F4; requiere textos (F0) |
| **F6** Blog opción C | ⚪ Pendiente | Stubs creados; requiere 5 artículos (F0) |
| **F7** Denuncias | ⚪ Pendiente | Stub creado; requiere aval legal (F0) |
| **F8** Cierre/auditoría | ⚪ Pendiente | — |

## Bloqueos de F0 (pedir al cliente)

- Correo destino **real** (hoy `contacto@serfletar.com` es placeholder).
- Proveedor/credenciales **SMTP** + SPF/DKIM/DMARC.
- Textos de las **9 landings** y los **5 artículos** del blog.
- **Aval legal + responsable del canal de denuncias** y política de retención de datos (Ley 1581/2012).
- Dominio definitivo (hay 7 URLs hardcodeadas con `https://serfletar.com/`).
- Menores: cifras exactas, redes sociales reales del footer, integración Satrack.

## Comandos

```bash
# Frontend (desde Frontend/)
npm ci && npm run lint && npm run build

# Backend (desde Backend/)
npm ci && npm run build && npm test

# Stacks (desde la RAÍZ, siempre con -f)
docker compose -f docker-compose.dev.yml up --build
docker compose -f docker-compose.prod.yml up --build -d
```

Comprobaciones: `:8086/api/health` → `{"ok":true,"db":"up"}`; `:5432` no accesible desde el host; Vite dev en `:5173`.

## Entorno y límites conocidos

- Node 24 / npm 11 en local; contenedores con Node 22.
- Docker CLI 29 + Compose v5 instalados, pero **el daemon NO estaba disponible** en la última sesión → no se pudo ejecutar `up --build`, ni verificar migraciones, `create:admin`, `seed:blog` ni el caso de éxito del login contra Postgres. Es la primera comprobación de la próxima sesión.
- `.env.example` (tracked) es la plantilla; `.env` (dev) y `.env.prod` (prod) están gitignorados. **`.env.prod` contiene `CHANGE_ME`**: sustituir todos y activar HTTPS (`COOKIE_SECURE=true`) antes de desplegar.
- Al ser SPA, el `<title>` del HTML estático es el de la home hasta que JS ejecuta `useSeo`. Riesgo documentado en §9 del plan; prerender se evalúa en F8.
- El sitemap dinámico de F1 solo lista `/`; F5/F6 añadirán servicios y posts.

## Decisiones clave ya tomadas

- **Blog = opción C**: el administrador sube un `.md` desde `/admin/blog` → `gray-matter` parsea el frontmatter → tabla `posts` de Postgres → publicación **sin deploy**. Strapi queda como escalado futuro, no se monta ahora.
- **Auth compartida** (`admin_users` + JWT en cookie `httpOnly`, `requireAdmin`) construida en F1; la reusan el blog (F6) y denuncias (F7). `AdminLogin` ya existe en F4.
- `DB/` solo SQL; datos en vivo en volúmenes `pgdata_dev` / `pgdata`. Migrador propio con `schema_migrations` (no `initdb.d`, que solo corre con datadir vacío). `denuncia_eventos` es inmutable por trigger.
- Enlaces internos con `<Link to={homeAnchor(...)}>` (`#x` → `/#x`); externos con `target="_blank" rel="noopener noreferrer"`.
- Logo: flip 3D transitorio en el header (`logo1` viejo / `logo2` nuevo) mientras se aprueba el rebranding.

## Lo que AÚN no existe en el código

- `Frontend`: `Contact.tsx` sigue con `onSubmit={(e) => e.preventDefault()}`; no hay `lib/api.ts`; las páginas de servicio/blog/denuncias/admin-blog son **stubs** `PlaceholderPage` (navegables, sin contenido definitivo).
- `Backend`: solo `/api/health`, `/sitemap.xml`, `/api/admin/login`. Faltan `/api/contactos`, `/api/blog`, `/api/admin/posts`, `/api/denuncias` y el resto de `/api/admin/*`.
- `posts` vacía; **no se crearon artículos de ejemplo** (regla de no inventar datos). Formato del frontmatter en `DB/seeds/blog/README.md`.
- Los 4 enlaces de redes sociales del footer siguen siendo `href="#"`.

## Siguiente paso recomendado

1. Arrancar Docker → smoke test de F1 (migraciones + `/api/health` con BD arriba).
2. **F2 → F3** (formulario de contacto) en cuanto haya correo/SMTP, o **F5/F6** en cuanto lleguen los textos.
3. **F7 al final**, siempre detrás del aval legal.
4. F8: auditoría SEO, backups probados, documentación y smoke test final.
