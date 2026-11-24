import { z } from 'zod';

export const ESTADOS_DENUNCIA = ['recibido', 'en_revision', 'cerrado', 'anonimizado'] as const;
export const ESTADOS_EDITABLES = ['recibido', 'en_revision', 'cerrado'] as const;

export const denunciaSchema = z.object({
  tipo: z.string().trim().min(3).max(80),
  descripcion: z.string().trim().min(20).max(5000),
  anonimo: z.enum(['true', 'false']).default('false'),
  nombre: z.string().trim().max(120).optional().default(''),
  email: z.union([z.literal(''), z.string().trim().email().max(160)]).optional().default(''),
  telefono: z.string().trim().max(40).optional().default(''),
  consentimiento: z.literal('true'),
  website: z.string().max(200).optional().default(''),
  turnstileToken: z.string().max(2048).optional().default(''),
});

export type DenunciaInput = z.infer<typeof denunciaSchema>;

export const radicadoSchema = z.string().regex(/^DEN-\d{4}-\d{6}$/);
export const estadoSchema = z.enum(ESTADOS_EDITABLES);
export const filtroEstadoSchema = z.enum(ESTADOS_DENUNCIA).optional();
export const idSchema = z.string().uuid();
export const storageKeySchema = z.string().regex(/^[0-9a-f-]{36}$/);
