import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VideoShowcase from './components/VideoShowcase';
import HomeProductSpotlight from './components/HomeProductSpotlight';
import PujaAvailability from './components/PujaAvailability';
import ServiceConsultationPlans from './components/ServiceConsultationPlans';
import RakshaSutraProduct from './components/RakshaSutraProduct';
import VedicKundli from './components/VedicKundli';
import KundliMilan from './components/KundliMilan';
import HoroscopeSection from './components/HoroscopeSection';
import AstrologerProfile from './components/AstrologerProfile';
import ReviewsSection from './components/ReviewsSection';
import PricingPlans from './components/PricingPlans';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import MobileBottomBar from './components/MobileBottomBar';
import BookingModal from './components/BookingModal';

import { CONTENT } from './data/languages';
import { CURRENCIES, PLANS_DATA } from './data/currencies';

const resolveRoute = () => {
  const route = window.location.hash.replace(/^#\/?/, '') || 'home';
  if (route === 'puja-havan' || route === 'raksha-sutra') return 'services';
  if (route === 'pricing') return 'consultation';
  return ['home', 'services', 'kundli', 'milan', 'rashifal', 'consultation'].includes(route) ? route : 'home';
};

export default function App() {
  const [lang, setLang] = useState('en');
  const [currency, setCurrency] = useState(CURRENCIES.INR);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(PLANS_DATA[1]);
  const [selectedService, setSelectedService] = useState(null);
  const [page, setPage] = useState(resolveRoute);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'brand');
  }, []);

  useEffect(() => {
    const syncPage = () => {
      const rawRoute = window.location.hash.replace(/^#\/?/, '') || 'home';
      setPage(resolveRoute());
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (rawRoute === 'puja-havan' || rawRoute === 'raksha-sutra') {
        window.setTimeout(() => document.getElementById(rawRoute)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      }
    };
    window.addEventListener('hashchange', syncPage);
    return () => window.removeEventListener('hashchange', syncPage);
  }, []);

  const content = CONTENT[lang] || CONTENT.en;

  const handleOpenBooking = (plan = null, service = null) => {
    if (plan) setSelectedPlan(plan);
    if (service) setSelectedService(service);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  return (
    <div className="app-root">
      {/* Compact, scroll-aware site header */}
      <Navbar
        lang={lang}
        setLang={setLang}
        currency={currency}
        setCurrency={setCurrency}
        content={content}
        onBookClick={() => handleOpenBooking(PLANS_DATA[1])}
      />

      {page === 'home' && <>
        <Hero content={content} onBookClick={() => handleOpenBooking(PLANS_DATA[1])} />
        <VideoShowcase lang={lang} />
        <HomeProductSpotlight lang={lang} />
        <ReviewsSection lang={lang} />
        <AstrologerProfile lang={lang} onBookClick={() => handleOpenBooking(PLANS_DATA[1])} />
        <section className="tools-directory"><div className="container"><span className="badge-editorial">{lang === 'hi' ? 'निःशुल्क वैदिक टूल्स' : 'FREE VEDIC TOOLS'}</span><h2 className="font-serif">{lang === 'hi' ? 'अपना फ्री टूल चुनें' : 'Choose a free tool'}</h2><div className="tools-directory-grid">
          <a className="tool-directory-card featured" href="#/kundli"><strong>{content.nav.kundli}</strong><span>{lang === 'hi' ? 'जन्म कुंडली और ग्रह स्थिति विवरण' : 'Birth chart and planetary details'}</span><b>{lang === 'hi' ? 'कुंडली खोलें →' : 'Open Kundli →'}</b></a>
          <a className="tool-directory-card featured" href="#/milan"><strong>{lang === 'hi' ? 'फ्री कुंडली मिलान' : 'Free Kundli Milan'}</strong><span>{lang === 'hi' ? 'विवाह संगतता और गुण मिलान' : 'Compatibility and guna matching'}</span><b>{lang === 'hi' ? 'मिलान खोलें →' : 'Open Milan →'}</b></a>
          <a className="tool-directory-card" href="#/rashifal"><strong>{lang === 'hi' ? 'आज का राशिफल' : 'Aaj ka Rashifal'}</strong><span>{lang === 'hi' ? 'सभी 12 राशियों का दैनिक मार्गदर्शन' : 'Daily guidance for all 12 signs'}</span><b>{lang === 'hi' ? 'आज का राशिफल पढ़ें →' : 'Read today’s forecast →'}</b></a>
        </div></div></section>
      </>}

      {page === 'services' && <>
        <ServiceConsultationPlans
          lang={lang}
          currency={currency}
          content={content}
          onSelectPlan={(plan) => handleOpenBooking(plan)}
        />
        <RakshaSutraProduct lang={lang} currency={currency} />
        <PujaAvailability lang={lang} />
        <section className="roots-note"><div className="container"><p><strong>Pandit Ashutosh Chamoli</strong> · {lang === 'hi' ? 'उत्तराखंड की परंपरा और माँ धारी देवी से प्रेरित। यह केवल आध्यात्मिक संदर्भ है; किसी मंदिर या संस्थान से आधिकारिक संबद्धता का दावा नहीं।' : 'Inspired by Uttarakhand traditions and Maa Dhari Devi. This is a spiritual reference only; no official temple or institute affiliation is claimed.'}</p><a href="#/consultation">{lang === 'hi' ? 'परामर्श विवरण →' : 'Consultation details →'}</a></div></section>
      </>}

      {page === 'kundli' && <VedicKundli lang={lang} onBookWithKundli={() => handleOpenBooking(PLANS_DATA[1])} />}
      {page === 'milan' && <KundliMilan lang={lang} onBookMilan={() => handleOpenBooking(PLANS_DATA[2])} />}
      {page === 'rashifal' && <HoroscopeSection lang={lang} />}
      {page === 'consultation' && <>
        <PricingPlans lang={lang} currency={currency} setCurrency={setCurrency} onSelectPlan={(plan) => handleOpenBooking(plan)} />
        <FAQ content={content} lang={lang} />
      </>}

      {/* Global Footer */}
      <Footer
        lang={lang}
        content={content}
        onBookClick={() => handleOpenBooking(PLANS_DATA[1])}
      />

      {/* Sticky Mobile Conversion Bar & Floating WhatsApp */}
      <MobileBottomBar
        lang={lang}
        onBookClick={() => handleOpenBooking(PLANS_DATA[1])}
      />

      {/* 2-Step Interactive Booking Drawer */}
      {isBookingOpen && (
        <BookingModal
          isOpen={isBookingOpen}
          onClose={handleCloseBooking}
          initialPlan={selectedPlan}
          initialService={selectedService}
          currency={currency}
          lang={lang}
        />
      )}
    </div>
  );
}
