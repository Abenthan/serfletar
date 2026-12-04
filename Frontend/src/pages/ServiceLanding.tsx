import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import Cta from '../components/CTA/CTA';
import Contact from '../components/Contact/Contact';
import { SERVICE_CONTENT, SERVICE_LANDING, SERVICES } from '../data/siteData';
import { homeAnchor } from '../lib/anchors';
import { useSeo } from '../lib/seo';
import './pages.css';

const SITE_URL = 'https://sfttransportes.com';
const HERO_IMAGE = `${SITE_URL}/images/transporte-carga-terrestre-colombia.webp`;

export default function ServiceLanding() {
  const { slug } = useParams();
  const service = SERVICES.find((item) => item.slug === slug);
  const content = service ? SERVICE_CONTENT[service.slug] : undefined;
  const path = `/servicios/${slug ?? ''}`;
  const heroImage = content?.image ? `${SITE_URL}${content.image.src}` : HERO_IMAGE;

  const jsonLd = service
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service',
            name: service.title,
            description: service.description,
            serviceType: service.title,
            image: heroImage,
            provider: {
              '@type': 'Organization',
              name: 'Serfletar S.A.S.',
              url: SITE_URL,
            },
            areaServed: { '@type': 'Country', name: 'Colombia' },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Servicios', item: `${SITE_URL}/#servicios` },
              { '@type': 'ListItem', position: 3, name: service.title, item: `${SITE_URL}${path}` },
            ],
          },
        ],
      }
    : null;

  useSeo({
    title: content?.metaTitle ?? `${SERVICE_LANDING.notFoundTitle} | Serfletar`,
    description: content?.metaDescription ?? SERVICE_LANDING.notFoundDescription,
    path,
    image: heroImage,
    noindex: !service,
    jsonLd,
  });

  if (!service || !content) {
    return (
      <>
        <Header />
        <main className="page-shell">
          <div className="container page-shell__inner">
            <span className="section-label">{SERVICE_LANDING.label}</span>
            <h1 className="section-title">{SERVICE_LANDING.notFoundTitle}</h1>
            <p className="section-subtitle">{SERVICE_LANDING.notFoundDescription}</p>
            <div className="page-shell__actions">
              <Link to={homeAnchor('#servicios')} className="btn btn-primary">
                {SERVICE_LANDING.secondaryCta}
              </Link>
              <Link to="/" className="btn btn-outline">
                Volver al inicio
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const otherServices = SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <>
      <Header solid={!content.image} />
      <main>
        <section className={`service-hero${content.image ? ' service-hero--media' : ''}`}>
          {content.image ? (
            <div className="service-hero__bg">
              <img
                src={content.image.src}
                alt={content.image.alt}
                fetchPriority="high"
                decoding="async"
              />
              <div className="service-hero__overlay" />
              <div className="service-hero__topbar" />
            </div>
          ) : null}
          <div className="container service-hero__inner">
            <div className="service-hero__text">
              <span className="section-label">{SERVICE_LANDING.label}</span>
              <h1 className="service-hero__title">{content.h1}</h1>
              <p className="service-hero__subtitle">{content.subtitle}</p>
              <div className="service-hero__actions">
                <Link to={homeAnchor('#contacto')} className="btn btn-primary">
                  {SERVICE_LANDING.primaryCta}
                </Link>
                <Link
                  to={homeAnchor('#servicios')}
                  className={content.image ? 'btn btn-secondary' : 'btn btn-outline'}
                >
                  {SERVICE_LANDING.secondaryCta}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="service-copy">
          <div className="container service-copy__grid">
            <div className="service-copy__text">
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph} className="service-copy__paragraph">
                  {paragraph}
                </p>
              ))}
            </div>
            <aside className="service-copy__aside">
              <h2 className="service-copy__aside-title">{SERVICE_LANDING.benefitsTitle}</h2>
              <ul className="service-copy__benefits">
                {content.benefits.map((benefit) => (
                  <li key={benefit} className="service-copy__benefit">
                    {benefit}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="service-detail">
          <div className="container">
            <span className="section-label">{SERVICE_LANDING.label}</span>
            <h2 className="section-title">{SERVICE_LANDING.othersTitle}</h2>
            <ul className="service-detail__grid">
              {otherServices.map((item) => (
                <li key={item.slug}>
                  <Link to={`/servicios/${item.slug}`} className="service-detail__card">
                    <span className="service-detail__card-title">{item.title}</span>
                    <span className="service-detail__card-desc">{item.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Cta />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
