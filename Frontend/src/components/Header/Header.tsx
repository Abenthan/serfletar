import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS, COMPANY, HERO, HEADER, DARK_HERO_PATHS } from '../../data/siteData';
import { homeAnchor } from '../../lib/anchors';
import './Header.css';

const PREFERS_REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type HeaderProps = {
  solid?: boolean;
};

export default function Header({ solid }: HeaderProps) {
  const { pathname } = useLocation();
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
  const hasDarkHero = DARK_HERO_PATHS.includes(pathname);
  const isSolid = scrolled || (solid ?? !hasDarkHero);

  return (
    <header className={`header ${isSolid ? 'header--scrolled' : ''}`}>
      <div className="header__container container">
        <Link to={homeAnchor('#inicio')} className="header__logo" aria-label={COMPANY.name}>
          <span className={`header__logo-flip ${showNewLogo ? 'header__logo-flip--new' : ''}`}>
            <span className="header__logo-face header__logo-face--old" aria-hidden="true">
              <img src="/images/logo1.svg" alt="" className="header__logo-img" />
            </span>
            <span className="header__logo-face header__logo-face--new" aria-hidden="true">
              <img src="/images/logo2.svg" alt="" className="header__logo-img header__logo-img--new" />
            </span>
          </span>
        </Link>

        <nav className={`header__nav ${mobileOpen ? 'header__nav--open' : ''}`}>
          <ul className="header__nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link to={homeAnchor(link.href)} className="header__nav-link" onClick={handleNavClick}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link to={homeAnchor('#contacto')} className="btn btn-primary header__cta" onClick={handleNavClick}>
            {HERO.ctaPrimary}
          </Link>
        </nav>

        <button
          className={`header__burger ${mobileOpen ? 'header__burger--open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={HEADER.menuLabel}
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
