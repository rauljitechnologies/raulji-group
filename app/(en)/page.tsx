import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  ClipboardList,
  Cloud,
  Code2,
  Compass,
  FileText,
  Handshake,
  Landmark,
  Layers,
  Lightbulb,
  Link2,
  Mail,
  MapPin,
  MessagesSquare,
  Phone,
  ReceiptText,
  Route,
  Scale,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  Target,
  TrendingUp,
  Truck,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import companyTechPhoto from "@/public/photos/home-companyTech.webp";
import consultingPhoto from "@/public/photos/home-consulting.webp";
import ctaPhoto from "@/public/photos/cities/vadodara/palace-domes.webp";
import structuresPhoto from "@/public/photos/services-hub/structures.webp";
import understandPhoto from "@/public/photos/services-hub/registration.webp";
import advisePhoto from "@/public/photos/services-hub/consulting.webp";
import preparePhoto from "@/public/photos/city-services/documents.webp";
import approvalPhoto from "@/public/photos/services-hub/technology.webp";
import ongoingPhoto from "@/public/photos/services-hub/pvt-compliance.webp";
import gstPhoto from "@/public/photos/services/gst-registration-shop-owner-counter.webp";
import filesPhoto from "@/public/photos/services/private-limited-company-incorporation-documents.webp";
import pvtPhoto from "@/public/photos/services/private-limited-company-registration-india.webp";
import llpPhoto from "@/public/photos/services/llp-registration-india.webp";
import partnershipPhoto from "@/public/photos/services/partnership-firm-registration-india.webp";
import proprietorPhoto from "@/public/photos/services/proprietorship-registration-india.webp";
import { TimelineBars } from "@/components/shared/structure-cards";
import { BenefitCards } from "@/components/shared/benefit-cards";
import { ScrollRow } from "@/components/shared/scroll-row";
import { ScrollSpy } from "@/components/shared/scroll-spy";
import { getCity } from "@/lib/cities";
import { STRUCTURE_META } from "@/lib/structure-meta";
import { QuestionPicker, type Question } from "@/components/shared/question-picker";
import { HomeTabs } from "@/components/shared/home-tabs";
import { HomeOffer } from "@/components/shared/home-offer";
import { HomeHero } from "@/components/shared/home-hero";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { TrackedLink } from "@/components/ui/tracked-link";
import { LeadForm } from "@/components/forms/lead-form";
import { StructureFeeTable } from "@/components/shared/structure-fee-table";
import { StructureCallCta } from "@/components/shared/structure-call-cta";
import { Testimonials } from "@/components/shared/testimonials";
import { JsonLd } from "@/components/ui/json-ld";
import { CITY_CARD_PHOTOS } from "@/lib/city-photos";
import { LocationDrawerTrigger } from "@/components/shared/location-drawer";
import { GuideCards } from "@/components/pages/service-kit";
import { HOME_ANSWERS } from "@/lib/home-faqs";
import { findCityBySlug } from "@/lib/city-index";
import { PROFESSIONAL_FEE, SERVICES } from "@/lib/services";
import { SITE, LEADERSHIP, telHref, mailHref } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { faqSchema, graph, homeServiceListSchema } from "@/lib/schema";
import { H2, H2_DARK } from "@/lib/typography";

export const metadata = pageMeta({
  /*
   * Changed 2026-10-18 on the client's explicit instruction, overriding
   * master rule 5. That rule fixed the title as "Raulji Group | Business
   * Consulting & Solutions" and its 2026-10-16 note had already rejected a
   * registration-led, geography-qualified title once. The client was shown
   * that conflict and chose this wording anyway, so the rule is amended
   * rather than quietly broken -- see CLAUDE.md rule 5.
   *
   * The client's wording ran to 67 characters, past the ~60 where Google
   * truncates and longer than any of the other 94 pages. "Services" is
   * dropped to bring it to 58; nothing else changed.
   */
  title: "Business Consulting & Registration in India | Raulji Group",
  /*
   * Resolved 2026-10-18. The design brief's section 18 wording ran to 165
   * characters and master rule 5's to 187, both past the ~160 where Google
   * truncates; the 2026-10-17 audit flagged this and could not resolve it,
   * because trimming approved brand copy is the client's call.
   *
   * The client's deployment prompt then supplied its own candidate and asked
   * for it to be validated and adjusted before implementation. That candidate
   * is 163 characters, so it is adjusted here to 155: "business structure
   * selection" becomes "business structuring", which is the term already used
   * in SITE.description and master rule 8, and nothing else changes.
   *
   * Consulting still leads, and the scope stays India-wide (master rule 5:
   * not Gujarat-only, not registration-only).
   */
  description:
    "Raulji Group helps entrepreneurs and businesses with business consulting, business structuring, registration and related services across Gujarat and India.",
  path: "/",
  ogHeadline: "We Don't Just Build Businesses. We Build Futures.",
});

/*
 * Homepage body, built to the "Raulji Home" design (claude.ai/design).
 *
 * The header and footer are the site-wide ones and are not part of this file.
 *
 * The layout, section order and visual language follow the design. Its
 * placeholder content was not carried over where it breaks the master rules:
 *
 * - "500+ Businesses Supported" and "9+ Years of Experience" are unverified
 *   (master rule 13). The key-facts band keeps its shape but states only
 *   verified facts, with no count-up animation.
 * - The design's phone number, email and hours were placeholders. The real
 *   ones come from SITE.
 * - "Response within one working day", "Free first consultation" and the
 *   language list are unverified promises (master rule 23), so they are gone.
 *   On 2026-12-19 the client confirmed one specific offer, a free 15-minute
 *   structure consultation, which the structure table's CTA now names. The
 *   other two remain unverified and absent.
 * - GST, legal and documentation services were removed from the group's
 *   offering on 2026-09-16 (master rule 15), so the journey band and the
 *   consulting list describe what the group actually does.
 * - Photographs are self-hosted WebP. The closing section shows the Laxmi
 *   Vilas Palace in Vadodara since 2026-12-24, replacing a Toronto skyline.
 *   Alt text
 *   describes what is in each photograph and does not present it as a Raulji
 *   Group office or team. The leadership portrait is the client-supplied
 *   photograph from lib/site.ts.
 * - The India map is a static SVG in /public/maps rather than a live d3 map,
 *   and it marks only the headquarters: the design's arcs to ten cities
 *   implied client coverage nobody has verified.
 */

/* Colours from the design, all inside the brand palette (master rule 24). */
const EYEBROW = "text-base font-semibold text-th-link";
const BTN_DARK =
  "inline-flex min-h-[3.25rem] items-center justify-center gap-2 btn-pill bg-th-deep px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-th-deeper";
const BTN_WHITE =
  "inline-flex min-h-[3.25rem] items-center justify-center gap-2 btn-pill bg-white px-6 text-[0.9375rem] font-semibold text-th-ink transition-colors hover:bg-th-tint";
const CONTAINER = "mx-auto max-w-[1328px] px-5 sm:px-8";
const SECTION = "py-14 md:py-20 lg:py-28";

