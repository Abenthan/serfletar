# DB — esquema y scripts

Este directorio contiene **solo SQL y scripts**. Los datos en vivo de PostgreSQL viven en el volumen Docker (`pgdata_dev` en desarrollo, `pgdata` en producción) definido en los compose de la raíz; **nunca** se hace bind-mount de esta carpeta como datadir.

## Contenido

| Ruta | Qué es |
|---|---|
| `migrations/001_init.sql` | Esquema inicial: `schema_migrations`, `admin_users`, `contactos`, `denuncias`, `denuncia_eventos`, `denuncia_adjuntos`, `posts` |
| `seeds/blog/*.md` | Artículos iniciales del blog (frontmatter + Markdown). Formato en `seeds/blog/README.md` |
| `backup/backup.sh` · `restore.sh` | `pg_dump` / `pg_restore` contra el contenedor `db` |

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
npm run create:admin   # crea/actualiza el usuario admin desde .env
npm run seed:blog      # importa los .md de DB/seeds/blog a la tabla posts
```

Los scripts viven en `Backend/src/db/` porque necesitan `pg`, `bcryptjs` y `gray-matter` de las dependencias de la API.

## Backups

```bash
./DB/backup/backup.sh                                   # usa docker-compose.prod.yml
COMPOSE_FILE=docker-compose.dev.yml ./DB/backup/backup.sh
./DB/backup/restore.sh DB/backups/serfletar-YYYYMMDD-HHMMSS.dump
```

Los scripts aceptan `COMPOSE_FILE` para elegir el stack (por defecto producción). `DB/backups/` y `*.dump` están excluidos en el `.gitignore` de la raíz. Probar el restore en F8.
