import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  ApiError,
  adminLogout,
  createAdminPost,
  deleteAdminMedia,
  deleteAdminPost,
  getAdminPosts,
  getAdminSession,
  listAdminMedia,
  updateAdminPost,
  uploadAdminMedia,
  type AdminMediaItem,
  type AdminPost,
} from '../lib/api';
import { renderMarkdown } from '../lib/markdown';
import { useSeo } from '../lib/seo';
import './pages.css';

type AuthState = 'checking' | 'ready' | 'denied';
type LoadState = 'loading' | 'ready' | 'error';
type SaveState = 'idle' | 'saving' | 'success' | 'error';

function toMarkdown(post: AdminPost): string {
  const lines = [
    '---',
    `title: ${JSON.stringify(post.title)}`,
    `slug: ${JSON.stringify(post.slug)}`,
  ];
  if (post.published_at) lines.push(`date: ${post.published_at.slice(0, 10)}`);
  lines.push(`author: ${JSON.stringify(post.author || 'Equipo Serfletar')}`);
  lines.push(`excerpt: ${JSON.stringify(post.excerpt)}`);
  if (post.image) lines.push(`image: ${JSON.stringify(post.image)}`);
  if (post.image_alt) lines.push(`image_alt: ${JSON.stringify(post.image_alt)}`);
  if (post.service_slug) lines.push(`servicio: ${JSON.stringify(post.service_slug)}`);
  if (post.tags.length) {
    lines.push(`tags: [${post.tags.map((tag) => JSON.stringify(tag)).join(', ')}]`);
  }
  lines.push('---', '', post.body_md);
  return lines.join('\n');
}

function setFrontmatterValue(markdownText: string, key: string, value: string): string {
  const match = markdownText.match(/^(---\r?\n)([\s\S]*?)(\r?\n---\r?\n?)([\s\S]*)$/);
  if (!match) return markdownText;
  const lines = match[2]
    .split(/\r?\n/)
    .filter((line) => !line.startsWith(`${key}:`));
  if (value) lines.push(`${key}: ${JSON.stringify(value)}`);
  return `${match[1]}${lines.join('\n')}${match[3]}${match[4]}`;
}

function applyCover(markdownText: string, coverKey: string, coverAlt: string): string {
  const withImage = setFrontmatterValue(
    markdownText,
    'image',
    coverKey ? `/media/${coverKey}` : '',
  );
  return setFrontmatterValue(withImage, 'image_alt', coverAlt);
}

function readImageSize(file: File): Promise<{ width: number | null; height: number | null }> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      resolve({ width: image.naturalWidth, height: image.naturalHeight });
      URL.revokeObjectURL(url);
    };
    image.onerror = () => {
      resolve({ width: null, height: null });
      URL.revokeObjectURL(url);
    };
    image.src = url;
  });
}