/** Verified facts only, in the design's key-figures band. */
const KEY_FACTS = [
  {
    value: `${SITE.locality}, ${SITE.region}`,
    label: "Headquarters",
    note: "Gujarat is the market we know best, and we work across India from here.",
    icon: MapPin,
  },
  {
    value: "Gujarat & India",
    label: "Where we work",
    note: "Companies and LLPs are filed online, so founders in any state can register without visiting us.",
    icon: Route,
  },
  {
    value: "Consulting-led",
    label: "How we approach a business",
    note: "We settle the structure and the plan before anything is filed.",
    icon: Compass,
  },
  {
    value: "Two brands",
    label: "Consulting and technology",
    note: "Raulji Consulting Services, and Raulji Technologies on its own website.",
    icon: Layers,
  },
];

/** The four parts of the group. */
const HERO_SERVICES = [
  {
    title: "Business Consulting",
    body: "Which structure fits, and what has to be in place before anything is filed.",
    href: "/services/business-consulting/",
    image: "services/business-consulting-structure-options.webp",
    icon: Compass,
  },
  {
    title: "Business Registration",
    body: "Private Limited, LLP, Partnership or Proprietorship: eligibility, documents, process and cost.",
    href: "/services/business-registration/",
    image: "services-hub/registration.webp",
    icon: Building2,
  },
  {
    title: "Annual Compliance",
    body: "Annual filings for Private Limited companies and LLPs.",
    href: "/services/pvt-compliance/",
    image: "services/private-limited-compliance.webp",
    icon: ClipboardList,
  },
  {
    title: "Insurance Services",
    body: "Business and personal cover, arranged with the insurer.",
    href: "/services/insurance/",
    image: "services/insurance-advisory.webp",
    icon: ShieldCheck,
  },
];

/**
 * What a visitor arrives asking. The photograph shows the subject of the
 * question, and the answer says what the page it links to says.
 */
const QUESTIONS: Question[] = [
  {
    who: "Founder",
    text: "I need to choose the right structure",
    answer: "Ownership, liability and investment plans decide which structure fits. We go through those first, and explain why.",
    image: "services/business-consulting-structure-options.webp",
    href: "/services/business-consulting/",
    cta: "Explore Consulting",
    icon: <Compass className="h-5 w-5" strokeWidth={1.7} />,
  },
  {
    who: "Founder",
    text: "I want to register a business",
    answer: "Private Limited, LLP, Partnership or Proprietorship. Each has its own page covering eligibility, documents, process and cost.",
    image: "services/private-limited-company-registration-india.webp",
    href: "/services/business-registration/",
    cta: "Explore Registration",
    icon: <Building2 className="h-5 w-5" strokeWidth={1.7} />,
  },
  {
    who: "Co-founders",
    text: "Private Limited or LLP?",
    answer: "Both limit your liability. A company can issue shares to investors; an LLP cannot, and has lighter annual compliance.",
    image: "services/llp-partners-business-agreement.webp",
    href: "/blog/private-limited-company-vs-llp/",
    cta: "Read the comparison",
    icon: <Scale className="h-5 w-5" strokeWidth={1.7} />,
  },
  {
    who: "Partners",
    text: "We are starting together under a deed",
    answer: "The partnership deed settles who contributes what, who shares the profit and who decides.",
    image: "services/partnership-deed-review.webp",
    href: "/services/partnership-registration/",
    cta: "Explore Partnership",
    icon: <Handshake className="h-5 w-5" strokeWidth={1.7} />,
  },
  {
    who: "Business owner",
    text: "I need a GST certificate",
    answer: "GST is a tax registration, separate from registering the business. It is compulsory from the first sale for anyone supplying goods to another state.",
    image: "services/gst-registration-gstin-on-laptop.webp",
    href: "/services/gst-registration/",
    cta: "Explore GST Registration",
    icon: <ReceiptText className="h-5 w-5" strokeWidth={1.7} />,
  },
  {
    who: "Director",
    text: "I have annual filings due",
    answer: "We prepare and file the annual filings of Private Limited companies and LLPs.",
    image: "services/private-limited-compliance.webp",
    href: "/services/pvt-compliance/",
    cta: "Explore Compliance",
    icon: <ClipboardList className="h-5 w-5" strokeWidth={1.7} />,
  },
  {
    who: "Business owner",
    text: "I need business or personal cover",
    answer: "Business and personal cover, arranged with the insurer.",
    image: "services/insurance-advisory.webp",
    href: "/services/insurance/",
    cta: "Explore Insurance",
    icon: <ShieldCheck className="h-5 w-5" strokeWidth={1.7} />,
  },
  {
    who: "Founder",
    text: "What does each structure cost?",
    answer: `Our professional fee starts at ${PROFESSIONAL_FEE.llp} for an LLP and ${PROFESSIONAL_FEE.pvt} for a Private Limited Company. Government fees and stamp duty are separate.`,
    image: "services/proprietorship-business-planning-finances.webp",
    href: "#structure-fees",
    cta: "See fees and timelines",
    icon: <FileText className="h-5 w-5" strokeWidth={1.7} />,
  },
];

/**
 * The two brands, one to a tab. Each tab lists only its own work: consulting
 * here, and for technology only what the group already says about its sister
 * brand (master rule 14: no catalogue).
 */
const COMPANIES = [
  {
    name: "Raulji Consulting Services",
    category: "Consulting, registration and compliance",
    icon: Compass,
    body: "The consulting and business-services arm of the group. It works with founders and business owners on the decisions that come before paperwork: which structure fits, what the obligations will be, and what has to be in place before the business can grow.",
    together: "Not sure what applies to you? Start with a conversation. The structure is settled first, and the filing follows from it.",
    image: "services/business-consulting-india.webp",
    alt: "Two people in conversation across an office table",
    work: [
      { label: "Business Consulting", note: "Structure, planning and growth decisions", href: "/services/business-consulting/", icon: Compass },
      { label: "Business Registration", note: "Private Limited, LLP, Partnership, Proprietorship", href: "/services/business-registration/", icon: Building2 },
      { label: "GST Registration", note: "New registration, amendment, cancellation", href: "/services/gst-registration/", icon: ReceiptText },
      { label: "Annual Compliance", note: "Yearly filings for companies and LLPs", href: "/services/pvt-compliance/", icon: ClipboardList },
      { label: "Insurance Services", note: "Business and personal cover", href: "/services/insurance/", icon: ShieldCheck },
    ],
    href: "/services/business-consulting/",
    cta: "Explore Consulting",
    external: false,
  },
  {
    name: "Raulji Technologies",
    category: "Software, AI and digital",
    icon: Code2,
    body: "The group's technology brand. It builds the software, websites and online stores a business runs on once it is set up, and looks after them as the business grows. It has its own team and its own website, where every service is explained in full.",
    together: "Need a website or software once the business is registered? The technology team is part of the same group.",
    image: "services/it-digital-solutions.webp",
    alt: "Two developers working at their screens",
    work: [
      { label: "Software Development", note: "Systems built around how a business works", icon: Code2 },
      { label: "Web Applications", note: "Websites and portals that do a job", icon: Layers },
      { label: "E-commerce", note: "Online stores, including Shopify and Magento", icon: ShoppingBag },
      { label: "AI and Automation", note: "Repeated manual work, handled by software", icon: Lightbulb },
      { label: "Cloud", note: "Hosting and running what has been built", icon: Cloud },
      { label: "Digital Transformation", note: "Moving paper and spreadsheets to one system", icon: TrendingUp },
    ],
    href: SITE.technologies,
    cta: "Explore Raulji Technologies",
    external: true,
  },
];

