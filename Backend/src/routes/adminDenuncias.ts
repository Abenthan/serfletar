import { Router } from 'express';
import { pool } from '../db/pool.js';
import { requireAdmin } from '../middleware/auth.js';
import { asyncHandler, HttpError } from '../middleware/errorHandler.js';
import {
  estadoSchema,
  filtroEstadoSchema,
  idSchema,
  storageKeySchema,
} from '../schemas/denuncia.schema.js';
import { attachmentExtension, readFile } from '../services/attachments.js';
import { anonymizeReport } from '../services/denuncias.js';

export const adminDenunciasRouter = Router();

const LIST_SQL = `
  SELECT d.id, d.radicado, d.tipo, d.anonimo, d.descripcion, d.estado,
         d.nombre, d.email, d.telefono,
         d.created_at, d.updated_at, d.closed_at, d.anonimizado_at,
         COALESCE((
           SELECT json_agg(json_build_object('storage_key', a.storage_key, 'mime', a.mime, 'size', a.size)
                           ORDER BY a.created_at)
             FROM denuncia_adjuntos a
            WHERE a.denuncia_id = d.id
         ), '[]'::json) AS adjuntos,
         COALESCE((
           SELECT json_agg(json_build_object('actor', e.actor, 'accion', e.accion, 'created_at', e.created_at)
                           ORDER BY e.created_at)
             FROM denuncia_eventos e
            WHERE e.denuncia_id = d.id
         ), '[]'::json) AS eventos
    FROM denuncias d
   WHERE ($1::text IS NULL OR d.estado = $1)
   ORDER BY d.created_at DESC`;

adminDenunciasRouter.use(requireAdmin);

adminDenunciasRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const filtro = filtroEstadoSchema.safeParse(req.query.estado);
    if (!filtro.success) throw new HttpError(400, 'Filtro de estado invalido');
    const result = await pool.query(LIST_SQL, [filtro.data ?? null]);
    res.json({ denuncias: result.rows });
  }),
);

adminDenunciasRouter.patch(
  '/:id/estado',
  asyncHandler(async (req, res) => {
    const id = idSchema.safeParse(req.params.id);
    if (!id.success) throw new HttpError(400, 'Identificador de denuncia invalido');
    const parsed = estadoSchema.safeParse(req.body?.estado);
    if (!parsed.success) throw new HttpError(400, 'Estado invalido');

    const actor = (res.locals.admin as { email?: string } | undefined)?.email ?? 'admin';
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const current = await client.query<{ estado: string; radicado: string }>(
        'SELECT estado, radicado FROM denuncias WHERE id = $1',
        [id.data],
      );
      if (!current.rowCount) throw new HttpError(404, 'Denuncia no encontrada');
      if (current.rows[0].estado === 'anonimizado') {
        throw new HttpError(409, 'La denuncia ya fue anonimizada');
      }

      const updated = await client.query<{ estado: string }>(
        `UPDATE denuncias
            SET estado = $2,
                closed_at = CASE WHEN $2 = 'cerrado' THEN now() ELSE NULL END,
                updated_at = now()
          WHERE id = $1
          RETURNING estado`,
        [id.data, parsed.data],
      );
      await client.query(
        `INSERT INTO denuncia_eventos (denuncia_id, actor, accion, detalle)
         VALUES ($1, $2::text, 'cambio_estado',
                 jsonb_build_object('radicado', $3::text, 'estado_anterior', $4::text,
                                    'estado_nuevo', $5::text))`,
        [id.data, actor, current.rows[0].radicado, current.rows[0].estado, updated.rows[0].estado],
      );
      await client.query('COMMIT');
      res.json({ ok: true, estado: updated.rows[0].estado });
    } catch (error) {
      await client.query('ROLLBACK').catch(() => undefined);
      throw error;
    } finally {
      client.release();
    }
  }),
);

adminDenunciasRouter.post(
  '/:id/anonimizar',
  asyncHandler(async (req, res) => {
    const id = idSchema.safeParse(req.params.id);
    if (!id.success) throw new HttpError(400, 'Identificador de denuncia invalido');
    const actor = (res.locals.admin as { email?: string } | undefined)?.email ?? 'admin';
    const result = await anonymizeReport(id.data, actor);
    res.json({ ok: true, ...result });
  }),
);

adminDenunciasRouter.get(
  '/:id/adjuntos/:key',
  asyncHandler(async (req, res) => {
    const id = idSchema.safeParse(req.params.id);
    if (!id.success) throw new HttpError(400, 'Identificador de denuncia invalido');
    const key = storageKeySchema.safeParse(req.params.key);
    if (!key.success) throw new HttpError(400, 'Clave de adjunto invalida');

    const found = await pool.query<{ mime: string; radicado: string }>(
      `SELECT a.mime, d.radicado
         FROM denuncia_adjuntos a
         JOIN denuncias d ON d.id = a.denuncia_id
        WHERE a.denuncia_id = $1 AND a.storage_key = $2`,
      [id.data, key.data],
    );
    if (!found.rowCount) throw new HttpError(404, 'Adjunto no encontrado');

    const buffer = await readFile(key.data);
    const { mime, radicado } = found.rows[0];
    res.setHeader('Content-Type', mime);
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${radicado}-evidencia${attachmentExtension(mime)}"`,
    );
    res.setHeader('Cache-Control', 'no-store');
    res.send(buffer);
  }),
);
