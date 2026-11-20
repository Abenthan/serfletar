import { Link } from 'react-router-dom';
import { useSeo } from '../lib/seo';
import './pages.css';

export default function NotFound() {
  useSeo({
    title: 'Página no encontrada | Serfletar',
    description: 'La página solicitada no existe en el sitio de Serfletar.',
    path: '/',
    noindex: true,
  });

  return (
    <main className="page-shell">
      <div className="container page-shell__inner">
        <span className="section-label">Error 404</span>
        <h1 className="section-title">Página no encontrada</h1>
        <p className="section-subtitle">
          La dirección que buscas no existe o ha cambiado de ubicación.
        </p>
        <div className="page-shell__actions">
          <Link to="/" className="btn btn-primary">
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
