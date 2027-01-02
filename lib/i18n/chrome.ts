import { NAV, PRIMARY_CTA, type NavGroup } from "@/lib/nav";
import { findCityBySlug } from "@/lib/city-index";
import { PROFESSIONAL_FEE, SERVICES } from "@/lib/services";
import { SITE, AUTHORITY_DISCLAIMER } from "@/lib/site";
import { NEXT_STEPS } from "@/lib/thank-you";
import { CITY_NAMES } from "./labels";
import { FORM_EN, type FormCopy } from "./form-copy";
import { localePath, type Locale, type TranslatedLocale } from "./config";

/** The cities named in the footer, headquarters first. */
const FOOTER_CITIES = ["vadodara", "ahmedabad", "surat", "rajkot", "gandhinagar", "anand", "godhra"];
const cityName = (slug: string) => findCityBySlug(slug)?.name ?? slug;

/**
 * Every string outside the page body: header, footer, action bar, consent
 * banner, enquiry form and confirmation.
 *
 * It is read on the server and passed down as props, so a page carries its own
 * language's strings and not the other two.
 *
 * Terms that people in Gujarat use in English when they do business (GST, PAN,
 * LLP, MCA) are kept as they are said. Translating them would make the page
 * harder to act on, because every form and portal prints the English term.
 */
export interface FooterLink {
  name: string;
  href: string;
  external?: boolean;
}

export interface Chrome {
  skip: string;
  strap: string;
  nav: NavGroup[];
  contact: string;
  cta: string;
  ctaHref: string;
  contactHref: string;
  homeHref: string;
  openMenu: string;
  closeMenu: string;
  language: string;
  footer: {
    about: string;
    statement: string;
    tagline: string;
    columns: { heading: string; links: FooterLink[] }[];
    /** Short dropdowns on what the group does. English only for now. */
    more?: { title: string; items: { title: string; body: string; links: FooterLink[] }[] };
    legal: FooterLink[];
    /** Linked from the legal pages, not the footer (client instruction, 2027-01-02). */
    legalMore: FooterLink[];
    contact: string;
    place: string;
    hours: string;
    cta: string;
    locations: string;
    rights: string;
    disclaimer: string;
  };
  bar: { call: string; start: string; message: string };
  whatsapp: { label: string; message: string };
  consent: {
    heading: string;
    body: string;
    privacy: string;
    privacyHref: string;
    after: string;
    decline: string;
    analytics: string;
    accept: string;
  };
}

