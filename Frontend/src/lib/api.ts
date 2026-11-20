export type ContactPayload = {
  nombre: string;
  empresa: string;
  email: string;
  telefono: string;
  mensaje: string;
  servicio_slug: string;
  consentimiento: boolean;
  website: string;
  turnstileToken: string;
};

export type ContactResult = { ok: boolean; id: string | null };

export async function submitContact(payload: ContactPayload): Promise<ContactResult> {
  const response = await fetch('/api/contactos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const body = (await response.json().catch(() => ({}))) as {
    message?: string;
    id?: string | null;
  };
  if (!response.ok) throw new Error(body.message ?? 'No se pudo enviar el mensaje');
  return { ok: true, id: body.id ?? null };
}

export type PublicConfig = { turnstileSiteKey: string | null };

export async function getPublicConfig(): Promise<PublicConfig> {
  const response = await fetch('/api/config');
  if (!response.ok) return { turnstileSiteKey: null };
  const body = (await response.json()) as { turnstileSiteKey?: string | null };
  return { turnstileSiteKey: body.turnstileSiteKey ?? null };
}

export type BlogPostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  image: string | null;
  tags: string[];
  published_at: string | null;
  updated_at: string;
};

export type BlogPostDetail = BlogPostSummary & { body_md: string };

export async function getBlogPosts(): Promise<BlogPostSummary[]> {
  const response = await fetch('/api/blog');
  if (!response.ok) throw new Error('No se pudo cargar el blog');
  const body = (await response.json()) as { posts: BlogPostSummary[] };
  return body.posts;
}

export async function getBlogPost(slug: string): Promise<BlogPostDetail> {
  const response = await fetch(`/api/blog/${encodeURIComponent(slug)}`);
  const body = (await response.json().catch(() => ({}))) as {
    post?: BlogPostDetail;
    message?: string;
  };
  if (!response.ok || !body.post) {
    throw new Error(body.message ?? 'Artículo no encontrado');
  }
  return body.post;
}
