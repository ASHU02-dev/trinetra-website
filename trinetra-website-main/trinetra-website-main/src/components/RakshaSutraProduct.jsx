import React, { useState } from 'react';
import {
  Baby,
  CalendarClock,
  Check,
  Eye,
  Flame,
  HeartHandshake,
  Image as ImageIcon,
  MapPin,
  MessageCircle,
  Play,
  Shield,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Truck,
  UserCheck,
  Users,
  Video,
  ZoomIn,
} from 'lucide-react';

const WHATSAPP_NUMBER = '917590077820';

const PACKS = [
  {
    id: '1-piece',
    name: '1 Piece',
    nameHi: '1 रक्षा सूत्र',
    priceInr: 301,
    badge: 'Special Offer',
    subtitle: 'Single Consecrated Raksha Sutra',
    subtitleHi: 'एक अभिमंत्रित रक्षा सूत्र',
    image: '/images/raksha-sutra-1piece.jpg',
    imageAlt: 'Single Mahakaleshwar Raksha Sutra black braided thread on white background',
  },
  {
    id: '2-pieces',
    name: '2 Pieces',
    nameHi: '2 रक्षा सूत्र',
    priceInr: 401,
    badge: 'Save ₹201',
    subtitle: 'Ideal for Couple / Siblings',
    subtitleHi: 'कपल या दो सदस्यों के लिए उत्तम',
    image: '/images/raksha-sutra-2pieces.jpg',
    imageAlt: 'Pair of two Mahakaleshwar Raksha Sutra black braided threads on white background',
  },
  {
    id: 'family-pack',
    name: 'Family Pack',
    nameHi: 'फैमिली पैक',
    priceInr: 501,
    badge: 'Best Value',
    subtitle: 'Upto 10 Raksha Sutra (For Your Whole Family)',
    subtitleHi: '10 रक्षा सूत्र तक (पूरे परिवार के लिए)',
    image: '/images/raksha-sutra-family.jpg',
    imageAlt: 'Family pack of 10 Mahakaleshwar Raksha Sutra black braided threads on white background',
    featured: true,
  },
];

const DIVINE_BENEFITS = [
  {
    icon: ShieldCheck,
    titleEn: 'Akaal Apda Se Raksha',
    titleHi: 'अकाल आपदा से रक्षा',
    noteEn: 'Protection from Sudden Calamities',
    noteHi: 'आकस्मिक संकट व विपत्ति से सुरक्षा',
  },
  {
    icon: Eye,
    titleEn: 'Buri Nazar & Negative Energy',
    titleHi: 'बुरी नजर व नकारात्मक ऊर्जा',
    noteEn: 'Shield Against Evil Eye',
    noteHi: 'नजर दोष व नकारात्मकता से बचाव',
  },
  {
    icon: Sparkles,
    titleEn: 'Sakaratmakta & Shanti',
    titleHi: 'सकारात्मकता व मानसिक शांति',
    noteEn: 'Mental Stability & Calm',
    noteHi: 'मन की स्थिरता व एकाग्रता',
  },
  {
    icon: Users,
    titleEn: 'Parivar Ki Suraksha',
    titleHi: 'परिवार की सुरक्षा व कल्याण',
    noteEn: 'Family Well-being & Care',
    noteHi: 'संपूर्ण परिवार के मंगल की कामना',
  },
  {
    icon: TrendingUp,
    titleEn: 'Sukh-Samriddhi',
    titleHi: 'सुख-समृद्धि व प्रगति',
    noteEn: 'Peace & Prosperity',
    noteHi: 'घर में सुख, शांति व उन्नति',
  },
  {
    icon: Shield,
    titleEn: 'Strong Spiritual Shield',
    titleHi: 'सुदृढ़ आध्यात्मिक सुरक्षा कवच',
    noteEn: 'Consecrated Protection',
    noteHi: 'मंत्र-सिद्ध अभिमंत्रित रक्षा कवच',
  },
];

