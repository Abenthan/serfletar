# Serfletar — Sitio Web (Rediseño)

Landing page corporativa para **Serfletar S.A.S.**, empresa colombiana de transporte de carga terrestre y logística. Este proyecto es la propuesta de rediseño del sitio actual (`serfletar.com`), construido con React + TypeScript + Vite.

## Contenido

El sitio está alimentado con los datos reales extraídos del sitio corporativo actual y las confirmaciones del cliente:

- **Empresa**: Serfletar S.A.S., más de 15 años de experiencia, flota propia y fidelizada de toda denominación.
- **Servicios**: 9 servicios reales (carga masiva, distribución corporativa, desembalaje de contenedores ITR, modalidades DTA y OTM, contenedores vacíos, suministro de vehículo con conductor, servicios integrales y póliza de amparo).
- **Contacto**: correo `comercial@serfletar.com`, WhatsApp `+57 301 385 06 85`, dirección Carrera 46 #32-90 Medellín. **Ya no se publica el teléfono fijo**.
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

Además existen páginas propias: `/nosotros` (historia, misión, visión y valores), 9 landings `/servicios/<slug>` con la misma estructura del home (navbar, footer y diseño) y las rutas previstas de blog, denuncias y administración (estas últimas aún como stubs).

> La sección de seguimiento de carga se retiró; se desarrollará próximamente junto con la integración Satrack.

## Arquitectura

Este directorio es el **frontend** de un monorepo ubicado en la raíz del workspace:

| Directorio | Contenido |
|---|---|
| `Frontend/` | React 19 + TypeScript + Vite (este proyecto) |
| `Backend/` | API Node.js 22 + Express + TypeScript |
| `DB/` | Solo SQL: migraciones, seeds del blog y scripts de backup |

Los dos archivos Compose (`docker-compose.dev.yml` y `docker-compose.prod.yml`), el `.gitignore` y el `.env.example` están en la **raíz**. PostgreSQL guarda sus datos en un volumen Docker (`pgdata_dev` / `pgdata`); `DB/` nunca contiene datos en vivo.

## Diseño

**`diseño.md`** (raíz del repo) es la norma obligatoria para las landings de servicio, `/nosotros` y el blog: navbar y footer compartidos, tokens de `variables.css`, `useSeo()` por ruta y la estructura acordada. `agents.md` y `Frontend/AGENTS.md` remiten a él.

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

## Confirmaciones recibidas y aplicadas (2026-11-20)

- Correo de contacto: `comercial@serfletar.com`; correo de denuncias: `victor.vasquez@serfletar.com` (para F7, tras aval legal).
- Dominio: `serfletar.com` (canónico `https://serfletar.com`).
- WhatsApp: `3013850685` → `+57 301 385 06 85`; **retirado** el teléfono fijo `+57 604 322 53 44`.
- Decisiones de diseño implementadas: landings con la misma estructura del home (navbar, footer y diseño), `/nosotros` como página propia y `Tracking` retirado.

> Los `.env*` locales son gitignorados: **actualizar a mano** `CONTACT_TO_EMAIL` antes de F2. Ver `PROGRESO.md` y `diseño.md`.

## Pendientes por confirmar con el cliente

- Credenciales SMTP y proveedor de envío (+ SPF/DKIM/DMARC).
- Cifras exactas de vehículos, ciudades y clientes.
- Aval legal y responsable del canal de denuncias, y política de retención de datos.
- Textos de las 9 landings de servicio y los 5 artículos iniciales del blog.
- Integración del sistema de seguimiento (Satrack).
- Redes sociales reales del footer.
