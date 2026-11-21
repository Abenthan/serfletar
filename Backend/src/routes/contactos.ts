import { createHash } from 'node:crypto';
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { pool } from '../db/pool.js';
import { env } from '../config/env.js';
import { contactoSchema } from '../schemas/contacto.schema.js';
import { sendMail } from '../services/mailer.js';
import { verifyTurnstile } from '../services/turnstile.js';
import { asyncHandler, HttpError } from '../middleware/errorHandler.js';

export const contactosRouter = Router();

const contactoLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
});

contactosRouter.post(
  '/',
  contactoLimiter,
  asyncHandler(async (req, res) => {
    const parsed = contactoSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new HttpError(400, 'Datos de contacto invalidos', z.flattenError(parsed.error));
    }
    const data = parsed.data;

    if (data.website) {
      res.status(201).json({ ok: true, id: null });
      return;
    }

    const verified = await verifyTurnstile(data.turnstileToken, req.ip);
    if (!verified) throw new HttpError(400, 'Verificacion de seguridad no superada');

    const ipHash = createHash('sha256')
      .update(`${req.ip ?? ''}:${env.JWT_SECRET}`)
      .digest('hex');

    const result = await pool.query<{ id: string }>(
      `INSERT INTO contactos
         (nombre, empresa, email, telefono, mensaje, servicio_slug, consentimiento, consentimiento_at, ip_hash, origen)
       VALUES ($1, $2, $3, $4, $5, $6, $7, now(), $8, 'web')
       RETURNING id`,
      [
        data.nombre,
        data.empresa,
        data.email,
        data.telefono,
        data.mensaje,
        data.servicio_slug || null,
        data.consentimiento,
        ipHash,
      ],
    );

    const id = result.rows[0].id;
    const servicio = data.servicio_slug || 'General';

    await sendMail({
      to: env.CONTACT_TO_EMAIL,
      replyTo: data.email,
      subject: `Nuevo contacto web — ${servicio}`,
      text: [
        `Nuevo mensaje desde el formulario web (${id}).`,
        '',
        `Nombre: ${data.nombre}`,
        `Empresa: ${data.empresa || 'No indicada'}`,
        `Correo: ${data.email}`,
        `Telefono: ${data.telefono || 'No indicado'}`,
        `Servicio: ${servicio}`,
        '',
        'Mensaje:',
        data.mensaje,
        '',
        `Autorizacion de datos: aceptada el ${new Date().toISOString()}`,
      ].join('\n'),
    });

    res.status(201).json({ ok: true, id });
  }),
);
