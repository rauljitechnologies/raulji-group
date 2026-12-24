import { CITY_TEXT } from "./content/cities";
import { FEES, STRUCTURE_CARDS } from "./content/group";
import type { TranslatedLocale } from "./config";
import { CITY_NAMES } from "./labels";
import type { PageContent } from "./types";

/**
 * A city page: the city's own text from content/cities.ts, then the parts that
 * are the same everywhere (the four structures and the fees), kept short so the
 * local text is what the page is about.
 */
export function cityPage(locale: TranslatedLocale, slug: string): PageContent {
  const text = CITY_TEXT[slug]?.[locale];
  const name = CITY_NAMES[slug]?.[locale];
  if (!text || !name) throw new Error(`No ${locale} content for the city "${slug}"`);

  const base = slug === "vadodara";
  if (locale === "hi") {
    return {
      title: `${name} में बिज़नेस रजिस्ट्रेशन | Raulji Group`,
      description: `${name} में कंपनी, LLP, पार्टनरशिप और GST रजिस्ट्रेशन। ${text.trades} से जुड़े कारोबार के लिए सही संरचना, अनुमानित समय और फ़ीस जानें।`,
      h1: `${name} में बिज़नेस रजिस्ट्रेशन और सलाह`,
      crumb: name,
      eyebrow: text.trades,
      lead: text.lead,
      alt: `${name} का एक दृश्य`,
      blocks: [
        { t: "prose", h: `${name} का कारोबार`, p: [text.economy] },
        { t: "prose", h: "यहाँ कौन-सी संरचना ठीक रहती है", p: [text.advice] },
        { t: "cards", h: "चारों संरचनाएँ देखें", items: STRUCTURE_CARDS.hi },
        { t: "table", h: "समय और शुरुआती फ़ीस", ...FEES.hi },
      ],
      faqs: [
        base
          ? ["क्या मैं वडोदरा में मिल सकता हूँ?", "हाँ, हम वडोदरा में ही हैं। पहले कॉल करके समय तय कर लें।"]
          : [`क्या ${name} में आपका ऑफ़िस है?`, `नहीं। हम वडोदरा से ${name} के कारोबारों के साथ काम करते हैं। कंपनी और LLP का रजिस्ट्रेशन ऑनलाइन फ़ाइल होता है और दस्तावेज़ डिजिटल रूप से भेजे जाते हैं।`],
      ],
      cta: `${name} में अपना बिज़नेस शुरू करें`,
    };
  }
  return {
    title: `${name}માં બિઝનેસ રજિસ્ટ્રેશન | Raulji Group`,
    description: `${name}માં કંપની, LLP, ભાગીદારી અને GST રજિસ્ટ્રેશન. ${text.trades} સાથે જોડાયેલા ધંધા માટે યોગ્ય માળખું, અંદાજિત સમય અને ફી જાણો.`,
    h1: `${name}માં બિઝનેસ રજિસ્ટ્રેશન અને સલાહ`,
    crumb: name,
    eyebrow: text.trades,
    lead: text.lead,
    alt: `${name}નું એક દૃશ્ય`,
    blocks: [
      { t: "prose", h: `${name}નો વેપાર`, p: [text.economy] },
      { t: "prose", h: "અહીં કયું માળખું બરાબર રહે છે", p: [text.advice] },
      { t: "cards", h: "ચારેય માળખાં જુઓ", items: STRUCTURE_CARDS.gu },
      { t: "table", h: "સમય અને શરૂઆતની ફી", ...FEES.gu },
    ],
    faqs: [
      base
        ? ["હું વડોદરામાં રૂબરૂ મળી શકું?", "હા, અમે વડોદરામાં જ છીએ. પહેલાં કૉલ કરીને સમય નક્કી કરી લો."]
        : [`${name}માં તમારી ઓફિસ છે?`, `ના. અમે વડોદરાથી ${name}ના ધંધા સાથે કામ કરીએ છીએ. કંપની અને LLP નું રજિસ્ટ્રેશન ઓનલાઇન ફાઇલ થાય છે અને દસ્તાવેજો ડિજિટલી મોકલાય છે.`],
    ],
    cta: `${name}માં તમારો બિઝનેસ શરૂ કરો`,
  };
}
