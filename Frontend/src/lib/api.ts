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

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export type AdminPost = {
  slug: string;
  title: string;
  excerpt: string;
  body_md: string;
  author: string;
  image: string | null;
  tags: string[];
  status: 'draft' | 'published';
  published_at: string | null;
  updated_at: string;
};

export type AdminPostPayload = {
  body_md: string;
  status: 'draft' | 'published';
  file?: File;
};

async function readErrorMessage(response: Response): Promise<string> {
  const body = (await response.json().catch(() => null)) as { message?: string } | null;
  return body?.message ?? 'No se pudo completar la operación';
}

async function adminRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, { credentials: 'include', ...init });
  if (!response.ok) throw new ApiError(response.status, await readErrorMessage(response));
  return (await response.json()) as T;
}

export async function getAdminSession(): Promise<boolean> {
  const response = await fetch('/api/admin/session', { credentials: 'include' });
  return response.ok;
}

export async function adminLogout(): Promise<void> {
  await adminRequest<{ ok: boolean }>('/api/admin/logout', { method: 'POST' });
}

export async function getAdminPosts(): Promise<AdminPost[]> {
  const body = await adminRequest<{ posts: AdminPost[] }>('/api/admin/posts');
  return body.posts;
}

function buildPostForm(payload: AdminPostPayload): FormData {
  const form = new FormData();
  form.append('status', payload.status);
  if (payload.file) form.append('file', payload.file);
  else form.append('body_md', payload.body_md);
  return form;
}

export async function createAdminPost(payload: AdminPostPayload): Promise<AdminPost> {
  const body = await adminRequest<{ post: AdminPost }>('/api/admin/posts', {
    method: 'POST',
    body: buildPostForm(payload),
  });
  return body.post;
}

export async function updateAdminPost(
  slug: string,
  payload: AdminPostPayload,
): Promise<AdminPost> {
  const body = await adminRequest<{ post: AdminPost }>(
    `/api/admin/posts/${encodeURIComponent(slug)}`,
    { method: 'PUT', body: buildPostForm(payload) },
  );
  return body.post;
}

export async function deleteAdminPost(slug: string): Promise<void> {
  await adminRequest<{ ok: boolean }>(`/api/admin/posts/${encodeURIComponent(slug)}`, {
    method: 'DELETE',
  });
}
