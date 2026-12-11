import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const SLIDES = [
  {
    src: '/videos/trinetra-video-1.mp4',
    tagEn: 'SACRED TRADITIONS • TRINETRA',
    tagHi: 'पावन परंपरा • त्रिनेत्र',
    titleEn: 'Vedic Rituals & Authentic Guidance',
    titleHi: 'वैदिक अनुष्ठान और प्रामाणिक मार्गदर्शन',
    footerEn: 'Personalized Kundli analysis, puja guidance, and practical remedies tailored to your life path.',
    footerHi: 'अपनी जीवन दिशा के अनुसार व्यक्तिगत कुंडली विश्लेषण, पूजा मार्गदर्शन और सरल उपाय जानें।',
  },
  {
    src: '/videos/trinetra-video-2.mp4',
    tagEn: 'KUNDLI & HOROSCOPE CLARITY',
    tagHi: 'कुंडली और जीवन स्पष्टता',
    titleEn: 'Align Your Career, Relationships & Peace',
    titleHi: 'करियर, संबंध और मानसिक शांति का संतुलन',
    footerEn: 'Time-tested Parashari and Lal Kitab insights for pivotal life decisions with confidence.',
    footerHi: 'जीवन के महत्वपूर्ण निर्णयों में आत्मविश्वास के लिए पाराशरी व लाल किताब आधारित सटीक मार्गदर्शन।',
  },
  {
    src: '/videos/trinetra-video-3.mp4',
    tagEn: 'HAVAN & DOSHA SHANTI',
    tagHi: 'हवन और दोष शांति',
    titleEn: 'Online & In-Person Puja Across India',
    titleHi: 'पूरे भारत में ऑनलाइन और ऑफलाइन पूजा सेवा',
    footerEn: 'Book Shuddhi Havan, Grah Shanti, or Kaal Sarp Puja with transparent ritual confirmation.',
    footerHi: 'बुकिंग से पहले स्पष्ट विधि और तिथि पुष्टि के साथ शुद्धि हवन, ग्रह शांति व दोष निवारण बुक करें।',
  },
  {
    src: '/videos/trinetra-video-4.mp4',
    tagEn: 'RELATIONSHIP & MARRIAGE YOGA',
    tagHi: 'विवाह और संबंध योग',
    titleEn: 'Harmony in Love & Marriage Timing',
    titleHi: 'प्रेम और विवाह के शुभ समय का मार्गदर्शन',
    footerEn: 'Detailed Kundli Milan, Manglik analysis, and calm remedial support for couples and families.',
    footerHi: 'विस्तृत कुंडली मिलान, मांगलिक विश्लेषण और परिवारिक सामंजस्य के लिए सरल वैदिक समाधान।',
  },
  {
    src: '/videos/trinetra-video-5.mp4',
    tagEn: 'PRIVATE 1-ON-1 CONSULTATION',
    tagHi: 'निजी एक-से-एक परामर्श',
    titleEn: 'Confidential Spiritual & Astrological Support',
    titleHi: '100% गोपनीय आध्यात्मिक व ज्योतिष परामर्श',
    footerEn: 'Discover all consultations, Vedic remedies, and spiritual services curated for lasting clarity.',
    footerHi: 'स्थायी स्पष्टता के लिए तैयार हमारी सभी परामर्श और वैदिक सेवाओं को देखें।',
  },
];

export default function VideoShowcase({ lang = 'en' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRefs = useRef([]);
  const touchStartX = useRef(null);
  const isHindi = lang === 'hi';

  const totalSlides = SLIDES.length;

  const goToSlide = (nextIndex) => {
    setActiveIndex((nextIndex + totalSlides) % totalSlides);
  };

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      video.muted = true;
      if (index === activeIndex) {
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      } else {
        video.pause();
      }
    });
  }, [activeIndex]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      goToSlide(delta > 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  const handleExploreServices = (event) => {
    event.preventDefault();
    window.location.hash = '#/services';
  };

  const activeSlide = SLIDES[activeIndex];

  return (
    <section
      id="trinetra-videos"
      className="video-showcase-section"
      aria-label={isHindi ? 'त्रिनेत्र वीडियो झलकियाँ' : 'Trinetra video showcase'}
    >
      <div
        className="video-showcase-frame"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="video-showcase-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {SLIDES.map((slide, index) => (
            <div className="video-showcase-slide" key={slide.src}>
              <video
                ref={(el) => {
                  videoRefs.current[index] = el;
                }}
                className="video-showcase-media"
                src={slide.src}
                muted
                playsInline
                autoPlay={index === 0}
                preload={index === activeIndex ? 'auto' : 'none'}
                onEnded={() => goToSlide(index + 1)}
              />
            </div>
          ))}
        </div>

        <div className="video-showcase-scrim" aria-hidden="true" />

        <div className="video-showcase-overlay">
          <div className="container video-showcase-overlay-inner">
            <div className="video-showcase-copy">
              <span className="video-showcase-kicker">
                {isHindi ? activeSlide.tagHi : activeSlide.tagEn}
              </span>
              <h2 className="font-serif video-showcase-heading">
                {isHindi ? activeSlide.titleHi : activeSlide.titleEn}
              </h2>
              <p className="video-showcase-footer-text">
                {isHindi ? activeSlide.footerHi : activeSlide.footerEn}
              </p>
            </div>

            <div className="video-showcase-actions">
              <a
                href="#/services"
                onClick={handleExploreServices}
                className="video-showcase-cta"
              >
                <span>{isHindi ? 'हमारी सेवाएं देखें' : 'Explore Our Services'}</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="video-showcase-dots" role="tablist" aria-label={isHindi ? 'वीडियो स्लाइड्स' : 'Video slides'}>
          {SLIDES.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`${isHindi ? 'स्लाइड' : 'Slide'} ${index + 1}`}
              className={`video-showcase-dot${index === activeIndex ? ' is-active' : ''}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
