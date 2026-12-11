import { calculateVedicChart, NAKSHATRAS, RASHIS } from '../utils/astronomyEngine';

const TITHI_NAMES_EN = [
  'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
  'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
  'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima',
  'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
  'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
  'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Amavasya',
];

const TITHI_NAMES_HI = [
  'प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी',
  'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी',
  'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'पूर्णिमा',
  'प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी',
  'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी',
  'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'अमावस्या',
];

const VARA_LIST = [
  { en: 'Sunday (Ravivar)', hi: 'रविवार', lordEn: 'Sun', lordHi: 'सूर्य', colorEn: 'Ruby Saffron', colorHi: 'केसरिया लाल', num: 1 },
  { en: 'Monday (Somvar)', hi: 'सोमवार', lordEn: 'Moon', lordHi: 'चन्द्र', colorEn: 'Pearl White', colorHi: 'श्वेत / मोती', num: 2 },
  { en: 'Tuesday (Mangalvar)', hi: 'मंगलवार', lordEn: 'Mars', lordHi: 'मंगल', colorEn: 'Vermilion Red', colorHi: 'सिंदूरी लाल', num: 9 },
  { en: 'Wednesday (Budhvar)', hi: 'बुधवार', lordEn: 'Mercury', lordHi: 'बुध', colorEn: 'Emerald Green', colorHi: 'हरा', num: 5 },
  { en: 'Thursday (Guruvar)', hi: 'गुरुवार', lordEn: 'Jupiter', lordHi: 'बृहस्पति', colorEn: 'Turmeric Yellow', colorHi: 'पीला / हल्दी', num: 3 },
  { en: 'Friday (Shukravar)', hi: 'शुक्रवार', lordEn: 'Venus', lordHi: 'शुक्र', colorEn: 'Ivory Cream', colorHi: 'क्रीम / श्वेत', num: 6 },
  { en: 'Saturday (Shanivar)', hi: 'शनिवार', lordEn: 'Saturn', lordHi: 'शनि', colorEn: 'Deep Indigo', colorHi: 'गहरा नीला', num: 8 },
];

const NAKSHATRA_HI = [
  'अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशिरा', 'आर्द्रा', 'पुनर्वसु', 'पुष्य', 'आश्लेषा',
  'मघा', 'पूर्वाफाल्गुनी', 'उत्तराफाल्गुनी', 'हस्त', 'चित्रा', 'स्वाति', 'विशाखा', 'अनुराधा', 'ज्येष्ठा',
  'मूल', 'पूर्वाषाढ़ा', 'उत्तराषाढ़ा', 'श्रवण', 'धनिष्ठा', 'शतभिषा', 'पूर्वाभाद्रपद', 'उत्तराभाद्रपद', 'रेवती',
];

const SIGN_META = [
  { id: 'aries', symbol: '♈', rulerEn: 'Mars', rulerHi: 'मंगल', elementEn: 'Fire', elementHi: 'अग्नि', colorEn: 'Crimson Red', colorHi: 'लाल', num: 9 },
  { id: 'taurus', symbol: '♉', rulerEn: 'Venus', rulerHi: 'शुक्र', elementEn: 'Earth', elementHi: 'पृथ्वी', colorEn: 'Ivory White', colorHi: 'श्वेत', num: 6 },
  { id: 'gemini', symbol: '♊', rulerEn: 'Mercury', rulerHi: 'बुध', elementEn: 'Air', elementHi: 'वायु', colorEn: 'Emerald Green', colorHi: 'हरा', num: 5 },
  { id: 'cancer', symbol: '♋', rulerEn: 'Moon', rulerHi: 'चन्द्रमा', elementEn: 'Water', elementHi: 'जल', colorEn: 'Silver White', colorHi: 'रूपहला श्वेत', num: 2 },
  { id: 'leo', symbol: '♌', rulerEn: 'Sun', rulerHi: 'सूर्य', elementEn: 'Fire', elementHi: 'अग्नि', colorEn: 'Royal Saffron', colorHi: 'सुनहरा केसरिया', num: 1 },
  { id: 'virgo', symbol: '♍', rulerEn: 'Mercury', rulerHi: 'बुध', elementEn: 'Earth', elementHi: 'पृथ्वी', colorEn: 'Mint Green', colorHi: 'हल्का हरा', num: 5 },
  { id: 'libra', symbol: '♎', rulerEn: 'Venus', rulerHi: 'शुक्र', elementEn: 'Air', elementHi: 'वायु', colorEn: 'Sky Blue', colorHi: 'आसमानी', num: 6 },
  { id: 'scorpio', symbol: '♏', rulerEn: 'Mars', rulerHi: 'मंगल', elementEn: 'Water', elementHi: 'जल', colorEn: 'Deep Maroon', colorHi: 'गहरा लाल', num: 9 },
  { id: 'sagittarius', symbol: '♐', rulerEn: 'Jupiter', rulerHi: 'बृहस्पति', elementEn: 'Fire', elementHi: 'अग्नि', colorEn: 'Bright Yellow', colorHi: 'पीला', num: 3 },
  { id: 'capricorn', symbol: '♑', rulerEn: 'Saturn', rulerHi: 'शनि', elementEn: 'Earth', elementHi: 'पृथ्वी', colorEn: 'Navy Blue', colorHi: 'नीला', num: 8 },
  { id: 'aquarius', symbol: '♒', rulerEn: 'Saturn', rulerHi: 'शनि', elementEn: 'Air', elementHi: 'वायु', colorEn: 'Slate Blue', colorHi: 'आसमानी नीला', num: 8 },
  { id: 'pisces', symbol: '♓', rulerEn: 'Jupiter', rulerHi: 'बृहस्पति', elementEn: 'Water', elementHi: 'जल', colorEn: 'Golden Yellow', colorHi: 'केसरिया पीला', num: 3 },
];