const en: Chrome = {
  skip: "Skip to main content",
  strap: "Business consulting and registration support across Gujarat and India",
  nav: NAV,
  contact: "Contact",
  cta: PRIMARY_CTA.name,
  ctaHref: PRIMARY_CTA.href,
  contactHref: "/contact/",
  homeHref: "/",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  language: "Language",
  footer: {
    about:
      "A consulting-focused business group working with entrepreneurs and business owners on structure, registration and the decisions that come before either.",
    statement: "Leadership Built on Relationships. Trust Built for the Long Term.",
    tagline: SITE.tagline,
    /*
     * Only raulji.com's own pages (client instruction, 2027-01-02). The seven
     * cities are the ones the homepage names; the rest stay in the drawer.
     */
    columns: [
      {
        heading: "Registration",
        links: [
          ...SERVICES.map((service) => ({
            name: service.shortName === "Private Limited" ? "Private Limited Company" : service.name.replace(/ Registration$/, ""),
            href: service.path,
          })),
          // A tax registration, not a fifth structure, so it follows the four
          // rather than sitting among them (client instruction of 2026-12-16).
          { name: "GST Registration", href: "/services/gst-registration/" },
          { name: "Compare Structures", href: "/compare/" },
          { name: "All Registration", href: "/services/business-registration/" },
        ],
      },
      {
        heading: "Services",
        links: [
          // Consulting leads, because it is the primary focus of the group.
          { name: "Business Consulting", href: "/services/business-consulting/" },
          { name: "Company Compliance", href: "/services/pvt-compliance/" },
          { name: "LLP Compliance", href: "/services/llp-compliance/" },
          { name: "Insurance Services", href: "/services/insurance/" },
          { name: "All Services", href: "/services/" },
        ],
      },
      {
        heading: "Gujarat",
        links: [...FOOTER_CITIES.map((slug) => ({ name: cityName(slug), href: `/${slug}/` })), { name: "All of Gujarat", href: "/gujarat/" }],
      },
      {
        heading: "Guides",
        links: [
          { name: "Choosing a Structure", href: "/blog/how-to-choose-business-structure-india/" },
          { name: "Private Limited vs LLP", href: "/blog/private-limited-company-vs-llp/" },
          { name: "Starting in Gujarat", href: "/blog/starting-business-gujarat-registration-guide/" },
          { name: "GST in Gujarat", href: "/blog/gst-registration-gujarat-guide/" },
          { name: "Documents Required", href: "/blog/documents-required-company-registration-india/" },
          { name: "All Business Guides", href: "/blog/" },
          { name: "FAQs", href: "/faqs/" },
        ],
      },
      {
        heading: "Group",
        links: [
          { name: "About Us", href: "/about/" },
          { name: "Our Team", href: "/team/" },
          { name: "Our Clients", href: "/our-clients/" },
          { name: "Contact", href: "/contact/" },
        ],
      },
    ],
    more: {
      title: "See more about Raulji Group",
      items: [
        {
          title: "Business consulting",
          body: "Advice on business structure, planning, growth and operations. It comes first, because the structure decides the documents, the cost and the filings that follow every year.",
          links: [{ name: "Business Consulting", href: "/services/business-consulting/" }],
        },
        {
          title: "Company and firm registration",
          body: `Private Limited Company, LLP, Partnership Firm and Proprietorship. Our professional fee starts at ${PROFESSIONAL_FEE.llp} for an LLP and ${PROFESSIONAL_FEE.pvt} for a Private Limited Company. Government fees and stamp duty are separate.`,
          links: [
            { name: "Business Registration", href: "/services/business-registration/" },
            { name: "Compare Structures", href: "/compare/" },
          ],
        },
        {
          title: "GST and annual compliance",
          body: "New GST registration, changes and cancellation, and the annual filings of Private Limited companies and LLPs. We do not file monthly or quarterly GST returns.",
          links: [
            { name: "GST Registration", href: "/services/gst-registration/" },
            { name: "Annual Compliance", href: "/services/pvt-compliance/" },
          ],
        },
        {
          title: "Where we work",
          body: "We are based in Vadodara and work across Gujarat and India. Company and LLP incorporation is filed online, so founders in any state can register without visiting us.",
          links: [
            { name: "Gujarat", href: "/gujarat/" },
            { name: "Contact", href: "/contact/" },
          ],
        },
      ],
    },
    legal: [
      { name: "Privacy Policy", href: "/privacy/" },
      { name: "Terms of Service", href: "/terms/" },
      { name: "Refund Policy", href: "/refund-policy/" },
    ],
    legalMore: [
      { name: "Disclaimer", href: "/disclaimer/" },
      // The CC BY-SA licence on the Rajkot and Godhra photographs requires
      // this page to be reachable: see lib/image-credits.ts.
      { name: "Photograph Credits", href: "/image-credits/" },
    ],
    contact: "Contact",
    place: `${SITE.locality}, ${SITE.region}, India`,
    hours: SITE.hours.display,
    cta: "Talk to Our Team",
    locations: "Explore All Locations",
    rights: "All rights reserved.",
    disclaimer: AUTHORITY_DISCLAIMER,
  },
  bar: {
    call: "Call",
    start: "Start Business",
    message: "Hello Raulji Group, I would like help choosing and registering a business structure.",
  },
  whatsapp: {
    label: "Chat with Raulji Group on WhatsApp",
    message:
      "Hi Raulji Group, mujhe naya business register karwana hai. Please free consultation share karein.",
  },
  consent: {
    heading: "Cookies and measurement",
    body: "We would like to measure how people find and use this site, so we can tell which pages genuinely help. Nothing is measured until you choose. We never send your name, phone number, email or enquiry message to any analytics service. Read our",
    privacy: "privacy policy",
    privacyHref: "/privacy/",
    after: ". Pressing Escape declines.",
    decline: "Decline",
    analytics: "Analytics only",
    accept: "Accept all",
  },
};

