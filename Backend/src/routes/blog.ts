import { Router } from 'express';
import { pool } from '../db/pool.js';
import { asyncHandler, HttpError } from '../middleware/errorHandler.js';

type PostRow = {
  slug: string;
  title: string;
  excerpt: string;
  body_md?: string;
  author: string;
  image: string | null;
  image_alt: string;
  service_slug: string;
  reading_minutes: number;
  tags: string[];
  published_at: Date | null;
  updated_at: Date;
};

export const blogRouter = Router();

const READING_MINUTES = `GREATEST(1, CEIL(
  COALESCE(array_length(regexp_split_to_array(btrim(body_md), '\\s+'), 1), 0) / 200.0
))::int AS reading_minutes`;

blogRouter.get(
  '/',
  asyncHandler(async (_req, res) => {
    const result = await pool.query<PostRow>(
      `SELECT slug, title, excerpt, author, image, image_alt, service_slug, ${READING_MINUTES},
              tags, published_at, updated_at
         FROM posts
        WHERE status = 'published'
        ORDER BY published_at DESC NULLS LAST`,
    );
    res.json({ posts: result.rows });
  }),
);

blogRouter.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const result = await pool.query<PostRow>(
      `SELECT slug, title, excerpt, body_md, author, image, image_alt, service_slug, ${READING_MINUTES},
              tags, published_at, updated_at
         FROM posts
        WHERE slug = $1 AND status = 'published'`,
      [req.params.slug],
    );
    if (!result.rowCount) throw new HttpError(404, 'Articulo no encontrado');
    res.json({ post: result.rows[0] });
  }),
);
