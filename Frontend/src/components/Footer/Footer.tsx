import { Link } from 'react-router-dom';
import { COMPANY, FOOTER } from '../../data/siteData';
import { homeAnchor } from '../../lib/anchors';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <img src="/images/logo1.svg" alt={`${COMPANY.name} logo`} className="footer__logo" />
            <p className="footer__desc">{FOOTER.description}</p>
            <div className="footer__social">
              <a href="#" aria-label="Facebook" className="footer__social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="footer__social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="footer__social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4V8h4v2a6 6 0 012-2z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href="#" aria-label="X" className="footer__social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Enlaces</h4>
            <ul className="footer__links">
              {FOOTER.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link to={homeAnchor(link.href)} className="footer__link">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Servicios</h4>
            <ul className="footer__links">
              {FOOTER.servicesLinks.map((service) => (
                <li key={service.href}>
                  <Link to={service.href} className="footer__link">{service.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Legal</h4>
            <ul className="footer__links">
              {FOOTER.legal.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      className="footer__link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link to={item.href} className="footer__link">{item.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Contacto</h4>
            <ul className="footer__contact">
              <li>
                <a href={`tel:${COMPANY.phone.replace(/[^0-9+]/g, '')}`} className="footer__link">
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${COMPANY.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="footer__link">
                  {COMPANY.whatsapp}
                </a>
              </li>
              <li className="footer__contact-item">{COMPANY.addressFull}</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">{FOOTER.copyright}</p>
          <p className="footer__credit">
            Transporte y Logistica Empresarial - Colombia
          </p>
        </div>
      </div>
    </footer>
  );
}
