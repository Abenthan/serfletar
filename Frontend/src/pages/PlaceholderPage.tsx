import { Link } from 'react-router-dom';
import { useSeo } from '../lib/seo';
import './pages.css';

type PlaceholderPageProps = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
};

export default function PlaceholderPage({
  title,
  description,
  path,
  noindex = false,
}: PlaceholderPageProps) {
  useSeo({
    title: `${title} | Serfletar`,
    description,
    path,
    noindex,
  });

  return (
    <main className="page-shell">
      <div className="container page-shell__inner">
        <span className="section-label">Serfletar</span>
        <h1 className="section-title">{title}</h1>
        <p className="section-subtitle">{description}</p>
        <div className="page-shell__actions">
          <Link to="/" className="btn btn-outline">
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
