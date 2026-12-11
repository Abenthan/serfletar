import { BLOG_THEMES } from '../data/siteData';

export function formatPostDate(value: string | null): string {
  if (!value) return '';
  return new Date(value).toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function themeLabel(slug: string): string {
  return BLOG_THEMES.find((theme) => theme.slug === slug)?.label ?? '';
}

export function normalizeText(value: string): string {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
}
