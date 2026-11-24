import { createHash, randomUUID } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { env } from '../config/env.js';
import { HttpError } from '../middleware/errorHandler.js';

export const MAX_MEDIA_BYTES = 4 * 1024 * 1024;
export const MAX_MEDIA_FILES = 8;
export const MEDIA_KEY_PATTERN = /^[0-9a-f-]{36}\.(webp|png|jpg)$/;

export type UploadedMedia = {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
};

export type MediaMeta = {
  alt: string;
  width: number | null;
  height: number | null;
};

export type ValidatedMedia = {
  buffer: Buffer;
  mime: string;
  size: number;
  sha256: string;
  meta: MediaMeta;
};

export type SavedMedia = {
  storageKey: string;
  mime: string;
  size: number;
  sha256: string;
  width: number | null;
  height: number | null;
  alt: string;
};

const MIME_EXTENSION: Record<string, string> = {
  'image/webp': '.webp',
  'image/png': '.png',
  'image/jpeg': '.jpg',
};

const EXTENSION_VARIANTS: Record<string, string[]> = {
  '.webp': ['.webp'],
  '.png': ['.png'],
  '.jpg': ['.jpg', '.jpeg'],
};

export function isAllowedImageMime(mime: string): boolean {
  return Object.hasOwn(MIME_EXTENSION, mime);
}

function hasExpectedMagic(buffer: Buffer, mime: string): boolean {
  if (mime === 'image/png') {
    return buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  }
  if (mime === 'image/jpeg') return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  if (mime === 'image/webp') {
    return (
      buffer.subarray(0, 4).toString('latin1') === 'RIFF' &&
      buffer.subarray(8, 12).toString('latin1') === 'WEBP'
    );
  }
  return false;
}

export function validateMedia(files: UploadedMedia[], metas: MediaMeta[]): ValidatedMedia[] {
  if (files.length === 0) throw new HttpError(400, 'Selecciona al menos una imagen');
  if (files.length > MAX_MEDIA_FILES) {
    throw new HttpError(400, `Se admiten hasta ${MAX_MEDIA_FILES} imagenes por subida`);
  }
  return files.map((file, index) => {
    if (!isAllowedImageMime(file.mimetype)) {
      throw new HttpError(400, 'Solo se admiten imagenes WebP, PNG o JPEG');
    }
    const expected = MIME_EXTENSION[file.mimetype];
    const extension = path.extname(file.originalname).toLowerCase();
    if (!EXTENSION_VARIANTS[expected]?.includes(extension)) {
      throw new HttpError(400, 'La extension de la imagen no coincide con su tipo');
    }
    if (file.size === 0 || file.size > MAX_MEDIA_BYTES || file.buffer.length !== file.size) {
      throw new HttpError(400, 'La imagen supera el tamano maximo de 4 MB o esta vacia');
    }
    if (!hasExpectedMagic(file.buffer, file.mimetype)) {
      throw new HttpError(400, 'El contenido de la imagen no coincide con su tipo');
    }
    const meta = metas[index] ?? { alt: '', width: null, height: null };
    return {
      buffer: file.buffer,
      mime: file.mimetype,
      size: file.size,
      sha256: createHash('sha256').update(file.buffer).digest('hex'),
      meta,
    };
  });
}

function filePath(storageKey: string): string {
  return path.join(env.BLOG_MEDIA_DIR, storageKey);
}

export async function saveMedia(files: ValidatedMedia[]): Promise<SavedMedia[]> {
  await fs.mkdir(env.BLOG_MEDIA_DIR, { recursive: true });
  const saved: SavedMedia[] = [];
  for (const file of files) {
    const storageKey = `${randomUUID()}${MIME_EXTENSION[file.mime]}`;
    await fs.writeFile(filePath(storageKey), file.buffer, { flag: 'wx', mode: 0o600 });
    saved.push({
      storageKey,
      mime: file.mime,
      size: file.size,
      sha256: file.sha256,
      width: file.meta.width,
      height: file.meta.height,
      alt: file.meta.alt,
    });
  }
  return saved;
}

export async function removeMedia(storageKeys: string[]): Promise<void> {
  await Promise.all(
    storageKeys.map((key) => fs.unlink(filePath(key)).catch(() => undefined)),
  );
}

export async function readMedia(storageKey: string): Promise<Buffer> {
  try {
    return await fs.readFile(filePath(storageKey));
  } catch {
    throw new HttpError(404, 'Imagen no encontrada');
  }
}

export function mediaUrl(storageKey: string): string {
  return `/media/${storageKey}`;
}
