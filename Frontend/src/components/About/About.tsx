import { ABOUT, COMPANY } from '../../data/siteData';
import './About.css';

export default function About() {
  return (
    <section className="about" id="nosotros">
      <div className="container">
        <div className="about__grid">
          <div className="about__content">
            <span className="section-label about__label">{ABOUT.label}</span>
            <h2 className="about__title">{ABOUT.title}</h2>
            <p className="about__paragraph">{ABOUT.paragraph1}</p>
            <p className="about__paragraph">{ABOUT.paragraph2}</p>
            <p className="about__paragraph">{ABOUT.paragraph3}</p>

            <div className="about__values">
              {ABOUT.values.map((value) => (
                <div key={value.title} className="about__value">
                  <div className="about__value-dot" />
                  <div>
                    <h4 className="about__value-title">{value.title}</h4>
                    <p className="about__value-desc">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="about__mission">
              <h3 className="about__mission-title">{ABOUT.missionTitle}</h3>
              <p className="about__mission-text">{ABOUT.mission}</p>
              <h3 className="about__mission-title">{ABOUT.visionTitle}</h3>
              <p className="about__mission-text">{ABOUT.vision}</p>
            </div>
          </div>

          <div className="about__visual">
            <div className="about__card">
              <div className="about__card-top">
                <img src="/images/logo1.svg" alt={`${COMPANY.name} logo`} className="about__card-logo" />
              </div>
              <div className="about__card-body">
                <h3 className="about__card-title">{COMPANY.name}</h3>
                <p className="about__card-subtitle">{COMPANY.slogan}</p>
                <div className="about__card-meta">
                  <span>
                    <strong>{ABOUT.values.length}</strong> {ABOUT.valuesLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