/** The words that differ between Hindi and Gujarati; the structure is shared. */
interface Words {
  skip: string;
  strap: string;
  group: string;
  about: string;
  aboutD: string;
  techD: string;
  consulting: string;
  services: string;
  registration: string;
  registrationD: string;
  pvt: string;
  pvtD: string;
  llp: string;
  llpD: string;
  partnership: string;
  partnershipD: string;
  proprietorship: string;
  proprietorshipD: string;
  gst: string;
  gstD: string;
  insurance: string;
  compliancePvt: string;
  complianceLlp: string;
  all: string;
  allD: string;
  featureTitle: string;
  featureBody: string;
  featureCta: string;
  gujarat: string;
  resources: string;
  compare: string;
  compareD: string;
  faqs: string;
  faqsD: string;
  guides: string;
  guidesD: string;
  team: string;
  clients: string;
  contact: string;
  cta: string;
  openMenu: string;
  closeMenu: string;
  language: string;
  inEnglish: string;
  footerAbout: string;
  statement: string;
  tagline: string;
  privacy: string;
  terms: string;
  disclaimerLink: string;
  credits: string;
  place: string;
  hours: string;
  talk: string;
  locations: string;
  rights: string;
  disclaimer: string;
  call: string;
  start: string;
  message: string;
  waLabel: string;
  consent: Omit<Chrome["consent"], "privacyHref">;
}

