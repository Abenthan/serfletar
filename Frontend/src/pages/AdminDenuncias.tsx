import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  ApiError,
  adminAttachmentUrl,
  adminLogout,
  anonymizeAdminReport,
  getAdminContacts,
  getAdminReports,
  getAdminSession,
  updateAdminReportEstado,
  type AdminContact,
  type AdminReport,
} from '../lib/api';
import { useSeo } from '../lib/seo';
import './pages.css';

type AuthState = 'checking' | 'ready' | 'denied';
type LoadState = 'loading' | 'ready' | 'error';
type MessageKind = 'success' | 'error' | '';

const ESTADOS = [
  { value: '', label: 'Todos' },
  { value: 'recibido', label: 'Recibido' },
  { value: 'en_revision', label: 'En revisión' },
  { value: 'cerrado', label: 'Cerrado' },
  { value: 'anonimizado', label: 'Anonimizado' },
];

const ESTADOS_EDITABLES = [
  { value: 'recibido', label: 'Recibido' },
  { value: 'en_revision', label: 'En revisión' },
  { value: 'cerrado', label: 'Cerrado' },
];

const STATUS_LABELS: Record<string, string> = {
  recibido: 'Recibido',
  en_revision: 'En revisión',
  cerrado: 'Cerrado',
  anonimizado: 'Anonimizado',
};

const ACCION_LABELS: Record<string, string> = {
  radicacion: 'Radicación',
  cambio_estado: 'Cambio de estado',
  anonimizacion: 'Anonimización',
};

function formatDate(value: string | null): string {
  if (!value) return '—';
  return new Date(value).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' });
}

