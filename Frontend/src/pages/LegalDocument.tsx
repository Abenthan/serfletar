import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import { LEGAL, LEGAL_DOCUMENTS } from '../data/siteData';
import { useSeo } from '../lib/seo';
import './pages.css';

const SITE_URL = 'https://sfttransportes.com';

export default function LegalDocument() {
  const { slug } = useParams();
  const legalDocument = LEGAL_DOCUMENTS.find((item) => item.slug === slug);
  const path = `/legal/${slug ?? ''}`;

  const jsonLd = legalDocument
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: legalDocument.title,
            description: legalDocument.description,
            url: `${SITE_URL}${path}`,
            isPartOf: {
              '@type': 'WebSite',
              name: 'Serfletar S.A.S.',
              url: SITE_URL,
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: legalDocument.title, item: `${SITE_URL}${path}` },
            ],
          },
        ],
      }
    : null;

  useSeo({
    title: legalDocument?.metaTitle ?? `${LEGAL.notFoundTitle} | Serfletar S.A.S.`,
    description: legalDocument?.description ?? LEGAL.notFoundDescription,
    path,
    noindex: !legalDocument,
    jsonLd,
  });

  if (!legalDocument) {
    return (
      <>
        <Header />
        <main className="page-shell">
          <div className="container page-shell__inner">
            <span className="section-label">{LEGAL.label}</span>
            <h1 className="section-title">{LEGAL.notFoundTitle}</h1>
            <p className="section-subtitle">{LEGAL.notFoundDescription}</p>
            <div className="page-shell__actions">
              <Link to="/" className="btn btn-primary">
                {LEGAL.backLabel}
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="page-main">
        <section className="legal-hero">
          <div className="container legal-hero__inner">
            <span className="section-label">{LEGAL.label}</span>
            <h1 className="legal-hero__title">{legalDocument.title}</h1>
            <p className="legal-hero__subtitle">{legalDocument.description}</p>
            <ul className="legal-hero__meta">
              {legalDocument.code ? (
                <li>
                  <span>Código</span>
                  <strong>{legalDocument.code}</strong>
                </li>
              ) : null}
              <li>
                <span>Versión</span>
                <strong>{legalDocument.version}</strong>
              </li>
              <li>
                <span>Fecha</span>
                <strong>{legalDocument.date}</strong>
              </li>
            </ul>
          </div>
        </section>

        <section className="legal-body">
          <div className="container legal__grid">
            <aside className="legal__aside">
              <div>
                <h2 className="legal__aside-title">{LEGAL.navTitle}</h2>
                <ul className="legal__nav">
                  {LEGAL_DOCUMENTS.map((item) => {
                    const isActive = item.slug === legalDocument.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          to={`/legal/${item.slug}`}
                          className={`legal__nav-link${isActive ? ' legal__nav-link--active' : ''}`}
                          aria-current={isActive ? 'page' : undefined}
                        >
                          <span className="legal__nav-label">{item.label}</span>
                          <span className="legal__nav-meta">
                            {item.code ? `Código ${item.code}` : `Versión ${item.version}`}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="legal__aside-note">
                <h3 className="legal__aside-note-title">{LEGAL.denunciasTitle}</h3>
                <p className="legal__aside-note-text">{LEGAL.denunciasText}</p>
                <Link to="/denuncias" className="btn btn-outline">
                  {LEGAL.denunciasCta}
                </Link>
              </div>
            </aside>

            <div className="legal__content">
              <div className="legal__summary">
                {legalDocument.summary.map((paragraph) => (
                  <p key={paragraph} className="legal__summary-text">
                    {paragraph}
                  </p>
                ))}
                {legalDocument.contact ? (
                  <p className="legal__summary-text">
                    {legalDocument.contact.label}:{' '}
                    <a href={`mailto:${legalDocument.contact.email}`} className="legal__contact-link">
                      {legalDocument.contact.email}
                    </a>
                  </p>
                ) : null}
              </div>

              <div className="legal__toolbar">
                <a href={legalDocument.file} download className="btn btn-primary">
                  {LEGAL.downloadLabel}
                </a>
                <a
                  href={legalDocument.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  {LEGAL.openLabel}
                </a>
              </div>

              <div className="legal__viewer">
                <object
                  data={legalDocument.file}
                  type="application/pdf"
                  title={`${legalDocument.title} (PDF)`}
                  className="legal__object"
                >
                  <div className="legal__fallback">
                    <p className="legal__fallback-title">{LEGAL.fallbackText}</p>
                    <p className="legal__fallback-text">{LEGAL.fallbackHint}</p>
                    <a href={legalDocument.file} download className="btn btn-primary">
                      {LEGAL.downloadLabel}
                    </a>
                  </div>
                </object>
              </div>

              <p className="legal__hint">{LEGAL.viewerHint}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
