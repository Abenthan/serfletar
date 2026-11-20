import { Router } from 'express';
import { env } from '../config/env.js';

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
  ...serviceSlugs.map((slug) => `/servicios/${slug}`),
];

sitemapRouter.get('/', (_req, res) => {
  const base = env.SITE_URL.replace(/\/$/, '');
  const urls = publishedPaths
    .map((route) => `  <url><loc>${base}${route}</loc></url>`)
    .join('\n');
  res
    .type('application/xml')
    .send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    );
});
