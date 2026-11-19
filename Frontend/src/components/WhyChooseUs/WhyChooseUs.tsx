import { WHY_CHOOSE_US } from '../../data/siteData';
import './WhyChooseUs.css';

export default function WhyChooseUs() {
  return (
    <section className="why" id="por-que">
      <div className="container">
        <span className="section-label">Por que elegirnos</span>
        <h2 className="section-title">La confianza de las empresas colombianas</h2>
        <p className="section-subtitle">
          Nuestros numeros hablan por si solos. Anos de experiencia respaldando la operacion logistica de empresas en todo Colombia.
        </p>

        <div className="why__grid">
          {WHY_CHOOSE_US.map((item) => (
            <div key={item.id} className="why__card">
              <div className="why__stat">
                <span className="why__stat-value">{item.value}</span>
                <span className="why__stat-unit">{item.unit}</span>
              </div>
              <h3 className="why__card-title">{item.title}</h3>
              <p className="why__card-desc">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="why__features">
          <div className="why__feature">
            <div className="why__feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <div>
              <h4 className="why__feature-title">Compromiso con la seguridad</h4>
              <p className="why__feature-desc">Protocolos estrictos en cada operacion</p>
            </div>
          </div>
          <div className="why__feature">
            <div className="why__feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <div>
              <h4 className="why__feature-title">Tecnologia de rastreo</h4>
              <p className="why__feature-desc">Seguimiento satelital en tiempo real</p>
            </div>
          </div>
          <div className="why__feature">
            <div className="why__feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <div>
              <h4 className="why__feature-title">Atencion personalizada</h4>
              <p className="why__feature-desc">Un asesor dedicado para tu empresa</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