/** Consulting areas from master rule 8. Nothing outside that list. */
const CONSULTING_AREAS = [
  { label: "Business Strategy", icon: Target },
  { label: "Business Planning", icon: FileText },
  { label: "Business Structuring", icon: Layers },
  { label: "Growth & Expansion Planning", icon: TrendingUp },
  { label: "Operational Guidance", icon: Settings2 },
  { label: "Business Advisory", icon: MessagesSquare },
];

interface GroupItem {
  label: string;
  body?: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
}

/** Every service the group offers, each to its own page. */
const SERVICE_GROUPS: {
  id: string;
  title: string;
  body: string;
  image: typeof consultingPhoto;
  items: GroupItem[];
}[] = [
  {
    id: "group-consulting",
    title: "Business Consulting",
    body: "Before anything is filed, it is worth being certain the structure and the plan match what you are building.",
    image: consultingPhoto,
    items: CONSULTING_AREAS.map((area) => ({ ...area, href: "/services/business-consulting/" })),
  },
  {
    id: "group-registration",
    title: "Registration",
    body: "Business structures filed with the relevant authority, and GST registration, which is separate.",
    image: structuresPhoto,
    items: [
      { label: "Private Limited", body: "Shareholders, directors and limited liability.", href: "/services/pvt-registration/", icon: Briefcase },
      { label: "LLP", body: "Partners with their liability capped.", href: "/services/llp-registration/", icon: Link2 },
      { label: "Partnership", body: "Two or more people under a deed.", href: "/services/partnership-registration/", icon: Users },
      { label: "Proprietorship", body: "One owner, the least paperwork.", href: "/services/proprietorship-registration/", icon: User },
      { label: "GST Registration", body: "New registration, amendment and cancellation.", href: "/services/gst-registration/", icon: ReceiptText },
    ],
  },
  {
    id: "group-compliance",
    title: "Compliance and Cover",
    body: "What continues after registration: annual filings, and insurance arranged with the insurer.",
    image: ongoingPhoto,
    items: [
      { label: "Private Limited Compliance", body: "Annual filings for companies.", href: "/services/pvt-compliance/", icon: ClipboardList },
      { label: "LLP Compliance", body: "Annual filings for LLPs.", href: "/services/llp-compliance/", icon: ClipboardList },
      { label: "Insurance Services", body: "Business and personal cover.", href: "/services/insurance/", icon: ShieldCheck },
    ],
  },
  {
    id: "group-technology",
    title: "Technology & Digital",
    body: "Software, AI and digital work through our sister brand, on its own website.",
    image: companyTechPhoto,
    items: [
      { label: "Explore Raulji Technologies", body: "Opens rauljitechnologies.com.", href: SITE.technologies, icon: Code2, external: true },
    ],
  },
];

/** What a reader most needs to know about GST, as lib/gst.ts states it. */
const GST_POINTS = [
  {
    title: "Selling to another state?",
    body: "Registration is compulsory from the first sale for anyone supplying goods to another state.",
    icon: Truck,
  },
  {
    title: "What we do",
    body: "New registration, changes to an existing one, and cancellation.",
    icon: ReceiptText,
  },
];

/** The path of a company or LLP application, and who acts at each point. */
const FILING_ROUTE = [
  { who: "You", body: "Share the documents and the plan for the business.", icon: User },
  { who: "Raulji Group", body: "Prepares and files the application on your behalf.", icon: FileText },
  {
    who: "Registrar of Companies",
    body: "Examines and decides, under the Ministry of Corporate Affairs.",
    icon: Landmark,
  },
];

/** One line per structure, drawn from the verified FAQ answers. */
const STRUCTURE_SUMMARY: Record<string, { body: string; image: typeof pvtPhoto }> = {
  "pvt-registration": {
    body: "For founders planning to raise investment or issue shares.",
    image: pvtPhoto,
  },
  "llp-registration": {
    body: "Two or more partners who want their liability capped.",
    image: llpPhoto,
  },
  "partnership-registration": {
    body: "Two or more people starting together under a partnership deed.",
    image: partnershipPhoto,
  },
  "proprietorship-registration": {
    body: "A single owner starting small, with the least paperwork.",
    image: proprietorPhoto,
  },
};

const STEPS = [
  {
    tab: "Understand",
    title: "Understand what you are building",
    body: "We start with the business, the people in it and where you want to take it.",
    image: understandPhoto,
  },
  {
    tab: "Advise",
    title: "Advise on the right structure",
    body: "Ownership, liability and investment plans decide which structure fits, and we explain why.",
    image: advisePhoto,
  },
  {
    tab: "Prepare and file",
    title: "Prepare documents and file",
    body: "Our fee and the expected government fees are set out before any filing begins.",
    image: preparePhoto,
  },
  {
    tab: "Approval",
    title: "Follow through to approval",
    body: "The decision rests with the relevant authority. We follow the file until it is made.",
    image: approvalPhoto,
  },
  {
    tab: "Compliance",
    title: "Ongoing compliance support",
    body: "The same team stays with you after registration, into compliance and growth.",
    image: ongoingPhoto,
  },
];

/*
 * Why Raulji Group. Six, as the design lays out, and every one something a
 * reader can hold us to afterwards: no client counts, ratings, awards or
 * "most trusted" (master rule 13).
 */
const WHY_US: { title: string; body: string; icon: LucideIcon; tag: string; image: string; lines: [string, string][] }[] = [
  {
    title: "Clear guidance",
    image: "services/business-consulting-registration-explained.webp",
    body: "If a proprietorship is genuinely right for you, we will say so rather than sell you a company.",
    icon: Compass,
    tag: "Structure",
    lines: [["Who owns it", "Discussed"], ["Who is liable", "Explained"], ["Raising money", "Considered"]],
  },
  {
    title: "A structured process",
    image: "services/business-consulting-growth-planning.webp",
    body: "You know what happens from the first conversation through to filing.",
    icon: ClipboardList,
    tag: "Process",
    lines: [["Understand", "Step 1"], ["Advise", "Step 2"], ["Prepare and file", "Step 3"], ["Approval", "Step 4"]],
  },
  {
    title: "Transparent fees",
    image: "services/proprietorship-business-planning-finances.webp",
    body: "Our fee and the expected government fees are set out before any filing begins.",
    icon: Scale,
    tag: "Written quote",
    lines: [["Our fee", "Set out first"], ["Government fee", "Shown separately"], ["Stamp duty", "At actuals"]],
  },
  {
    title: "Straight about our remit",
    image: "services/llp-professional-services-partners.webp",
    body: "Where a matter needs an advocate, CA or CS, we say so and coordinate.",
    icon: Check,
    tag: "Remit",
    lines: [["Advocate", "Coordinated"], ["CA", "Coordinated"], ["CS", "Coordinated"]],
  },
  {
    title: "Long-term relationships",
    image: "registration/enquiry.webp",
    body: "The same team stays with you after registration, into compliance and growth.",
    icon: Handshake,
    tag: "After filing",
    lines: [["Registration", "First"], ["Compliance", "Every year"], ["Growth", "As you need it"]],
  },
];