const WORDS: Record<TranslatedLocale, Words> = {
  hi: {
    skip: "मुख्य सामग्री पर जाएँ",
    strap: "गुजरात और पूरे भारत में बिज़नेस कंसल्टिंग और रजिस्ट्रेशन",
    group: "ग्रुप",
    about: "राउलजी ग्रुप के बारे में",
    aboutD: "हम कौन हैं और कैसे काम करते हैं",
    techD: "सॉफ़्टवेयर, AI और डिजिटल काम के लिए हमारा अलग ब्रांड",
    consulting: "कंसल्टिंग",
    services: "सेवाएँ",
    registration: "बिज़नेस रजिस्ट्रेशन",
    registrationD: "चार संरचनाओं में से सही कैसे चुनें",
    pvt: "प्राइवेट लिमिटेड कंपनी",
    pvtD: "निवेश और विस्तार की योजना वाले बिज़नेस के लिए",
    llp: "LLP",
    llpD: "सीमित देनदारी चाहने वाले पार्टनरों के लिए",
    partnership: "पार्टनरशिप फ़र्म",
    partnershipD: "पार्टनरशिप डीड के साथ साझा शुरुआत",
    proprietorship: "प्रोप्राइटरशिप",
    proprietorshipD: "एक मालिक, सबसे कम काग़ज़ी काम",
    gst: "GST रजिस्ट्रेशन",
    gstD: "नया रजिस्ट्रेशन, संशोधन या रद्दीकरण",
    insurance: "बीमा सलाह",
    compliancePvt: "प्राइवेट लिमिटेड कंप्लायंस",
    complianceLlp: "LLP कंप्लायंस",
    all: "सभी सेवाएँ",
    allD: "ग्रुप की सभी सेवाएँ एक जगह",
    featureTitle: "कौन-सी संरचना सही रहेगी?",
    featureBody: "देनदारी, कंप्लायंस, टैक्स और निवेश के आधार पर चारों की तुलना करें।",
    featureCta: "तुलना देखें",
    gujarat: "गुजरात",
    resources: "जानकारी",
    compare: "संरचनाओं की तुलना",
    compareD: "प्राइवेट लिमिटेड, LLP, पार्टनरशिप और प्रोप्राइटरशिप",
    faqs: "सवाल-जवाब",
    faqsD: "सबसे ज़्यादा पूछे जाने वाले सवाल",
    guides: "बिज़नेस गाइड",
    guidesD: "GST, कंपनी और बीमा पर लेख",
    team: "हमारी टीम",
    clients: "हमारे क्लाइंट",
    contact: "संपर्क",
    cta: "विशेषज्ञ से बात करें",
    openMenu: "मेनू खोलें",
    closeMenu: "मेनू बंद करें",
    language: "भाषा",
    inEnglish: "अंग्रेज़ी में",
    footerAbout:
      "कंसल्टिंग पर केंद्रित बिज़नेस ग्रुप। हम उद्यमियों और व्यवसाय मालिकों के साथ संरचना, रजिस्ट्रेशन और उससे पहले के फ़ैसलों पर काम करते हैं।",
    statement: "नेतृत्व जो रिश्तों पर बना है। भरोसा जो लंबे समय के लिए है।",
    tagline: "हम सिर्फ़ बिज़नेस नहीं, भविष्य बनाते हैं।",
    privacy: "गोपनीयता नीति",
    terms: "सेवा की शर्तें",
    disclaimerLink: "अस्वीकरण",
    credits: "फ़ोटो क्रेडिट",
    place: "वडोदरा, गुजरात, भारत",
    hours: "सोमवार से शनिवार, सुबह 9:00 से शाम 7:00",
    talk: "हमारी टीम से बात करें",
    locations: "गुजरात के सभी शहर देखें",
    rights: "सर्वाधिकार सुरक्षित।",
    disclaimer:
      "राउलजी ग्रुप एक निजी बिज़नेस-सर्विस फ़र्म है। हम सरकारी विभाग नहीं हैं और कॉर्पोरेट कार्य मंत्रालय (MCA), GST विभाग या किसी अन्य प्राधिकरण से संबद्ध नहीं हैं। हम आपकी ओर से आवेदन तैयार करके फ़ाइल करते हैं; मंज़ूरी देना संबंधित प्राधिकरण का अधिकार है।",
    call: "कॉल करें",
    start: "शुरुआत करें",
    message: "नमस्ते राउलजी ग्रुप, मुझे सही बिज़नेस संरचना चुनने और रजिस्टर कराने में मदद चाहिए।",
    waLabel: "WhatsApp पर राउलजी ग्रुप से बात करें",
    consent: {
      heading: "कुकीज़ और मापन",
      body: "हम मापना चाहते हैं कि लोग इस साइट तक कैसे पहुँचते हैं और इसका उपयोग कैसे करते हैं, ताकि पता चले कि कौन-से पेज सच में काम के हैं। आपके चुनने से पहले कुछ भी मापा नहीं जाता। आपका नाम, फ़ोन, ईमेल या संदेश किसी एनालिटिक्स सेवा को नहीं भेजा जाता। पढ़ें हमारी",
      privacy: "गोपनीयता नीति",
      after: "। Escape दबाने पर अस्वीकार माना जाएगा।",
      decline: "अस्वीकार",
      analytics: "सिर्फ़ एनालिटिक्स",
      accept: "सभी स्वीकार",
    },
  },
  gu: {
    skip: "મુખ્ય સામગ્રી પર જાઓ",
    strap: "ગુજરાત અને સમગ્ર ભારતમાં બિઝનેસ કન્સલ્ટિંગ અને રજિસ્ટ્રેશન",
    group: "ગ્રુપ",
    about: "રાઉલજી ગ્રુપ વિશે",
    aboutD: "અમે કોણ છીએ અને કેવી રીતે કામ કરીએ છીએ",
    techD: "સોફ્ટવેર, AI અને ડિજિટલ કામ માટે અમારી અલગ બ્રાન્ડ",
    consulting: "કન્સલ્ટિંગ",
    services: "સેવાઓ",
    registration: "બિઝનેસ રજિસ્ટ્રેશન",
    registrationD: "ચાર માળખામાંથી યોગ્ય કેવી રીતે પસંદ કરવું",
    pvt: "પ્રાઇવેટ લિમિટેડ કંપની",
    pvtD: "રોકાણ અને વિસ્તરણનું આયોજન ધરાવતા બિઝનેસ માટે",
    llp: "LLP",
    llpD: "મર્યાદિત જવાબદારી ઇચ્છતા ભાગીદારો માટે",
    partnership: "ભાગીદારી પેઢી",
    partnershipD: "ભાગીદારી ખત સાથે સહિયારી શરૂઆત",
    proprietorship: "પ્રોપ્રાઇટરશિપ",
    proprietorshipD: "એક માલિક, સૌથી ઓછું કાગળકામ",
    gst: "GST રજિસ્ટ્રેશન",
    gstD: "નવું રજિસ્ટ્રેશન, સુધારો અથવા રદ કરાવવું",
    insurance: "વીમા સલાહ",
    compliancePvt: "પ્રાઇવેટ લિમિટેડ કમ્પ્લાયન્સ",
    complianceLlp: "LLP કમ્પ્લાયન્સ",
    all: "બધી સેવાઓ",
    allD: "ગ્રુપની બધી સેવાઓ એક જગ્યાએ",
    featureTitle: "કયું માળખું યોગ્ય રહેશે?",
    featureBody: "જવાબદારી, કમ્પ્લાયન્સ, ટેક્સ અને રોકાણના આધારે ચારેયની સરખામણી કરો.",
    featureCta: "સરખામણી જુઓ",
    gujarat: "ગુજરાત",
    resources: "માહિતી",
    compare: "માળખાંની સરખામણી",
    compareD: "પ્રાઇવેટ લિમિટેડ, LLP, ભાગીદારી અને પ્રોપ્રાઇટરશિપ",
    faqs: "પ્રશ્નો અને જવાબો",
    faqsD: "સૌથી વધુ પૂછાતા પ્રશ્નો",
    guides: "બિઝનેસ ગાઇડ",
    guidesD: "GST, કંપની અને વીમા પર લેખો",
    team: "અમારી ટીમ",
    clients: "અમારા ક્લાયન્ટ",
    contact: "સંપર્ક",
    cta: "નિષ્ણાત સાથે વાત કરો",
    openMenu: "મેનૂ ખોલો",
    closeMenu: "મેનૂ બંધ કરો",
    language: "ભાષા",
    inEnglish: "અંગ્રેજીમાં",
    footerAbout:
      "કન્સલ્ટિંગ પર કેન્દ્રિત બિઝનેસ ગ્રુપ. અમે ઉદ્યોગસાહસિકો અને વ્યવસાય માલિકો સાથે માળખું, રજિસ્ટ્રેશન અને તે પહેલાંના નિર્ણયો પર કામ કરીએ છીએ.",
    statement: "સંબંધો પર ઘડાયેલું નેતૃત્વ. લાંબા ગાળા માટેનો વિશ્વાસ.",
    tagline: "અમે માત્ર બિઝનેસ નહીં, ભવિષ્ય ઘડીએ છીએ.",
    privacy: "ગોપનીયતા નીતિ",
    terms: "સેવાની શરતો",
    disclaimerLink: "અસ્વીકરણ",
    credits: "ફોટો ક્રેડિટ",
    place: "વડોદરા, ગુજરાત, ભારત",
    hours: "સોમવારથી શનિવાર, સવારે 9:00 થી સાંજે 7:00",
    talk: "અમારી ટીમ સાથે વાત કરો",
    locations: "ગુજરાતનાં બધાં શહેરો જુઓ",
    rights: "સર્વ હક સુરક્ષિત.",
    disclaimer:
      "રાઉલજી ગ્રુપ એક ખાનગી બિઝનેસ-સર્વિસ ફર્મ છે. અમે સરકારી વિભાગ નથી અને કોર્પોરેટ બાબતોના મંત્રાલય (MCA), GST વિભાગ કે અન્ય કોઈ સત્તામંડળ સાથે જોડાયેલા નથી. અમે તમારા વતી અરજી તૈયાર કરીને ફાઇલ કરીએ છીએ; મંજૂરી આપવાનો અધિકાર સંબંધિત સત્તામંડળનો છે.",
    call: "કૉલ કરો",
    start: "શરૂઆત કરો",
    message: "નમસ્તે રાઉલજી ગ્રુપ, મને યોગ્ય બિઝનેસ માળખું પસંદ કરવામાં અને રજિસ્ટર કરાવવામાં મદદ જોઈએ છે.",
    waLabel: "WhatsApp પર રાઉલજી ગ્રુપ સાથે વાત કરો",
    consent: {
      heading: "કૂકીઝ અને માપન",
      body: "લોકો આ સાઇટ સુધી કેવી રીતે પહોંચે છે અને તેનો ઉપયોગ કેવી રીતે કરે છે તે અમે માપવા માગીએ છીએ, જેથી કયાં પેજ ખરેખર ઉપયોગી છે તે જાણી શકાય. તમે પસંદ ન કરો ત્યાં સુધી કંઈ માપવામાં આવતું નથી. તમારું નામ, ફોન, ઇમેઇલ કે સંદેશ કોઈ એનાલિટિક્સ સેવાને મોકલાતો નથી. વાંચો અમારી",
      privacy: "ગોપનીયતા નીતિ",
      after: ". Escape દબાવવાથી અસ્વીકાર ગણાશે.",
      decline: "અસ્વીકાર",
      analytics: "માત્ર એનાલિટિક્સ",
      accept: "બધું સ્વીકારો",
    },
  },
};

