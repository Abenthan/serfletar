import { Link } from 'react-router-dom';
import { HERO } from '../../data/siteData';
import { homeAnchor } from '../../lib/anchors';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero__bg">
        <img
          src="/images/transporte-carga-terrestre-colombia.webp"
          alt="Transporte y logística empresarial"
          className="hero__img"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero__overlay" />
        <div className="hero__topbar" />
      </div>

      <div className="hero__content container">
        <div className="hero__text">
          <span className="hero__label">Transporte &amp; Logistica Empresarial</span>
          <h1 className="hero__title">{HERO.title}</h1>
          <p className="hero__subtitle">{HERO.subtitle}</p>
          <div className="hero__actions">
            <Link to={homeAnchor('#contacto')} className="btn btn-primary hero__btn">
              {HERO.ctaPrimary}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link to={homeAnchor('#servicios')} className="btn btn-secondary hero__btn">
              {HERO.ctaSecondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
