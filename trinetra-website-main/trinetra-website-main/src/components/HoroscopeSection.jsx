import React, { useMemo, useState } from 'react';
import { Briefcase, Calendar, Coins, Compass, Heart, MessageCircle, Moon, Sparkles } from 'lucide-react';
import { getDailyPanchangAndRashifal } from '../data/rashifal';

export default function HoroscopeSection({ lang = 'en' }) {
  const isHindi = lang === 'hi';
  const { panchang, signs } = useMemo(() => getDailyPanchangAndRashifal(new Date()), []);
  const [selectedSignId, setSelectedSignId] = useState(signs[0].id);

  const selectedSign = signs.find((s) => s.id === selectedSignId) || signs[0];

  const handleWhatsAppHoroscope = () => {
    const name = isHindi ? selectedSign.nameHi : selectedSign.nameEn;
    const vibe = isHindi ? selectedSign.vibeHi : selectedSign.vibeEn;
    const transit = isHindi ? selectedSign.transitTagHi : selectedSign.transitTagEn;
    const text = `✨ TRINETRA DAILY RASHIFAL CONSULTATION ✨\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━━\n` +
      `📅 Date: ${panchang.dateEn} (${panchang.tithiEn})\n` +
      `${selectedSign.symbol} Rashi: ${name}\n` +
      `🪐 Gochar: ${transit}\n` +
      `🔮 Theme: ${vibe}\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━━\n` +
      `Pandit Ashutosh Chamoli ji, please provide a personalized transit reading and practical guidance.`;
    window.open(`https://wa.me/917590077820?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="horoscope" style={{ padding: '74px 20px 48px', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="badge-editorial">
            <Moon size={13} color="var(--accent-secondary)" />
            <span>{isHindi ? 'आज का पंचांग व राशिफल' : 'LIVE VEDIC PANCHANG & RASHIFAL'}</span>
          </span>
          <h2 className="font-serif">
            {isHindi ? 'आज का राशिफल' : 'Today’s Rashifal'}
          </h2>
          <p>
            {isHindi
              ? 'आज के वास्तविक लाहिरी अयनांश ग्रह गोचर (चन्द्र, सूर्य, गुरु व शनि) पर आधारित दैनिक मार्गदर्शन।'
              : 'Daily Vedic guidance calculated from today’s live Lahiri Sidereal Moon, Sun, Jupiter, and Saturn transits (Gochar).'}
          </p>
        </div>

        {/* Live Today's Vedic Panchang Strip */}
        <div className="glass-card rashifal-panchang-bar">
          <div className="rashifal-panchang-item">
            <Calendar size={15} />
            <div>
              <small>{isHindi ? 'तिथि व वार' : 'Date & Vara'}</small>
              <strong>{isHindi ? `${panchang.dateHi} • ${panchang.varaHi}` : `${panchang.dateEn} • ${panchang.varaEn}`}</strong>
            </div>
          </div>
          <div className="rashifal-panchang-item">
            <Sparkles size={15} />
            <div>
              <small>{isHindi ? 'तिथि (पंचांग)' : 'Tithi'}</small>
              <strong>{isHindi ? panchang.tithiHi : panchang.tithiEn}</strong>
            </div>
          </div>
          <div className="rashifal-panchang-item">
            <Compass size={15} />
            <div>
              <small>{isHindi ? 'नक्षत्र व चरण' : 'Nakshatra'}</small>
              <strong>{isHindi ? panchang.nakshatraHi : panchang.nakshatraEn}</strong>
            </div>
          </div>
          <div className="rashifal-panchang-item">
            <Moon size={15} />
            <div>
              <small>{isHindi ? 'आज की चन्द्र राशि' : 'Moon Transit Rashi'}</small>
              <strong>{isHindi ? panchang.moonSignHi : panchang.moonSignEn}</strong>
            </div>
          </div>
        </div>

        {/* 12 Signs Selector Pills */}
        <div className="horoscope-scrollbar rashifal-pills-row">
          {signs.map((sign) => {
            const isSelected = selectedSign.id === sign.id;
            return (
              <button
                key={sign.id}
                type="button"
                onClick={() => setSelectedSignId(sign.id)}
                className={`rashifal-sign-pill${isSelected ? ' is-active' : ''}`}
              >
                <span className="rashifal-sign-symbol">{sign.symbol}</span>
                <span>{isHindi ? sign.nameHi : sign.nameEn}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Sign Detailed Card */}
        <div className="glass-card rashifal-detail-card">
          <div className="rashifal-detail-header">
            <div className="rashifal-sign-identity">
              <div className="rashifal-sign-emblem">{selectedSign.symbol}</div>
              <div>
                <h3 className="font-serif text-gold-gradient">
                  {isHindi ? `${selectedSign.nameHi} (${selectedSign.sanskrit})` : `${selectedSign.nameEn} (${selectedSign.nameHi})`}
                </h3>
                <p className="rashifal-vibe">
                  {isHindi ? selectedSign.vibeHi : selectedSign.vibeEn}
                </p>
                <span className="rashifal-transit-chip">
                  {isHindi ? selectedSign.transitTagHi : selectedSign.transitTagEn}
                </span>
              </div>
            </div>

            {/* Quick Specs */}
            <div className="rashifal-specs-grid">
              <div className="rashifal-spec-box">
                <small>{isHindi ? 'स्वामी ग्रह' : 'Ruler'}</small>
                <strong>{isHindi ? selectedSign.rulerHi : selectedSign.rulerEn}</strong>
              </div>
              <div className="rashifal-spec-box">
                <small>{isHindi ? 'तत्व' : 'Element'}</small>
                <strong>{isHindi ? selectedSign.elementHi : selectedSign.elementEn}</strong>
              </div>
              <div className="rashifal-spec-box">
                <small>{isHindi ? 'शुभ रंग' : 'Lucky Color'}</small>
                <strong>{isHindi ? selectedSign.luckyColorHi : selectedSign.luckyColorEn}</strong>
              </div>
              <div className="rashifal-spec-box">
                <small>{isHindi ? 'शुभ अंक' : 'Lucky No.'}</small>
                <strong>{selectedSign.luckyNumber}</strong>
              </div>
            </div>
          </div>

          {/* Today's Prediction Text */}
          <div className="rashifal-prediction-block">
            <h4>{isHindi ? 'गोचर फल एवं वैदिक मार्गदर्शन' : 'Today’s Transit Alignment & Guidance'}</h4>
            <p>{isHindi ? selectedSign.predictionHi : selectedSign.predictionEn}</p>
          </div>

          {/* Simple Practical Remedy */}
          <div className="rashifal-remedy-box">
            <strong>{isHindi ? 'आज का सरल वैदिक उपाय:' : 'Today’s Simple Vedic Remedy:'}</strong>
            <span>{isHindi ? selectedSign.remedyHi : selectedSign.remedyEn}</span>
          </div>

          {/* Cosmic Score Meters */}
          <div className="rashifal-scores-grid">
            <div className="rashifal-score-card">
              <div className="rashifal-score-top">
                <span><Heart size={14} color="var(--accent-secondary)" /> {isHindi ? 'प्रेम व संबंध' : 'Love & Relations'}</span>
                <strong>{selectedSign.loveScore}%</strong>
              </div>
              <div className="rashifal-score-track">
                <div style={{ width: `${selectedSign.loveScore}%` }} />
              </div>
            </div>

            <div className="rashifal-score-card">
              <div className="rashifal-score-top">
                <span><Briefcase size={14} color="var(--accent-secondary)" /> {isHindi ? 'करियर व व्यवसाय' : 'Career Momentum'}</span>
                <strong>{selectedSign.careerScore}%</strong>
              </div>
              <div className="rashifal-score-track">
                <div style={{ width: `${selectedSign.careerScore}%` }} />
              </div>
            </div>

            <div className="rashifal-score-card">
              <div className="rashifal-score-top">
                <span><Coins size={14} color="var(--accent-secondary)" /> {isHindi ? 'आर्थिक स्थिरता' : 'Wealth & Finance'}</span>
                <strong>{selectedSign.wealthScore}%</strong>
              </div>
              <div className="rashifal-score-track">
                <div style={{ width: `${selectedSign.wealthScore}%` }} />
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div style={{ textAlign: 'center' }}>
            <button
              type="button"
              onClick={handleWhatsAppHoroscope}
              className="btn-gold"
              style={{ padding: '12px 26px' }}
            >
              <MessageCircle size={15} />
              <span>
                {isHindi
                  ? `${selectedSign.nameHi} राशि का व्यक्तिगत फलादेश पूछें`
                  : `Ask Pandit Ashutosh Chamoli about ${selectedSign.nameEn}`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
