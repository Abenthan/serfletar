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
  const isJson = (response.headers.get('content-type') ?? '').includes('application/json');
  const body = (isJson ? await response.json().catch(() => ({})) : {}) as {
    message?: string;
    id?: string | null;
  };
  if (!response.ok || !isJson) {
    throw new Error(body.message ?? 'No se pudo enviar el mensaje');
  }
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
  image_alt: string;
  service_slug: string;
  reading_minutes: number;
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
  image_alt: string;
  service_slug: string;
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

export type ReportPayload = {
  tipo: string;
  descripcion: string;
  anonimo: boolean;
  nombre: string;
  email: string;
  telefono: string;
  website: string;
  turnstileToken: string;
  archivos: File[];
};

export type ReportResult = { ok: boolean; radicado: string | null };

export async function submitReport(payload: ReportPayload): Promise<ReportResult> {
  const form = new FormData();
  form.append('tipo', payload.tipo);
  form.append('descripcion', payload.descripcion);
  form.append('anonimo', payload.anonimo ? 'true' : 'false');
  form.append('nombre', payload.nombre);
  form.append('email', payload.email);
  form.append('telefono', payload.telefono);
  form.append('consentimiento', 'true');
  form.append('website', payload.website);
  form.append('turnstileToken', payload.turnstileToken);
  for (const file of payload.archivos) form.append('archivos', file);

  const response = await fetch('/api/denuncias', { method: 'POST', body: form });
  const body = (await response.json().catch(() => ({}))) as {
    message?: string;
    radicado?: string | null;
  };
  if (!response.ok) throw new Error(body.message ?? 'No se pudo radicar el reporte');
  return { ok: true, radicado: body.radicado ?? null };
}

export type ReportStatus = {
  radicado: string;
  estado: string;
  created_at: string;
  updated_at: string;
};

export async function getReportStatus(radicado: string): Promise<ReportStatus> {
  const response = await fetch(`/api/denuncias/${encodeURIComponent(radicado.trim().toUpperCase())}`);
  const body = (await response.json().catch(() => ({}))) as {
    reporte?: ReportStatus;
    message?: string;
  };
  if (!response.ok || !body.reporte) {
    throw new ApiError(response.status, body.message ?? 'No se pudo consultar el estado');
  }
  return body.reporte;
}

export type AdminReportAttachment = { storage_key: string; mime: string; size: number };
export type AdminReportEvent = { actor: string; accion: string; created_at: string };

export type AdminReport = {
  id: string;
  radicado: string;
  tipo: string;
  anonimo: boolean;
  descripcion: string;
  estado: string;
  nombre: string | null;
  email: string | null;
  telefono: string | null;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  anonimizado_at: string | null;
  adjuntos: AdminReportAttachment[];
  eventos: AdminReportEvent[];
};

export async function getAdminReports(estado?: string): Promise<AdminReport[]> {
  const query = estado ? `?estado=${encodeURIComponent(estado)}` : '';
  const body = await adminRequest<{ denuncias: AdminReport[] }>(`/api/admin/denuncias${query}`);
  return body.denuncias;
}

export async function updateAdminReportEstado(
  id: string,
  estado: string,
): Promise<{ ok: boolean; estado: string }> {
  return adminRequest<{ ok: boolean; estado: string }>(
    `/api/admin/denuncias/${encodeURIComponent(id)}/estado`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ estado }),
    },
  );
}

export async function anonymizeAdminReport(
  id: string,
): Promise<{ ok: boolean; radicado: string; adjuntos: number }> {
  return adminRequest<{ ok: boolean; radicado: string; adjuntos: number }>(
    `/api/admin/denuncias/${encodeURIComponent(id)}/anonimizar`,
    { method: 'POST' },
  );
}

export function adminAttachmentUrl(id: string, key: string): string {
  return `/api/admin/denuncias/${encodeURIComponent(id)}/adjuntos/${encodeURIComponent(key)}`;
}

export type AdminContact = {
  id: string;
  nombre: string;
  empresa: string | null;
  email: string;
  telefono: string | null;
  mensaje: string;
  servicio_slug: string | null;
  estado: string;
  created_at: string;
};

export async function getAdminContacts(): Promise<AdminContact[]> {
  const body = await adminRequest<{ contactos: AdminContact[] }>('/api/admin/contactos');
  return body.contactos;
}

export type AdminMediaItem = {
  storage_key: string;
  url: string;
  mime: string;
  size: number;
  width: number | null;
  height: number | null;
  alt: string;
  created_at?: string;
};

export type AdminMediaMeta = {
  alt: string;
  width: number | null;
  height: number | null;
};

export async function listAdminMedia(): Promise<AdminMediaItem[]> {
  const body = await adminRequest<{ media: AdminMediaItem[] }>('/api/admin/media');
  return body.media;
}

export async function uploadAdminMedia(
  files: File[],
  metas: AdminMediaMeta[],
): Promise<AdminMediaItem[]> {
  const form = new FormData();
  for (const file of files) form.append('imagenes', file);
  form.append('meta', JSON.stringify(metas));
  const body = await adminRequest<{ media: AdminMediaItem[] }>('/api/admin/media', {
    method: 'POST',
    body: form,
  });
  return body.media;
}

export async function deleteAdminMedia(storageKey: string): Promise<void> {
  await adminRequest<{ ok: boolean }>(
    `/api/admin/media/${encodeURIComponent(storageKey)}`,
    { method: 'DELETE' },
  );
}
