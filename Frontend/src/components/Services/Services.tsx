import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, SERVICES_SECTION } from '../../data/siteData';
import { homeAnchor } from '../../lib/anchors';
import './Services.css';

const icons: Record<string, ReactElement> = {
  masivo: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 3h15v13H1z" />
      <path d="M16 8h4l3 3v5h-7V8z" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  ),
  distribucion: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="7" rx="1" />
      <path d="M7 11v9M17 11v9M7 15h10" />
    </svg>
  ),
  contenedor: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
      <path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" />
    </svg>
  ),
  integral: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
      <path d="M3.27 6.96L12 12.01l8.73-5.05" />
      <path d="M12 22.08V12" />
      <path d="M9 8h6M9 12h6" />
    </svg>
  ),
  vehiculo: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 8h15v9H1z" />
      <path d="M16 11h3l2 2v4h-5v-6z" />
      <circle cx="6" cy="18.5" r="2" />
      <circle cx="17.5" cy="18.5" r="2" />
      <path d="M7 3h9l3 5" />
    </svg>
  ),
};

export default function Services() {
  return (
    <section className="services" id="servicios">
      <div className="container">
        <span className="section-label">{SERVICES_SECTION.label}</span>
        <h2 className="section-title">{SERVICES_SECTION.title}</h2>
        <p className="section-subtitle">{SERVICES_SECTION.subtitle}</p>

        <div className="services__grid">
          {SERVICES.map((service) => (
            <div key={service.id} className="services__card">
              <div className="services__icon">
                {icons[service.icon]}
              </div>
              <h3 className="services__card-title">
                <Link to={`/servicios/${service.slug}`} className="services__card-title-link">
                  {service.title}
                </Link>
              </h3>
              <p className="services__card-desc">{service.description}</p>
              <div className="services__card-actions">
                <Link to={`/servicios/${service.slug}`} className="services__card-link">
                  {SERVICES_SECTION.cardLink}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link to={homeAnchor('#contacto')} className="services__card-cta">
                  {SERVICES_SECTION.cardCta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
