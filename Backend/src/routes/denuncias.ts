import { createHash } from 'node:crypto';
import { Router, type RequestHandler } from 'express';
import multer from 'multer';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { env } from '../config/env.js';
import { pool } from '../db/pool.js';
import { asyncHandler, HttpError } from '../middleware/errorHandler.js';
import { denunciaSchema, radicadoSchema } from '../schemas/denuncia.schema.js';
import {
  isAllowedMime,
  MAX_FILES,
  MAX_FILE_BYTES,
  removeFiles,
  saveFiles,
  validateFiles,
  type UploadedFile,
} from '../services/attachments.js';
import { sendMail } from '../services/mailer.js';
import { verifyTurnstile } from '../services/turnstile.js';

export const denunciasRouter = Router();

const createLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
});

const statusLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_BYTES, files: MAX_FILES, fields: 16, fieldSize: 16 * 1024 },
  fileFilter: (_req, file, callback) => {
    if (!isAllowedMime(file.mimetype)) {
      callback(new HttpError(400, 'Tipo de archivo no permitido'));
      return;
    }
    callback(null, true);
  },
});

const parseUpload: RequestHandler = (req, res, next) => {
  upload.array('archivos', MAX_FILES)(req, res, (error: unknown) => {
    if (!error) {
      next();
      return;
    }
    if (error instanceof HttpError) {
      next(error);
      return;
    }
    next(new HttpError(400, 'No se pudieron procesar los adjuntos (maximo 3 archivos de 2 MB)'));
  });
};

denunciasRouter.post(
  '/',
  createLimiter,
  parseUpload,
  asyncHandler(async (req, res) => {
    const parsed = denunciaSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new HttpError(400, 'Datos del reporte invalidos', z.flattenError(parsed.error));
    }
    const data = parsed.data;

    if (data.website) {
      res.status(201).json({ ok: true, radicado: null });
      return;
    }

    const verified = await verifyTurnstile(data.turnstileToken, req.ip);
    if (!verified) throw new HttpError(400, 'Verificacion de seguridad no superada');

    const files = (Array.isArray(req.files) ? req.files : []) as UploadedFile[];
    const validated = validateFiles(files);

    const anonimo = data.anonimo === 'true';
    const ipHash = createHash('sha256')
      .update(`${req.ip ?? ''}:${env.JWT_SECRET}`)
      .digest('hex');

    const client = await pool.connect();
    let savedKeys: string[] = [];
    let radicado = '';
    try {
      await client.query('BEGIN');
      const inserted = await client.query<{ id: string; radicado: string }>(
        `INSERT INTO denuncias
           (radicado, tipo, anonimo, descripcion, nombre, email, telefono,
            consentimiento, consentimiento_at, ip_hash)
         VALUES (
           'DEN-' || to_char(now(), 'YYYY') || '-' || lpad(nextval('denuncia_radicado_seq')::text, 6, '0'),
           $1, $2, $3, $4, $5, $6, true, now(), $7
         )
         RETURNING id, radicado`,
        [
          data.tipo,
          anonimo,
          data.descripcion,
          anonimo ? null : data.nombre || null,
          anonimo ? null : data.email || null,
          anonimo ? null : data.telefono || null,
          ipHash,
        ],
      );
      const id = inserted.rows[0].id;
      radicado = inserted.rows[0].radicado;

      await client.query(
        `INSERT INTO denuncia_eventos (denuncia_id, actor, accion, detalle)
         VALUES ($1, 'web', 'radicacion',
                 jsonb_build_object('radicado', $2::text, 'tipo', $3::text,
                                    'anonimo', $4::boolean, 'adjuntos', $5::integer))`,
        [id, radicado, data.tipo, anonimo, validated.length],
      );

      const saved = await saveFiles(validated);
      savedKeys = saved.map((item) => item.storageKey);
      for (const item of saved) {
        await client.query(
          `INSERT INTO denuncia_adjuntos (denuncia_id, storage_key, mime, size, sha256)
           VALUES ($1, $2, $3, $4, $5)`,
          [id, item.storageKey, item.mime, item.size, item.sha256],
        );
      }
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK').catch(() => undefined);
      await removeFiles(savedKeys);
      throw error;
    } finally {
      client.release();
    }

    await sendMail({
      to: env.REPORT_TO_EMAIL,
      subject: `Nueva denuncia registrada — ${radicado}`,
      text: [
        `Nueva denuncia registrada en el canal de reportes.`,
        '',
        `Radicado: ${radicado}`,
        `Tipo: ${data.tipo}`,
        `Fecha: ${new Date().toISOString()}`,
        '',
        'Consulta el contenido en el panel de administracion (acceso protegido).',
        'Este mensaje no incluye el contenido del reporte ni sus adjuntos.',
      ].join('\n'),
    });

    res.status(201).json({ ok: true, radicado });
  }),
);

denunciasRouter.get(
  '/:radicado',
  statusLimiter,
  asyncHandler(async (req, res) => {
    const parsed = radicadoSchema.safeParse(req.params.radicado);
    if (!parsed.success) throw new HttpError(400, 'Formato de radicado invalido');

    const result = await pool.query<{
      radicado: string;
      estado: string;
      created_at: Date;
      updated_at: Date;
    }>(
      `SELECT radicado, estado, created_at, updated_at
         FROM denuncias
        WHERE radicado = $1`,
      [parsed.data],
    );
    if (!result.rowCount) throw new HttpError(404, 'Radicado no encontrado');

    res.json({ reporte: result.rows[0] });
  }),
);
