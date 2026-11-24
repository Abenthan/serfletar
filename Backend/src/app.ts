import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { healthRouter } from './routes/health.js';
import { sitemapRouter } from './routes/sitemap.js';
import { configRouter } from './routes/config.js';
import { contactosRouter } from './routes/contactos.js';
import { denunciasRouter } from './routes/denuncias.js';
import { blogRouter } from './routes/blog.js';
import { mediaRouter } from './routes/media.js';
import { authRouter } from './routes/auth.js';
import { adminPostsRouter } from './routes/adminPosts.js';
import { adminMediaRouter } from './routes/adminMedia.js';
import { adminDenunciasRouter } from './routes/adminDenuncias.js';
import { adminContactosRouter } from './routes/adminContactos.js';
import { errorHandler } from './middleware/errorHandler.js';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({ origin: env.SITE_URL, credentials: true }));
  app.use(express.json({ limit: '100kb' }));
  app.use(cookieParser());

  app.use('/api/health', healthRouter);
  app.use('/sitemap.xml', sitemapRouter);
  app.use('/api/config', configRouter);
  app.use('/api/contactos', contactosRouter);
  app.use('/api/denuncias', denunciasRouter);
  app.use('/api/blog', blogRouter);
  app.use('/media', mediaRouter);
  app.use('/api/admin/posts', adminPostsRouter);
  app.use('/api/admin/media', adminMediaRouter);
  app.use('/api/admin/denuncias', adminDenunciasRouter);
  app.use('/api/admin/contactos', adminContactosRouter);
  app.use('/api/admin', authRouter);

  app.use((_req, res) => {
    res.status(404).json({ error: 'not_found', message: 'Ruta no encontrada' });
  });
  app.use(errorHandler);

  return app;
}