export default function AdminBlog() {
  useSeo({
    title: 'Administración del blog | Serfletar',
    description: 'Panel de administración del blog de Serfletar.',
    path: '/admin/blog',
    noindex: true,
  });

  const navigate = useNavigate();
  const [auth, setAuth] = useState<AuthState>('checking');
  const [posts, setPosts] = useState<AdminPost[]>([]);
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [bodyText, setBodyText] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'draft' | 'published'>('draft');
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [message, setMessage] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [pendingSlug, setPendingSlug] = useState<string | null>(null);
  const [confirmSlug, setConfirmSlug] = useState<string | null>(null);

  const [mediaItems, setMediaItems] = useState<AdminMediaItem[]>([]);
  const [mediaFiles, setMediaFiles] = useState<File[]>([]);
  const [mediaAlts, setMediaAlts] = useState<string[]>([]);
  const [mediaBusy, setMediaBusy] = useState(false);
  const [coverKey, setCoverKey] = useState('');
  const [coverAlt, setCoverAlt] = useState('');

  useEffect(() => {
    let active = true;
    getAdminSession()
      .then(async (ok) => {
        if (!active) return;
        if (!ok) {
          setAuth('denied');
          return;
        }
        setAuth('ready');
        try {
          const result = await getAdminPosts();
          if (!active) return;
          setPosts(result);
          setLoadState('ready');
        } catch {
          if (active) setLoadState('error');
        }
        try {
          const items = await listAdminMedia();
          if (active) setMediaItems(items);
        } catch {
          if (active) notify('error', 'No se pudo cargar la biblioteca de imágenes.');
        }
      })
      .catch(() => {
        if (active) setAuth('denied');
      });
    return () => {
      active = false;
    };
  }, []);

  const previewHtml = useMemo(() => {
    if (!showPreview || !bodyText.trim()) return '';
    return renderMarkdown(bodyText);
  }, [showPreview, bodyText]);

  function notify(kind: 'success' | 'error', text: string) {
    setSaveState(kind);
    setMessage(text);
  }

  const resetForm = () => {
    setBodyText('');
    setFile(null);
    setStatus('draft');
    setEditingSlug(null);
    setShowPreview(false);
    setCoverKey('');
    setCoverAlt('');
  };

  const showError = (error: unknown) => {
    if (error instanceof ApiError && error.status === 401) {
      navigate('/admin/login', { replace: true });
      return;
    }
    notify('error', error instanceof Error ? error.message : 'No se pudo completar la operación');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file && !bodyText.trim()) {
      notify('error', 'Adjunta un archivo .md o escribe el contenido del artículo.');
      return;
    }
    if (file && !file.name.toLowerCase().endsWith('.md')) {
      notify('error', 'El archivo debe tener extensión .md.');
      return;
    }

    const wasEditing = editingSlug;
    setSaveState('saving');
    setMessage('');
    try {
      const source = file ? await file.text() : bodyText;
      const payload = {
        body_md: file && !coverKey ? source : applyCover(source, coverKey, coverAlt),
        status,
      };
      if (wasEditing) await updateAdminPost(wasEditing, payload);
      else await createAdminPost(payload);

      setPosts(await getAdminPosts());
      setLoadState('ready');
      resetForm();
      notify('success', wasEditing ? 'Artículo actualizado.' : 'Artículo guardado.');
    } catch (error) {
      showError(error);
    }
  };

  const handleEdit = (post: AdminPost) => {
    setEditingSlug(post.slug);
    setBodyText(toMarkdown(post));
    setFile(null);
    setStatus(post.status);
    setShowPreview(false);
    setCoverKey(post.image?.startsWith('/media/') ? post.image.slice('/media/'.length) : '');
    setCoverAlt(post.image_alt ?? '');
    setMessage('');
    setSaveState('idle');
  };

  const handleToggleStatus = async (post: AdminPost) => {
    const next = post.status === 'published' ? 'draft' : 'published';
    setPendingSlug(post.slug);
    setMessage('');
    setSaveState('idle');
    try {
      await updateAdminPost(post.slug, { body_md: toMarkdown(post), status: next });
      setPosts(await getAdminPosts());
      notify('success', next === 'published' ? 'Artículo publicado.' : 'Artículo pasado a borrador.');
    } catch (error) {
      showError(error);
    } finally {
      setPendingSlug(null);
    }
  };

  const handleDelete = async (slug: string) => {
    setPendingSlug(slug);
    setMessage('');
    try {
      await deleteAdminPost(slug);
      setPosts(await getAdminPosts());
      if (editingSlug === slug) resetForm();
      setConfirmSlug(null);
      notify('success', 'Artículo eliminado.');
    } catch (error) {
      showError(error);
    } finally {
      setPendingSlug(null);
    }
  };

  const handleMediaUpload = async () => {
    if (mediaFiles.length === 0) return;
    setMediaBusy(true);
    setMessage('');
    try {
      const metas = await Promise.all(
        mediaFiles.map(async (item, index) => {
          const size = await readImageSize(item);
          return { alt: mediaAlts[index]?.trim() || item.name, ...size };
        }),
      );
      await uploadAdminMedia(mediaFiles, metas);
      setMediaItems(await listAdminMedia());
      setMediaFiles([]);
      setMediaAlts([]);
      notify('success', 'Imágenes subidas a la biblioteca.');
    } catch (error) {
      showError(error);
    } finally {
      setMediaBusy(false);
    }
  };

  const handleDeleteMedia = async (storageKey: string) => {
    try {
      await deleteAdminMedia(storageKey);
      setMediaItems(await listAdminMedia());
      if (coverKey === storageKey) {
        setCoverKey('');
        setCoverAlt('');
      }
      notify('success', 'Imagen eliminada.');
    } catch (error) {
      showError(error);
    }
  };

  const insertMedia = (item: AdminMediaItem) => {
    const snippet = `![${item.alt || 'Imagen del artículo'}](${item.url})`;
    setBodyText((current) =>
      current.trim() ? `${current.trimEnd()}\n\n${snippet}\n` : snippet,
    );
    notify('success', 'Imagen insertada al final del artículo.');
  };

  const selectCover = (storageKey: string) => {
    setCoverKey(storageKey);
    const item = mediaItems.find((entry) => entry.storage_key === storageKey);
    setCoverAlt(item?.alt ?? '');
  };

  const handleLogout = async () => {
    await adminLogout().catch(() => undefined);
    navigate('/admin/login', { replace: true });
  };

  if (auth === 'checking') {
    return (
      <main className="page-shell">
        <div className="container">
          <p className="blog__status">Comprobando sesión…</p>
        </div>
      </main>
    );
  }

  if (auth === 'denied') return <Navigate to="/admin/login" replace />;

  return (
    <main className="page-shell admin">
      <div className="container">
        <header className="admin__header">
          <div>
            <span className="section-label">Administración</span>
            <h1 className="section-title">Administración del blog</h1>
            <p className="section-subtitle">
              Publica artículos en Markdown con imágenes, sin necesidad de despliegue.
            </p>
          </div>
          <div className="admin__form-actions">
            <Link className="btn btn-outline admin__button" to="/admin/denuncias">
              Denuncias
            </Link>
            <button className="btn btn-outline admin__button" type="button" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </div>
        </header>

        <p
          className={`admin__message ${saveState === 'error' ? 'admin__message--error' : ''} ${saveState === 'success' ? 'admin__message--success' : ''}`}
          role="status"
          aria-live="polite"
        >
          {message}
        </p>

        <section className="admin__section" aria-labelledby="admin-posts-title">
          <h2 id="admin-posts-title" className="admin__section-title">
            Artículos
          </h2>

          {loadState === 'loading' ? <p className="blog__status">Cargando artículos…</p> : null}
          {loadState === 'error' ? (
            <p className="blog__status blog__status--error">
              No se pudieron cargar los artículos. Recarga la página para intentarlo de nuevo.
            </p>
          ) : null}
          {loadState === 'ready' && posts.length === 0 ? (
            <p className="blog__status">Aún no hay artículos.</p>
          ) : null}

          {loadState === 'ready' && posts.length > 0 ? (
            <ul className="admin__list">
              {posts.map((post) => (
                <li className="admin__item" key={post.slug}>
                  <div className="admin__item-main">
                    <span
                      className={`admin__badge ${post.status === 'published' ? 'admin__badge--published' : ''}`}
                    >
                      {post.status === 'published' ? 'Publicado' : 'Borrador'}
                    </span>
                    <h3 className="admin__item-title">{post.title}</h3>
                    <p className="admin__item-slug">/blog/{post.slug}</p>
                  </div>
                  <div className="admin__item-actions">
                    {post.status === 'published' ? (
                      <Link
                        className="btn btn-outline admin__button"
                        to={`/blog/${post.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Ver
                      </Link>
                    ) : null}
                    <button
                      className="btn btn-outline admin__button"
                      type="button"
                      onClick={() => handleEdit(post)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-outline admin__button"
                      type="button"
                      disabled={pendingSlug === post.slug}
                      onClick={() => void handleToggleStatus(post)}
                    >
                      {post.status === 'published' ? 'Despublicar' : 'Publicar'}
                    </button>
                    {confirmSlug === post.slug ? (
                      <>
                        <button
                          className="btn btn-primary admin__button"
                          type="button"
                          disabled={pendingSlug === post.slug}
                          onClick={() => void handleDelete(post.slug)}
                        >
                          Confirmar
                        </button>
                        <button
                          className="btn btn-outline admin__button"
                          type="button"
                          onClick={() => setConfirmSlug(null)}
                        >
                          Cancelar
                        </button>
                      </>
                    ) : (
                      <button
                        className="btn btn-outline admin__button"
                        type="button"
                        onClick={() => setConfirmSlug(post.slug)}
                      >
                        Eliminar
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : null}
        </section>

        <section className="admin__section" aria-labelledby="admin-media-title">
          <h2 id="admin-media-title" className="admin__section-title">
            Biblioteca de imágenes
          </h2>
          <p className="admin__hint">
            Imágenes WebP, PNG o JPEG (máximo 8 de 4 MB por subida), reutilizables en varios
            artículos. Para añadir un pie de foto usa{' '}
            <code>![Texto alternativo](/media/clave &quot;Pie de foto&quot;)</code>.
          </p>

          <div className="admin__media-upload">
            <input
              id="admin-media-files"
              className="page-input"
              type="file"
              multiple
              accept="image/webp,image/png,image/jpeg"
              onChange={(event) => {
                const selected = Array.from(event.target.files ?? []);
                setMediaFiles(selected);
                setMediaAlts(selected.map((item) => item.name));
              }}
            />
            {mediaFiles.length > 0 ? (
              <ul className="admin__media-pending">
                {mediaFiles.map((item, index) => (
                  <li key={`${item.name}-${index}`}>
                    <span className="admin__item-slug">{item.name}</span>
                    <input
                      className="page-input"
                      type="text"
                      maxLength={200}
                      placeholder="Texto alternativo"
                      aria-label={`Texto alternativo de ${item.name}`}
                      value={mediaAlts[index] ?? ''}
                      onChange={(event) =>
                        setMediaAlts((current) =>
                          current.map((value, i) => (i === index ? event.target.value : value)),
                        )
                      }
                    />
                  </li>
                ))}
              </ul>
            ) : null}
            <button
              className="btn btn-outline admin__button"
              type="button"
              disabled={mediaBusy || mediaFiles.length === 0}
              onClick={() => void handleMediaUpload()}
            >
              {mediaBusy ? 'Subiendo…' : 'Subir imágenes'}
            </button>
          </div>

          {mediaItems.length > 0 ? (
            <ul className="admin__media-grid">
              {mediaItems.map((item) => (
                <li className="admin__media-item" key={item.storage_key}>
                  <img
                    className="admin__media-thumb"
                    src={item.url}
                    alt={item.alt}
                    loading="lazy"
                  />
                  <p className="admin__item-slug">{item.alt || 'Sin texto alternativo'}</p>
                  <div className="admin__item-actions">
                    <button
                      className="btn btn-outline admin__button"
                      type="button"
                      onClick={() => insertMedia(item)}
                    >
                      Insertar
                    </button>
                    {coverKey === item.storage_key ? (
                      <span className="admin__hint">Portada actual</span>
                    ) : (
                      <button
                        className="btn btn-outline admin__button"
                        type="button"
                        onClick={() => selectCover(item.storage_key)}
                      >
                        Usar de portada
                      </button>
                    )}
                    <button
                      className="btn btn-outline admin__button"
                      type="button"
                      onClick={() => void handleDeleteMedia(item.storage_key)}
                    >
                      Eliminar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="blog__status">Aún no hay imágenes en la biblioteca.</p>
          )}
        </section>

        <section className="admin__section" aria-labelledby="admin-form-title">
          <h2 id="admin-form-title" className="admin__section-title">
            {editingSlug ? `Editar «${editingSlug}»` : 'Nuevo artículo'}
          </h2>
          <p className="admin__hint">
            El archivo debe incluir frontmatter con <code>title</code> y <code>slug</code> (solo
            minúsculas, números y guiones). El slug no se puede cambiar al editar. El HTML crudo se
            elimina por seguridad y el contenido se sanitiza al mostrarse. Si adjuntas un archivo y
            eliges una imagen de portada, se usa la elegida; si no eliges ninguna, se conserva la
            del archivo.
          </p>

          <form className="page-form admin__form" onSubmit={handleSubmit}>
            <div className="page-field">
              <label className="page-label" htmlFor="admin-post-file">
                Archivo .md
              </label>
              <input
                id="admin-post-file"
                className="page-input"
                type="file"
                accept=".md,text/markdown,text/plain"
                onChange={(event) => setFile(event.target.files?.[0] ?? null)}
              />
            </div>

            <div className="page-field">
              <label className="page-label" htmlFor="admin-post-cover">
                Imagen de portada
              </label>
              <select
                id="admin-post-cover"
                className="page-input"
                value={coverKey}
                onChange={(event) => selectCover(event.target.value)}
              >
                <option value="">Sin portada</option>
                {mediaItems.map((item) => (
                  <option key={item.storage_key} value={item.storage_key}>
                    {item.alt || item.storage_key}
                  </option>
                ))}
              </select>
            </div>

            <div className="page-field">
              <label className="page-label" htmlFor="admin-post-cover-alt">
                Texto alternativo de la portada
              </label>
              <input
                id="admin-post-cover-alt"
                className="page-input"
                type="text"
                maxLength={200}
                value={coverAlt}
                onChange={(event) => setCoverAlt(event.target.value)}
              />
            </div>

            <div className="page-field">
              <label className="page-label" htmlFor="admin-post-body">
                Contenido del artículo
              </label>
              <textarea
                id="admin-post-body"
                className="page-input admin__textarea"
                rows={14}
                value={bodyText}
                onChange={(event) => setBodyText(event.target.value)}
                placeholder={'---\ntitle: "Título"\nslug: "titulo-del-articulo"\n---\n\nContenido en Markdown'}
              />
              <p className="admin__hint">
                Si adjuntas un archivo, se usa el archivo y se ignora este cuadro de texto.
              </p>
            </div>

            <div className="page-field">
              <label className="page-label" htmlFor="admin-post-status">
                Estado
              </label>
              <select
                id="admin-post-status"
                className="page-input"
                value={status}
                onChange={(event) => setStatus(event.target.value as 'draft' | 'published')}
              >
                <option value="draft">Borrador</option>
                <option value="published">Publicado</option>
              </select>
            </div>

            <div className="admin__form-actions">
              <button className="btn btn-primary" type="submit" disabled={saveState === 'saving'}>
                {saveState === 'saving'
                  ? 'Guardando…'
                  : editingSlug
                    ? 'Actualizar artículo'
                    : 'Guardar artículo'}
              </button>
              <button
                className="btn btn-outline admin__button"
                type="button"
                onClick={() => setShowPreview((current) => !current)}
              >
                {showPreview ? 'Ocultar vista previa' : 'Vista previa'}
              </button>
              {editingSlug ? (
                <button className="btn btn-outline admin__button" type="button" onClick={resetForm}>
                  Cancelar edición
                </button>
              ) : null}
            </div>
          </form>

          {showPreview ? (
            <div className="admin__preview blog-post__body post-body">
              {previewHtml ? (
                <div dangerouslySetInnerHTML={{ __html: previewHtml }} />
              ) : (
                <p className="blog__status">Escribe el contenido para ver la vista previa.</p>
              )}
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}
