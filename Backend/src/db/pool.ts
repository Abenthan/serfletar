import pg from 'pg';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';

export const pool = new pg.Pool({
  connectionString: env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 3_000,
});

pool.on('error', (error) => {
  logger.error({ error }, 'error inesperado en el pool de postgres');
});