function translated(locale: TranslatedLocale): Chrome {
  const w = WORDS[locale];
  const to = (path: string) => localePath(path, locale);
  // Pages with no translation say so before the click, not after it.
  const english = (name: string) => `${name} (${w.inEnglish})`;

  const structures = [
    { name: w.pvt, href: to("/services/pvt-registration/"), description: w.pvtD },
    { name: w.llp, href: to("/services/llp-registration/"), description: w.llpD },
    { name: w.partnership, href: to("/services/partnership-registration/"), description: w.partnershipD },
    {
      name: w.proprietorship,
      href: to("/services/proprietorship-registration/"),
      description: w.proprietorshipD,
    },
  ];
  const technologies = { name: "Raulji Technologies", href: SITE.technologies, external: true };

  return {
    skip: w.skip,
    strap: w.strap,
    nav: [
      {
        name: w.group,
        href: to("/about/"),
        links: [
          { name: w.about, href: to("/about/"), description: w.aboutD },
          { name: w.team, href: to("/team/") },
          { name: w.clients, href: to("/our-clients/") },
          { ...technologies, description: w.techD },
        ],
      },
      { name: w.consulting, href: to("/services/business-consulting/"), links: [] },
      {
        name: w.services,
        href: to("/services/"),
        links: [
          { name: w.registration, href: to("/services/business-registration/"), description: w.registrationD },
          ...structures,
          { name: w.gst, href: to("/services/gst-registration/"), description: w.gstD },
          { name: w.all, href: to("/services/"), description: w.allD },
        ],
        feature: {
          title: w.featureTitle,
          body: w.featureBody,
          href: to("/compare/"),
          cta: w.featureCta,
        },
      },
      { name: w.gujarat, href: to("/gujarat/"), links: [] },
      {
        name: w.resources,
        links: [
          { name: w.compare, href: to("/compare/"), description: w.compareD },
          { name: w.faqs, href: to("/faqs/"), description: w.faqsD },
          { name: w.guides, href: to("/blog/"), description: w.guidesD },
        ],
      },
    ],
    contact: w.contact,
    cta: w.cta,
    ctaHref: to("/contact/"),
    contactHref: to("/contact/"),
    homeHref: to("/"),
    openMenu: w.openMenu,
    closeMenu: w.closeMenu,
    language: w.language,
    footer: {
      about: w.footerAbout,
      statement: w.statement,
      tagline: w.tagline,
      columns: [
        {
          heading: w.registration,
          links: [
            ...structures.map(({ name, href }) => ({ name, href })),
            { name: w.gst, href: to("/services/gst-registration/") },
            { name: w.compare, href: to("/compare/") },
          ],
        },
        {
          heading: w.services,
          links: [
            { name: w.consulting, href: to("/services/business-consulting/") },
            { name: w.registration, href: to("/services/business-registration/") },
            { name: w.insurance, href: to("/services/insurance/") },
            { name: w.all, href: to("/services/") },
          ],
        },
        {
          heading: w.gujarat,
          links: [
            ...FOOTER_CITIES.map((slug) => ({ name: CITY_NAMES[slug]?.[locale] ?? cityName(slug), href: to(`/${slug}/`) })),
            { name: w.locations, href: to("/gujarat/") },
          ],
        },
        {
          heading: w.resources,
          links: [
            { name: w.guides, href: to("/blog/") },
            { name: w.faqs, href: to("/faqs/") },
          ],
        },
        {
          heading: w.group,
          links: [
            { name: w.about, href: to("/about/") },
            { name: w.team, href: to("/team/") },
            { name: w.clients, href: to("/our-clients/") },
            { name: w.contact, href: to("/contact/") },
          ],
        },
      ],
      legal: [
        { name: w.privacy, href: to("/privacy/") },
        { name: w.terms, href: to("/terms/") },
        // English only, like the credits page.
        { name: english(locale === "hi" ? "रिफ़ंड नीति" : "રિફંડ નીતિ"), href: "/refund-policy/" },
      ],
      legalMore: [
        { name: w.disclaimerLink, href: to("/disclaimer/") },
        { name: english(w.credits), href: "/image-credits/" },
      ],
      contact: w.contact,
      place: w.place,
      hours: w.hours,
      cta: w.talk,
      locations: w.locations,
      rights: w.rights,
      disclaimer: w.disclaimer,
    },
    bar: { call: w.call, start: w.start, message: w.message },
    whatsapp: { label: w.waLabel, message: w.message },
    consent: { ...w.consent, privacyHref: to("/privacy/") },
  };
}