/**
 * The Gujarat hubs the homepage names (client instruction, 2026-12-19),
 * Vadodara first as the headquarters. Drawn from CITY_INDEX so every chip
 * links to a page that exists. POPULAR_CITIES is left alone: it also feeds
 * the location drawer.
 */
const HOME_HUBS = ["vadodara", "ahmedabad", "surat", "rajkot", "anand", "godhra", "gandhinagar"]
  .map((slug) => findCityBySlug(slug))
  .filter((city): city is NonNullable<typeof city> => Boolean(city));

const PRESENCE = [
  { label: `Headquartered in ${SITE.locality}, ${SITE.region}`, icon: MapPin },
  { label: "Working with businesses across India", icon: Compass },
  { label: "Company and LLP incorporation filed online, in every Indian state", icon: FileText },
  { label: "Support for startups and growing businesses", icon: Users },
];

/** The first three stages, as the contact page describes them. */
const NEXT_STEPS = [
  { title: "Send your enquiry", body: "Tell us what you are starting." },
  { title: "Advisory call", body: "We understand your plans, partners and timeline." },
  { title: "Written recommendation", body: "Structure, documents and the cost, before anything is filed." },
];

/**
 * The three guides linked from the homepage, chosen by slug rather than date
 * so the band always answers the question a visitor arrives with. A slug that
 * stops resolving is dropped rather than rendered dead.
 */
const HOME_GUIDES = [
  "how-to-choose-business-structure-india",
  "private-limited-company-vs-llp",
  "starting-business-gujarat-registration-guide",
];