export default function AdminDenuncias() {
  useSeo({
    title: 'Administración de denuncias | Serfletar',
    description: 'Panel de administración del canal de denuncias de Serfletar.',
    path: '/admin/denuncias',
    noindex: true,
  });

  const navigate = useNavigate();
  const [auth, setAuth] = useState<AuthState>('checking');
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [denuncias, setDenuncias] = useState<AdminReport[]>([]);
  const [contactos, setContactos] = useState<AdminContact[]>([]);
  const [filtro, setFiltro] = useState('');
  const [estadoSeleccionado, setEstadoSeleccionado] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [messageKind, setMessageKind] = useState<MessageKind>('');
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);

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
          const [reports, leads] = await Promise.all([getAdminReports(), getAdminContacts()]);
          if (!active) return;
          setDenuncias(reports);
          setContactos(leads);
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

  function notify(kind: MessageKind, text: string) {
    setMessageKind(kind);
    setMessage(text);
  }

  function showError(error: unknown) {
    if (error instanceof ApiError && error.status === 401) {
      navigate('/admin/login', { replace: true });
      return;
    }
    notify('error', error instanceof Error ? error.message : 'No se pudo completar la operación');
  }

  async function reload(estado: string) {
    const reports = await getAdminReports(estado || undefined);
    setDenuncias(reports);
    setLoadState('ready');
  }

  async function handleFilter(value: string) {
    setFiltro(value);
    setLoadState('loading');
    try {
      await reload(value);
    } catch (error) {
      showError(error);
      setLoadState('error');
    }
  }

  async function handleEstado(reporte: AdminReport) {
    setPendingId(reporte.id);
    setMessage('');
    try {
      const estado = estadoSeleccionado[reporte.id] ?? reporte.estado;
      await updateAdminReportEstado(reporte.id, estado);
      await reload(filtro);
      notify('success', `Estado de ${reporte.radicado} actualizado.`);
    } catch (error) {
      showError(error);
    } finally {
      setPendingId(null);
    }
  }

  async function handleAnonimizar(reporte: AdminReport) {
    setPendingId(reporte.id);
    setMessage('');
    try {
      const result = await anonymizeAdminReport(reporte.id);
      setConfirmId(null);
      await reload(filtro);
      notify(
        'success',
        `${result.radicado} anonimizado. Se eliminaron ${result.adjuntos} adjunto(s).`,
      );
    } catch (error) {
      showError(error);
    } finally {
      setPendingId(null);
    }
  }

  async function handleLogout() {
    await adminLogout().catch(() => undefined);
    navigate('/admin/login', { replace: true });
  }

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
            <h1 className="section-title">Canal de denuncias</h1>
            <p className="section-subtitle">
              Reportes recibidos, trazabilidad de cambios y retención por anonimización.
            </p>
          </div>
          <div className="admin__form-actions">
            <Link className="btn btn-outline admin__button" to="/admin/blog">
              Blog
            </Link>
            <button className="btn btn-outline admin__button" type="button" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </div>
        </header>

        <p
          className={`admin__message ${messageKind === 'error' ? 'admin__message--error' : ''} ${messageKind === 'success' ? 'admin__message--success' : ''}`}
          role="status"
          aria-live="polite"
        >
          {message}
        </p>

        <section className="admin__section" aria-labelledby="admin-denuncias-title">
          <div className="admin__filters">
            <h2 id="admin-denuncias-title" className="admin__section-title">
              Denuncias
            </h2>
            <label className="page-label" htmlFor="admin-filtro-estado">
              Filtrar por estado
            </label>
            <select
              id="admin-filtro-estado"
              className="page-input admin__filter"
              value={filtro}
              onChange={(event) => void handleFilter(event.target.value)}
            >
              {ESTADOS.map((estado) => (
                <option value={estado.value} key={estado.value}>
                  {estado.label}
                </option>
              ))}
            </select>
          </div>

          {loadState === 'loading' ? <p className="blog__status">Cargando denuncias…</p> : null}
          {loadState === 'error' ? (
            <p className="blog__status blog__status--error">
              No se pudieron cargar las denuncias. Recarga la página para intentarlo de nuevo.
            </p>
          ) : null}
          {loadState === 'ready' && denuncias.length === 0 ? (
            <p className="blog__status">No hay denuncias con ese filtro.</p>
          ) : null}

          {loadState === 'ready' && denuncias.length > 0 ? (
            <ul className="admin__list">
              {denuncias.map((reporte) => (
                <li className="admin__card" key={reporte.id}>
                  <div className="admin__card-head">
                    <div>
                      <span
                        className={`admin__badge ${reporte.estado === 'cerrado' ? 'admin__badge--published' : ''}`}
                      >
                        {STATUS_LABELS[reporte.estado] ?? reporte.estado}
                      </span>
                      <h3 className="admin__item-title">{reporte.radicado}</h3>
                      <p className="admin__item-slug">
                        {reporte.tipo} · {reporte.anonimo ? 'Anónimo' : 'Con datos de contacto'} ·{' '}
                        {formatDate(reporte.created_at)}
                      </p>
                    </div>
                  </div>

                  <div className="admin__card-body">
                    <h4 className="admin__card-label">Descripción</h4>
                    <p className="admin__card-text">
                      {reporte.descripcion || 'Contenido suprimido por anonimización.'}
                    </p>

                    {!reporte.anonimo || reporte.nombre || reporte.email || reporte.telefono ? (
                      <>
                        <h4 className="admin__card-label">Datos de contacto</h4>
                        <p className="admin__card-text">
                          {[reporte.nombre, reporte.email, reporte.telefono]
                            .filter(Boolean)
                            .join(' · ') || 'No aportados'}
                        </p>
                      </>
                    ) : null}

                    <h4 className="admin__card-label">Adjuntos</h4>
                    {reporte.adjuntos.length ? (
                      <ul className="admin__attachments">
                        {reporte.adjuntos.map((adjunto, index) => (
                          <li key={adjunto.storage_key}>
                            <a
                              className="admin__card-link"
                              href={adminAttachmentUrl(reporte.id, adjunto.storage_key)}
                              download
                            >
                              Adjunto {index + 1} · {adjunto.mime} · {adjunto.size} bytes
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="admin__card-text">Sin adjuntos.</p>
                    )}

                    <h4 className="admin__card-label">Auditoría</h4>
                    <ul className="admin__events">
                      {reporte.eventos.map((evento, index) => (
                        <li key={`${evento.created_at}-${index}`}>
                          {formatDate(evento.created_at)} · {evento.actor} ·{' '}
                          {ACCION_LABELS[evento.accion] ?? evento.accion}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="admin__item-actions">
                    {reporte.anonimizado_at ? (
                      <span className="admin__hint">Anonimizado el {formatDate(reporte.anonimizado_at)}</span>
                    ) : (
                      <>
                        <label className="page-label" htmlFor={`estado-${reporte.id}`}>
                          Estado
                        </label>
                        <select
                          id={`estado-${reporte.id}`}
                          className="page-input admin__filter"
                          value={estadoSeleccionado[reporte.id] ?? reporte.estado}
                          onChange={(event) =>
                            setEstadoSeleccionado((current) => ({
                              ...current,
                              [reporte.id]: event.target.value,
                            }))
                          }
                        >
                          {ESTADOS_EDITABLES.map((estado) => (
                            <option value={estado.value} key={estado.value}>
                              {estado.label}
                            </option>
                          ))}
                        </select>
                        <button
                          className="btn btn-primary admin__button"
                          type="button"
                          disabled={pendingId === reporte.id}
                          onClick={() => void handleEstado(reporte)}
                        >
                          Actualizar
                        </button>
                        {confirmId === reporte.id ? (
                          <>
                            <button
                              className="btn btn-outline admin__button"
                              type="button"
                              disabled={pendingId === reporte.id}
                              onClick={() => void handleAnonimizar(reporte)}
                            >
                              Confirmar
                            </button>
                            <button
                              className="btn btn-outline admin__button"
                              type="button"
                              onClick={() => setConfirmId(null)}
                            >
                              Cancelar
                            </button>
                          </>
                        ) : (
                          <button
                            className="btn btn-outline admin__button"
                            type="button"
                            onClick={() => setConfirmId(reporte.id)}
                          >
                            Anonimizar
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : null}
        </section>

        <section className="admin__section" aria-labelledby="admin-contactos-title">
          <h2 id="admin-contactos-title" className="admin__section-title">
            Contactos recibidos
          </h2>
          {contactos.length === 0 ? (
            <p className="blog__status">Aún no hay mensajes de contacto.</p>
          ) : (
            <ul className="admin__list">
              {contactos.map((contacto) => (
                <li className="admin__card" key={contacto.id}>
                  <div className="admin__card-head">
                    <div>
                      <span className="admin__badge">{contacto.estado}</span>
                      <h3 className="admin__item-title">{contacto.nombre}</h3>
                      <p className="admin__item-slug">
                        {contacto.email} · {contacto.empresa || 'Sin empresa'} ·{' '}
                        {formatDate(contacto.created_at)}
                      </p>
                    </div>
                  </div>
                  <div className="admin__card-body">
                    <h4 className="admin__card-label">Mensaje</h4>
                    <p className="admin__card-text">{contacto.mensaje}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
