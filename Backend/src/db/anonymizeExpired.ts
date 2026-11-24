import { logger } from '../config/logger.js';
import { anonymizeReport } from '../services/denuncias.js';
import { pool } from './pool.js';

async function main(): Promise<void> {
  const result = await pool.query<{ id: string }>(
    `SELECT id
       FROM denuncias
      WHERE closed_at IS NOT NULL
        AND closed_at <= now() - interval '12 months'
        AND anonimizado_at IS NULL
      ORDER BY closed_at`,
  );

  let count = 0;
  for (const row of result.rows) {
    await anonymizeReport(row.id, 'retencion');
    count += 1;
  }
  logger.info({ count }, 'anonimizacion por retencion completada');
}

main()
  .catch((error) => {
    logger.error({ error }, 'fallo la anonimizacion por retencion');
    process.exitCode = 1;
  })
  .finally(() => pool.end());
