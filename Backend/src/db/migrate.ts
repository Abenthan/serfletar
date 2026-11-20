import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { pool } from './pool.js';
import { logger } from '../config/logger.js';

const candidates = [
  process.env.MIGRATIONS_DIR,
  '/db/migrations',
  path.resolve(process.cwd(), '../DB/migrations'),
  path.resolve(process.cwd(), 'DB/migrations'),
].filter((value): value is string => Boolean(value));

async function findMigrationsDir(): Promise<string> {
  for (const dir of candidates) {
    const stat = await fs.stat(dir).catch(() => null);
    if (stat?.isDirectory()) return dir;
  }
  throw new Error(`No se encontro el directorio de migraciones: ${candidates.join(', ')}`);
}

export async function runMigrations(): Promise<void> {
  const dir = await findMigrationsDir();
  await pool.query(
    'CREATE TABLE IF NOT EXISTS schema_migrations (filename TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT now())',
  );

  const files = (await fs.readdir(dir)).filter((file) => file.endsWith('.sql')).sort();

  for (const file of files) {
    const already = await pool.query('SELECT 1 FROM schema_migrations WHERE filename = $1', [file]);
    if (already.rowCount) {
      logger.info({ file }, 'migracion ya aplicada');
      continue;
    }

    const sql = await fs.readFile(path.join(dir, file), 'utf8');
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(sql);
      await client.query('INSERT INTO schema_migrations (filename) VALUES ($1)', [file]);
      await client.query('COMMIT');
      logger.info({ file }, 'migracion aplicada');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runMigrations()
    .then(() => pool.end())
    .catch((error) => {
      logger.error({ error }, 'fallo la migracion');
      process.exitCode = 1;
    });
}
