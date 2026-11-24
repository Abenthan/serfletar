import { Router } from 'express';
import { env } from '../config/env.js';
import { pool } from '../db/pool.js';
import { asyncHandler } from '../middleware/errorHandler.js';

export const sitemapRouter = Router();

const serviceSlugs = [
  'transporte-carga-masiva',
  'distribucion-corporativa',
  'desembalaje-contenedores-itr',
  'modalidad-dta',
  'servicios-integrales-carga',
  'contenedores-vacios',
  'vehiculo-con-conductor',
  'modalidad-otm',
  'poliza-amparo-mercancias',
];

const publishedPaths = [
  '/',
  '/nosotros',
  '/blog',
  '/denuncias',
  ...serviceSlugs.map((slug) => `/servicios/${slug}`),
];

sitemapRouter.get(
  '/',
  asyncHandler(async (_req, res) => {
    const base = env.SITE_URL.replace(/\/$/, '');
    let postSlugs: string[] = [];
    try {
      const result = await pool.query<{ slug: string }>(
        `SELECT slug FROM posts WHERE status = 'published' ORDER BY published_at DESC NULLS LAST`,
      );
      postSlugs = result.rows.map((row) => row.slug);
    } catch {
      postSlugs = [];
    }
    const paths = [...publishedPaths, ...postSlugs.map((slug) => `/blog/${slug}`)];
    const urls = paths
      .map((route) => `  <url><loc>${base}${route}</loc></url>`)
      .join('\n');
    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
  }),
);
