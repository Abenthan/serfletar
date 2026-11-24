import type { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export type AdminPayload = { sub: string; email: string; rol: string };

export function signToken(payload: AdminPayload): string {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: '8h' });
}

export const requireAdmin: RequestHandler = (req, res, next) => {
  const token = req.cookies?.admin_token as string | undefined;
  if (!token) {
    res.status(401).json({ error: 'unauthorized', message: 'Se requiere autenticacion' });
    return;
  }
  try {
    res.locals.admin = jwt.verify(token, env.JWT_SECRET) as AdminPayload;
    next();
  } catch {
    res.status(401).json({ error: 'unauthorized', message: 'Sesion invalida o expirada' });
  }
};