export default function HomePage() {
  return (
    <div className="bg-white text-th-body">
      <JsonLd data={graph(homeServiceListSchema(), faqSchema(HOME_ANSWERS))} />

      {/*
        1 and 2. Hero and key facts (components/shared/home-hero.tsx, shared
        with the Hindi and Gujarati homepages).

        The H1 carries the keywords and the tagline sits under it as the brand
        statement, by client instruction of 2026-10-18 (CLAUDE.md rule 4).
        SITE.taglineParts is the tagline's single source.
      */}
      <HomeHero
        eyebrow="Raulji Group"
        heading="Business Consulting & Registration Services for Entrepreneurs in India"
        brandLine={
          <>
            {SITE.taglineParts[0]} <span className="text-th-glow-text">{SITE.taglineParts[1]}</span>
          </>
        }
        factsLabel="Key facts"
        facts={KEY_FACTS}
        services={HERO_SERVICES}
        offer={<HomeOffer />}
      >
        <p className="max-w-[36rem] text-pretty text-base/[1.65] sm:text-lg/[1.65]">
          Raulji Group is a consulting-focused business group. We help entrepreneurs and business
          owners make informed decisions, set up the right structure, and move forward with
          clarity.
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <TrackedLink
            href="/contact/"
            event="primary_cta_click"
            params={{ label: "home_hero" }}
            className={BTN_WHITE}
          >
            Talk to an Expert
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </TrackedLink>
          <TrackedLink
            href="/services/"
            event="service_card_click"
            params={{ label: "home_hero_services" }}
            className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 btn-pill border-[1.5px] border-white/50 px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:border-white"
          >
            Explore Our Services
          </TrackedLink>
        </div>
      </HomeHero>

      {/* 3. Our companies. The two verified brands of the group. */}
      <section id="group" aria-labelledby="co-h" className={SECTION}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <h2 id="co-h" className={H2}>
              Two Brands. <span className="block">One Shared Vision.</span>
            </h2>
            <p className="max-w-[30rem] text-pretty text-base/[1.7]">
              Raulji Group works through two brands, each focused on its own area, so you know which
              part of the group to speak to for a useful answer.
            </p>
          </div>
          <HomeTabs
            label="Our companies"
            variant="brands"
            items={COMPANIES.map((c) => ({
              key: c.name,
              tab: (
                <>
                  <span className="hidden h-12 w-12 shrink-0 sm:flex items-center justify-center rounded-xl bg-th-tint text-th-link group-aria-selected/tab:bg-white/15 group-aria-selected/tab:text-white">
                    <c.icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.9375rem]/[1.3] font-semibold sm:text-xl/[1.3]">{c.name}</span>
                    <span className="mt-0.5 hidden text-[0.9375rem] font-normal text-th-muted group-aria-selected/tab:text-th-on sm:block">
                      {c.category}
                    </span>
                  </span>
                </>
              ),
              panel: (
                <article className="grid overflow-hidden rounded-[1.5rem] border border-th-line bg-th-mist lg:grid-cols-[1.1fr_1fr]">
                  <div className="flex flex-col items-start gap-5 p-6 sm:p-10 lg:p-12">
                    <h3 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em] text-th-ink">{c.name}</h3>
                    <p className="text-pretty text-base/[1.7]">{c.body}</p>
                    <ul className="grid w-full gap-2 sm:grid-cols-2">
                      {c.work.map((item) => {
                        const cls =
                          "flex h-full min-h-[4.25rem] items-center gap-3.5 rounded-xl border border-th-line bg-white px-4 py-3";
                        const inner = (
                          <>
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-th-tint text-th-link">
                              <item.icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-base/[1.3] font-semibold text-th-ink">{item.label}</span>
                              <span className="mt-0.5 block text-sm/[1.4] text-th-muted">{item.note}</span>
                            </span>
                          </>
                        );
                        return (
                          <li key={item.label} className="sm:last:odd:col-span-2">
                            {"href" in item ? (
                              <Link href={item.href} className={`${cls} group transition-colors hover:border-th-deep`}>
                                {inner}
                                <ArrowRight
                                  className="ml-auto h-4 w-4 shrink-0 text-th-link transition-transform group-hover:translate-x-1"
                                  aria-hidden="true"
                                />
                              </Link>
                            ) : (
                              <span className={cls}>{inner}</span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                    <p className="border-l-[3px] border-th-accent pl-4 text-[0.9375rem]/[1.65] text-th-ink">{c.together}</p>
                    {c.external ? (
                      <TrackedLink
                        href={c.href}
                        external
                        event="technology_click"
                        params={{ label: "home_brand_card" }}
                        className={BTN_DARK}
                      >
                        {c.cta}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </TrackedLink>
                    ) : (
                      <Link href={c.href} className={BTN_DARK}>
                        {c.cta}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                  <div className="relative order-first min-h-[15rem] sm:min-h-[20rem] lg:order-none">
                    <Image
                      src={`/photos/${c.image}`}
                      alt={c.alt}
                      fill
                      sizes="(min-width: 1024px) 40rem, 100vw"
                      className="object-cover"
                    />
                  </div>
                </article>
              ),
            }))}
          />
        </div>
      </section>

      {/* 4. What people arrive asking, each to the page that answers it. */}
      <section aria-labelledby="ask-h" className={`bg-th-mist ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-11`}>
          <div className="mx-auto flex max-w-[44rem] flex-col items-center gap-4 text-center">
            <h2 id="ask-h" className={H2}>What brings you to us?</h2>
            <p className="text-pretty text-base/[1.7]">
              Most first conversations start with a question rather than a service name. Pick the one
              that sounds like yours.
            </p>
          </div>
          <QuestionPicker questions={QUESTIONS} />
        </div>
      </section>

      {/* 5. Why Raulji Group. */}
      <section id="why" aria-labelledby="why-h" className={`overflow-hidden bg-[linear-gradient(60deg,rgb(var(--th-deep))_60%,rgb(var(--th-glow)))] text-th-on ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="flex max-w-[40rem] flex-col gap-4">
              <h2 id="why-h" className={H2_DARK}>
                More Than Services. <span className="block">A Long-Term Partner.</span>
              </h2>
              <p className="text-pretty text-base/[1.7]">
                Setting up and running a business involves a lot of small decisions. Our job is to
                make sure the ones that matter are made deliberately.
              </p>
            </div>
            <TrackedLink
              href="/contact/"
              event="primary_cta_click"
              params={{ label: "home_why" }}
              className={`${BTN_WHITE} shrink-0`}
            >
              Discuss Your Business
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
          </div>
          <BenefitCards
            label="Why Raulji Group"
            cards={WHY_US.map(({ icon: Icon, ...card }) => ({
              ...card,
              icon: <Icon className="h-5 w-5" strokeWidth={1.7} />,
            }))}
          />
        </div>
      </section>

      {/* 6. Business registration. Four structures, each to its own page. */}
      <section id="registration" aria-labelledby="reg-h" className={SECTION}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="flex max-w-[42rem] flex-col gap-4">
              <h2 id="reg-h" className={H2}>
                Start Your Business <span className="block">the Right Way.</span>
              </h2>
              <p className="text-pretty text-base/[1.7]">
                The right structure depends on ownership, liability, investment plans and how you
                intend to operate. Each page covers eligibility, documents, process and cost.
              </p>
            </div>
            <Link href="/services/business-registration/" className={`${BTN_DARK} shrink-0`}>
              View All Registration Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          {/* From lg the card under the pointer, or holding focus, widens and
              shows its facts; the first is the wide one at rest. Below lg every
              card is open and the row slides. */}
          <ScrollRow label="Business structures" className="fan">
            {SERVICES.map((service) => {
              const summary = STRUCTURE_SUMMARY[service.slug];
              const meta = STRUCTURE_META[service.slug];
              return (
                <li
                  key={service.slug}
                  className="w-[82%] shrink-0 snap-start sm:w-[22rem] lg:w-auto"
                >
                  <TrackedLink
                    href={service.path}
                    event="service_card_click"
                    params={{ label: `home_${service.slug}` }}
                    className="group relative isolate flex h-[27rem] flex-col justify-end overflow-hidden rounded-[1.5rem] bg-th-deeper p-6 text-white lg:h-[32rem] lg:p-7"
                  >
                    {summary ? (
                      <Image
                        src={summary.image}
                        alt=""
                        fill
                        placeholder="blur"
                        sizes="(min-width: 1024px) 40rem, (min-width: 640px) 22rem, 82vw"
                        className="photo-zoom -z-20 object-cover"
                      />
                    ) : null}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(var(--th-darkest)/.96)_12%,rgb(var(--th-darkest)/.62)_48%,rgb(var(--th-darkest)/0)_82%)]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-th-link transition-colors group-hover:bg-th-accent group-hover:text-th-ink"
                    >
                      <ArrowRight className="h-5 w-5" />
                    </span>
                    <h3 className="text-xl/[1.25] font-semibold tracking-[-0.02em] text-white lg:text-[1.375rem]/[1.25]">{service.name}</h3>
                    {summary ? (
                      <p className="mt-2 text-[0.9375rem] leading-[1.55] text-th-on2">{summary.body}</p>
                    ) : null}
                    {meta ? (
                      <span className="fan-more">
                        <span className="overflow-hidden">
                          <span className="mt-4 flex flex-wrap gap-2 border-t border-white/25 pt-4 text-sm font-medium">
                            {[`Owners: ${meta.owners}`, `Liability: ${meta.liability.toLowerCase()}`, meta.time].map((fact) => (
                              <span key={fact} className="whitespace-nowrap rounded-full bg-white/15 px-3 py-1.5">
                                {fact}
                              </span>
                            ))}
                          </span>
                        </span>
                      </span>
                    ) : null}
                  </TrackedLink>
                </li>
              );
            })}
          </ScrollRow>
          {/*
            GST is set apart from the four cards rather than added as a fifth: it
            is a tax registration, not a business structure (client instruction
            of 2026-12-16, master rules 2 and 3).
          */}
          <div className="rise-in grid overflow-hidden rounded-[1.5rem] bg-th-deep text-white lg:grid-cols-[1.15fr_1fr]">
            <div className="flex flex-col items-start gap-5 p-6 sm:p-10 lg:p-12">
              <p className="text-base font-semibold text-th-glow-text">GST registration</p>
              <h3 className="text-balance text-[1.75rem] font-medium leading-[1.15] tracking-[-0.035em] text-white sm:text-[2.25rem]">
                Registering a business is not the same as registering for GST.
              </h3>
              <p className="text-base/[1.7] text-th-on2">
                GST is a tax registration, handled separately. It gives the business its GSTIN and the
                GST certificate.
              </p>
              <ul className="grid w-full gap-3 sm:grid-cols-2">
                {GST_POINTS.map(({ title, body, icon: Icon }) => (
                  <li key={title} className="flex flex-col gap-2.5 rounded-xl bg-white/10 p-5">
                    <Icon className="h-6 w-6 text-th-glow-text" strokeWidth={1.6} aria-hidden="true" />
                    <span className="text-lg font-semibold leading-snug">{title}</span>
                    <span className="text-[0.9375rem]/[1.55] text-th-on2">{body}</span>
                  </li>
                ))}
              </ul>
              <TrackedLink
                href="/services/gst-registration/"
                event="service_card_click"
                params={{ label: "home_gst_registration" }}
                className={BTN_WHITE}
              >
                Explore GST Registration
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>
            </div>
            <div className="relative order-first min-h-[16rem] sm:min-h-[22rem] lg:order-none">
              <Image
                src={gstPhoto}
                alt="A shopkeeper behind the counter of a full shop"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 40rem, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Who does what with a company or LLP application. We must not be taken
              for a government body, so the authority's part is drawn as its own. */}
          <div className="rise-in grid overflow-hidden rounded-[1.5rem] border border-th-line bg-th-mist lg:grid-cols-[1fr_1.9fr]">
            <div className="relative min-h-[14rem] sm:min-h-[18rem]">
              <Image
                src={filesPhoto}
                alt="Shelves of labelled ring binders"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 28rem, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-6 p-6 sm:p-10 lg:p-12">
              <h3 className="text-balance text-[1.75rem] font-medium leading-[1.15] tracking-[-0.035em] text-th-ink sm:text-[2.25rem]">
                Where a company or LLP application goes
              </h3>
              <ol className="grid gap-3 md:grid-cols-3">
                {FILING_ROUTE.map(({ who, body, icon: Icon }, i) => (
                  <li key={who} className="relative flex gap-4 rounded-xl border border-th-line bg-white p-5 md:flex-col md:gap-3">
                    <span
                      aria-hidden="true"
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${i === 1 ? "bg-th-deep text-white" : "bg-th-tint text-th-link"}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <span>
                      <span className="block text-base font-semibold leading-snug text-th-ink">{who}</span>
                      <span className="mt-1 block text-[0.9375rem]/[1.55]">{body}</span>
                    </span>
                    {i < FILING_ROUTE.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="absolute -right-[1.375rem] top-7 z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-th-line bg-white text-th-link md:flex"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
              <p className="text-[0.9375rem]/[1.65]">
                Current forms, fees and rules are published at{" "}
                <a
                  href="https://www.mca.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-th-link underline underline-offset-4"
                >
                  mca.gov.in
                </a>
                . Raulji Group is not a government body.
              </p>
              <Link href="/compare/" className={`${BTN_DARK} self-start`}>
                Compare All Four Structures
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Everything the group does, in four groups. Consulting leads (master rule 8). */}
      <section id="services" aria-labelledby="svc-h" className={`bg-th-mist ${SECTION}`}>
        <div className={`${CONTAINER} grid gap-10 lg:grid-cols-[17rem_1fr] lg:gap-12`}>
          <div className="flex max-w-[42rem] flex-col gap-4 lg:col-start-2">
            <h2 id="svc-h" className={H2}>
              Clearer Decisions. <span className="block">Stronger Business Direction.</span>
            </h2>
            <p className="text-pretty text-base/[1.7]">
              Consulting is the primary focus of Raulji Group, for startups and established
              businesses alike, from our base in Vadodara. Registration, compliance, insurance and
              technology follow from the decisions made there.
            </p>
          </div>
          <ScrollSpy label="Service groups" items={SERVICE_GROUPS.map(({ id, title }) => ({ id, title }))} />
          <div className="flex min-w-0 flex-col gap-6">
            {SERVICE_GROUPS.map((group) => (
              <div
                key={group.id}
                id={group.id}
                className="rise-in scroll-mt-36 rounded-[1.5rem] border border-th-tint2 bg-th-tint p-4 sm:p-6"
              >
                <div className="grid items-center gap-5 pb-5 sm:grid-cols-[1fr_1.35fr] sm:gap-8">
                  <div className="flex flex-col gap-2 sm:pl-1">
                    <h3 className="text-2xl/[1.25] font-semibold tracking-[-0.025em] text-th-ink">{group.title}</h3>
                    <p className="text-[0.9375rem] leading-[1.6]">{group.body}</p>
                  </div>
                  <div className="group relative h-48 overflow-hidden rounded-xl sm:h-60">
                    <Image
                      src={group.image}
                      alt=""
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1024px) 30rem, (min-width: 640px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <ul className="flex flex-wrap gap-px overflow-hidden rounded-xl border border-th-line bg-th-line">
                  {group.items.map(({ label, body, href, icon: Icon, external }) => {
                    const inner = (
                      <>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-th-tint2 text-th-link">
                          <Icon className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.7} aria-hidden="true" />
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col gap-1">
                          <span className="flex items-start justify-between gap-2 text-base/[1.35] font-medium text-th-ink">
                            {label}
                            {external ? (
                              <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-th-link" aria-hidden="true" />
                            ) : (
                              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-th-link" aria-hidden="true" />
                            )}
                          </span>
                          {body ? <span className="text-sm/[1.55]">{body}</span> : null}
                        </span>
                      </>
                    );
                    const cls = "flex h-full gap-3.5 p-5 transition-colors hover:bg-th-mist";
                    return (
                      <li key={label} className="min-w-full flex-1 bg-white sm:min-w-[40%] xl:min-w-[30%]">
                        {external ? (
                          <TrackedLink href={href} external event="technology_click" params={{ label: "home_services" }} className={cls}>
                            {inner}
                          </TrackedLink>
                        ) : (
                          <TrackedLink href={href} event="service_card_click" params={{ label: "home_services" }} className={cls}>
                            {inner}
                          </TrackedLink>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. How we work. */}
      <section id="process" aria-labelledby="pr-h" className={SECTION}>
        <div className={`${CONTAINER} flex flex-col gap-11`}>
          <div className="mx-auto flex max-w-[44rem] flex-col items-center gap-4 text-center">
            <h2 id="pr-h" className={H2}>A Simple, Transparent Process.</h2>
            <p className="text-pretty text-base/[1.7]">You know what happens at each stage. Approval always rests with the relevant authority; our job is to make sure what reaches them is complete and correct.</p>
          </div>
          <HomeTabs
            label="The five steps"
            variant="phases"
            items={STEPS.map((step, i) => ({
              key: step.tab,
              tab: (
                <>
                  <span className="flex h-[3.25rem] w-[3.25rem] shrink-0 items-center justify-center rounded-full border border-th-tint2 bg-th-tint text-lg font-medium text-th-ink group-aria-selected/tab:border-th-deep group-aria-selected/tab:bg-th-deep group-aria-selected/tab:text-white">
                    0{i + 1}
                  </span>
                  <span className="text-base/[1.3] font-semibold text-th-ink">{step.tab}</span>
                </>
              ),
              panel: (
                <div className="grid gap-4 md:grid-cols-[5fr_8fr]">
                  <div className="flex flex-col justify-between gap-10 rounded-[1.125rem] bg-th-deep p-7 text-th-on sm:p-10">
                    <h3 className="text-balance text-2xl/[1.25] font-semibold tracking-[-0.025em] text-white">
                      {step.title}
                    </h3>
                    <div className="border-t border-white/[0.16] pt-5">
                      <p className="text-sm font-semibold text-th-glow-text">
                        Step {i + 1} of {STEPS.length}
                      </p>
                      <p className="mt-2 text-base/[1.7]">{step.body}</p>
                    </div>
                  </div>
                  <div className="relative min-h-[16rem] overflow-hidden rounded-[1.125rem] md:min-h-[27rem]">
                    <Image
                      src={step.image}
                      alt=""
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1240px) 780px, (min-width: 768px) 60vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ),
            }))}
          />
          {/* Only the two structures with a published range in working days get a bar. */}
          <div className="flex flex-col gap-3">
            <TimelineBars slugs={["pvt-registration", "llp-registration"]} />
            <p className="text-sm text-th-muted">
              Estimates from receipt of complete documents, not a commitment. The authority decides
              when an application is approved.
            </p>
          </div>
        </div>
      </section>

      {/*
        6b. Structures at a glance: timeline and starting fee. Added 2026-12-19
        by client instruction as a recorded exception to master rules 3 and 12
        (CLAUDE.md rule 12). Compact by design; the detail stays on each
        service page and on /compare/.
      */}
      <section id="structure-fees" aria-labelledby="fees-h" className={`bg-th-mist ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <div className="mx-auto flex max-w-[44rem] flex-col items-center gap-3.5 text-center">
            <p className={EYEBROW}>Structures at a Glance</p>
            <h2 id="fees-h" className={H2}>
              Timelines and <span className="text-th-link">Starting Fees</span>
            </h2>
            <p className="text-pretty text-base/[1.7] leading-[1.7]">
              A quick view of who each structure suits, how long it usually takes and where our
              professional fee starts.
            </p>
          </div>
          <StructureFeeTable />
        </div>
      </section>

      {/*
        9. Leadership. Name and title are confirmed by the client (lib/site.ts).
        The paragraph is the group's statement, not a quotation: no words are
        put in a named person's mouth (master rule 13).
      */}
      <section aria-labelledby="lead-h" className="px-5 pb-14 sm:px-8 md:pb-20 lg:pb-24">
        <div className="mx-auto grid max-w-[1328px] items-center gap-10 pt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16 md:pt-20">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[25rem]">
            <div className="relative h-full w-full overflow-hidden rounded-[1.125rem] bg-th-deep">
              <Image
                src={LEADERSHIP.chairman.photo}
                alt={`${LEADERSHIP.chairman.name}, ${LEADERSHIP.chairman.roles[0]}`}
                fill
                sizes="(min-width: 768px) 25rem, 90vw"
                className="object-cover object-[center_30%]"
              />
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-6">
            <p className={EYEBROW}>Leadership</p>
            <h2
              id="lead-h"
              className="text-balance text-[2rem] font-medium leading-[1.1] tracking-[-0.045em] text-th-ink sm:text-[2.75rem] lg:text-[3.25rem]"
            >
              Leadership Built on Relationships.{" "}
              <span className="text-th-link">Trust Built for the Long Term.</span>
            </h2>
            <p className="max-w-[37.5rem] text-pretty text-[1.0625rem] leading-[1.75]">
              Every engagement starts with understanding the person behind the business. Raulji
              Group is built to stay with a business beyond its first registration, into compliance
              and each stage of growth that follows.
            </p>
            <div className="flex max-w-[37.5rem] items-center gap-4 border-t border-th-line pt-5">
              <span className="h-0.5 w-10 shrink-0 bg-th-accent" aria-hidden="true" />
              <p className="text-[0.9375rem]">
                <strong className="block text-[1.0625rem] font-bold text-th-ink">
                  {LEADERSHIP.chairman.name}
                </strong>
                {LEADERSHIP.chairman.roles[0]}
              </p>
              <Link
                href="/about/"
                className="ml-auto inline-flex min-h-[2.75rem] items-center gap-1.5 text-sm font-semibold text-th-ink hover:text-th-link"
              >
                About Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9b. Client testimonials. Renders nothing until lib/testimonials.ts holds
          real, client-approved reviews (master rule 13). */}
      <Testimonials sectionClass={SECTION} containerClass={CONTAINER} eyebrowClass={EYEBROW} />

      {/* 11. Presence. Gujarat as the home market, India-wide positioning. */}
      <section aria-labelledby="pres-h" className={`overflow-hidden bg-th-deeper text-white ${SECTION}`}>
        <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div className="flex flex-col gap-5">
            <p className="text-base font-semibold text-th-glow-text">
              Where We Work
            </p>
            <h2
              id="pres-h"
              className="text-[1.875rem] text-white font-medium leading-[1.14] tracking-[-0.04em] sm:text-4xl/[1.12] lg:text-[2.75rem]"
            >
              Serving Businesses{" "}
              <span className="block text-th-glow-text">Across Gujarat &amp; India.</span>
            </h2>
            <p className="max-w-[30rem] text-base/[1.7] leading-[1.7] text-th-on">
              Company and LLP incorporation is filed online, so founders in any Indian state can
              register without visiting us. Gujarat is the market we know best, and we work with
              businesses across India from our base in {SITE.locality}.
            </p>
            <ul className="mt-3 flex flex-col border-t border-white/[0.12]">
              {PRESENCE.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-3.5 border-b border-white/[0.12] py-4 text-[0.9375rem] font-medium"
                >
                  <Icon className="h-5 w-5 shrink-0 text-th-accent" strokeWidth={1.6} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <TrackedLink
                href="/gujarat/"
                event="gujarat_page_click"
                params={{ label: "home_presence" }}
                className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 btn-pill bg-white px-6 text-[0.9375rem] font-semibold text-th-ink transition-colors hover:bg-th-tint"
              >
                Business Support in Gujarat
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>
              <LocationDrawerTrigger
                source="home_presence"
                className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 btn-pill border-[1.5px] border-white/60 px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:border-white"
              >
                Explore All Locations
              </LocationDrawerTrigger>
            </div>
          </div>
          <div className="mx-auto aspect-[600/640] w-full max-w-[35rem]">
            {/* Static SVG, lazy-loaded: no map library or runtime fetch on the homepage.
                Deliberately a plain <img> rather than next/image: the image
                optimiser does not rasterise or re-encode SVG (serving it needs
                `dangerouslyAllowSVG`, which we keep off), so routing a vector
                through it adds a proxy hop and returns the same bytes. The
                attributes the lint rule is protecting are already here:
                intrinsic width and height, so the box cannot shift as it
                loads, lazy loading, and real alt text. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/maps/india-headquarters.svg"
              alt={`Map of India marking the Raulji Group headquarters in ${SITE.locality}, ${SITE.region}`}
              width={600}
              height={640}
              loading="lazy"
              decoding="async"
              className="h-full w-full"
            />
          </div>
        </div>
        <div className={`${CONTAINER} mt-12 md:mt-16`}>
          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/20 pt-12 sm:flex-row sm:items-end">
            <h3 className="text-[1.75rem] font-medium leading-tight tracking-[-0.035em] text-white sm:text-4xl/[1.15]">
              Key Gujarat hubs
            </h3>
            <p className="max-w-[27rem] text-base/[1.65] text-th-on">
              Each city has its own page, with its local industries and the questions businesses there
              ask.
            </p>
          </div>
          <ul className="mt-8 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:grid-cols-4 lg:auto-rows-[16rem] lg:grid-cols-5 lg:gap-4">
            {HOME_HUBS.map((city, i) => {
              const photo = CITY_CARD_PHOTOS[city.slug];
              const sectors = getCity(city.slug)?.sectors.slice(0, 2).join(", ");
              return (
                <li key={city.slug} className={i === 0 ? "col-span-2 row-span-2" : ""}>
                  <TrackedLink
                    href={`/${city.slug}/`}
                    event="city_page_click"
                    params={{ city: city.name, label: "home_presence" }}
                    className="group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-[1.25rem] bg-th-mid p-4 text-white ring-1 ring-white/15 sm:p-5"
                  >
                    {photo ? (
                      <Image
                        src={photo.src}
                        alt=""
                        fill
                        placeholder="blur"
                        sizes={i === 0 ? "(min-width: 1024px) 33rem, 100vw" : "(min-width: 1024px) 17rem, 50vw"}
                        className="photo-zoom -z-20 object-cover"
                      />
                    ) : null}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(var(--th-darkest)/.9)_0%,rgb(var(--th-darkest)/.35)_45%,rgb(var(--th-darkest)/0)_75%)]"
                    />
                    {i === 0 ? (
                      <span className="absolute left-4 top-4 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-th-link sm:left-5 sm:top-5">
                        Headquarters
                      </span>
                    ) : null}
                    <span className="flex items-center justify-between gap-2">
                      <span className={i === 0 ? "text-[2rem] font-medium leading-none tracking-[-0.035em]" : "text-lg font-semibold leading-tight"}>
                        {city.name}
                      </span>
                      <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                    {sectors ? (
                      <span className={`mt-1 text-th-on2 ${i === 0 ? "text-base" : "line-clamp-2 text-[0.8125rem] leading-snug"}`}>
                        {sectors}
                      </span>
                    ) : null}
                  </TrackedLink>
                </li>
              );
            })}
          </ul>
          {/* The Rajkot and Godhra photographs are CC BY-SA, so their credits stay one click away. */}
          <p className="mt-4 text-right text-[0.8125rem]">
            <Link href="/image-credits/" className="link-target text-th-on underline-offset-4 hover:text-white hover:underline">
              Photograph credits
            </Link>
          </p>
        </div>
      </section>

      {/* 12. Insights, with three short answers (the FAQPage schema source). */}
      <section aria-labelledby="ins-h" className={SECTION}>
        <div className={`${CONTAINER} flex flex-col gap-12`}>
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-2">
            <div className="flex flex-col gap-3.5">
              <p className={EYEBROW}>Insights</p>
              <h2 id="ins-h" className={H2}>
                Guides for People{" "}
                <span className="block text-th-link">Deciding What to Register.</span>
              </h2>
            </div>
            <div className="flex flex-col items-start gap-4">
              <p className="text-pretty text-base/[1.7] leading-[1.7]">
                Written to answer the question rather than to rank for it. Each one names its
                sources.
              </p>
              <Link
                href="/blog/"
                className="inline-flex min-h-[2.75rem] items-center gap-2 text-[0.9375rem] font-semibold text-th-ink hover:text-th-link"
              >
                All Business Guides
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <GuideCards slugs={HOME_GUIDES} />
          {/* Collapsed, so six full answers no longer add several phone
              screens. The text stays in the HTML, which the FAQPage schema
              requires. */}
          <div className="grid gap-6 border-t border-th-line pt-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
            <div className="flex flex-col gap-6">
              <h3 className="text-2xl font-bold tracking-[-0.015em] text-th-ink">
                Asked before anything is filed
              </h3>
              <div className="relative h-60 overflow-hidden rounded-[1.125rem] bg-th-mid2 lg:h-auto lg:min-h-[18rem] lg:flex-1">
                <Image
                  src="/photos/services/business-consulting-strategy-discussion.webp"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 26rem, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <FaqAccordion faqs={HOME_ANSWERS} idPrefix="home-faq" className="mx-0 max-w-none" />
          </div>
          <p className="text-sm">
            More questions are answered in the{" "}
            <Link href="/faqs/" className="font-semibold text-th-link hover:underline">
              full FAQ library
            </Link>
            .
          </p>
          <StructureCallCta source="home_faq" />
        </div>
      </section>

      {/* 13. Final CTA with the consultation form (master rule 23). */}
      <section id="enquiry" aria-labelledby="cta-h" className="px-5 pb-14 sm:px-8 md:pb-20 lg:pb-24">
        <div className="relative mx-auto max-w-[1328px] overflow-hidden rounded-[1.375rem] bg-[linear-gradient(160deg,rgb(var(--th-deep)),rgb(var(--th-ink)))] text-white">
          <Image
            src={ctaPhoto}
            alt=""
            fill
            sizes="(min-width: 1240px) 1240px, 100vw"
            className="object-cover opacity-25"
          />
          <div className="relative grid items-start gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-16">
            <div className="flex flex-col gap-[1.125rem] pt-2">
              <p className="text-base font-semibold text-th-glow-text">
                Talk to an Expert
              </p>
              <h2
                id="cta-h"
                className="text-balance text-white text-[1.875rem] font-medium leading-[1.1] tracking-[-0.04em] sm:text-4xl/[1.1] lg:text-5xl/[1.1]"
              >
                Let&rsquo;s Build Your{" "}
                <span className="block text-th-glow-text">Future Together.</span>
              </h2>
              <p className="max-w-[30rem] text-pretty text-base/[1.7] leading-[1.7] text-th-on2">
                Whether you are starting a new business, choosing a structure or planning the next
                stage, a short description of your situation is enough to start.
              </p>
              <p className="mt-3 font-semibold text-white">What happens next</p>
              <ol className="grid gap-5 sm:grid-cols-3 sm:gap-4">
                {NEXT_STEPS.map((step, i) => (
                  <li key={step.title} className="flex gap-4 sm:flex-col sm:gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-th-ink"
                    >
                      {i + 1}
                    </span>
                    <span className="text-[0.9375rem] leading-[1.5] text-th-on2">
                      <strong className="block font-semibold text-white">{step.title}</strong>
                      {step.body}
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-4 flex flex-col gap-3 border-t border-white/[0.14] pt-6 sm:flex-row sm:flex-wrap sm:gap-x-7">
                <TrackedLink
                  href={telHref}
                  event="phone_click"
                  params={{ label: "home_cta" }}
                  className="inline-flex min-h-[2.75rem] items-center gap-2.5 text-[0.9375rem] font-semibold text-white hover:text-th-glow-text"
                >
                  <Phone className="h-[1.125rem] w-[1.125rem] text-th-glow-text" strokeWidth={1.6} aria-hidden="true" />
                  {SITE.phone.display}
                </TrackedLink>
                <TrackedLink
                  href={mailHref}
                  event="email_click"
                  params={{ label: "home_cta" }}
                  className="inline-flex min-h-[2.75rem] items-center gap-2.5 text-[0.9375rem] font-semibold text-white hover:text-th-glow-text"
                >
                  <Mail className="h-[1.125rem] w-[1.125rem] text-th-glow-text" strokeWidth={1.6} aria-hidden="true" />
                  {SITE.email}
                </TrackedLink>
              </div>
              <p className="text-sm text-th-on2">{SITE.hours.display}</p>
            </div>
            <LeadForm
              heading="Get Business Guidance"
              lead="Send us the details and a member of the Raulji Group team will get back to you."
              className="rounded-[1.125rem] border-0 text-th-body shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
