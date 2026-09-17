import { COVERAGE_CITIES } from '../../data/siteData';
import './Coverage.css';

export default function Coverage() {
  return (
    <section className="coverage">
      <div className="coverage__content container">
        <div className="coverage__info">
          <span className="section-label">Cobertura</span>
          <h2 className="coverage__title">Operamos en todo el territorio colombiano</h2>
          <p className="coverage__desc">
            Necesitas transportar tu carga a cualquier ciudad de Colombia. Nuestra red logistica cubre las principales ciudades y rutas del pais.
          </p>

          <div className="coverage__stats">
            <div className="coverage__stat">
              <span className="coverage__stat-value">Nacional</span>
              <span className="coverage__stat-label">Cobertura en todo el país</span>
            </div>
            <div className="coverage__stat">
              <span className="coverage__stat-value">Propia</span>
              <span className="coverage__stat-label">Flota propia y fidelizada</span>
            </div>
            <div className="coverage__stat">
              <span className="coverage__stat-value">24/7</span>
              <span className="coverage__stat-label">Disponibilidad de flota</span>
            </div>
          </div>

          <div className="coverage__cities">
            {COVERAGE_CITIES.map((city) => (
              <span key={city} className="coverage__city-tag">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
                </svg>
                {city}
              </span>
            ))}
          </div>
        </div>

        <div className="coverage__visual">
          <svg className="coverage__map" viewBox="0 0 200 320" aria-hidden="true">
            <path
              d="M100 30 C 60 40, 40 90, 48 140 C 52 175, 66 200, 100 250 C 134 200, 148 175, 152 140 C 160 90, 140 40, 100 30 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="coverage__map-outline"
            />
            <circle cx="100" cy="150" r="40" fill="none" stroke="currentColor" strokeWidth="1" className="coverage__map-ring" opacity="0.3" />
            <circle cx="100" cy="150" r="6" fill="#EF7B21" className="coverage__map-dot">
              <animate attributeName="r" values="6;9;6" dur="2s" repeatCount="indefinite" />
            </circle>
          </svg>
          <div className="coverage__map-label">
            <strong>Cobertura Nacional</strong>
            <span>Colombia</span>
          </div>
        </div>
      </div>
    </section>
  );
}
