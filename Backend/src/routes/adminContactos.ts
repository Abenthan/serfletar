import { Router } from 'express';
import { pool } from '../db/pool.js';
import { requireAdmin } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errorHandler.js';

export const adminContactosRouter = Router();

adminContactosRouter.use(requireAdmin);

adminContactosRouter.get(
  '/',
  asyncHandler(async (_req, res) => {
    const result = await pool.query(
      `SELECT id, nombre, empresa, email, telefono, mensaje, servicio_slug, estado, created_at
         FROM contactos
        ORDER BY created_at DESC
        LIMIT 200`,
    );
    res.json({ contactos: result.rows });
  }),
);
