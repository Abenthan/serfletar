import { z } from 'zod';

export const contactoSchema = z.object({
  nombre: z.string().trim().min(2).max(120),
  empresa: z.string().trim().max(120).optional().default(''),
  email: z.string().trim().email().max(160),
  telefono: z.string().trim().max(40).optional().default(''),
  mensaje: z.string().trim().min(10).max(4000),
  servicio_slug: z.string().trim().max(120).optional().default(''),
  consentimiento: z.literal(true),
  website: z.string().max(200).optional().default(''),
  turnstileToken: z.string().max(2048).optional().default(''),
});

export type ContactoInput = z.infer<typeof contactoSchema>;
