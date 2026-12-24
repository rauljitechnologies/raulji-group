import type { TranslatedLocale } from "./config";

/** Section labels the translated page template adds around the content. */
export const LABELS: Record<
  TranslatedLocale,
  {
    home: string;
    services: string;
    glance: string;
    brand: [string, string];
    explore: string;
    call: string;
    callUs: string;
    email: string;
    hours: string;
    learn: string;
    faq: string;
    cities: string;
    citiesLead: string;
    points: string[];
    nearby: string;
    breadcrumb: string;
    timeline: string;
    leadership: string;
    chairman: string;
    english: string;
    sources: string;
    related: string;
    articleNote: string;
  }
> = {
  hi: {
    home: "होम",
    services: "सेवाएँ",
    glance: "एक नज़र में",
    brand: ["हम सिर्फ़ बिज़नेस नहीं,", "भविष्य बनाते हैं।"],
    explore: "हमारी सेवाएँ देखें",
    call: "कॉल करें",
    callUs: "फ़ोन",
    email: "ईमेल",
    hours: "समय",
    learn: "विस्तार से जानें",
    faq: "आम सवाल",
    cities: "शहर के अनुसार जानकारी",
    citiesLead: "अपना शहर चुनें। हर पेज पर वहाँ के कारोबार के हिसाब से सलाह है।",
    points: ["बिज़नेस कंसल्टिंग", "बिज़नेस रजिस्ट्रेशन", "बीमा सलाह", "टेक्नोलॉजी और डिजिटल"],
    nearby: "आसपास के शहर",
    breadcrumb: "आप यहाँ हैं",
    timeline:
      "समय अनुमानित है। यह दस्तावेज़ों, सरकारी प्रक्रिया और हमारे नियंत्रण से बाहर की बातों पर निर्भर करता है।",
    leadership: "नेतृत्व",
    chairman: "चेयरमैन, राउलजी ग्रुप",
    english: "यह पेज अंग्रेज़ी में देखें",
    sources: "आधिकारिक स्रोत",
    related: "यह भी पढ़ें",
    articleNote: "यह लेख सामान्य जानकारी के लिए है और अंग्रेज़ी लेख का छोटा रूप है। नियम और फ़ीस बदलते रहते हैं; फ़ैसला लेने से पहले संबंधित विभाग या योग्य पेशेवर से मौजूदा स्थिति जाँच लें।",
  },
  gu: {
    home: "હોમ",
    services: "સેવાઓ",
    glance: "એક નજરમાં",
    brand: ["અમે માત્ર બિઝનેસ નહીં,", "ભવિષ્ય ઘડીએ છીએ."],
    explore: "અમારી સેવાઓ જુઓ",
    call: "કૉલ કરો",
    callUs: "ફોન",
    email: "ઇમેઇલ",
    hours: "સમય",
    learn: "વિગતે જાણો",
    faq: "સામાન્ય પ્રશ્નો",
    cities: "શહેર પ્રમાણે માહિતી",
    citiesLead: "તમારું શહેર પસંદ કરો. દરેક પેજ પર ત્યાંના વેપાર પ્રમાણે સલાહ છે.",
    points: ["બિઝનેસ કન્સલ્ટિંગ", "બિઝનેસ રજિસ્ટ્રેશન", "વીમા સલાહ", "ટેક્નોલોજી અને ડિજિટલ"],
    nearby: "આસપાસનાં શહેરો",
    breadcrumb: "તમે અહીં છો",
    timeline:
      "સમય અંદાજિત છે. તે દસ્તાવેજો, સરકારી પ્રક્રિયા અને અમારા નિયંત્રણ બહારની બાબતો પર આધાર રાખે છે.",
    leadership: "નેતૃત્વ",
    chairman: "ચેરમેન, રાઉલજી ગ્રુપ",
    english: "આ પેજ અંગ્રેજીમાં જુઓ",
    sources: "સત્તાવાર સ્રોત",
    related: "આ પણ વાંચો",
    articleNote: "આ લેખ સામાન્ય માહિતી માટે છે અને અંગ્રેજી લેખનું ટૂંકું રૂપ છે. નિયમો અને ફી બદલાતાં રહે છે; નિર્ણય લેતા પહેલાં સંબંધિત વિભાગ કે લાયક વ્યાવસાયિક પાસે હાલની સ્થિતિ તપાસી લો.",
  },
};

/** City names in each script, for the Gujarat page. Keyed by slug. */
export const CITY_NAMES: Record<string, Record<TranslatedLocale, string>> = {
  ahmedabad: { hi: "अहमदाबाद", gu: "અમદાવાદ" },
  amreli: { hi: "अमरेली", gu: "અમરેલી" },
  anand: { hi: "आणंद", gu: "આણંદ" },
  ankleshwar: { hi: "अंकलेश्वर", gu: "અંકલેશ્વર" },
  bharuch: { hi: "भरूच", gu: "ભરૂચ" },
  bhavnagar: { hi: "भावनगर", gu: "ભાવનગર" },
  bhuj: { hi: "भुज", gu: "ભુજ" },
  botad: { hi: "बोटाद", gu: "બોટાદ" },
  dahod: { hi: "दाहोद", gu: "દાહોદ" },
  dwarka: { hi: "द्वारका", gu: "દ્વારકા" },
  gandhidham: { hi: "गांधीधाम", gu: "ગાંધીધામ" },
  gandhinagar: { hi: "गांधीनगर", gu: "ગાંધીનગર" },
  godhra: { hi: "गोधरा", gu: "ગોધરા" },
  halol: { hi: "हालोल", gu: "હાલોલ" },
  himmatnagar: { hi: "हिम्मतनगर", gu: "હિંમતનગર" },
  jamnagar: { hi: "जामनगर", gu: "જામનગર" },
  jhalod: { hi: "झालोद", gu: "ઝાલોદ" },
  junagadh: { hi: "जूनागढ़", gu: "જૂનાગઢ" },
  kalol: { hi: "कलोल", gu: "કલોલ" },
  mehsana: { hi: "मेहसाणा", gu: "મહેસાણા" },
  modasa: { hi: "मोडासा", gu: "મોડાસા" },
  morbi: { hi: "मोरबी", gu: "મોરબી" },
  nadiad: { hi: "नडियाद", gu: "નડિયાદ" },
  navsari: { hi: "नवसारी", gu: "નવસારી" },
  palanpur: { hi: "पालनपुर", gu: "પાલનપુર" },
  patan: { hi: "पाटण", gu: "પાટણ" },
  porbandar: { hi: "पोरबंदर", gu: "પોરબંદર" },
  rajkot: { hi: "राजकोट", gu: "રાજકોટ" },
  surat: { hi: "सूरत", gu: "સુરત" },
  surendranagar: { hi: "सुरेंद्रनगर", gu: "સુરેન્દ્રનગર" },
  vadodara: { hi: "वडोदरा", gu: "વડોદરા" },
  valsad: { hi: "वलसाड", gu: "વલસાડ" },
  vapi: { hi: "वापी", gu: "વાપી" },
};
