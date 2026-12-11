import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { pool } from './pool.js';
import { logger } from '../config/logger.js';

const candidates = [
  process.env.BLOG_SEEDS_DIR,
  '/db/seeds/blog',
  path.resolve(process.cwd(), '../DB/seeds/blog'),
  path.resolve(process.cwd(), 'DB/seeds/blog'),
].filter((value): value is string => Boolean(value));

async function findSeedsDir(): Promise<string> {
  for (const dir of candidates) {
    const stat = await fs.stat(dir).catch(() => null);
    if (stat?.isDirectory()) return dir;
  }
  throw new Error(`No se encontro el directorio de articulos: ${candidates.join(', ')}`);
}

async function main(): Promise<void> {
  const dir = await findSeedsDir();
  const files = (await fs.readdir(dir))
    .filter((file) => file.endsWith('.md') && file !== 'README.md')
    .sort();

  let processed = 0;
  for (const file of files) {
    const raw = await fs.readFile(path.join(dir, file), 'utf8');
    const { data, content } = matter(raw);
    if (!data.slug || !data.title) {
      logger.warn({ file }, 'frontmatter incompleto, articulo omitido');
      continue;
    }
    await pool.query(
      `INSERT INTO posts (slug, title, excerpt, body_md, author, image, tags, status, published_at, service_slug)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'published', COALESCE($8::timestamptz, now()), $9)
       ON CONFLICT (slug) DO NOTHING`,
      [
        String(data.slug),
        String(data.title),
        String(data.excerpt ?? ''),
        content.trim(),
        String(data.author ?? ''),
        data.image ? String(data.image) : null,
        Array.isArray(data.tags) ? data.tags.map(String) : [],
        data.date ?? null,
        typeof data.servicio === 'string' ? data.servicio : '',
      ],
    );
    processed += 1;
  }

  logger.info({ count: processed }, 'seed de blog completado');
  await pool.end();
}

main().catch((error) => {
  logger.error({ error }, 'fallo el seed del blog');
  process.exitCode = 1;
});
