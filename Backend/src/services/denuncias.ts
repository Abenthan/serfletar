import { pool } from '../db/pool.js';
import { HttpError } from '../middleware/errorHandler.js';
import { removeFiles } from './attachments.js';

export type AnonymizeResult = { radicado: string; adjuntos: number };

export async function anonymizeReport(id: string, actor: string): Promise<AnonymizeResult> {
  const client = await pool.connect();
  let storageKeys: string[] = [];
  let radicado = '';
  try {
    await client.query('BEGIN');
    const found = await client.query<{ radicado: string }>(
      `SELECT radicado FROM denuncias
        WHERE id = $1 AND anonimizado_at IS NULL
        FOR UPDATE`,
      [id],
    );
    if (!found.rowCount) {
      throw new HttpError(404, 'Denuncia no encontrada o ya anonimizada');
    }
    radicado = found.rows[0].radicado;

    const adjuntos = await client.query<{ storage_key: string }>(
      'SELECT storage_key FROM denuncia_adjuntos WHERE denuncia_id = $1',
      [id],
    );
    storageKeys = adjuntos.rows.map((row) => row.storage_key);

    await client.query('DELETE FROM denuncia_adjuntos WHERE denuncia_id = $1', [id]);
    await client.query(
      `UPDATE denuncias
          SET descripcion = '',
              tipo = '',
              nombre = NULL,
              email = NULL,
              telefono = NULL,
              ip_hash = NULL,
              consentimiento = false,
              consentimiento_at = NULL,
              anonimo = true,
              estado = 'anonimizado',
              closed_at = COALESCE(closed_at, now()),
              anonimizado_at = now(),
              updated_at = now()
        WHERE id = $1`,
      [id],
    );
    await client.query(
      `INSERT INTO denuncia_eventos (denuncia_id, actor, accion, detalle)
       VALUES ($1, $2::text, 'anonimizacion', jsonb_build_object('radicado', $3::text))`,
      [id, actor, radicado],
    );
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw error;
  } finally {
    client.release();
  }

  await removeFiles(storageKeys);
  return { radicado, adjuntos: storageKeys.length };
}