export function getChrome(locale: Locale): Chrome {
  return locale === "en" ? en : translated(locale);
}

const FORM_HI: FormCopy = {
  heading: "अपनी ज़रूरत बताएँ",
  lead: "बताइए आपको क्या चाहिए। राउलजी ग्रुप की टीम आपसे संपर्क करेगी।",
  need: "आपको किस काम में मदद चाहिए?",
  needPlaceholder: "सेवा चुनें",
  groups: {
    Consulting: "कंसल्टिंग",
    "Business Registration": "बिज़नेस रजिस्ट्रेशन",
    "Something else": "अन्य",
  },
  options: {
    "Business Consulting": "बिज़नेस कंसल्टिंग",
    "Private Limited": "प्राइवेट लिमिटेड कंपनी",
    LLP: "LLP",
    Partnership: "पार्टनरशिप फ़र्म",
    Proprietorship: "प्रोप्राइटरशिप",
    "Not sure yet, help me choose": "तय नहीं है, चुनने में मदद चाहिए",
    "GST Registration": "GST रजिस्ट्रेशन",
    Insurance: "बीमा",
    "Technology or digital work": "टेक्नोलॉजी या डिजिटल काम",
    Other: "अन्य",
  },
  name: "आपका नाम",
  namePlaceholder: "पूरा नाम",
  phone: "फ़ोन / WhatsApp",
  phonePlaceholder: "10 अंकों का मोबाइल नंबर",
  email: "ईमेल",
  business: "बिज़नेस / कंपनी का नाम",
  businessPlaceholder: "मौजूदा या सोचा हुआ नाम",
  city: "शहर",
  cityPlaceholder: "जैसे वडोदरा",
  message: "और कुछ जो हमें जानना चाहिए?",
  messagePlaceholder: "पार्टनरों की संख्या, काम का प्रकार, कोई समय-सीमा...",
  submit: "बिज़नेस मार्गदर्शन लें",
  sending: "भेजा जा रहा है",
  privacy: "आपकी जानकारी सिर्फ़ इस पूछताछ का जवाब देने के लिए उपयोग होगी। बात करना चाहेंगे?",
  call: "कॉल करें",
  errors: {
    name: "कृपया अपना नाम लिखें।",
    phone: "10 अंकों का सही मोबाइल नंबर लिखें।",
    email: "सही ईमेल पता लिखें।",
    server: `पूछताछ भेजी नहीं जा सकी। दोबारा कोशिश करें या ${SITE.phone.display} पर कॉल करें।`,
    network: `नेटवर्क की समस्या के कारण पूछताछ नहीं भेजी जा सकी। दोबारा कोशिश करें या ${SITE.phone.display} पर कॉल करें।`,
  },
  confirmHeading: "धन्यवाद। आपकी पूछताछ हमें मिल गई है।",
  confirmBody: "राउलजी ग्रुप के प्रतिनिधि आपकी दी हुई जानकारी पर आपसे संपर्क करेंगे।",
  urgent: "ज़रूरी मामला हो तो कॉल करें:",
  next: "आगे क्या होगा, देखें",
};

