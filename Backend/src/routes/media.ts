import { Router } from 'express';
import { z } from 'zod';
import { pool } from '../db/pool.js';
import { asyncHandler, HttpError } from '../middleware/errorHandler.js';
import { MEDIA_KEY_PATTERN, readMedia } from '../services/blogMedia.js';

export const mediaRouter = Router();

const keySchema = z.string().regex(MEDIA_KEY_PATTERN);

mediaRouter.get(
  '/:key',
  asyncHandler(async (req, res) => {
    const parsed = keySchema.safeParse(req.params.key);
    if (!parsed.success) throw new HttpError(400, 'Clave de imagen invalida');

    const result = await pool.query<{ mime: string }>(
      'SELECT mime FROM blog_media WHERE storage_key = $1',
      [parsed.data],
    );
    if (!result.rowCount) throw new HttpError(404, 'Imagen no encontrada');

    const buffer = await readMedia(parsed.data);
    res.setHeader('Content-Type', result.rows[0].mime);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.send(buffer);
  }),
);
