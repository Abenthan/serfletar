import { Router, type RequestHandler } from 'express';
import multer from 'multer';
import { z } from 'zod';
import { pool } from '../db/pool.js';
import { requireAdmin } from '../middleware/auth.js';
import { asyncHandler, HttpError } from '../middleware/errorHandler.js';
import {
  MAX_MEDIA_BYTES,
  MAX_MEDIA_FILES,
  MEDIA_KEY_PATTERN,
  isAllowedImageMime,
  mediaUrl,
  removeMedia,
  saveMedia,
  validateMedia,
  type MediaMeta,
  type SavedMedia,
  type UploadedMedia,
} from '../services/blogMedia.js';

export const adminMediaRouter = Router();

const keySchema = z.string().regex(MEDIA_KEY_PATTERN);

const metaSchema = z.object({
  alt: z.string().trim().max(200).default(''),
  width: z.number().int().positive().max(10000).nullable().default(null),
  height: z.number().int().positive().max(10000).nullable().default(null),
});

const metaListSchema = z.array(metaSchema).max(MAX_MEDIA_FILES);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_MEDIA_BYTES, files: MAX_MEDIA_FILES, fields: 8 },
  fileFilter: (_req, file, callback) => {
    if (!isAllowedImageMime(file.mimetype)) {
      callback(new HttpError(400, 'Solo se admiten imagenes WebP, PNG o JPEG'));
      return;
    }
    callback(null, true);
  },
});

const parseUpload: RequestHandler = (req, res, next) => {
  upload.array('imagenes', MAX_MEDIA_FILES)(req, res, (error: unknown) => {
    if (!error) {
      next();
      return;
    }
    if (error instanceof HttpError) {
      next(error);
      return;
    }
    next(new HttpError(400, 'No se pudieron procesar las imagenes (maximo 8 de 4 MB)'));
  });
};

function parseMeta(raw: unknown): MediaMeta[] {
  if (typeof raw !== 'string' || !raw.trim()) return [];
  let decoded: unknown;
  try {
    decoded = JSON.parse(raw);
  } catch {
    throw new HttpError(400, 'Metadatos de imagen invalidos');
  }
  const parsed = metaListSchema.safeParse(decoded);
  if (!parsed.success) {
    throw new HttpError(400, 'Metadatos de imagen invalidos', z.flattenError(parsed.error));
  }
  return parsed.data.map((item) => ({
    alt: item.alt,
    width: item.width,
    height: item.height,
  }));
}

function toMediaItem(item: SavedMedia) {
  return {
    storage_key: item.storageKey,
    url: mediaUrl(item.storageKey),
    mime: item.mime,
    size: item.size,
    width: item.width,
    height: item.height,
    alt: item.alt,
  };
}

adminMediaRouter.use(requireAdmin);

adminMediaRouter.get(
  '/',
  asyncHandler(async (_req, res) => {
    const result = await pool.query<{
      storage_key: string;
      mime: string;
      size: string;
      width: number | null;
      height: number | null;
      alt: string;
      created_at: Date;
    }>(
      `SELECT storage_key, mime, size, width, height, alt, created_at
         FROM blog_media
        ORDER BY created_at DESC`,
    );
    res.json({
      media: result.rows.map((row) => ({
        storage_key: row.storage_key,
        url: mediaUrl(row.storage_key),
        mime: row.mime,
        size: Number(row.size),
        width: row.width,
        height: row.height,
        alt: row.alt,
        created_at: row.created_at,
      })),
    });
  }),
);

adminMediaRouter.post(
  '/',
  parseUpload,
  asyncHandler(async (req, res) => {
    const metas = parseMeta((req.body as Record<string, unknown>).meta);
    const files = (Array.isArray(req.files) ? req.files : []) as UploadedMedia[];
    const validated = validateMedia(files, metas);
    const saved = await saveMedia(validated);

    try {
      for (const item of saved) {
        await pool.query(
          `INSERT INTO blog_media (storage_key, mime, size, sha256, width, height, alt)
           VALUES ($1, $2, $3, $4, $5, $6, $7)
           ON CONFLICT (storage_key) DO NOTHING`,
          [
            item.storageKey,
            item.mime,
            item.size,
            item.sha256,
            item.width,
            item.height,
            item.alt,
          ],
        );
      }
    } catch (error) {
      await removeMedia(saved.map((item) => item.storageKey));
      throw error;
    }

    res.status(201).json({ media: saved.map(toMediaItem) });
  }),
);

adminMediaRouter.delete(
  '/:key',
  asyncHandler(async (req, res) => {
    const parsed = keySchema.safeParse(req.params.key);
    if (!parsed.success) throw new HttpError(400, 'Clave de imagen invalida');

    const referenced = await pool.query(
      `SELECT 1 FROM posts
        WHERE image LIKE '%' || $2 || '%'
           OR body_md LIKE '%' || $1 || '%'
        LIMIT 1`,
      [mediaUrl(parsed.data), parsed.data],
    );
    if (referenced.rowCount) {
      throw new HttpError(409, 'La imagen esta en uso en un articulo');
    }

    const result = await pool.query(
      'DELETE FROM blog_media WHERE storage_key = $1 RETURNING storage_key',
      [parsed.data],
    );
    if (!result.rowCount) throw new HttpError(404, 'Imagen no encontrada');
    await removeMedia([parsed.data]);
    res.json({ ok: true });
  }),
);
