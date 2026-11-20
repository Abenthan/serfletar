import type { ErrorRequestHandler, RequestHandler } from 'express';
import { logger } from '../config/logger.js';

export const asyncHandler = (fn: RequestHandler): RequestHandler => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
  }
}

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const status = error instanceof HttpError ? error.status : 500;
  if (status >= 500) logger.error({ error }, 'error no controlado');
  res.status(status).json({
    error: status >= 500 ? 'internal_error' : 'bad_request',
    message: status >= 500 ? 'Error interno del servidor' : String(error.message),
    details: error instanceof HttpError ? error.details : undefined,
  });
};
