import { createApp } from './app.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { pool } from './db/pool.js';
import { runMigrations } from './db/migrate.js';

async function main(): Promise<void> {
  try {
    await runMigrations();
  } catch (error) {
    if (env.NODE_ENV === 'production') throw error;
    logger.warn({ error }, 'migraciones no aplicadas; la api arranca igual en desarrollo');
  }

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    logger.info({ port: env.PORT }, 'api escuchando');
  });

  const shutdown = async (): Promise<void> => {
    logger.info('apagando api');
    server.close();
    await pool.end();
    process.exit(0);
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

main().catch((error) => {
  logger.error({ error }, 'no se pudo iniciar la api');
  process.exitCode = 1;
});
