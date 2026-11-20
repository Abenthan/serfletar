# Serfletar — Sitio Web (Rediseño)

Landing page corporativa para **Serfletar S.A.S.**, empresa colombiana de transporte de carga terrestre y logística. Propuesta de rediseño del sitio actual (`serfletar.com`), construida con React + TypeScript + Vite.

## Contenido

El sitio se alimenta de los datos reales del sitio corporativo y de las confirmaciones del cliente:

- **Empresa**: Serfletar S.A.S., más de 15 años de experiencia, flota propia y fidelizada de toda denominación.
- **Servicios**: 9 servicios reales (carga masiva, distribución corporativa, desembalaje de contenedores ITR, modalidades DTA y OTM, contenedores vacíos, suministro de vehículo con conductor, servicios integrales y póliza de amparo).
- **Contacto**: correo `comercial@serfletar.com`, WhatsApp `+57 301 385 06 85`, dirección Carrera 46 #32-90 Medellín. **Ya no se publica el teléfono fijo**.
- **Cifras**: `+15 años`, `+100 vehículos`, `100% territorio` y `24/7`, confirmadas por el cliente.
- **Legal**: enlaces a SARLAFT, código de ética, política de tratamiento de datos y formulario de denuncias.

Toda la información editable está centralizada en `src/data/siteData.ts`.

## Secciones

1. Header / menú
2. Hero
3. Servicios (9)
4. Por qué elegirnos
5. Cobertura nacional
6. CTA
7. Contacto (formulario + correo + WhatsApp)
8. Footer (enlaces, servicios, legal y contacto)

Páginas propias: `/nosotros` (historia, misión, visión y valores) y 9 landings `/servicios/<slug>` con navbar, footer y diseño del home. Blog, denuncias y administración están previstos y hoy son stubs navegables.

> Las secciones `Nosotros` y `Tracking` se retiraron del home: la primera pasó a `/nosotros` y la segunda queda fuera del alcance actual (Satrack se desarrollará próximamente).

## Arquitectura

Este directorio es el **frontend** de un monorepo ubicado en la raíz del workspace:

| Directorio | Contenido |
|---|---|
| `Frontend/` | React 19 + TypeScript + Vite (este proyecto) |
| `Backend/` | API Node.js 22 + Express + TypeScript |
| `DB/` | Solo SQL: migraciones, seeds del blog y scripts de backup |
| `borradores/` | **Propuestas de contenido pendientes de aprobación** (9 landings, 5 artículos, aviso de confidencialidad) |

Los dos archivos Compose, el `.gitignore` y el `.env.example` están en la **raíz**. PostgreSQL guarda sus datos en un volumen Docker (`pgdata_dev` / `pgdata`); `DB/` nunca contiene datos en vivo.

## Diseño

**`diseño.md`** (raíz del repo) es la norma obligatoria para las landings de servicio, `/nosotros` y el blog: navbar y footer compartidos, tokens de `variables.css`, `useSeo()` por ruta y la estructura acordada. `agents.md` y `Frontend/AGENTS.md` remiten a él.

**`borradores/README.md`** explica el estado de los textos propuestos y advierte que **no se deben copiar a `DB/seeds/blog/` ni publicar sin aprobación del cliente**.

## Scripts

Frontend, desde `Frontend/`:

```bash
npm ci           # instalar dependencias
npm run dev      # servidor de desarrollo
npm run build    # compilación de producción (tsc + vite)
npm run lint     # eslint
npm run preview  # previsualizar build
```

Backend, desde `Backend/`:

```bash
npm ci
npm run dev           # API en :3000
npm run build
npm run migrate       # aplica las migraciones SQL
npm run create:admin
npm run seed:blog
npm test
```

## Despliegue

Hay dos stacks Compose independientes en la **raíz del workspace** (siempre con `-f`):

```bash
# Desarrollo: Vite con hot reload en http://localhost:5173
cp .env.example .env
docker compose -f docker-compose.dev.yml up --build -d --wait

# Producción: nginx sirviendo dist/ en http://localhost:8086
cp .env.example .env.prod    # sustituir TODOS los CHANGE_ME
docker compose -f docker-compose.prod.yml up --build -d
```

| | Desarrollo | Producción |
|---|---|---|
| Frontend | Vite `:5173` | nginx `:8086` |
| API | `tsx watch` `:3000` | `node dist/server.js` (interno) |
| Postgres | `:5432` publicado | solo red interna |
| Volumen | `pgdata_dev` | `pgdata` |
| Variables | `.env` | `.env.prod` |

`.env.example` es la plantilla; `.env` y `.env.prod` están en el `.gitignore`. En producción activar HTTPS (`COOKIE_SECURE=true`). `nginx.conf` proxía `/api/` y `/sitemap.xml` y hace de fallback para las rutas del SPA.

## Confirmaciones del cliente (2026-11-20)

- **Dominio del sitio**: `serfletar.com` (canónico `https://serfletar.com`).
- **Correos**: contacto `comercial@serfletar.com`; denuncias `victor.vasquez@serfletar.com` (responsable del canal: Víctor Vásquez, coordinador administrativo).
- **WhatsApp**: `+57 301 385 06 85`; retirado el teléfono fijo.
- **Cifras**: confirmadas las ya existentes.
- **Envío de correos**: como no hay acceso a la administración M365 de `serfletar.com`, el remitente sale por **`sfttransportes.com`** (el cliente controla su DNS para SPF/DKIM/DMARC). Los **destinatarios no cambian**. Un solo `no-reply@sfttransportes.com` para ambos formularios; no se crean buzones nuevos.
- **Textos**: el cliente autorizó al desarrollador a redactar borradores en **tono comercial** → `borradores/`. Pendientes de aprobación.
- **Canal de denuncias**: anonimato permitido, aviso de confidencialidad redactado, retención sugerida y autorización de publicación concedidas.
- **Satrack**: retirado del alcance actual.

> Los `.env*` locales son gitignorados: actualizar a mano `CONTACT_TO_EMAIL` y `REPORT_TO_EMAIL` antes de F2. Ver `PROGRESO.md`.

## Pendientes (no bloquean el avance)

- Elegir proveedor de envío transaccional para `sfttransportes.com` (Resend / SendGrid / SES), configurar SPF/DKIM/DMARC y colocar la API key en `.env` / `.env.prod`.
- Aprobar o corregir los borradores de las 9 landings y los 5 artículos del blog.
- Decidir si se usa CAPTCHA (Cloudflare Turnstile).
- Redes sociales reales del footer (hoy `href="#"`).