const MOON_TRANSIT_NOTES = {
  1: {
    vibeEn: 'Clarity, Self-Renewal & Confidence',
    vibeHi: 'आत्मविश्वास, स्पष्टता और नई शुरुआत',
    themeEn: 'The Moon transits your own sign (1st house), sharpening intuition and personal presence. Ideal for thoughtful decisions, self-care, and initiating delayed personal plans.',
    themeHi: 'चन्द्रमा आज आपकी ही राशि (प्रथम भाव) में गोचर कर रहे हैं। मन में स्पष्टता, आत्मविश्वास और सकारात्मक ऊर्जा बढ़ेगी। अधूरे निजी कार्यों को शुरू करने के लिए उत्तम दिन है।',
    remedyEn: 'Offer clean water to the Sun in the morning and maintain calm speech.',
    remedyHi: 'प्रातः सूर्य को अर्घ्य दें और वाणी में मधुरता रखें।',
    bonus: { love: 10, career: 8, wealth: 6 },
  },
  2: {
    vibeEn: 'Family Warmth & Financial Mindfulness',
    vibeHi: 'परिवार सुख और वाणी व धन संयम',
    themeEn: 'Moon in your 2nd house highlights family dialogue and savings. Avoid impulsive spending and speak gently to keep household harmony steady.',
    themeHi: 'द्वितीय भाव का चन्द्र गोचर परिवार और आर्थिक विषयों को सक्रिय करता है। अनावश्यक खर्च से बचें और परिवार में सौम्य संवाद बनाए रखें।',
    remedyEn: 'Keep a white flower or a small silver item with you; offer white sweets to elders.',
    remedyHi: 'बड़ों का आशीर्वाद लें और सफेद मिष्ठान्न या खीर का दान करें।',
    bonus: { love: 4, career: 3, wealth: 7 },
  },
  3: {
    vibeEn: 'Courage, Initiative & Productive Meetings',
    vibeHi: 'साहस, पराक्रम और सफल संवाद',
    themeEn: 'A strong 3rd-house Chandra transit boosts communication, sibling support, and short work journeys. Present ideas boldly and close pending follow-ups.',
    themeHi: 'तृतीय भाव में शुभ चन्द्र गोचर साहस, भाई-बहनों का सहयोग और संपर्क से लाभ दिलाता है। नए प्रस्ताव रखने और अटके संवाद पूरे करने के लिए श्रेष्ठ दिन है।',
    remedyEn: 'Chant "Om Gan Ganapataye Namah" 11 times before starting key meetings.',
    remedyHi: 'महत्वपूर्ण कार्य से पहले "ॐ गं गणपतये नमः" का 11 बार जप करें।',
    bonus: { love: 6, career: 12, wealth: 8 },
  },
  4: {
    vibeEn: 'Home Peace & Emotional Grounding',
    vibeHi: 'गृह शांति व भावनात्मक संतुलन',
    themeEn: 'Moon in the 4th house turns focus toward mother, home comfort, and inner peace. Avoid overthinking minor domestic friction; rest and patience restore balance.',
    themeHi: 'चतुर्थ भाव का चन्द्र गोचर घर, माता और मानसिक शांति पर ध्यान केंद्रित करता है। छोटी बातों को दिल से न लगाएं; धैर्य और विश्राम से संतुलन बना रहेगा।',
    remedyEn: 'Seek blessings from your mother or offer milk/water on a Shivling.',
    remedyHi: 'माता का आशीर्वाद लें और शिवलिंग पर जल या कच्चा दूध अर्पित करें।',
    bonus: { love: 2, career: -2, wealth: 1 },
  },
  5: {
    vibeEn: 'Creativity, Romance & Wise Judgement',
    vibeHi: 'सृजनशीलता, प्रेम और विवेक',
    themeEn: 'Moon in your 5th house supports learning, children, creative expression, and romantic warmth. Focus on long-term skill building over speculative risks.',
    themeHi: 'पंचम भाव का चन्द्रमा बुद्धि, शिक्षा, संतान सुख और प्रेम संबंधों में मधुरता लाता है। रचनात्मक कार्यों में सफलता मिलेगी; जोखिम भरे निवेश से बचें।',
    remedyEn: 'Offer yellow flowers or recite Gayatri Mantra once with focus.',
    remedyHi: 'पीले पुष्प अर्पित करें और श्रद्धापूर्वक गायत्री मंत्र का जप करें।',
    bonus: { love: 11, career: 7, wealth: 5 },
  },
  6: {
    vibeEn: 'Victory Over Obstacles & Work Focus',
    vibeHi: 'शत्रु विजय, स्वास्थ्य सुधार और कार्य दक्षता',
    themeEn: 'Favorable 6th-house Moon transit empowers problem-solving, clearing pending tasks, and overcoming competition. Disciplined routines bring steady gains.',
    themeHi: 'षष्ठ भाव में चन्द्र गोचर बाधाओं को दूर करने, प्रतिस्पर्धा में सफलता और लंबित कार्यों को निपटाने में सहायक है। नियमित दिनचर्या से लाभ होगा।',
    remedyEn: 'Feed green fodder or roti to a cow or stray dogs with kindness.',
    remedyHi: 'गौमाता को हरा चारा या रोटी खिलाएं।',
    bonus: { love: 3, career: 11, wealth: 9 },
  },
  7: {
    vibeEn: 'Partnership Harmony & Mutual Support',
    vibeHi: 'दांपत्य मधुरता और साझेदारी में लाभ',
    themeEn: 'A supportive 7th-house Moon blesses marriage, client negotiations, and business alliances. Listening attentively strengthens trust and opens new doors.',
    themeHi: 'सप्तम भाव का शुभ चन्द्रमा जीवनसाथी के साथ सामंजस्य और व्यापारिक साझेदारी में उन्नति देता है। सहयोग और विनम्र संवाद से बड़े कार्य बनेंगे।',
    remedyEn: 'Light a pure ghee diya in the evening and express gratitude to your partner.',
    remedyHi: 'संध्या समय शुद्ध घी का दीपक जलाएं और परिवार में सामंजस्य बनाए रखें।',
    bonus: { love: 13, career: 9, wealth: 8 },
  },
  8: {
    vibeEn: 'Ashtama Chandra — Patience & Caution',
    vibeHi: 'अष्टम चन्द्र — धैर्य, संयम और सावधानी',
    themeEn: 'With the Moon in your 8th house (Ashtama Chandra), avoid rushed commitments, heated arguments, or risky travel. Quiet reflection and routine work protect your peace.',
    themeHi: 'आज अष्टम चन्द्र गोचर के कारण जल्दबाजी में बड़े निर्णय, विवाद या अनावश्यक जोखिम से बचें। शांत मन से नियमित कार्य करें और ईश्वर स्मरण बनाए रखें।',
    remedyEn: 'Chant "Om Namah Shivaya" 21 times and avoid major financial pledges today.',
    remedyHi: '"ॐ नमः शिवाय" का 21 बार जप करें और आज बड़े आर्थिक निर्णय टालें।',
    bonus: { love: -8, career: -6, wealth: -7 },
  },
  9: {
    vibeEn: 'Dharma, Fortune & Mentor Guidance',
    vibeHi: 'भाग्योदय, धर्म और गुरु कृपा',
    themeEn: 'Moon in your 9th house aligns you with higher guidance, mentors, and auspicious opportunities. Long-term planning and spiritual practice yield clarity.',
    themeHi: 'नवम भाव का चन्द्र गोचर भाग्य का साथ, वरिष्ठों का मार्गदर्शन और आध्यात्मिक शांति प्रदान करता है। भविष्य की योजनाओं के लिए श्रेष्ठ समय है।',
    remedyEn: 'Visit a temple or remember Maa Durga / your Ishta Devta before leaving home.',
    remedyHi: 'घर से निकलने से पहले अपने इष्ट देव या माँ दुर्गा का स्मरण करें।',
    bonus: { love: 8, career: 10, wealth: 9 },
  },
  10: {
    vibeEn: 'Career Momentum & Recognition',
    vibeHi: 'कर्मक्षेत्र में सम्मान और प्रगति',
    themeEn: 'An auspicious 10th-house Moon highlights leadership, workplace visibility, and steady career progress. Seniors appreciate reliability and clear execution.',
    themeHi: 'दशम भाव का शुभ चन्द्र गोचर कार्यक्षेत्र में प्रतिष्ठा, अधिकारियों का सहयोग और व्यावसायिक गति प्रदान करता है। समयबद्ध कार्य से सम्मान बढ़ेगा।',
    remedyEn: 'Keep your workspace tidy and offer water to a Tulsi or Peepal plant.',
    remedyHi: 'अपने कार्यस्थल को स्वच्छ रखें और तुलसी जी को जल अर्पित करें।',
    bonus: { love: 5, career: 14, wealth: 10 },
  },
  11: {
    vibeEn: 'Labh Bhava — Gains, Friends & Fulfillment',
    vibeHi: 'लाभ भाव — आय वृद्धि, मित्र सहयोग व सफलता',
    themeEn: 'One of the finest lunar transits: Moon in the 11th house favors financial inflows, supportive networks, and fulfilling goals you have worked steadily toward.',
    themeHi: 'एकादश भाव का चन्द्र गोचर अत्यंत शुभ है—रुका हुआ धन मिलने, मित्रों के सहयोग और इच्छापूर्ति के प्रबल योग बनते हैं।',
    remedyEn: 'Share a portion of food or goodwill with someone in need.',
    remedyHi: 'किसी जरूरतमंद को अन्न या मीठा फल भेंट करें।',
    bonus: { love: 9, career: 13, wealth: 15 },
  },
  12: {
    vibeEn: 'Rest, Introspection & Expense Control',
    vibeHi: 'विश्राम, आत्मचिंतन और व्यय नियंत्रण',
    themeEn: 'Moon in your 12th house encourages quiet rest, overseas connections, and mindful budgeting. Avoid impulsive purchases and unwind early tonight.',
    themeHi: 'द्वादश भाव का चन्द्र गोचर खर्चों पर नियंत्रण और पर्याप्त विश्राम का संकेत देता है। विदेश से जुड़े कार्यों में प्रगति संभव है; अनावश्यक व्यय टालें।',
    remedyEn: 'Donate a small coin or food item and practice 5 minutes of silent breathing before sleep.',
    remedyHi: 'सोने से पहले 5 मिनट शांत ध्यान करें और अनावश्यक खरीदारी से बचें।',
    bonus: { love: 0, career: 1, wealth: -5 },
  },
};

