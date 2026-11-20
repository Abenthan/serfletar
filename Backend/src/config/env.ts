import path from 'node:path';
import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config({ path: path.resolve(process.cwd(), '../.env') });

const isProd = process.env.NODE_ENV === 'production';

function required(name: string, fallback: string): string {
  const value = process.env[name];
  if (value && value.length > 0) return value;
  if (isProd) throw new Error(`Variable de entorno requerida: ${name}`);
  return fallback;
}

const schema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(16),
  COOKIE_SECURE: z.enum(['true', 'false']).default('false'),
  SITE_URL: z.string().url(),
  MIGRATIONS_DIR: z.string().default('/db/migrations'),
  BLOG_SEEDS_DIR: z.string().default('/db/seeds/blog'),
});

export const env = schema.parse({
  NODE_ENV: process.env.NODE_ENV,
  PORT: process.env.PORT,
  DATABASE_URL: required('DATABASE_URL', 'postgres://serfletar:serfletar@localhost:5432/serfletar'),
  JWT_SECRET: required('JWT_SECRET', 'dev_only_jwt_secret_change_me_32_chars'),
  COOKIE_SECURE: process.env.COOKIE_SECURE,
  SITE_URL: process.env.SITE_URL ?? 'http://localhost:8086',
  MIGRATIONS_DIR: process.env.MIGRATIONS_DIR,
  BLOG_SEEDS_DIR: process.env.BLOG_SEEDS_DIR,
});
