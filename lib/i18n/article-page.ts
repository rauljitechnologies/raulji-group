import { ARTICLES, getArticle, type Category } from "@/lib/blog";
import type { TranslatedLocale } from "./config";
import { INSURANCE_ARTICLES } from "./content/blog/insurance";
import { REGISTRATION_ARTICLES } from "./content/blog/registrations";
import { STRUCTURE_ARTICLES } from "./content/blog/structure";
import type { ArticleSet } from "./content/blog/types";
import type { Block, PageContent, PageSet } from "./types";

const TEXT: ArticleSet = { ...STRUCTURE_ARTICLES, ...REGISTRATION_ARTICLES, ...INSURANCE_ARTICLES };

const WORDS = {
  hi: {
    lang: "hi-IN",
    updated: "अपडेट",
    business: "अपने मामले पर बात करें",
    insurance: "अपने परिवार के बीमा पर बात करें",
    groups: { structure: "संरचना और कंपनी", registration: "GST और दूसरे रजिस्ट्रेशन", insurance: "हेल्थ इंश्योरेंस" },
  },
  gu: {
    lang: "gu-IN",
    updated: "અપડેટ",
    business: "તમારા કેસ વિશે વાત કરો",
    insurance: "તમારા પરિવારના વીમા વિશે વાત કરો",
    groups: { structure: "માળખું અને કંપની", registration: "GST અને બીજાં રજિસ્ટ્રેશન", insurance: "હેલ્થ ઇન્શ્યોરન્સ" },
  },
} as const;

const INSURANCE: Category = "Insurance Awareness";

/** "| Raulji Group" where it fits in 60 characters, "| Raulji" where it does not. */
const withBrand = (title: string) =>
  `${title} | Raulji Group`.length <= 60 ? `${title} | Raulji Group` : `${title} | Raulji`;

export function articlePage(locale: TranslatedLocale, slug: string): PageContent {
  const article = getArticle(slug);
  const text = TEXT[slug]?.[locale];
  if (!article || !text) throw new Error(`No ${locale} version of the guide "${slug}"`);

  const w = WORDS[locale];
  const insurance = article.category === INSURANCE;
  const date = new Intl.DateTimeFormat(`${w.lang}-u-nu-latn`, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(article.updated));

  return {
    title: withBrand(text.t),
    description: text.d,
    h1: text.t,
    crumb: text.t,
    eyebrow: `${w.updated}: ${date}`,
    lead: text.l,
    need: insurance ? "Insurance" : undefined,
    blocks: text.b,
    faqs: text.f,
    cta: insurance ? w.insurance : w.business,
  };
}

function indexBlocks(locale: TranslatedLocale): Block[] {
  const { groups } = WORDS[locale];
  const card = (slug: string): [string, string, string] => [
    TEXT[slug]![locale].t,
    TEXT[slug]![locale].d,
    `/blog/${slug}/`,
  ];
  const slugs = ARTICLES.map((article) => article.slug);
  const block = (h: string, set: ArticleSet): Block => ({
    t: "cards",
    h,
    items: slugs.filter((slug) => set[slug]).map(card),
  });
  return [
    block(groups.registration, REGISTRATION_ARTICLES),
    block(groups.structure, STRUCTURE_ARTICLES),
    block(groups.insurance, INSURANCE_ARTICLES),
  ];
}

export const BLOG_INDEX: PageSet = {
  hi: {
    title: "बिज़नेस गाइड हिंदी में: GST, कंपनी | Raulji Group",
    description:
      "GST, कंपनी और LLP रजिस्ट्रेशन, Udyam, FSSAI, ट्रेडमार्क और हेल्थ इंश्योरेंस पर आसान हिंदी में गाइड। हर लेख में आधिकारिक स्रोत, सही तारीख़ें और फ़ॉर्म के नाम।",
    h1: "बिज़नेस गाइड, आसान हिंदी में",
    crumb: "बिज़नेस गाइड",
    eyebrow: "बिज़नेस गाइड",
    lead: "रजिस्ट्रेशन, टैक्स और बीमा के वे सवाल जो फ़ैसला लेने से पहले पूछने चाहिए। हर लेख के अंत में आधिकारिक स्रोत दिए हैं।",
    blocks: indexBlocks("hi"),
    cta: "अपना सवाल पूछें",
  },
  gu: {
    title: "બિઝનેસ ગાઇડ ગુજરાતીમાં: GST, કંપની | Raulji Group",
    description:
      "GST, કંપની અને LLP રજિસ્ટ્રેશન, Udyam, FSSAI, ટ્રેડમાર્ક અને હેલ્થ ઇન્શ્યોરન્સ પર સરળ ગુજરાતીમાં ગાઇડ. દરેક લેખમાં સત્તાવાર સ્રોત, સાચી તારીખો અને ફોર્મનાં નામ.",
    h1: "બિઝનેસ ગાઇડ, સરળ ગુજરાતીમાં",
    crumb: "બિઝનેસ ગાઇડ",
    eyebrow: "બિઝનેસ ગાઇડ",
    lead: "રજિસ્ટ્રેશન, ટેક્સ અને વીમાના એ પ્રશ્નો જે નિર્ણય લેતા પહેલાં પૂછવા જોઈએ. દરેક લેખના અંતે સત્તાવાર સ્રોત આપેલા છે.",
    blocks: indexBlocks("gu"),
    cta: "તમારો પ્રશ્ન પૂછો",
  },
};
