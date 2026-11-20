import { Link } from 'react-router-dom';
import { CTA } from '../../data/siteData';
import { homeAnchor } from '../../lib/anchors';
import './CTA.css';

export default function Cta() {
  return (
    <section className="cta-section">
      <div className="cta-section__gradient" />
      <div className="container">
        <div className="cta-section__content">
          <h2 className="cta-section__title">{CTA.title}</h2>
          <p className="cta-section__subtitle">{CTA.subtitle}</p>
          <Link to={homeAnchor('#contacto')} className="btn btn-white cta-section__button">
            {CTA.ctaText}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
