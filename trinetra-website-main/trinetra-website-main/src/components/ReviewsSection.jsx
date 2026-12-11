import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Globe2, MessageSquareQuote, Star, X } from 'lucide-react';

const REVIEWS_DATA = [
  {
    id: 'review-1',
    image: '/images/reviews/review-1.jpg',
    labelEn: 'Modern & Unique',
    labelHi: 'आधुनिक दृष्टिकोण',
    captionEn: '“Explained positively without fear, simple remedies.”',
    captionHi: '“बिना डराए सकारात्मक ढंग व सरल उपाय।”',
    regionEn: 'India',
    regionHi: 'भारत',
  },
  {
    id: 'review-2',
    image: '/images/reviews/review-2.jpg',
    labelEn: 'Vedic Precision',
    labelHi: 'सटीक विश्लेषण',
    captionEn: '“Accurate chart reading & practical guidance.”',
    captionHi: '“करियर व जीवन हेतु सटीक मार्गदर्शन।”',
    regionEn: 'Global Client',
    regionHi: 'ग्लोबल क्लाइंट',
  },
  {
    id: 'review-3',
    image: '/images/reviews/review-3.jpg',
    labelEn: 'Clear Explanation',
    labelHi: 'स्पष्ट व्याख्या',
    captionEn: '“Very much pleased with your explanation.”',
    captionHi: '“आपके समझाने के तरीके से बहुत संतुष्ट हूँ।”',
    regionEn: 'Verified Client',
    regionHi: 'सत्यापित ग्राहक',
  },
  {
    id: 'review-4',
    image: '/images/reviews/review-4.jpg',
    labelEn: 'Positive Shift',
    labelHi: 'सकारात्मक ऊर्जा',
    captionEn: '“Remedies brought calm confidence in days.”',
    captionHi: '“कुछ ही दिनों में मन शांत व सकारात्मक हुआ।”',
    regionEn: 'Verified Client',
    regionHi: 'सत्यापित ग्राहक',
  },
  {
    id: 'review-5',
    image: '/images/reviews/review-5.jpg',
    labelEn: 'Deep Insight',
    labelHi: 'गहन ज्ञान',
    captionEn: '“Impressed by depth of knowledge & insights.”',
    captionHi: '“ज्योतिष के गहन ज्ञान से अत्यंत प्रभावित।”',
    regionEn: 'Global Client',
    regionHi: 'ग्लोबल क्लाइंट',
  },
  {
    id: 'review-6',
    image: '/images/reviews/review-6.jpg',
    labelEn: 'Five-Star Care',
    labelHi: 'फाइव-स्टार अनुभव',
    captionEn: '“Thoughtful, patient & deeply accurate predictions.”',
    captionHi: '“धैर्य और गहराई से की गई सटीक भविष्यवाणी।”',
    regionEn: 'Global Client',
    regionHi: 'ग्लोबल क्लाइंट',
  },
];

// Balanced 6-card fan arc positioning (spread index 0..5)
const FAN_POSITIONS = [
  { offset: -2.5, arc: 2, rot: -15, baseZ: 1 },
  { offset: -1.5, arc: 0.9, rot: -9, baseZ: 2 },
  { offset: -0.5, arc: 0.1, rot: -3, baseZ: 3 },
  { offset: 0.5, arc: 0.1, rot: 3, baseZ: 4 },
  { offset: 1.5, arc: 0.9, rot: 9, baseZ: 3 },
  { offset: 2.5, arc: 2, rot: 15, baseZ: 2 },
];