const CONSECRATION_POINTS = [
  { en: 'Durga Kavach Paath ke saath', hi: 'दुर्गा कवच पाठ के साथ अभिमंत्रित' },
  { en: 'Pavitra Hom/Hawan mein Abhimantrit', hi: 'पवित्र होम व हवन में सिद्ध किया गया' },
  { en: 'Mahakaleshwar Mandir, Himachal Pradesh mein Vidhi-Vidhan se Consecrated', hi: 'महाकालेश्वर मंदिर, हिमाचल प्रदेश में विधि-विधान से अभिमंत्रित' },
  { en: 'Every customer is sent a video of the Divine Consecration ceremony on WhatsApp', hi: 'हर ग्राहक को दिव्य अभिमंत्रण के समय की वीडियो WhatsApp पर भेजी जाएगी' },
  { en: 'Seedha Mandir se Aap tak', hi: 'सीधे मंदिर से आपके घर तक' },
];

const SPECIAL_CATEGORIES = [
  { icon: Baby, titleEn: 'New Born Babies', titleHi: 'नवजात शिशु', tagEn: 'Baal Suraksha Anushthan', tagHi: 'बाल सुरक्षा अनुष्ठान' },
  { icon: HeartHandshake, titleEn: 'Partners (Couple)', titleHi: 'जीवनसाथी (कपल)', tagEn: 'Sambandh Samanvay & Raksha Vidhi', tagHi: 'संबंध समन्वय व रक्षा विधि' },
  { icon: UserCheck, titleEn: 'Old Age Person', titleHi: 'वरिष्ठ जन', tagEn: 'Aarogya & Dirghayu Prarthana', tagHi: 'आरोग्य व दीर्घायु प्रार्थना' },
  { icon: Users, titleEn: 'Family Members', titleHi: 'परिवार के सदस्य', tagEn: 'Sampoorrn Parivar Raksha Sankalp', tagHi: 'संपूर्ण परिवार रक्षा संकल्प' },
];

