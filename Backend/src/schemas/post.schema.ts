import { z } from 'zod';

export const postStatusSchema = z.enum(['draft', 'published']);

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const POST_SERVICE_SLUGS = [
  'transporte-carga-masiva',
  'distribucion-corporativa',
  'desembalaje-contenedores-itr',
  'servicios-integrales-carga',
  'vehiculo-con-conductor',
] as const;

export const postFrontmatterSchema = z.object({
  title: z.string().trim().min(1).max(200),
  slug: z
    .string()
    .trim()
    .min(1)
    .max(160)
    .regex(slugPattern, 'El slug solo admite minusculas, numeros y guiones'),
  excerpt: z.string().trim().max(500).default(''),
  author: z.string().trim().max(120).default(''),
  image: z.string().trim().max(300).default(''),
  image_alt: z.string().trim().max(200).default(''),
  servicio: z
    .union([z.enum(POST_SERVICE_SLUGS), z.literal('')], {
      error: `servicio debe ser uno de: ${POST_SERVICE_SLUGS.join(', ')}`,
    })
    .default(''),
  tags: z.array(z.string().trim().min(1).max(60)).max(12).default([]),
  date: z.union([z.string().trim().max(40), z.date()]).optional(),
});

export type PostFrontmatter = z.infer<typeof postFrontmatterSchema>;
export type PostStatus = z.infer<typeof postStatusSchema>;

export function normalizeFrontmatter(data: Record<string, unknown>): Record<string, unknown> {
  const asText = (value: unknown): string => (typeof value === 'string' ? value : '');
  const asTags = (value: unknown): string[] => {
    if (Array.isArray(value)) return value.map(String);
    if (typeof value === 'string' && value.trim()) return [value];
    return [];
  };
  const asDate = (value: unknown): string | Date | undefined =>
    value instanceof Date || typeof value === 'string' ? value : undefined;

  return {
    title: asText(data.title),
    slug: asText(data.slug),
    excerpt: asText(data.excerpt),
    author: asText(data.author),
    image: asText(data.image),
    image_alt: asText(data.image_alt),
    servicio: asText(data.servicio).trim(),
    tags: asTags(data.tags),
    date: asDate(data.date),
  };
}
