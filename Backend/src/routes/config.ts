import { Router } from 'express';
import { env } from '../config/env.js';

export const configRouter = Router();

configRouter.get('/', (_req, res) => {
  res.json({ turnstileSiteKey: env.TURNSTILE_SITE_KEY || null });
});