export default function ReviewsSection({ lang = 'en' }) {
  const isHindi = lang === 'hi';
  const [frontIndex, setFrontIndex] = useState(2);
  const [activeIndex, setActiveIndex] = useState(null);
  const touchStartX = useRef(null);

  const isOpen = activeIndex !== null;

  const openViewer = (index) => {
    setFrontIndex(index);
    setActiveIndex(index);
  };

  const closeViewer = () => {
    setActiveIndex(null);
  };

  const goPrevPopup = () => {
    setActiveIndex((prev) => {
      const next = prev === null ? 0 : (prev - 1 + REVIEWS_DATA.length) % REVIEWS_DATA.length;
      setFrontIndex(next);
      return next;
    });
  };

  const goNextPopup = () => {
    setActiveIndex((prev) => {
      const next = prev === null ? 0 : (prev + 1) % REVIEWS_DATA.length;
      setFrontIndex(next);
      return next;
    });
  };

  const cycleDeckPrev = () => {
    setFrontIndex((prev) => (prev - 1 + REVIEWS_DATA.length) % REVIEWS_DATA.length);
  };

  const cycleDeckNext = () => {
    setFrontIndex((prev) => (prev + 1) % REVIEWS_DATA.length);
  };

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeViewer();
      if (event.key === 'ArrowLeft') goPrevPopup();
      if (event.key === 'ArrowRight') goNextPopup();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = touchStartX.current - endX;
    if (deltaX > 36) goNextPopup();
    if (deltaX < -36) goPrevPopup();
    touchStartX.current = null;
  };

  const activeReview = isOpen ? REVIEWS_DATA[activeIndex] : null;
  const frontReview = REVIEWS_DATA[frontIndex];

  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <div className="section-header reviews-header">
          <span className="badge-editorial">
            <Globe2 size={12} style={{ marginRight: 6, verticalAlign: '-1px' }} />
            {isHindi ? 'सत्यापित अनुभव • विश्व भर से' : 'VERIFIED STORIES • WORLDWIDE'}
          </span>
          <h2 className="font-serif">
            {isHindi ? 'Happy Customers Globally — विश्व भर में संतुष्ट ग्राहक' : 'Happy Customers Globally'}
          </h2>
          <p>
            {isHindi
              ? 'ग्राहकों की निजता हेतु नंबर व अन्य विवरण ब्लर किए गए हैं। पढ़ने के लिए किसी भी कार्ड पर क्लिक करें।'
              : 'Real WhatsApp feedback from consultations across India & abroad. Personal numbers & details are blurred for privacy — tap any card to open.'}
          </p>
        </div>

        {/* Fanned Playing-Card Deck */}
        <div className="reviews-fan-stage">
          <div className="reviews-fan-deck" role="list" aria-label={isHindi ? 'ग्राहक रिव्यू कार्ड्स' : 'Client review cards'}>
            {REVIEWS_DATA.map((item, idx) => {
              const fan = FAN_POSITIONS[idx];
              const isFront = idx === frontIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="listitem"
                  className={`review-fan-card ${isFront ? 'is-front' : ''}`}
                  style={{
                    '--fan-offset': fan.offset,
                    '--fan-arc': fan.arc,
                    '--fan-rot': `${fan.rot}deg`,
                    zIndex: isFront ? 12 : fan.baseZ,
                  }}
                  onMouseEnter={() => setFrontIndex(idx)}
                  onClick={() => openViewer(idx)}
                  aria-label={isHindi ? `${item.labelHi} रिव्यू खोलें` : `Open review: ${item.labelEn}`}
                >
                  <div className="review-fan-inner">
                    <div className="review-fan-screen">
                      <img src={item.image} alt={isHindi ? item.labelHi : item.labelEn} loading="lazy" />
                      <span className="review-fan-tap">
                        <MessageSquareQuote size={11} />
                        {isHindi ? 'पढ़ें' : 'Read'}
                      </span>
                    </div>
                    <div className="review-fan-footer">
                      <div className="review-fan-stars" aria-hidden="true">
                        {[0, 1, 2, 3, 4].map((star) => (
                          <Star key={star} size={10} fill="currentColor" />
                        ))}
                      </div>
                      <strong className="review-fan-title">
                        {isHindi ? item.labelHi : item.labelEn}
                      </strong>
                      <p className="review-fan-quote">
                        {isHindi ? item.captionHi : item.captionEn}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="reviews-fan-controls">
            <button
              type="button"
              className="review-deck-arrow"
              onClick={cycleDeckPrev}
              aria-label={isHindi ? 'पिछला कार्ड' : 'Previous card'}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="review-deck-pill"
              onClick={() => openViewer(frontIndex)}
            >
              <span>{frontIndex + 1} / {REVIEWS_DATA.length}</span>
              <strong>{isHindi ? frontReview.labelHi : frontReview.labelEn}</strong>
              <small>{isHindi ? 'खोलें →' : 'Open →'}</small>
            </button>
            <button
              type="button"
              className="review-deck-arrow"
              onClick={cycleDeckNext}
              aria-label={isHindi ? 'अगला कार्ड' : 'Next card'}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Compact Non-Fullscreen Sliding Popup */}
      {isOpen && activeReview && (
        <div
          className="review-popup-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={isHindi ? 'ग्राहक रिव्यू व्यूअर' : 'Client review viewer'}
          onClick={closeViewer}
        >
          <div
            className="review-popup-card"
            onClick={(event) => event.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="review-popup-topbar">
              <div className="review-popup-title-wrap">
                <span className="review-popup-count">
                  {activeIndex + 1} / {REVIEWS_DATA.length}
                </span>
                <strong className="font-serif">
                  {isHindi ? activeReview.labelHi : activeReview.labelEn}
                </strong>
              </div>
              <button
                type="button"
                className="review-popup-close"
                onClick={closeViewer}
                aria-label={isHindi ? 'बंद करें' : 'Close review popup'}
              >
                <X size={16} />
              </button>
            </div>

            <div className="review-slider-viewport">
              <button
                type="button"
                className="review-slider-arrow is-prev"
                onClick={goPrevPopup}
                aria-label={isHindi ? 'पिछला रिव्यू' : 'Previous review'}
              >
                <ChevronLeft size={16} />
              </button>

              <div
                className="review-slider-track"
                style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
              >
                {REVIEWS_DATA.map((item) => (
                  <div className="review-slider-slide" key={item.id}>
                    <img
                      src={item.image}
                      alt={isHindi ? item.labelHi : item.labelEn}
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="review-slider-arrow is-next"
                onClick={goNextPopup}
                aria-label={isHindi ? 'अगला रिव्यू' : 'Next review'}
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="review-popup-footer">
              <div className="review-popup-dots" role="tablist" aria-label="Review slides">
                {REVIEWS_DATA.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    className={`review-popup-dot ${idx === activeIndex ? 'is-active' : ''}`}
                    onClick={() => {
                      setActiveIndex(idx);
                      setFrontIndex(idx);
                    }}
                    aria-label={`Review ${idx + 1}`}
                  />
                ))}
              </div>
              <span className="review-popup-privacy">
                {isHindi ? 'व्यक्तिगत विवरण गोपनीय रखे गए हैं' : 'Personal numbers blurred for privacy'}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
