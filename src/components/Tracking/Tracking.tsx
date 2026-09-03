import { TRACKING } from '../../data/siteData';
import './Tracking.css';

/* Seccion de seguimiento. Pre-parada para integracion futura con Satrack.
   Actualmente solo muestra interfaz visual (placeholder). La logica de consulta
   real de vehiculos, ubicacion y estado se conectara aqui posteriormente. */

export default function Tracking() {
  return (
    <section className="tracking" id="seguimiento">
      <div className="container">
        <div className="tracking__panel">
          <div className="tracking__header">
            <span className="section-label tracking__label">Seguimiento satelital</span>
            <h2 className="tracking__title">{TRACKING.title}</h2>
            <p className="tracking__subtitle">{TRACKING.subtitle}</p>
          </div>

          <div className="tracking__search">
            {/* Placeholder: campo de consulta. Se conectara al sistema de rastreo (Satrack) en el futuro. */}
            <div className="tracking__input-group">
              <svg className="tracking__input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                type="text"
                className="tracking__input"
                placeholder={TRACKING.placeholderLabel}
                aria-label={TRACKING.placeholderLabel}
              />
            </div>
            <button className="btn btn-primary tracking__button" type="button">
              {TRACKING.placeholderButton}
            </button>
          </div>

          <div className="tracking__status">
            <span className="tracking__status-badge">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              {TRACKING.placeholderNote}
            </span>
          </div>

          <div className="tracking__features">
            {TRACKING.features.map((feature) => (
              <div key={feature} className="tracking__feature">
                <div className="tracking__feature-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 8v4l3 3" />
                  </svg>
                </div>
                <span className="tracking__feature-text">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
