# DB — esquema y scripts

Este directorio contiene **solo SQL y scripts**. Los datos en vivo de PostgreSQL viven en el volumen Docker (`pgdata_dev` en desarrollo, `pgdata` en producción) definido en los compose de la raíz; **nunca** se hace bind-mount de esta carpeta como datadir.

## Contenido

| Ruta | Qué es |
|---|---|
| `migrations/001_init.sql` | Esquema inicial: `schema_migrations`, `admin_users`, `contactos`, `denuncias`, `denuncia_eventos`, `denuncia_adjuntos`, `posts` |
| `migrations/002_denuncias.sql` | Secuencia del radicado, columnas de contacto/consentimiento/retención en `denuncias` e índices (F7) |
| `migrations/003_blog_media.sql` | Tabla `blog_media` (biblioteca de imágenes) y columna `posts.image_alt` (B1) |
| `seeds/blog/*.md` | Artículos iniciales del blog (frontmatter + Markdown). Formato en `seeds/blog/README.md` |
| `backup/backup.sh` · `restore.sh` | `pg_dump` / `pg_restore` contra `db` **+ tar de los dos volúmenes de almacenamiento** contra `api` |

Los **adjuntos de denuncias** no viven aquí: van al volumen nombrado `denuncia_adjuntos_dev` / `denuncia_adjuntos`, montado en `/app/storage/denuncias` del servicio `api` (fuera del webroot). Las **imágenes del blog** van a `blog_media_dev` / `blog_media`, montado en `/app/storage/blog-media`, y se sirven por `GET /media/<clave>` (la tabla `blog_media` guarda metadatos). En ejecución local sin Docker se usa `Backend/storage/` (gitignorado) para ambos. Ambos volúmenes se incluyen en el backup/restore (F8).

## Migraciones

El servicio `api` monta este directorio en `/db:ro` y ejecuta `runMigrations()` al arrancar:

- Lee `migrations/*.sql` en orden alfabético.
- Aplica cada archivo **una sola vez**, dentro de una transacción, y lo registra en `schema_migrations`.
- No se usa `/docker-entrypoint-initdb.d`, porque la imagen oficial de Postgres solo lo ejecuta cuando el datadir está vacío y las migraciones posteriores no se aplicarían.

También se puede ejecutar a mano:

```bash
cd Backend
npm run migrate
```

## Seeds

```bash
cd Backend
npm run create:admin           # crea/actualiza el usuario admin desde .env
npm run seed:blog              # importa los .md de DB/seeds/blog a la tabla posts
npm run retention:denuncias    # anonimiza denuncias cerradas hace 12 meses (F7)
```

En producción no hay `tsx`: ejecutar `node dist/db/anonymizeExpired.js`. Los scripts viven en `Backend/src/db/` porque necesitan `pg`, `bcryptjs` y `gray-matter` de las dependencias de la API.

> ⚠️ `denuncia_eventos` es inmutable (`ON DELETE RESTRICT` + trigger): la retención **anonimiza** la fila de `denuncias`, borra `denuncia_adjuntos` y sus ficheros, y conserva la auditoría sin datos personales. Ver `borradores/aviso-confidencialidad.md`.

## Backups

```bash
./DB/backup/backup.sh                                   # usa docker-compose.prod.yml
COMPOSE_FILE=docker-compose.dev.yml ./DB/backup/backup.sh
./DB/backup/restore.sh DB/backups/serfletar-YYYYMMDD-HHMMSS.dump
```

Cada copia genera **tres archivos** con el mismo prefijo `serfletar-AAAAmmdd-HHMMSS`:

| Archivo | Contenido |
|---|---|
| `.dump` | `pg_dump -Fc` de la base de datos |
| `-blog-media.tar.gz` | Volumen `blog_media*` (`/app/storage/blog-media`) |
| `-denuncia-adjuntos.tar.gz` | Volumen `denuncia_adjuntos*` (`/app/storage/denuncias`) |

`restore.sh` exige los tres, restaura la BD con `pg_restore --clean --if-exists` y **vacía cada volumen antes de extraer** el tar, de modo que no queden ficheros obsoletos. Los scripts usan `docker compose exec -T` contra `db` y `api`, así que **el stack debe estar levantado**. Aceptan `COMPOSE_FILE` (por defecto producción) y `POSTGRES_DB` para restaurar en otra base sin tocar la de producción.

`DB/backups/` y `*.dump` están excluidos en el `.gitignore` de la raíz. `.gitattributes` fija `eol=lf` en los `.sh` para que `core.autocrlf=true` en Windows no rompa bash.

**Probado en F8 (2026-11-24)**: backup en dev con un fichero de prueba en cada volumen, borrado de ambos, `restore.sh` contra una base temporal `serfletar_f8_restore_test` y verificación de 4 posts, 3 migraciones y el contenido de los dos volúmenes. La BD de desarrollo del cliente no se tocó; la temporal, los ficheros de prueba y los tres archivos de copia se eliminaron al terminar.
