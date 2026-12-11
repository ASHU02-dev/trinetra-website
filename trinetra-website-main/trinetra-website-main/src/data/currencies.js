export const CURRENCIES = {
  INR: { code: 'INR', symbol: '₹', name: 'India (INR)', rate: 1, flag: '🇮🇳' },
  USD: { code: 'USD', symbol: '$', name: 'USA / International (USD)', rate: 0.012, flag: '🇺🇸' },
  AED: { code: 'AED', symbol: 'AED ', name: 'UAE / Middle East (AED)', rate: 0.044, flag: '🇦🇪' },
  GBP: { code: 'GBP', symbol: '£', name: 'United Kingdom (GBP)', rate: 0.0095, flag: '🇬🇧' },
  EUR: { code: 'EUR', symbol: '€', name: 'Europe (EUR)', rate: 0.011, flag: '🇪🇺' },
  CAD: { code: 'CAD', symbol: 'CA$', name: 'Canada (CAD)', rate: 0.016, flag: '🇨🇦' }
};

export const PLANS_DATA = [
  {
    id: 'starter',
    badge: 'QUICK INSIGHT',
    title: {
      en: 'Focused Consultation',
      hi: 'संक्षिप्त परामर्श'
    },
    tagline: {
      en: 'A focused 15-minute conversation about your concerns',
      hi: 'आपकी चिंताओं पर 15 मिनट की केंद्रित बातचीत'
    },
    baseInr: 399,
    baseUsd: 19,
    duration: '15 Mins',
    format: {
      en: 'Live phone or WhatsApp audio call',
      hi: 'लाइव फोन या WhatsApp ऑडियो कॉल'
    },
    features: {
      en: [
        'Time-based consultation; discuss your relevant concerns',
        'Birth chart and transit overview',
        'Practical guidance and remedies',
        'No per-question limit'
      ],
      hi: [
        'समय-आधारित परामर्श; संबंधित विषयों पर चर्चा',
        'कुंडली और ग्रह गोचर का संक्षिप्त विश्लेषण',
        'व्यावहारिक मार्गदर्शन और उपाय',
        'प्रश्नों की अलग से कोई सीमा नहीं'
      ]
    },
    cta: {
      en: 'Book 15-Min Session',
      hi: '15-मिनट सेशन बुक करें'
    },
    popular: false
  },
  {
    id: 'deep',
    badge: 'MOST POPULAR',
    title: {
      en: 'Complete Kundli & Remedies Session',
      hi: 'विस्तृत कुंडली व अचूक उपाय सेशन'
    },
    tagline: {
      en: 'Comprehensive 45-min one-on-one session for life clarity',
      hi: 'जीवन, करियर व प्रेम की संपूर्ण स्पष्टता हेतु 45 मिनट का सेशन'
    },
    baseInr: 1199,
    baseUsd: 49,
    duration: '45 Mins',
    format: {
      en: 'Live Phone / WhatsApp Audio Call',
      hi: 'लाइव फोन कॉल / WhatsApp ऑडियो कॉल'
    },
    features: {
      en: [
        'Full D1 Birth Chart & D9 Navamsha analysis',
        'Current Vimshottari Mahadasha & Antardasha',
        'In-depth Love, Marriage or Career guidance',
        'Dosha check (Manglik, Sade Sati, Rahu/Ketu)',
        'Customized Lal Kitab & Gemstone Remedies',
        '45-minute private conversation with Pandit Ashutosh Chamoli',
        'Full audio recording provided afterwards'
      ],
      hi: [
        'लग्न चक्र (D1) व नवांश (D9) का संपूर्ण अध्ययन',
        'वर्तमान विंशोत्तरी महादशा व अंतर्दशा का प्रभाव',
        'प्रेम, विवाह, करियर या व्यापार का गहन समाधान',
        'दोष विश्लेषण (मांगलिक, साढ़ेसाती, कालसर्प आदि)',
        'लाल किताब के अचूक व व्यावहारिक सिद्ध उपाय',
        'पंडित आशुतोष चमोली से 45 मिनट की निजी बातचीत',
        'सेशन की संपूर्ण ऑडियो रिकॉर्डिंग उपलब्ध'
      ]
    },
    cta: {
      en: 'Book 45-Min Session',
      hi: '45-मिनट सेशन बुक करें'
    },
    popular: true
  },
  {
    id: 'vip',
    badge: 'ROYAL VIP GUIDANCE',
    title: {
      en: 'Extended Kundli & Milan Session',
      hi: 'विस्तृत कुंडली और मिलान सेशन'
    },
    tagline: {
      en: 'A longer 75-minute session for two charts and detailed guidance',
      hi: 'दो कुंडलियों और विस्तृत मार्गदर्शन के लिए 75 मिनट का सेशन'
    },
    baseInr: 2499,
    baseUsd: 89,
    duration: '75 Mins',
    format: {
      en: 'VIP Video Call or Private Phone Call',
      hi: 'VIP वीडियो कॉल अथवा फोन कॉल'
    },
    features: {
      en: [
        'Dual Chart Reading (Self + Partner/Child)',
        'Next 24 Months Month-by-Month prediction',
        'Kundli Milan / Gun Milan & Marital Harmony',
        'Personalized Vedic Mantra & Yantra guidance',
        'Favorable Gemstone, Rudraksha & Metal advice',
        '75-minute time-based consultation',
        'Discuss relevant questions during the session; no per-question limit'
      ],
      hi: [
        'दो कुंडलियों का गहन अध्ययन (स्वयं + जीवनसाथी/संतान)',
        'आगामी 24 महीनों का माहवार सूक्ष्म भविष्यफल',
        'कुंडली मिलान, गुण मिलान व दांपत्य सुख के उपाय',
        'सिद्ध वैदिक मंत्र, यंत्र व रत्न/रुद्राक्ष मार्गदर्शन',
        '75 मिनट का समय-आधारित परामर्श',
        'सेशन में संबंधित सवालों पर चर्चा; सवालों की अलग सीमा नहीं'
      ]
    },
    cta: {
      en: 'Claim VIP Session',
      hi: 'VIP सेशन प्राप्त करें'
    },
    popular: false
  }
];

