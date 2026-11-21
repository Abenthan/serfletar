import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import DOMPurify from 'dompurify';
import { marked } from 'marked';
import {
  ApiError,
  adminLogout,
  createAdminPost,
  deleteAdminPost,
  getAdminPosts,
  getAdminSession,
  updateAdminPost,
  type AdminPost,
} from '../lib/api';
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
  if (post.tags.length) {
    lines.push(`tags: [${post.tags.map((tag) => JSON.stringify(tag)).join(', ')}]`);
  }
  lines.push('---', '', post.body_md);
  return lines.join('\n');
}

function stripFrontmatter(markdown: string): string {
  return markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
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
    return DOMPurify.sanitize(String(marked.parse(stripFrontmatter(bodyText), { async: false })));
  }, [showPreview, bodyText]);

  const resetForm = () => {
    setBodyText('');
    setFile(null);
    setStatus('draft');
    setEditingSlug(null);
    setShowPreview(false);
  };

  const showError = (error: unknown) => {
    if (error instanceof ApiError && error.status === 401) {
      navigate('/admin/login', { replace: true });
      return;
    }
    setSaveState('error');
    setMessage(error instanceof Error ? error.message : 'No se pudo completar la operación');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file && !bodyText.trim()) {
      setSaveState('error');
      setMessage('Adjunta un archivo .md o escribe el contenido del artículo.');
      return;
    }

    const wasEditing = editingSlug;
    setSaveState('saving');
    setMessage('');
    try {
      const payload = { body_md: bodyText, status, ...(file ? { file } : {}) };
      if (wasEditing) await updateAdminPost(wasEditing, payload);
      else await createAdminPost(payload);

      setPosts(await getAdminPosts());
      setLoadState('ready');
      resetForm();
      setSaveState('success');
      setMessage(wasEditing ? 'Artículo actualizado.' : 'Artículo guardado.');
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
      setSaveState('success');
      setMessage(next === 'published' ? 'Artículo publicado.' : 'Artículo pasado a borrador.');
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
      setSaveState('success');
      setMessage('Artículo eliminado.');
    } catch (error) {
      showError(error);
    } finally {
      setPendingSlug(null);
    }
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
              Publica artículos en Markdown sin necesidad de despliegue.
            </p>
          </div>
          <button className="btn btn-outline admin__button" type="button" onClick={handleLogout}>
            Cerrar sesión
          </button>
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
                      onClick={() => handleToggleStatus(post)}
                    >
                      {post.status === 'published' ? 'Despublicar' : 'Publicar'}
                    </button>
                    {confirmSlug === post.slug ? (
                      <>
                        <button
                          className="btn btn-primary admin__button"
                          type="button"
                          disabled={pendingSlug === post.slug}
                          onClick={() => handleDelete(post.slug)}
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

        <section className="admin__section" aria-labelledby="admin-form-title">
          <h2 id="admin-form-title" className="admin__section-title">
            {editingSlug ? `Editar «${editingSlug}»` : 'Nuevo artículo'}
          </h2>
          <p className="admin__hint">
            El archivo debe incluir frontmatter con <code>title</code> y <code>slug</code> (solo
            minúsculas, números y guiones). El slug no se puede cambiar al editar. El HTML crudo se
            elimina por seguridad y el contenido se sanitiza al mostrarse.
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
            <div className="admin__preview blog-post__body">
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
