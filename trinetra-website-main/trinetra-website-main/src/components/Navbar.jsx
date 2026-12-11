import React, { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { CURRENCIES } from '../data/currencies';

const getActiveItem = () => {
  const route = window.location.hash.replace(/^#\/?/, '') || 'home';
  if (route === 'puja-havan' || route === 'services') return 'services';
  if (route === 'pricing') return 'consultation';
  return ['home', 'services', 'kundli', 'milan', 'rashifal', 'consultation'].includes(route) ? route : 'home';
};

export default function Navbar({ lang, setLang, currency, setCurrency, content, onBookClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(getActiveItem);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const syncActiveItem = () => setActiveItem(getActiveItem());
    window.addEventListener('hashchange', syncActiveItem);
    return () => window.removeEventListener('hashchange', syncActiveItem);
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    let upwardDistance = 0;
    let downwardDistance = 0;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const hero = document.getElementById('hero-section');
      const heroBottom = hero ? hero.offsetTop + hero.offsetHeight : 0;
      const isPastHero = currentY > heroBottom;

      setPastHero(isPastHero);

      if (!isPastHero) {
        upwardDistance = 0;
        downwardDistance = 0;
        setHeaderVisible(true);
      } else if (currentY > lastY) {
        downwardDistance += currentY - lastY;
        upwardDistance = 0;
        if (downwardDistance >= 18) {
          setHeaderVisible(false);
          setMobileMenuOpen(false);
        }
      } else if (currentY < lastY) {
        upwardDistance += lastY - currentY;
        downwardDistance = 0;
        if (upwardDistance >= 80) setHeaderVisible(true);
      }

      lastY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const navItems = [
    { id: 'home', label: lang === 'hi' ? 'होम' : 'Home', href: '#/home' },
    { id: 'services', label: content.nav.services, href: '#/services' },
    { id: 'kundli', label: content.nav.kundli, href: '#/kundli' },
    { id: 'milan', label: content.nav.milan, href: '#/milan' },
    { id: 'rashifal', label: lang === 'hi' ? 'आज का राशिफल' : 'Aaj ka Rashifal', href: '#/rashifal' },
    { id: 'consultation', label: content.nav.pricing, href: '#/consultation' },
  ];

  const navClass = `site-header${headerVisible ? ' is-visible' : ' is-hidden'}${pastHero ? ' past-hero' : ''}`;

  return (
    <nav className={navClass} aria-label="Main navigation">
      <div className="container site-header-inner">
        <a className="brand-lockup" href="#/home" aria-label="Trinetra home">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-copy">
            <span className="brand-name font-serif">Trinetra</span>
          </span>
        </a>

        <div className="desktop-nav">
          {navItems.map((item) => (
            <a
              key={item.id}
              className={`desktop-nav-link${activeItem === item.id ? ' active' : ''}`}
              href={item.href}
              aria-current={activeItem === item.id ? 'page' : undefined}
              onClick={() => setActiveItem(item.id)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="header-actions">
          <select
            aria-label="Currency"
            value={currency.code}
            onChange={(event) => setCurrency(CURRENCIES[event.target.value])}
            className="header-select"
          >
            {Object.values(CURRENCIES).map((curr) => (
              <option key={curr.code} value={curr.code}>{curr.flag} {curr.code}</option>
            ))}
          </select>

          <button className="header-control" onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}>
            <Globe size={13} />
            <span>{lang === 'en' ? 'हिंदी' : 'EN'}</span>
          </button>

          <button onClick={onBookClick} className="btn-gold desktop-cta-btn header-book-btn">
            {content.nav.bookBtn}
          </button>

          <button
            className="header-control mobile-hamburger-btn"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-nav-drawer">
          {navItems.map((item) => (
            <a
              key={item.id}
              className={activeItem === item.id ? 'active' : ''}
              href={item.href}
              onClick={() => {
                setActiveItem(item.id);
                setMobileMenuOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
          <button onClick={() => { setMobileMenuOpen(false); onBookClick(); }} className="btn-gold">
            {content.nav.bookBtn}
          </button>
        </div>
      )}
    </nav>
  );
}
