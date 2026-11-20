import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSeo } from '../lib/seo';
import './pages.css';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function AdminLogin() {
  useSeo({
    title: 'Acceso a administración | Serfletar',
    description: 'Inicio de sesión del panel de administración de Serfletar.',
    path: '/admin/login',
    noindex: true,
  });

  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('sending');
    setMessage('');

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      const body = (await response.json().catch(() => null)) as { message?: string } | null;
      if (!response.ok) {
        throw new Error(body?.message ?? 'No se pudo iniciar sesión');
      }

      setStatus('success');
      setMessage('Sesión iniciada');
      navigate('/admin/blog');
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Error de conexión');
    }
  };

  return (
    <main className="page-shell">
      <div className="container page-shell__inner">
        <span className="section-label">Administración</span>
        <h1 className="section-title">Acceso al panel</h1>
        <p className="section-subtitle">
          Introduce las credenciales de administrador para gestionar el contenido del sitio.
        </p>

        <form className="page-form" onSubmit={handleSubmit}>
          <div className="page-field">
            <label className="page-label" htmlFor="admin-email">Correo electrónico</label>
            <input
              id="admin-email"
              className="page-input"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="page-field">
            <label className="page-label" htmlFor="admin-password">Contraseña</label>
            <input
              id="admin-password"
              className="page-input"
              type="password"
              autoComplete="current-password"
              required
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Accediendo…' : 'Entrar'}
          </button>
        </form>

        {message && status !== 'sending' && (
          <p
            className={`page-status ${status === 'success' ? 'page-status--success' : 'page-status--error'}`}
            role="status"
            aria-live="polite"
          >
            {message}
          </p>
        )}
      </div>
    </main>
  );
}
