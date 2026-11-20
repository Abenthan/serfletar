import bcrypt from 'bcryptjs';
import { pool } from './pool.js';
import { logger } from '../config/logger.js';

async function main(): Promise<void> {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) throw new Error('ADMIN_EMAIL y ADMIN_PASSWORD son requeridos');

  const passwordHash = await bcrypt.hash(password, 12);
  await pool.query(
    `INSERT INTO admin_users (email, password_hash, rol) VALUES ($1, $2, 'admin')
     ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash`,
    [email, passwordHash],
  );
  logger.info({ email }, 'usuario admin asegurado');
  await pool.end();
}

main().catch((error) => {
  logger.error({ error }, 'fallo la creacion del admin');
  process.exitCode = 1;
});