export default function RakshaSutraProduct({ lang = 'en', currency }) {
  const isHindi = lang === 'hi';
  const [mediaTab, setMediaTab] = useState('photos'); // 'photos' | 'video' | 'poster'
  const [selectedPackId, setSelectedPackId] = useState('1-piece');
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [isPosterZoomOpen, setIsPosterZoomOpen] = useState(false);

  const [orderForm, setOrderForm] = useState({
    category: 'Family Members',
    sankalpNames: '',
    fullName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const selectedPack = PACKS.find((pack) => pack.id === selectedPackId) || PACKS[2];

  const formatPrice = (inr) => {
    if (!currency || currency.code === 'INR') {
      return `₹${inr.toLocaleString('en-IN')}`;
    }
    const approx = Math.round(inr * currency.rate);
    return `${currency.symbol}${approx}`;
  };

  const openOrderModal = (packId = selectedPackId) => {
    setSelectedPackId(packId);
    setIsOrderOpen(true);
  };

  const handleOrderSubmit = (event) => {
    event.preventDefault();
    const message = [
      '🙏 *TRINETRA — Mahakaleshwar Raksha Sutra™ Order* 🙏',
      '━━━━━━━━━━━━━━━━━━━━━━',
      `📿 *Product:* Mahakaleshwar Raksha Sutra (Consecrated Protection Thread)`,
      `📦 *Selected Pack:* ${selectedPack.name} — ${formatPrice(selectedPack.priceInr)} (${selectedPack.subtitle})`,
      `🛡️ *Category:* ${orderForm.category}`,
      `🕉️ *Sankalp Name(s):* ${orderForm.sankalpNames || orderForm.fullName}`,
      '',
      '📍 *Delivery Details:*',
      `👤 Name: ${orderForm.fullName}`,
      `📱 Phone / WhatsApp: ${orderForm.phone}`,
      `🏠 Address: ${orderForm.address}`,
      `🏙️ City & State: ${orderForm.city}, ${orderForm.state}`,
      `📮 Pincode: ${orderForm.pincode}`,
      '━━━━━━━━━━━━━━━━━━━━━━',
      'Kripya mere order aur consecration sankalp ki confirmation bhejein (Pan India Delivery: 7–11 working days).',
    ].join('\n');

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setIsOrderOpen(false);
  };

  return (
    <>
      <section id="raksha-sutra" className="product-sutra-section">
        <div className="container">
          <div className="section-header">
            <span className="badge-editorial">
              {isHindi ? 'पवित्र उत्पाद • महाकालेश्वर मंदिर' : 'SACRED PRODUCT • MAHAKALESHWAR MANDIR'}
            </span>
            <h2 className="font-serif">Mahakaleshwar Raksha Sutra™</h2>
            <p>
              {isHindi
                ? 'अभिमंत्रित रक्षा सूत्र — एक पवित्र सूत्र, आपकी और आपके पूरे परिवार की सुरक्षा का संकल्प। हर ग्राहक को दिव्य अभिमंत्रण के समय की वीडियो WhatsApp पर भेजी जाएगी।'
                : 'Consecrated Protection Thread — Ek Pavitra Sutra, Aapki Aur Aapke Poore Parivar Ki Suraksha Ka Sankalp. Every customer is sent a video during the Divine Consecration ceremony.'}
            </p>
          </div>

          <div className="product-sutra-layout">
            {/* Left Column: Product Photos, Video & Image Poster Switcher */}
            <div className="glass-card product-sutra-media-card">
              <div className="product-media-tabs product-media-tabs-3" role="tablist" aria-label="Product media view">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaTab === 'photos'}
                  className={`product-media-tab${mediaTab === 'photos' ? ' is-active' : ''}`}
                  onClick={() => setMediaTab('photos')}
                >
                  <ImageIcon size={14} />
                  <span>{isHindi ? 'प्रोडक्ट फोटो' : 'Product Photos'}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaTab === 'video'}
                  className={`product-media-tab${mediaTab === 'video' ? ' is-active' : ''}`}
                  onClick={() => setMediaTab('video')}
                >
                  <Play size={14} />
                  <span>{isHindi ? 'धागा वीडियो' : 'Thread Video'}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaTab === 'poster'}
                  className={`product-media-tab${mediaTab === 'poster' ? ' is-active' : ''}`}
                  onClick={() => setMediaTab('poster')}
                >
                  <ZoomIn size={14} />
                  <span>{isHindi ? 'फीचर्स पोस्टर' : 'Features Poster'}</span>
                </button>
              </div>

              {mediaTab === 'photos' && (
                <div className="product-sutra-studio-wrap">
                  <div className="product-sutra-studio-stage">
                    <img
                      src={selectedPack.image}
                      alt={selectedPack.imageAlt}
                      className="product-sutra-studio-img"
                    />
                    <span className="product-studio-pack-tag">
                      {selectedPack.name} • {formatPrice(selectedPack.priceInr)}
                    </span>
                  </div>

                  <div className="product-studio-thumbs">
                    {PACKS.map((pack) => (
                      <button
                        key={pack.id}
                        type="button"
                        onClick={() => setSelectedPackId(pack.id)}
                        className={`product-studio-thumb-btn${selectedPackId === pack.id ? ' is-active' : ''}`}
                      >
                        <img src={pack.image} alt={pack.name} />
                        <span>{pack.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {mediaTab === 'video' && (
                <div className="product-sutra-video-wrap">
                  <video
                    className="product-sutra-video"
                    src="/videos/trinetra-video-2.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                  />
                  <div className="product-sutra-video-caption">
                    <Video size={15} />
                    <span>
                      {isHindi
                        ? 'अभिमंत्रण प्रक्रिया पूरी होने के बाद आपके रक्षा सूत्र का वीडियो WhatsApp पर भी भेजा जाएगा।'
                        : 'Aapko WhatsApp par aapke Raksha Sutra ke Consecration Process ke baad video bhi bheji jayegi.'}
                    </span>
                  </div>
                </div>
              )}

              {mediaTab === 'poster' && (
                <div className="product-sutra-poster-wrap">
                  <img
                    src="/images/mahakaleshwar-raksha-sutra.jpg"
                    alt="Mahakaleshwar Raksha Sutra full features, divine benefits, consecration and pricing poster"
                    className="product-sutra-poster-img"
                    onClick={() => setIsPosterZoomOpen(true)}
                  />
                  <button
                    type="button"
                    className="product-poster-zoom-btn"
                    onClick={() => setIsPosterZoomOpen(true)}
                  >
                    <ZoomIn size={15} />
                    <span>{isHindi ? 'पोस्टर बड़ा देखें' : 'View Full Poster'}</span>
                  </button>
                </div>
              )}

              {/* Quick Thumbnail Preview Strip so both Video & Poster Image stay accessible */}
              <div className="product-media-quick-strip">
                <button
                  type="button"
                  className="product-quick-thumb"
                  onClick={() => setIsPosterZoomOpen(true)}
                >
                  <img
                    src="/images/mahakaleshwar-raksha-sutra.jpg"
                    alt="Full features poster thumbnail"
                  />
                  <div>
                    <strong>{isHindi ? 'सभी फीचर्स इमेज में देखें' : 'All Features in Image Format'}</strong>
                    <small>{isHindi ? 'ज़ूम करने के लिए टैप करें' : 'Tap to inspect full Mahakaleshwar poster'}</small>
                  </div>
                  <ZoomIn size={16} />
                </button>
              </div>
            </div>

            {/* Right Column: Packs, Consecration, Benefits & Buy CTA */}
            <div className="product-sutra-details">
              {/* Special Offer Packs */}
              <div className="glass-card product-packs-card">
                <div className="product-card-head">
                  <span className="badge-editorial">SPECIAL OFFER PACKS</span>
                  <h3 className="font-serif">
                    {isHindi ? 'अपना रक्षा सूत्र पैक चुनें' : 'Choose Your Raksha Sutra Pack'}
                  </h3>
                </div>

                <div className="product-packs-grid">
                  {PACKS.map((pack) => {
                    const isSelected = selectedPackId === pack.id;
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        onClick={() => setSelectedPackId(pack.id)}
                        className={`product-pack-option${isSelected ? ' is-selected' : ''}${pack.featured ? ' is-featured' : ''}`}
                      >
                        <div className="product-pack-thumb-wrap">
                          <img src={pack.image} alt={pack.imageAlt} className="product-pack-thumb" />
                        </div>
                        <span className="product-pack-badge">{pack.badge}</span>
                        <strong className="product-pack-name">{isHindi ? pack.nameHi : pack.name}</strong>
                        <span className="product-pack-price">{formatPrice(pack.priceInr)}</span>
                        <small className="product-pack-sub">{isHindi ? pack.subtitleHi : pack.subtitle}</small>
                      </button>
                    );
                  })}
                </div>

                <div className="product-buy-bar">
                  <button
                    type="button"
                    className="btn-gold product-buy-btn"
                    onClick={() => openOrderModal(selectedPackId)}
                  >
                    <MessageCircle size={18} />
                    <span>
                      {isHindi
                        ? `WhatsApp पर ऑर्डर करें — ${selectedPack.name} (${formatPrice(selectedPack.priceInr)})`
                        : `Buy on WhatsApp with Address — ${selectedPack.name} (${formatPrice(selectedPack.priceInr)})`}
                    </span>
                  </button>
                  <div className="product-delivery-meta">
                    <span><Truck size={14} /> {isHindi ? 'पूरे भारत में डिलीवरी' : 'Pan India Delivery'}</span>
                    <span><CalendarClock size={14} /> {isHindi ? '7–11 कार्य दिवसों में डिलीवरी' : 'Delivery Within 7 – 11 Working Days'}</span>
                    <span><MapPin size={14} /> {isHindi ? 'महाकालेश्वर मंदिर, हिमाचल प्रदेश' : 'Mahakaleshwar Mandir, Himachal Pradesh'}</span>
                    <span style={{ color: 'var(--accent-primary)', fontWeight: 500 }}>
                      <Video size={14} />
                      {isHindi
                        ? 'हर ग्राहक को दिव्य अभिमंत्रण के समय की वीडियो भेजी जाएगी'
                        : 'Divine Consecration Video Sent to Every Customer'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Divine Consecration Card */}
              <div className="glass-card product-consecration-card">
                <div className="product-consecration-head">
                  <Flame size={18} />
                  <h3 className="font-serif">{isHindi ? 'वैदिक अभिमंत्रण प्रक्रिया' : 'Divine Consecration'}</h3>
                </div>
                <ul className="product-consecration-list">
                  {CONSECRATION_POINTS.map((point) => (
                    <li key={point.en}>
                      <Check size={14} />
                      <span>{isHindi ? point.hi : point.en}</span>
                    </li>
                  ))}
                </ul>
                <p className="product-consecration-note">
                  {isHindi
                    ? 'प्रत्येक व्यक्ति के लिए अलग संकल्प, मंत्र जप और विधि से अभिमंत्रित रक्षा सूत्र तैयार किया जाता है।'
                    : 'Har vyakti ke liye alag sankalp, mantra jaap aur vidhi se consecrated (abhimantrit) Raksha Sutra taiyaar kiya jaata hai.'}
                </p>
              </div>
            </div>
          </div>

          {/* Divine Benefits (6 Cards) */}
          <div className="product-subsection">
            <h3 className="font-serif product-subsection-title">
              {isHindi ? 'प्रमुख आध्यात्मिक लाभ' : 'Divine Benefits'}
            </h3>
            <div className="product-benefits-grid">
              {DIVINE_BENEFITS.map(({ icon: Icon, titleEn, titleHi, noteEn, noteHi }) => (
                <div className="glass-card product-benefit-card" key={titleEn}>
                  <div className="product-benefit-icon"><Icon size={18} /></div>
                  <div>
                    <strong>{isHindi ? titleHi : titleEn}</strong>
                    <small>{isHindi ? noteHi : noteEn}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sabke Liye Vishesh Raksha Sutra (4 Cards) */}
          <div className="product-subsection">
            <h3 className="font-serif product-subsection-title">
              {isHindi ? 'सबके लिए विशेष रक्षा सूत्र' : 'Sabke Liye Vishesh Raksha Sutra'}
            </h3>
            <div className="product-categories-grid">
              {SPECIAL_CATEGORIES.map(({ icon: Icon, titleEn, titleHi, tagEn, tagHi }) => (
                <div className="glass-card product-category-card" key={titleEn}>
                  <div className="product-benefit-icon"><Icon size={18} /></div>
                  <h4>{isHindi ? titleHi : titleEn}</h4>
                  <span>{isHindi ? tagHi : tagEn}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full Features Poster Zoom Lightbox */}
      {isPosterZoomOpen && (
        <div className="modal-overlay" onClick={() => setIsPosterZoomOpen(false)} role="presentation">
          <div
            className="modal-content product-poster-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Mahakaleshwar Raksha Sutra Poster"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="puja-modal-close"
              onClick={() => setIsPosterZoomOpen(false)}
              aria-label="Close poster"
            >
              ×
            </button>
            <img
              src="/images/mahakaleshwar-raksha-sutra.jpg"
              alt="Mahakaleshwar Raksha Sutra full poster"
              className="product-poster-lightbox-img"
            />
          </div>
        </div>
      )}

      {/* WhatsApp Order Modal with Delivery Address */}
      {isOrderOpen && (
        <div className="modal-overlay" onClick={() => setIsOrderOpen(false)} role="presentation">
          <div
            className="modal-content puja-modal product-order-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sutra-order-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="puja-modal-close"
              onClick={() => setIsOrderOpen(false)}
              aria-label="Close order form"
            >
              ×
            </button>
            <span className="badge-editorial">PAN INDIA DELIVERY • 7–11 DAYS</span>
            <h3 id="sutra-order-title" className="font-serif text-gold-gradient">
              {isHindi ? 'रक्षा सूत्र ऑर्डर करें' : 'Order Mahakaleshwar Raksha Sutra'}
            </h3>
            <p className="puja-modal-service">
              {selectedPack.name} — {formatPrice(selectedPack.priceInr)} ({selectedPack.subtitle})
            </p>

            <form onSubmit={handleOrderSubmit} className="puja-availability-form">
              <div className="puja-form-row">
                <label>
                  {isHindi ? 'पैक चुनें *' : 'Selected Pack *'}
                  <select
                    className="input-bespoke"
                    value={selectedPackId}
                    onChange={(event) => setSelectedPackId(event.target.value)}
                  >
                    {PACKS.map((pack) => (
                      <option key={pack.id} value={pack.id}>
                        {pack.name} — {formatPrice(pack.priceInr)}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  {isHindi ? 'किसके लिए *' : 'Raksha Sutra For *'}
                  <select
                    className="input-bespoke"
                    value={orderForm.category}
                    onChange={(event) => setOrderForm({ ...orderForm, category: event.target.value })}
                  >
                    {SPECIAL_CATEGORIES.map((cat) => (
                      <option key={cat.titleEn} value={cat.titleEn}>{isHindi ? cat.titleHi : cat.titleEn}</option>
                    ))}
                    <option value="Self">Self</option>
                  </select>
                </label>
              </div>

              <label>
                {isHindi ? 'संकल्प के लिए नाम (यदि अलग हो)' : 'Name(s) for Sankalp & Abhimantran'}
                <input
                  className="input-bespoke"
                  placeholder="e.g. Aarav & Priya Sharma"
                  value={orderForm.sankalpNames}
                  onChange={(event) => setOrderForm({ ...orderForm, sankalpNames: event.target.value })}
                />
              </label>

              <div className="puja-form-row">
                <label>
                  {isHindi ? 'पूरा नाम *' : 'Full Name *'}
                  <input
                    className="input-bespoke"
                    required
                    value={orderForm.fullName}
                    onChange={(event) => setOrderForm({ ...orderForm, fullName: event.target.value })}
                    autoComplete="name"
                  />
                </label>

                <label>
                  {isHindi ? 'WhatsApp नंबर *' : 'WhatsApp Number *'}
                  <input
                    className="input-bespoke"
                    required
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={orderForm.phone}
                    onChange={(event) => setOrderForm({ ...orderForm, phone: event.target.value })}
                    autoComplete="tel"
                  />
                </label>
              </div>

              <label>
                {isHindi ? 'पूरा डिलीवरी पता (मकान नं., गली, क्षेत्र) *' : 'Full Delivery Address (House No, Street, Landmark) *'}
                <textarea
                  className="input-bespoke"
                  required
                  rows={2}
                  placeholder="House/Flat No, Building, Street, Locality, Landmark"
                  value={orderForm.address}
                  onChange={(event) => setOrderForm({ ...orderForm, address: event.target.value })}
                  autoComplete="street-address"
                />
              </label>

              <div className="product-address-row">
                <label>
                  {isHindi ? 'शहर *' : 'City *'}
                  <input
                    className="input-bespoke"
                    required
                    value={orderForm.city}
                    onChange={(event) => setOrderForm({ ...orderForm, city: event.target.value })}
                    autoComplete="address-level2"
                  />
                </label>
                <label>
                  {isHindi ? 'राज्य *' : 'State *'}
                  <input
                    className="input-bespoke"
                    required
                    value={orderForm.state}
                    onChange={(event) => setOrderForm({ ...orderForm, state: event.target.value })}
                    autoComplete="address-level1"
                  />
                </label>
                <label>
                  {isHindi ? 'पिनकोड *' : 'Pincode *'}
                  <input
                    className="input-bespoke"
                    required
                    inputMode="numeric"
                    value={orderForm.pincode}
                    onChange={(event) => setOrderForm({ ...orderForm, pincode: event.target.value })}
                    autoComplete="postal-code"
                  />
                </label>
              </div>

              <button type="submit" className="btn-gold puja-submit">
                <MessageCircle size={17} />
                <span>
                  {isHindi ? 'पते के साथ WhatsApp पर ऑर्डर भेजें' : 'Send Order & Address on WhatsApp'}
                </span>
              </button>

              <p className="puja-modal-note">
                <Video size={14} />
                <span>
                  Consecration ke baad aapke Raksha Sutra ki video WhatsApp (+91 75900 77820) par bheji jayegi.
                </span>
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
