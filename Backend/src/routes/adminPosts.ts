import path from 'node:path';
import { Router, type Request, type RequestHandler } from 'express';
import multer from 'multer';
import matter from 'gray-matter';
import { z } from 'zod';
import { pool } from '../db/pool.js';
import { requireAdmin } from '../middleware/auth.js';
import { asyncHandler, HttpError } from '../middleware/errorHandler.js';
import {
  normalizeFrontmatter,
  postFrontmatterSchema,
  postStatusSchema,
  type PostStatus,
} from '../schemas/post.schema.js';
import { stripRawHtml } from '../services/markdown.js';

type PostRow = {
  slug: string;
  title: string;
  excerpt: string;
  body_md: string;
  author: string;
  image: string | null;
  image_alt: string;
  service_slug: string;
  tags: string[];
  status: PostStatus;
  published_at: Date | null;
  updated_at: Date;
};

type ParsedPost = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  author: string;
  image: string | null;
  imageAlt: string;
  serviceSlug: string;
  tags: string[];
  status: PostStatus;
  date: string | null;
};

export const adminPostsRouter = Router();

const MAX_BODY_BYTES = 512 * 1024;
const POST_COLUMNS =
  'slug, title, excerpt, body_md, author, image, image_alt, service_slug, tags, status, published_at, updated_at';

const allowedMime = new Set([
  'text/markdown',
  'text/x-markdown',
  'text/plain',
  'application/octet-stream',
  'application/x-markdown',
  '',
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_BODY_BYTES, files: 1, fields: 4 },
  fileFilter: (_req, file, callback) => {
    if (path.extname(file.originalname).toLowerCase() !== '.md' || !allowedMime.has(file.mimetype)) {
      callback(new HttpError(400, 'Solo se admiten archivos .md de Markdown'));
      return;
    }
    callback(null, true);
  },
});

const parseUpload: RequestHandler = (req, res, next) => {
  upload.single('file')(req, res, (error: unknown) => {
    if (!error) {
      next();
      return;
    }
    if (error instanceof HttpError) {
      next(error);
      return;
    }
    next(new HttpError(400, 'No se pudo procesar el archivo (maximo 512 KB)'));
  });
};

function normalizeDate(value: string | Date | undefined): string | null {
  if (!value) return null;
  const parsed = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    throw new HttpError(400, 'La fecha del frontmatter no es valida');
  }
  return parsed.toISOString();
}

function parsePostRequest(req: Request): ParsedPost {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const raw = req.file
    ? req.file.buffer.toString('utf8')
    : typeof body.body_md === 'string'
      ? body.body_md
      : '';

  if (!raw.trim()) {
    throw new HttpError(400, 'Adjunta un archivo .md o escribe el contenido del articulo');
  }
  if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) {
    throw new HttpError(400, 'El articulo supera el tamano maximo de 512 KB');
  }

  const status = postStatusSchema.safeParse(body.status ?? 'draft');
  if (!status.success) throw new HttpError(400, 'Estado del articulo invalido');

  const parsedMatter = matter(raw);
  const frontmatter = postFrontmatterSchema.safeParse(
    normalizeFrontmatter(parsedMatter.data as Record<string, unknown>),
  );
  if (!frontmatter.success) {
    throw new HttpError(400, 'Frontmatter del articulo invalido', z.flattenError(frontmatter.error));
  }

  const data = frontmatter.data;
  const content = stripRawHtml(parsedMatter.content.trim());
  if (!content.trim()) throw new HttpError(400, 'El articulo no tiene contenido');

  return {
    slug: data.slug,
    title: data.title,
    excerpt: data.excerpt,
    body: content,
    author: data.author,
    image: data.image || null,
    imageAlt: data.image_alt,
    serviceSlug: data.servicio,
    tags: data.tags,
    status: status.data,
    date: normalizeDate(data.date),
  };
}

adminPostsRouter.use(requireAdmin);

adminPostsRouter.get(
  '/',
  asyncHandler(async (_req, res) => {
    const result = await pool.query<PostRow>(
      `SELECT ${POST_COLUMNS}
         FROM posts
        ORDER BY published_at DESC NULLS LAST, updated_at DESC`,
    );
    res.json({ posts: result.rows });
  }),
);

adminPostsRouter.post(
  '/',
  parseUpload,
  asyncHandler(async (req, res) => {
    const post = parsePostRequest(req);
    const result = await pool.query<PostRow>(
      `INSERT INTO posts
         (slug, title, excerpt, body_md, author, image, image_alt, tags, status, published_at, service_slug)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9,
               CASE WHEN $9 = 'published' THEN COALESCE($10::timestamptz, now()) ELSE NULL END, $11)
       ON CONFLICT (slug) DO NOTHING
       RETURNING ${POST_COLUMNS}`,
      [
        post.slug,
        post.title,
        post.excerpt,
        post.body,
        post.author,
        post.image,
        post.imageAlt,
        post.tags,
        post.status,
        post.date,
        post.serviceSlug,
      ],
    );
    if (!result.rowCount) throw new HttpError(409, 'Ya existe un articulo con ese slug');
    res.status(201).json({ post: result.rows[0] });
  }),
);

adminPostsRouter.put(
  '/:slug',
  parseUpload,
  asyncHandler(async (req, res) => {
    const post = parsePostRequest(req);
    if (post.slug !== req.params.slug) {
      throw new HttpError(400, 'El slug del frontmatter debe coincidir con la ruta');
    }
    const result = await pool.query<PostRow>(
      `UPDATE posts
          SET title = $2,
              excerpt = $3,
              body_md = $4,
              author = $5,
              image = $6,
               image_alt = $7,
              tags = $8,
              status = $9,
              published_at = CASE
                WHEN $9 = 'published' THEN COALESCE(published_at, $10::timestamptz, now())
                ELSE published_at
              END,
              service_slug = $11,
              updated_at = now()
        WHERE slug = $1
        RETURNING ${POST_COLUMNS}`,
      [
        req.params.slug,
        post.title,
        post.excerpt,
        post.body,
        post.author,
        post.image,
        post.imageAlt,
        post.tags,
        post.status,
        post.date,
        post.serviceSlug,
      ],
    );
    if (!result.rowCount) throw new HttpError(404, 'Articulo no encontrado');
    res.json({ post: result.rows[0] });
  }),
);

adminPostsRouter.delete(
  '/:slug',
  asyncHandler(async (req, res) => {
    const result = await pool.query('DELETE FROM posts WHERE slug = $1', [req.params.slug]);
    if (!result.rowCount) throw new HttpError(404, 'Articulo no encontrado');
    res.json({ ok: true });
  }),
);
