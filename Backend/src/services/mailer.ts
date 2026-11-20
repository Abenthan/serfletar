import { env } from '../config/env.js';
import { logger } from '../config/logger.js';

type SendMailInput = {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
};

export async function sendMail({ to, replyTo, subject, text }: SendMailInput): Promise<void> {
  if (!env.RESEND_API_KEY) {
    if (env.NODE_ENV === 'production') throw new Error('RESEND_API_KEY no configurada');
    logger.warn({ to, subject }, 'RESEND_API_KEY ausente: correo no enviado (modo desarrollo)');
    return;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.MAIL_FROM,
      to: [to],
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject,
      text,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    logger.error({ status: response.status, detail }, 'fallo el envio con Resend');
    throw new Error('No se pudo enviar el correo');
  }

  logger.info({ to, subject }, 'correo enviado');
}
