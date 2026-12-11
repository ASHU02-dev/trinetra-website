import React, { useLayoutEffect, useRef } from 'react';
import { Compass, ArrowRight } from 'lucide-react';

export default function Hero({ content, onBookClick }) {
  const heroRef = useRef(null);
  const highlightRef = useRef(null);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    const highlight = highlightRef.current;
    const textNode = highlight?.firstChild;
    const title = highlight?.textContent || '';
    const astrologyStart = title.toLowerCase().lastIndexOf('astrology');
    if (!hero || !textNode || textNode.nodeType !== 3 || astrologyStart < 0) return;

    const updateFadePositions = () => {
      const heroLeft = hero.getBoundingClientRect().left;
      const setLetterPosition = (name, offset) => {
        const range = document.createRange();
        range.setStart(textNode, astrologyStart + offset);
        range.setEnd(textNode, astrologyStart + offset + 1);
        const rect = range.getBoundingClientRect();
        hero.style.setProperty(`--hero-${name}-x`, `${rect.left - heroLeft}px`);
      };

      setLetterPosition('y', 8);
    };

    updateFadePositions();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updateFadePositions);
    observer?.observe(hero);
    observer?.observe(highlight);
    window.addEventListener('resize', updateFadePositions);
    document.fonts?.ready.then(updateFadePositions);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateFadePositions);
    };
  }, [content.hero.titleHighlight]);

  return (
    <header className="hero-section" id="hero-section" ref={heroRef}>
      <div className="hero-artwork" aria-hidden="true" />

      <div className="hero-top-invocation">
        <div className="hero-devi-corner" aria-label="Maa Nanda Devi and Maa Dhari Devi reverence">
          <span>जय माँ नन्दा देवी • जय माँ धारी देवी</span>
          <small>Maa Nanda Devi &amp; Maa Dhari Devi</small>
        </div>

        <div className="hero-mantra-title" aria-label="Durga Saptashati Mantra">
          <span className="hero-shree-symbol" aria-hidden="true">॥ श्री ॥</span>
          <h2 className="hero-mantra-text">
            सर्वबाधाविनिर्मुक्तो धनधान्यसुतान्वितः ।
            <br />
            मनुष्यो मत्प्रसादेन भविष्यति न संशयः ॥
          </h2>
          <span className="hero-mantra-source">— श्री दुर्गा सप्तशती</span>
        </div>
      </div>

      <div className="hero-main-row">
        <div className="hero-content">
          <span className="hero-kicker">{content.hero.badge}</span>

          <h1 className="hero-headline font-serif">
            {content.hero.titleStart}{' '}
            <span className="hero-headline-highlight" ref={highlightRef}>{content.hero.titleHighlight}</span>
          </h1>

          <p className="hero-subtitle">{content.hero.subtitle}</p>

          <div className="hero-actions">
            <button onClick={onBookClick} className="btn-gold">
              <span>{content.hero.ctaPrimary}</span>
              <ArrowRight size={16} />
            </button>
            <a href="#/kundli" className="btn-obsidian">
              <Compass size={16} color="var(--accent-secondary)" />
              <span>{content.hero.ctaSecondary}</span>
            </a>
          </div>
        </div>

        <div className="hero-mobile-temple" aria-hidden="true">
          <img
            src="/images/hero-temple-no-horizon-line.png"
            alt=""
            className="hero-mobile-temple-img"
          />
        </div>
      </div>
    </header>
  );
}
