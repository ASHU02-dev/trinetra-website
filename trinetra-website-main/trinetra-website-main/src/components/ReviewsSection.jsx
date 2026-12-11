import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Globe2, MessageSquareQuote, Star, X } from 'lucide-react';

const REVIEWS_DATA = [
  {
    id: 'review-1',
    image: '/images/reviews/review-1.jpg',
    labelEn: 'Modern Concept & Simple Remedies',
    labelHi: 'आधुनिक दृष्टिकोण व सरल उपाय',
    captionEn: '“Explained positively without fear, with simple practical remedies.”',
    captionHi: '“बिना डराए सकारात्मक ढंग से समझाया और बेहद सरल उपाय बताए।”',
    regionEn: 'Consultation • India',
    regionHi: 'परामर्श • भारत',
  },
  {
    id: 'review-2',
    image: '/images/reviews/review-2.jpg',
    labelEn: 'Authentic Vedic Principles',
    labelHi: 'प्रामाणिक वैदिक सिद्धांत',
    captionEn: '“Accurate chart reading & practical guidance for career and personal life.”',
    captionHi: '“करियर और निजी जीवन के लिए सटीक कुंडली विश्लेषण व व्यावहारिक मार्गदर्शन।”',
    regionEn: 'Global Client',
    regionHi: 'ग्लोबल क्लाइंट',
  },
  {
    id: 'review-3',
    image: '/images/reviews/review-3.jpg',
    labelEn: 'Clear Explanation',
    labelHi: 'स्पष्ट व्याख्या',
    captionEn: '“Thank you so much Guru ji — very much pleased with your explanation.”',
    captionHi: '“धन्यवाद गुरु जी — आपके समझाने के तरीके से बहुत संतुष्ट हूँ।”',
    regionEn: 'Verified Client',
    regionHi: 'सत्यापित ग्राहक',
  },
  {
    id: 'review-4',
    image: '/images/reviews/review-4.jpg',
    labelEn: 'Clarity & Positivity',
    labelHi: 'स्पष्टता व सकारात्मक ऊर्जा',
    captionEn: '“Practical remedies brought calm confidence & positive mindset in days.”',
    captionHi: '“सरल उपायों से कुछ ही दिनों में मन शांत और सकारात्मक ऊर्जा से भर गया।”',
    regionEn: 'Verified Client',
    regionHi: 'सत्यापित ग्राहक',
  },
  {
    id: 'review-5',
    image: '/images/reviews/review-5.jpg',
    labelEn: 'Depth of Knowledge',
    labelHi: 'गहन ज्योतिष ज्ञान',
    captionEn: '“Impressed by depth of knowledge in astrology and enlightening insights.”',
    captionHi: '“ज्योतिष के गहन ज्ञान और सटीक विश्लेषण से अत्यंत प्रभावित।”',
    regionEn: 'Global Client',
    regionHi: 'ग्लोबल क्लाइंट',
  },
  {
    id: 'review-6',
    image: '/images/reviews/review-6.jpg',
    labelEn: 'Five-Star Guidance',
    labelHi: 'फाइव-स्टार मार्गदर्शन',
    captionEn: '“Thoughtful, detailed predictions with patience and genuine concern.”',
    captionHi: '“धैर्य, विनम्रता और गहराई से की गई सटीक भविष्यवाणी व मार्गदर्शन।”',
    regionEn: 'Global Client',
    regionHi: 'ग्लोबल क्लाइंट',
  },
];

export default function ReviewsSection({ lang = 'en' }) {
  const isHindi = lang === 'hi';
  const [activeIndex, setActiveIndex] = useState(null);
  const touchStartX = useRef(null);

  const isOpen = activeIndex !== null;

  const openViewer = (index) => {
    setActiveIndex(index);
  };

  const closeViewer = () => {
    setActiveIndex(null);
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + REVIEWS_DATA.length) % REVIEWS_DATA.length));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % REVIEWS_DATA.length));
  };

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeViewer();
      if (event.key === 'ArrowLeft') goPrev();
      if (event.key === 'ArrowRight') goNext();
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
    if (deltaX > 36) goNext();
    if (deltaX < -36) goPrev();
    touchStartX.current = null;
  };

  const activeReview = isOpen ? REVIEWS_DATA[activeIndex] : null;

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
              : 'Real WhatsApp feedback from consultations across India & abroad. Personal numbers & details are blurred for privacy — click any card to view.'}
          </p>
        </div>

        <div className="reviews-grid">
          {REVIEWS_DATA.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="review-shot-card glass-card"
              onClick={() => openViewer(idx)}
              aria-label={isHindi ? `${item.labelHi} रिव्यू खोलें` : `Open review: ${item.labelEn}`}
            >
              <div className="review-shot-thumb">
                <img
                  src={item.image}
                  alt={isHindi ? item.labelHi : item.labelEn}
                  loading="lazy"
                />
                <span className="review-shot-pill">
                  <MessageSquareQuote size={12} />
                  {isHindi ? 'रिव्यू देखें' : 'Read Review'}
                </span>
              </div>
              <div className="review-shot-meta">
                <div className="review-shot-stars" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} size={12} fill="currentColor" />
                  ))}
                  <span>{isHindi ? item.regionHi : item.regionEn}</span>
                </div>
                <p className="review-shot-quote">{isHindi ? item.captionHi : item.captionEn}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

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
                onClick={goPrev}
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
                onClick={goNext}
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
                    onClick={() => setActiveIndex(idx)}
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