const clampScore = (val) => Math.max(58, Math.min(96, Math.round(val)));

export function getDailyPanchangAndRashifal(dateObj = new Date()) {
  const istMs = dateObj.getTime() + (330 * 60 * 1000);
  const istDate = new Date(istMs);
  const yyyy = istDate.getUTCFullYear();
  const mm = String(istDate.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(istDate.getUTCDate()).padStart(2, '0');
  const hh = String(istDate.getUTCHours()).padStart(2, '0');
  const min = String(istDate.getUTCMinutes()).padStart(2, '0');

  const chart = calculateVedicChart(`${yyyy}-${mm}-${dd}`, `${hh}:${min}`, 28.6139, 77.209);
  const { Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn } = chart.planets;

  const elongation = (Moon.longitude - Sun.longitude + 360) % 360;
  const tithiIndex = Math.floor(elongation / 12) % 30;
  const pakshaEn = tithiIndex < 15 ? 'Shukla Paksha' : 'Krishna Paksha';
  const pakshaHi = tithiIndex < 15 ? 'शुक्ल पक्ष' : 'कृष्ण पक्ष';

  const vara = VARA_LIST[istDate.getUTCDay()];
  const nakIdx = NAKSHATRAS.findIndex((n) => n.name === chart.nakshatra);
  const nakHi = nakIdx >= 0 ? NAKSHATRA_HI[nakIdx] : chart.nakshatra;

  const moonRashi = RASHIS[chart.moonRashiIndex];
  const sunRashi = RASHIS[Sun.rashiIndex];

  const houseFrom = (planetRashiIdx, baseRashiIdx) => ((planetRashiIdx - baseRashiIdx + 12) % 12) + 1;

  const formattedDateEn = dateObj.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const formattedDateHi = dateObj.toLocaleDateString('hi-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const panchang = {
    dateEn: formattedDateEn,
    dateHi: formattedDateHi,
    varaEn: vara.en,
    varaHi: vara.hi,
    varaLordEn: vara.lordEn,
    varaLordHi: vara.lordHi,
    tithiEn: `${pakshaEn} ${TITHI_NAMES_EN[tithiIndex]}`,
    tithiHi: `${pakshaHi} ${TITHI_NAMES_HI[tithiIndex]}`,
    nakshatraEn: `${chart.nakshatra} (Pada ${chart.pada})`,
    nakshatraHi: `${nakHi} (चरण ${chart.pada})`,
    moonSignEn: `${moonRashi.nameEn} (${moonRashi.sanskrit})`,
    moonSignHi: moonRashi.nameHi,
    sunSignEn: `${sunRashi.nameEn} (${sunRashi.sanskrit})`,
    sunSignHi: sunRashi.nameHi,
  };

  const signs = RASHIS.map((rashi, idx) => {
    const meta = SIGN_META[idx];
    const mHouse = houseFrom(Moon.rashiIndex, idx);
    const jHouse = houseFrom(Jupiter.rashiIndex, idx);
    const sHouse = houseFrom(Saturn.rashiIndex, idx);
    const vHouse = houseFrom(Venus.rashiIndex, idx);
    const maHouse = houseFrom(Mars.rashiIndex, idx);
    const meHouse = houseFrom(Mercury.rashiIndex, idx);
    const suHouse = houseFrom(Sun.rashiIndex, idx);

    const moonInfo = MOON_TRANSIT_NOTES[mHouse];

    const jupGood = [2, 5, 7, 9, 11].includes(jHouse) ? 8 : 2;
    const venGood = [1, 2, 3, 4, 5, 8, 9, 11, 12].includes(vHouse) ? 7 : 1;
    const satAdj = [3, 6, 11].includes(sHouse) ? 6 : ([1, 4, 8, 12].includes(sHouse) ? -4 : 1);
    const sunGood = [3, 6, 10, 11].includes(suHouse) ? 6 : 1;
    const marsGood = [3, 6, 11].includes(maHouse) ? 5 : ([4, 8, 12].includes(maHouse) ? -3 : 1);
    const mercGood = [2, 4, 6, 8, 10, 11].includes(meHouse) ? 5 : 1;

    const loveScore = clampScore(74 + moonInfo.bonus.love + venGood + (jupGood > 5 ? 4 : 0));
    const careerScore = clampScore(74 + moonInfo.bonus.career + sunGood + satAdj + marsGood);
    const wealthScore = clampScore(74 + moonInfo.bonus.wealth + jupGood + mercGood + (venGood > 4 ? 3 : 0));

    const extraEn = jupGood > 5
      ? ` Jupiter's supportive aspect from house ${jHouse} adds steady wisdom and financial backing.`
      : ([3, 6, 11].includes(sHouse)
        ? ` Saturn's disciplined placement in house ${sHouse} rewards steady effort.`
        : '');
    const extraHi = jupGood > 5
      ? ` गुरु का ${jHouse}वें भाव में शुभ गोचर विवेक और आर्थिक मजबूती दे रहा है।`
      : ([3, 6, 11].includes(sHouse)
        ? ` शनि का ${sHouse}वें भाव में गोचर निरंतर परिश्रम का उत्तम फल देगा।`
        : '');

    return {
      id: meta.id,
      nameEn: rashi.nameEn,
      nameHi: rashi.nameHi,
      sanskrit: rashi.sanskrit,
      symbol: meta.symbol,
      elementEn: meta.elementEn,
      elementHi: meta.elementHi,
      rulerEn: meta.rulerEn,
      rulerHi: meta.rulerHi,
      luckyColorEn: `${meta.colorEn}`,
      luckyColorHi: `${meta.colorHi}`,
      luckyNumber: `${meta.num}, ${vara.num}`,
      vibeEn: moonInfo.vibeEn,
      vibeHi: moonInfo.vibeHi,
      moonHouse: mHouse,
      transitTagEn: `Moon in ${mHouse}${mHouse === 1 ? 'st' : mHouse === 2 ? 'nd' : mHouse === 3 ? 'rd' : 'th'} House • ${chart.nakshatra}`,
      transitTagHi: `चन्द्र गोचर: ${mHouse}वां भाव • ${nakHi}`,
      predictionEn: `${moonInfo.themeEn}${extraEn}`,
      predictionHi: `${moonInfo.themeHi}${extraHi}`,
      remedyEn: moonInfo.remedyEn,
      remedyHi: moonInfo.remedyHi,
      loveScore,
      careerScore,
      wealthScore,
    };
  });

  return { panchang, signs };
}

export const RASHIFAL_DATA = getDailyPanchangAndRashifal().signs;
