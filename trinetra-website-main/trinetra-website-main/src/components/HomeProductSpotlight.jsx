import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function HomeProductSpotlight({ lang = 'en' }) {
  const isHindi = lang === 'hi';

  const handleOpenProduct = (event) => {
    event.preventDefault();
    window.location.hash = '#/raksha-sutra';
  };

  return (
    <section className="home-product-spotlight" aria-label={isHindi ? 'महाकालेश्वर रक्षा सूत्र' : 'Mahakaleshwar Raksha Sutra'}>
      <div className="container">
        <a
          href="#/raksha-sutra"
          onClick={handleOpenProduct}
          className="glass-card home-product-card"
        >
          <div className="home-product-thumb">
            <img
              src="/images/raksha-sutra-1piece.jpg"
              alt="Mahakaleshwar Raksha Sutra protection thread"
              loading="lazy"
            />
          </div>

          <div className="home-product-copy">
            <span className="home-product-kicker">
              {isHindi ? 'पवित्र सुरक्षा सूत्र • महाकालेश्वर मंदिर' : 'SACRED PROTECTION • STARTING ₹301'}
            </span>
            <h2 className="font-serif">
              {isHindi ? 'महाकालेश्वर रक्षा सूत्र™ प्राप्त करें' : 'Grab Mahakaleshwar Raksha Sutra™'}
            </h2>
            <p>
              {isHindi
                ? 'महाकालेश्वर मंदिर में अभिमंत्रित — हर ग्राहक को दिव्य अभिमंत्रण के समय की वीडियो WhatsApp पर भेजी जाएगी।'
                : 'Consecrated at Mahakaleshwar Mandir — every customer is sent a video of the divine consecration ceremony on WhatsApp.'}
            </p>
          </div>

          <span className="btn-gold home-product-cta">
            <span>{isHindi ? 'रक्षा सूत्र देखें' : 'Grab Raksha Sutra'}</span>
            <ArrowRight size={15} />
          </span>
        </a>
      </div>
    </section>
  );
}
