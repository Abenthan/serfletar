import { env } from '../config/env.js';
import { logger } from '../config/logger.js';

export async function verifyTurnstile(token: string, ip?: string): Promise<boolean> {
  if (!env.TURNSTILE_SECRET_KEY) {
    if (env.NODE_ENV === 'production') throw new Error('TURNSTILE_SECRET_KEY no configurada');
    logger.warn('TURNSTILE_SECRET_KEY ausente: verificacion omitida (modo desarrollo)');
    return true;
  }

  if (!token) return false;

  const body = new URLSearchParams({
    secret: env.TURNSTILE_SECRET_KEY,
    response: token,
  });
  if (ip) body.set('remoteip', ip);

  const response = await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    { method: 'POST', body },
  );

  if (!response.ok) {
    logger.error({ status: response.status }, 'fallo la verificacion con Turnstile');
    return false;
  }

  const data = (await response.json()) as { success?: boolean };
  return data.success === true;
}