const FORM_GU: FormCopy = {
  heading: "તમારી જરૂરિયાત જણાવો",
  lead: "તમને શું જોઈએ છે તે જણાવો. રાઉલજી ગ્રુપની ટીમ તમારો સંપર્ક કરશે.",
  need: "તમને કયા કામમાં મદદ જોઈએ છે?",
  needPlaceholder: "સેવા પસંદ કરો",
  groups: {
    Consulting: "કન્સલ્ટિંગ",
    "Business Registration": "બિઝનેસ રજિસ્ટ્રેશન",
    "Something else": "અન્ય",
  },
  options: {
    "Business Consulting": "બિઝનેસ કન્સલ્ટિંગ",
    "Private Limited": "પ્રાઇવેટ લિમિટેડ કંપની",
    LLP: "LLP",
    Partnership: "ભાગીદારી પેઢી",
    Proprietorship: "પ્રોપ્રાઇટરશિપ",
    "Not sure yet, help me choose": "નક્કી નથી, પસંદ કરવામાં મદદ જોઈએ છે",
    "GST Registration": "GST રજિસ્ટ્રેશન",
    Insurance: "વીમો",
    "Technology or digital work": "ટેક્નોલોજી અથવા ડિજિટલ કામ",
    Other: "અન્ય",
  },
  name: "તમારું નામ",
  namePlaceholder: "પૂરું નામ",
  phone: "ફોન / WhatsApp",
  phonePlaceholder: "10 અંકનો મોબાઇલ નંબર",
  email: "ઇમેઇલ",
  business: "બિઝનેસ / કંપનીનું નામ",
  businessPlaceholder: "હાલનું અથવા વિચારેલું નામ",
  city: "શહેર",
  cityPlaceholder: "જેમ કે વડોદરા",
  message: "બીજું કંઈ જે અમારે જાણવું જોઈએ?",
  messagePlaceholder: "ભાગીદારોની સંખ્યા, કામનો પ્રકાર, કોઈ સમયમર્યાદા...",
  submit: "બિઝનેસ માર્ગદર્શન મેળવો",
  sending: "મોકલાઈ રહ્યું છે",
  privacy: "તમારી માહિતીનો ઉપયોગ માત્ર આ પૂછપરછનો જવાબ આપવા માટે થશે. વાત કરવી છે?",
  call: "કૉલ કરો",
  errors: {
    name: "કૃપા કરીને તમારું નામ લખો.",
    phone: "10 અંકનો સાચો મોબાઇલ નંબર લખો.",
    email: "સાચું ઇમેઇલ સરનામું લખો.",
    server: `પૂછપરછ મોકલી શકાઈ નથી. ફરી પ્રયાસ કરો અથવા ${SITE.phone.display} પર કૉલ કરો.`,
    network: `નેટવર્કની સમસ્યાને કારણે પૂછપરછ મોકલી શકાઈ નથી. ફરી પ્રયાસ કરો અથવા ${SITE.phone.display} પર કૉલ કરો.`,
  },
  confirmHeading: "આભાર. તમારી પૂછપરછ અમને મળી ગઈ છે.",
  confirmBody: "રાઉલજી ગ્રુપના પ્રતિનિધિ તમે આપેલી માહિતી પર તમારો સંપર્ક કરશે.",
  urgent: "તાકીદની બાબત હોય તો કૉલ કરો:",
  next: "આગળ શું થશે તે જુઓ",
};