export const SERVICE_PLANS_DATA = [
  {
    id: 'basic-2q',
    tier: 'basic',
    badge: {
      en: 'Trial Plan',
      hi: 'ट्रायल प्लान'
    },
    title: {
      en: '2 Questions',
      hi: '2 प्रश्न'
    },
    tagline: {
      en: 'Chat Only • Quick, clear answers',
      hi: 'केवल चैट • त्वरित व स्पष्ट उत्तर'
    },
    baseInr: 199,
    duration: 'Chat Only',
    format: {
      en: 'Chat Only (English & Hindi)',
      hi: 'केवल चैट (अंग्रेज़ी और हिंदी)'
    },
    features: {
      en: [
        '2 specific questions answered clearly',
        'Chat Only consultation in English or Hindi',
        'Trial Plan for quick clarity'
      ],
      hi: [
        '2 मुख्य प्रश्नों के स्पष्ट उत्तर',
        'अंग्रेज़ी या हिंदी में केवल चैट परामर्श',
        'त्वरित स्पष्टता के लिए ट्रायल प्लान'
      ]
    },
    cta: {
      en: 'Book ₹199 Trial Plan',
      hi: '₹199 ट्रायल प्लान बुक करें'
    },
    popular: false
  },
  {
    id: 'basic-5q',
    tier: 'basic',
    badge: {
      en: '+ ₹50 extra for call',
      hi: 'कॉल के लिए + ₹50 अतिरिक्त'
    },
    title: {
      en: '5 Questions',
      hi: '5 प्रश्न'
    },
    tagline: {
      en: 'Chat Only • Optional voice call add-on',
      hi: 'केवल चैट • वैकल्पिक कॉल सुविधा'
    },
    baseInr: 899,
    duration: 'Chat Only',
    format: {
      en: 'Chat Only (+ ₹50 extra for call)',
      hi: 'केवल चैट (कॉल के लिए + ₹50 अतिरिक्त)'
    },
    features: {
      en: [
        '5 specific questions covered in detail',
        'Chat Only consultation in English or Hindi',
        'Optional call add-on available (+ ₹50 extra for call)'
      ],
      hi: [
        '5 प्रश्नों का विस्तृत मार्गदर्शन',
        'अंग्रेज़ी या हिंदी में चैट परामर्श',
        'कॉल विकल्प उपलब्ध (कॉल के लिए + ₹50 अतिरिक्त)'
      ]
    },
    cta: {
      en: 'Book ₹899 Plan',
      hi: '₹899 प्लान बुक करें'
    },
    popular: false
  },
  {
    id: 'premium-1100',
    tier: 'premium',
    badge: {
      en: '24 Hrs Unlimited',
      hi: '24 घंटे असीमित'
    },
    title: {
      en: 'Whole Kundali Analysis',
      hi: 'संपूर्ण कुंडली विश्लेषण'
    },
    tagline: {
      en: 'Detailed • Complete • Personalized',
      hi: 'विस्तृत • संपूर्ण • व्यक्तिगत'
    },
    baseInr: 1100,
    duration: '24 Hrs',
    format: {
      en: 'Chat + Optional 15-min Call (+ ₹50)',
      hi: 'चैट + वैकल्पिक 15 मिनट कॉल (+ ₹50)'
    },
    features: {
      en: [
        'Whole Kundali Analysis',
        'No time limit for 24 hrs',
        'No question limits',
        '+ ₹50 for call for 15 mins',
        'Basic remedies & guidance',
        'Personalized guidance for your life path'
      ],
      hi: [
        'संपूर्ण कुंडली विश्लेषण',
        '24 घंटे तक समय की कोई सीमा नहीं',
        'प्रश्नों की कोई सीमा नहीं',
        '15 मिनट कॉल के लिए + ₹50',
        'सरल उपाय और मार्गदर्शन',
        'आपके जीवन पथ के लिए व्यक्तिगत मार्गदर्शन'
      ]
    },
    cta: {
      en: 'Book ₹1,100 Premium',
      hi: '₹1,100 प्रीमियम बुक करें'
    },
    popular: false
  },
  {
    id: 'premium-2100',
    tier: 'premium',
    badge: {
      en: 'Complete + PDF Report',
      hi: 'संपूर्ण + PDF रिपोर्ट'
    },
    title: {
      en: 'Complete Kundali & PDF Report',
      hi: 'संपूर्ण कुंडली व PDF रिपोर्ट'
    },
    tagline: {
      en: 'Priority Support • Bilingual PDF Report',
      hi: 'प्राथमिक सहायता • हिंदी व अंग्रेज़ी PDF रिपोर्ट'
    },
    baseInr: 2100,
    duration: '24 Hrs Priority',
    format: {
      en: 'Chat + PDF Report + Optional 30-min Call (+ ₹50)',
      hi: 'चैट + PDF रिपोर्ट + वैकल्पिक 30 मिनट कॉल (+ ₹50)'
    },
    features: {
      en: [
        'Whole Kundali analysis for 24 hrs',
        'With 0 cost remedies',
        'No question limits',
        'Detailed report in PDF format (both English & Hindi)',
        'Remedies and guidance',
        'Gems (suggestion based on kundli)',
        '+ ₹50 for personal call consultation for 30 min',
        'Priority support & faster response'
      ],
      hi: [
        '24 घंटे के लिए संपूर्ण कुंडली विश्लेषण',
        '0 लागत (निःशुल्क/सरल) उपायों के साथ',
        'प्रश्नों की कोई सीमा नहीं',
        'अंग्रेज़ी और हिंदी दोनों में विस्तृत PDF रिपोर्ट',
        'उपाय और व्यावहारिक मार्गदर्शन',
        'कुंडली आधारित रत्न सुझाव',
        '30 मिनट व्यक्तिगत कॉल परामर्श के लिए + ₹50',
        'प्राथमिक सहायता और तेज़ उत्तर'
      ]
    },
    cta: {
      en: 'Book ₹2,100 Complete',
      hi: '₹2,100 कम्प्लीट बुक करें'
    },
    popular: true
  }
];
