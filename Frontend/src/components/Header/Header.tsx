import { useState, useEffect } from 'react';
import { NAV_LINKS, COMPANY } from '../../data/siteData';
import './Header.css';

const PREFERS_REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNewLogo, setShowNewLogo] = useState(PREFERS_REDUCED_MOTION);

  useEffect(() => {
    if (PREFERS_REDUCED_MOTION) return;
    const interval = setInterval(() => setShowNewLogo((current) => !current), 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__container container">
        <a href="#inicio" className="header__logo" aria-label={COMPANY.name}>
          <span className={`header__logo-flip ${showNewLogo ? 'header__logo-flip--new' : ''}`}>
            <span className="header__logo-face header__logo-face--old" aria-hidden="true">
              <img src="/images/logo1.svg" alt="" className="header__logo-img" />
            </span>
            <span className="header__logo-face header__logo-face--new" aria-hidden="true">
              <img src="/images/logo2.svg" alt="" className="header__logo-img header__logo-img--new" />
            </span>
          </span>
        </a>

        <nav className={`header__nav ${mobileOpen ? 'header__nav--open' : ''}`}>
          <ul className="header__nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="header__nav-link" onClick={handleNavClick}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contacto" className="btn btn-primary header__cta" onClick={handleNavClick}>
            Solicitar servicio
          </a>
        </nav>

        <button
          className={`header__burger ${mobileOpen ? 'header__burger--open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu de navegacion"
          aria-expanded={mobileOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {mobileOpen && <div className="header__overlay" onClick={handleNavClick} />}
    </header>
  );
}