export function getFormCopy(locale: Locale): FormCopy {
  return { en: FORM_EN, hi: FORM_HI, gu: FORM_GU }[locale];
}

/** What happens after an enquiry, for the confirmation page. */
export const CONFIRMATION_STEPS: Record<Locale, { heading: string; steps: { title: string; body: string }[] }> = {
  en: { heading: "What happens next", steps: NEXT_STEPS },
  hi: {
    heading: "आगे क्या होगा",
    steps: [
      { title: "हम संपर्क करेंगे", body: "टीम का सदस्य आपके दिए हुए नंबर पर संपर्क करेगा। कॉल से WhatsApp आसान हो तो बता दें।" },
      { title: "आपकी बात समझेंगे", body: "आप क्या बना रहे हैं, कौन-कौन शामिल है और आगे क्या चाहिए। इस चरण में कुछ फ़ाइल, साइन या भुगतान नहीं होता।" },
      { title: "सब कुछ लिखित में", body: "हमारी सलाह, ज़रूरी दस्तावेज़ और ख़र्च लिखित में मिलेगा, ताकि आप पूरी तस्वीर देखकर फ़ैसला करें।" },
    ],
  },
  gu: {
    heading: "આગળ શું થશે",
    steps: [
      { title: "અમે સંપર્ક કરીશું", body: "ટીમના સભ્ય તમે આપેલા નંબર પર સંપર્ક કરશે. કૉલ કરતાં WhatsApp સહેલું હોય તો જણાવજો." },
      { title: "તમારી વાત સમજીશું", body: "તમે શું ઊભું કરી રહ્યા છો, કોણ સામેલ છે અને આગળ શું જોઈએ છે. આ તબક્કે કંઈ ફાઇલ, સહી કે ચુકવણી થતી નથી." },
      { title: "બધું લેખિતમાં", body: "અમારી સલાહ, જરૂરી દસ્તાવેજો અને ખર્ચ લેખિતમાં મળશે, જેથી તમે આખું ચિત્ર જોઈને નિર્ણય લઈ શકો." },
    ],
  },
};
