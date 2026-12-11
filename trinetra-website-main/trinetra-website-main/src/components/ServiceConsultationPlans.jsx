import React from 'react';
import {
  ArrowRight,
  Check,
  FileText,
  Gem,
  Grid2x2,
  MessageCircle,
  MessageSquare,
  Phone,
  Sparkles,
} from 'lucide-react';
import { SERVICE_PLANS_DATA } from '../data/currencies';

const HIGHLIGHTS = [
  {
    icon: Grid2x2,
    en: 'Kundali Analysis',
    hi: 'कुंडली विश्लेषण',
  },
  {
    icon: Sparkles,
    en: 'Remedies & Guidance',
    hi: 'उपाय और मार्गदर्शन',
  },
  {
    icon: Gem,
    en: 'Gemstone Suggestions',
    hi: 'रत्न सुझाव',
  },
  {
    icon: FileText,
    en: 'Detailed PDF Report',
    hi: 'विस्तृत रिपोर्ट',
  },
];

export default function ServiceConsultationPlans({ lang = 'en', currency, content, onSelectPlan }) {
  const isHindi = lang === 'hi';
  const basicPlans = SERVICE_PLANS_DATA.filter((plan) => plan.tier === 'basic');
  const premiumPlans = SERVICE_PLANS_DATA.filter((plan) => plan.tier === 'premium');
  const topicItems = content?.services?.items || [];

  const formatPrice = (plan) => {
    if (!currency || currency.code === 'INR') {
      return `₹${plan.baseInr.toLocaleString('en-IN')}`;
    }
    const approx = Math.round(plan.baseInr * currency.rate);
    return `${currency.symbol}${approx}`;
  };

  return (
    <section id="service-plans" className="service-plans-section">
      <div className="container">
        <div className="section-header">
          <span className="badge-editorial">
            {isHindi ? 'ज्योतिष • मार्गदर्शन • समाधान' : 'ASTROLOGY • GUIDANCE • SOLUTIONS'}
          </span>
          <h2 className="font-serif">
            {isHindi ? 'परामर्श योजनाएं (Consultation Plans)' : 'Consultation Plans'}
          </h2>
          <p>
            {isHindi
              ? 'अंग्रेज़ी और हिंदी में परामर्श उपलब्ध • चैट व कॉल दोनों विकल्प'
              : 'English & Hindi Consultation Available • अंग्रेज़ी और हिंदी में परामर्श उपलब्ध'}
          </p>
          {topicItems.length > 0 && (
            <div className="service-plans-topics" aria-label={isHindi ? 'परामर्श विषय' : 'Consultation topics'}>
              {topicItems.map((item) => (
                <span key={item.id} className="service-plan-topic-chip">
                  {item.title}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="service-plans-columns">
          {/* Basic Plan Column */}
          <div className="glass-card service-plan-group">
            <div className="service-plan-group-head">
              <span className="service-plan-group-kicker">
                {isHindi ? 'त्वरित उत्तर | सरल | प्रभावी' : 'QUICK ANSWERS | SIMPLE | EFFECTIVE'}
              </span>
              <h3 className="font-serif">{isHindi ? 'बेसिक प्लान (Basic Plan)' : 'Basic Plan'}</h3>
            </div>

            <div className="service-plan-cards-stack">
              {basicPlans.map((plan, idx) => (
                <article className="service-plan-card" key={plan.id}>
                  <div className="service-plan-card-top">
                    <div className="service-plan-icon-badge" aria-hidden="true">
                      {idx === 0 ? <MessageCircle size={18} /> : <MessageSquare size={18} />}
                    </div>
                    <div className="service-plan-title-wrap">
                      <div className="service-plan-title-row">
                        <h4 className="font-serif">{isHindi ? plan.title.hi : plan.title.en}</h4>
                        <span className="service-plan-pill">{isHindi ? plan.badge.hi : plan.badge.en}</span>
                      </div>
                      <div className="service-plan-price-row">
                        <strong className="service-plan-price">{formatPrice(plan)}</strong>
                        <span className="service-plan-mode">
                          ({isHindi ? 'केवल चैट' : 'Chat Only'})
                        </span>
                      </div>
                    </div>
                  </div>

                  <ul className="service-plan-features">
                    {(isHindi ? plan.features.hi : plan.features.en).map((feature) => (
                      <li key={feature}>
                        <Check size={14} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className="btn-obsidian service-plan-btn"
                    onClick={() => onSelectPlan(plan)}
                  >
                    <span>{isHindi ? plan.cta.hi : plan.cta.en}</span>
                    <ArrowRight size={15} />
                  </button>
                </article>
              ))}
            </div>
          </div>

          {/* Premium Plan Column */}
          <div className="glass-card service-plan-group service-plan-group-premium">
            <div className="service-plan-group-head">
              <span className="service-plan-group-kicker">
                {isHindi ? 'विस्तृत | संपूर्ण | व्यक्तिगत' : 'DETAILED | COMPLETE | PERSONALIZED'}
              </span>
              <h3 className="font-serif">{isHindi ? 'प्रीमियम प्लान (Premium Plan)' : 'Premium Plan'}</h3>
            </div>

            <div className="service-plan-cards-stack">
              {premiumPlans.map((plan) => (
                <article
                  className={`service-plan-card${plan.popular ? ' is-featured' : ''}`}
                  key={plan.id}
                >
                  <div className="service-plan-premium-header">
                    <div className="service-plan-price-pill">
                      {formatPrice(plan)}
                    </div>
                    <div className="service-plan-premium-meta">
                      <h4>{isHindi ? plan.title.hi : plan.title.en}</h4>
                      <span>{isHindi ? plan.badge.hi : plan.badge.en}</span>
                    </div>
                    {plan.id === 'premium-2100' && (
                      <span className="service-plan-pdf-badge">
                        <FileText size={13} />
                        <span>PDF</span>
                      </span>
                    )}
                  </div>

                  <ul className="service-plan-features">
                    {(isHindi ? plan.features.hi : plan.features.en).map((feature) => (
                      <li key={feature}>
                        <Check size={14} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className={`${plan.popular ? 'btn-gold' : 'btn-obsidian'} service-plan-btn`}
                    onClick={() => onSelectPlan(plan)}
                  >
                    <span>{isHindi ? plan.cta.hi : plan.cta.en}</span>
                    <ArrowRight size={15} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 4 Highlights Strip */}
        <div className="service-plans-highlights">
          {HIGHLIGHTS.map(({ icon: Icon, en, hi }) => (
            <div className="service-plans-highlight-item" key={en}>
              <div className="service-plans-highlight-icon">
                <Icon size={18} />
              </div>
              <div>
                <strong>{isHindi ? hi : en}</strong>
                <small>{isHindi ? en : hi}</small>
              </div>
            </div>
          ))}
        </div>

        {/* Consultation Contact Strip */}
        <div className="glass-card service-plans-contact-bar">
          <div className="service-plans-contact-item">
            <div className="service-plans-contact-icon">
              <Phone size={18} />
            </div>
            <div>
              <small>{isHindi ? 'परामर्श नंबर' : 'Consultation No.'}</small>
              <a href="tel:+917590077820" className="service-plans-phone">
                75900 77820
              </a>
            </div>
          </div>

          <div className="service-plans-contact-divider" aria-hidden="true" />

          <div className="service-plans-contact-item">
            <div className="service-plans-contact-icon">
              <MessageCircle size={18} />
            </div>
            <div>
              <strong>{isHindi ? 'चैट / कॉल' : 'Chat / Call'}</strong>
              <small>
                {isHindi
                  ? 'चैट / कॉल – दोनों विकल्प उपलब्ध'
                  : 'Both Options Available • चैट / कॉल - दोनों विकल्प उपलब्ध'}
              </small>
            </div>
          </div>

          <a
            href={`https://wa.me/917590077820?text=${encodeURIComponent(
              'Namaste TRINETRA ji 🙏 I would like to book a Consultation Plan.'
            )}`}
            target="_blank"
            rel="noreferrer"
            className="btn-gold"
          >
            <MessageCircle size={16} />
            <span>{isHindi ? 'WhatsApp पर जुड़ें' : 'Connect on WhatsApp'}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
