import { Router } from 'express';
import bcrypt from 'bcryptjs';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { pool } from '../db/pool.js';
import { requireAdmin, signToken } from '../middleware/auth.js';
import { env } from '../config/env.js';
import { asyncHandler, HttpError } from '../middleware/errorHandler.js';

export const authRouter = Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
});

authRouter.post(
  '/login',
  loginLimiter,
  asyncHandler(async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new HttpError(400, 'Datos de acceso invalidos', z.flattenError(parsed.error));
    }

    const result = await pool.query<{
      id: string;
      email: string;
      rol: string;
      password_hash: string;
    }>('SELECT id, email, rol, password_hash FROM admin_users WHERE email = $1', [
      parsed.data.email,
    ]);

    if (!result.rowCount) throw new HttpError(401, 'Credenciales invalidas');

    const valid = await bcrypt.compare(parsed.data.password, result.rows[0].password_hash);
    if (!valid) throw new HttpError(401, 'Credenciales invalidas');

    const token = signToken({
      sub: result.rows[0].id,
      email: result.rows[0].email,
      rol: result.rows[0].rol,
    });

    res.cookie('admin_token', token, {
      httpOnly: true,
      secure: env.COOKIE_SECURE === 'true',
      sameSite: 'strict',
      maxAge: 8 * 60 * 60 * 1000,
      path: '/',
    });
    res.json({ ok: true });
  }),
);

authRouter.get('/session', requireAdmin, (_req, res) => {
  res.json({ ok: true });
});

authRouter.post('/logout', (_req, res) => {
  res.clearCookie('admin_token', {
    httpOnly: true,
    secure: env.COOKIE_SECURE === 'true',
    sameSite: 'strict',
    path: '/',
  });
  res.json({ ok: true });
});
