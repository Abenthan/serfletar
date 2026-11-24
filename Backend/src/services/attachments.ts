import { createHash, randomUUID } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { env } from '../config/env.js';
import { HttpError } from '../middleware/errorHandler.js';

export const MAX_FILE_BYTES = 2 * 1024 * 1024;
export const MAX_FILES = 3;

export type UploadedFile = {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
};

export type ValidatedFile = {
  buffer: Buffer;
  mime: string;
  size: number;
  sha256: string;
};

export type SavedFile = {
  storageKey: string;
  mime: string;
  size: number;
  sha256: string;
};

const MIME_EXTENSION: Record<string, string> = {
  'application/pdf': '.pdf',
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/webp': '.webp',
  'text/plain': '.txt',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
};

const EXTENSION_VARIANTS: Record<string, string[]> = {
  '.pdf': ['.pdf'],
  '.png': ['.png'],
  '.jpg': ['.jpg', '.jpeg'],
  '.webp': ['.webp'],
  '.txt': ['.txt'],
  '.docx': ['.docx'],
};

export function isAllowedMime(mime: string): boolean {
  return Object.hasOwn(MIME_EXTENSION, mime);
}

export function attachmentExtension(mime: string): string {
  return MIME_EXTENSION[mime] ?? '';
}

function hasExpectedMagic(buffer: Buffer, mime: string): boolean {
  if (mime === 'application/pdf') return buffer.subarray(0, 5).toString('latin1') === '%PDF-';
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
  if (mime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    return buffer.subarray(0, 2).toString('latin1') === 'PK';
  }
  return true;
}

export function validateFiles(files: UploadedFile[]): ValidatedFile[] {
  if (files.length > MAX_FILES) {
    throw new HttpError(400, `Se admiten hasta ${MAX_FILES} adjuntos`);
  }
  return files.map((file) => {
    if (!isAllowedMime(file.mimetype)) {
      throw new HttpError(400, 'Tipo de archivo no permitido');
    }
    const extension = path.extname(file.originalname).toLowerCase();
    if (!EXTENSION_VARIANTS[attachmentExtension(file.mimetype)]?.includes(extension)) {
      throw new HttpError(400, 'La extension del archivo no coincide con su tipo');
    }
    if (file.size === 0 || file.size > MAX_FILE_BYTES || file.buffer.length !== file.size) {
      throw new HttpError(400, 'El adjunto supera el tamano maximo de 2 MB o esta vacio');
    }
    if (!hasExpectedMagic(file.buffer, file.mimetype)) {
      throw new HttpError(400, 'El contenido del archivo no coincide con su tipo');
    }
    return {
      buffer: file.buffer,
      mime: file.mimetype,
      size: file.size,
      sha256: createHash('sha256').update(file.buffer).digest('hex'),
    };
  });
}

function filePath(storageKey: string): string {
  return path.join(env.DENUNCIAS_STORAGE_DIR, storageKey);
}

export async function saveFiles(files: ValidatedFile[]): Promise<SavedFile[]> {
  if (files.length === 0) return [];
  await fs.mkdir(env.DENUNCIAS_STORAGE_DIR, { recursive: true });
  const saved: SavedFile[] = [];
  for (const file of files) {
    const storageKey = randomUUID();
    await fs.writeFile(filePath(storageKey), file.buffer, { flag: 'wx', mode: 0o600 });
    saved.push({
      storageKey,
      mime: file.mime,
      size: file.size,
      sha256: file.sha256,
    });
  }
  return saved;
}

export async function removeFiles(storageKeys: string[]): Promise<void> {
  await Promise.all(
    storageKeys.map((key) => fs.unlink(filePath(key)).catch(() => undefined)),
  );
}

export async function readFile(storageKey: string): Promise<Buffer> {
  try {
    return await fs.readFile(filePath(storageKey));
  } catch {
    throw new HttpError(404, 'Adjunto no encontrado');
  }
}
