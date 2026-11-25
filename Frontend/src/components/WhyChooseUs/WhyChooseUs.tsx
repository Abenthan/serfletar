import { WHY_CHOOSE_US, WHY_SECTION } from '../../data/siteData';
import './WhyChooseUs.css';

export default function WhyChooseUs() {
  return (
    <section className="why" id="por-que">
      <div className="container">
        <span className="section-label">{WHY_SECTION.label}</span>
        <h2 className="section-title">{WHY_SECTION.title}</h2>
        <p className="section-subtitle">{WHY_SECTION.subtitle}</p>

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
          {WHY_SECTION.features.map((feature) => (
            <div key={feature.title} className="why__feature">
              <div className="why__feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <div>
                <h4 className="why__feature-title">{feature.title}</h4>
                <p className="why__feature-desc">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
