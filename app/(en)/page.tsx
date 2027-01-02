import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Check,
  ClipboardList,
  Code2,
  Compass,
  FileText,
  Handshake,
  Layers,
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
  Target,
  TrendingUp,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import companyConsultingPhoto from "@/public/photos/home-companyConsulting.webp";
import companyTechPhoto from "@/public/photos/home-companyTech.webp";
import consultingPhoto from "@/public/photos/home-consulting.webp";
import ctaPhoto from "@/public/photos/cities/vadodara/palace-domes.webp";
import structuresPhoto from "@/public/photos/services-hub/structures.webp";
import compliancePhoto from "@/public/photos/services-hub/llp-compliance.webp";
import insurancePhoto from "@/public/photos/registration/enquiry.webp";
import understandPhoto from "@/public/photos/services-hub/registration.webp";
import advisePhoto from "@/public/photos/services-hub/consulting.webp";
import preparePhoto from "@/public/photos/city-services/documents.webp";
import approvalPhoto from "@/public/photos/services-hub/technology.webp";
import ongoingPhoto from "@/public/photos/services-hub/pvt-compliance.webp";
import pvtPhoto from "@/public/photos/services/private-limited-company-registration-india.webp";
import llpPhoto from "@/public/photos/services/llp-registration-india.webp";
import partnershipPhoto from "@/public/photos/services/partnership-firm-registration-india.webp";
import proprietorPhoto from "@/public/photos/services/proprietorship-registration-india.webp";
import { BenefitCards } from "@/components/shared/benefit-cards";
import { HomeTabs } from "@/components/shared/home-tabs";
import { HomeHero } from "@/components/shared/home-hero";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { TrackedLink } from "@/components/ui/tracked-link";
import { LeadForm } from "@/components/forms/lead-form";
import { StructureFeeTable } from "@/components/shared/structure-fee-table";
import { StructureCallCta } from "@/components/shared/structure-call-cta";
import { Testimonials } from "@/components/shared/testimonials";
import { JsonLd } from "@/components/ui/json-ld";
import { LocationDrawerTrigger } from "@/components/shared/location-drawer";
import { getArticle } from "@/lib/blog";
import { HOME_ANSWERS } from "@/lib/home-faqs";
import { findCityBySlug } from "@/lib/city-index";
import { SERVICES } from "@/lib/services";
import { SITE, LEADERSHIP, telHref, mailHref, whatsappHref } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { faqSchema, graph, homeServiceListSchema } from "@/lib/schema";
import { H2, H2_DARK } from "@/lib/typography";
import { STRUCTURE_META } from "@/lib/structure-meta";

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
const EYEBROW = "text-base font-semibold text-[#004c3f]";
const BTN_DARK =
  "inline-flex min-h-[3.25rem] items-center justify-center gap-2 btn-pill bg-[#004c3f] px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-[#00382e]";
const BTN_WHITE =
  "inline-flex min-h-[3.25rem] items-center justify-center gap-2 btn-pill bg-white px-6 text-[0.9375rem] font-semibold text-[#0e211c] transition-colors hover:bg-[#e6f1d8]";
const CONTAINER = "mx-auto max-w-[1328px] px-5 sm:px-8";
const SECTION = "py-14 md:py-20 lg:py-28";

/** Verified facts only, in the design's key-figures band. */
const KEY_FACTS = [
  { value: `${SITE.locality}, ${SITE.region}`, label: "Headquarters", icon: MapPin },
  { value: "Gujarat & India", label: "Where we work", icon: Route },
  { value: "Consulting-led", label: "How we approach a business", icon: Compass },
  { value: "Two brands", label: "Consulting and technology", icon: Layers },
];

/** The four parts of the group, over the hero photograph. */
const STAGE = [
  {
    tab: "Consulting",
    title: "Decide before you file",
    body: "Which structure fits, and what has to be in place before anything is filed.",
    image: advisePhoto,
    href: "/services/business-consulting/",
    cta: "Explore Consulting",
  },
  {
    tab: "Registration",
    title: "Four structures, explained",
    body: "Private Limited, LLP, Partnership or Proprietorship: eligibility, documents, process and cost.",
    image: understandPhoto,
    href: "/services/business-registration/",
    cta: "Explore Registration",
  },
  {
    tab: "Compliance",
    title: "Annual filings, prepared and filed",
    body: "Annual filings for Private Limited companies and LLPs.",
    image: compliancePhoto,
    href: "/services/pvt-compliance/",
    cta: "Explore Compliance",
  },
  {
    tab: "Insurance",
    title: "Cover arranged with the insurer",
    body: "Business and personal cover, arranged with the insurer.",
    image: insurancePhoto,
    href: "/services/insurance/",
    cta: "Explore Insurance",
  },
];

/** What a visitor arrives asking, each to the page that answers it. */
const QUESTIONS = [
  { who: "Founder", text: "I need to choose the right structure", href: "/services/business-consulting/" },
  { who: "Co-founders", text: "Private Limited or LLP?", href: "/blog/private-limited-company-vs-llp/" },
  { who: "Business owner", text: "I need a GST certificate", href: "/services/gst-registration/" },
  { who: "Founder", text: "I want to register a business", href: "/services/business-registration/" },
  { who: "Director", text: "I have annual filings due", href: "/services/pvt-compliance/" },
  { who: "Founder", text: "How do I start a business in Gujarat?", href: "/blog/starting-business-gujarat-registration-guide/" },
  { who: "Partners", text: "We are starting together under a deed", href: "/services/partnership-registration/" },
  { who: "Business owner", text: "I need business or personal cover", href: "/services/insurance/" },
  { who: "Founder", text: "What does each structure cost?", href: "#structure-fees" },
];

const COMPANIES = [
  {
    name: "Raulji Consulting Services",
    category: "Business Consulting",
    body: "The consulting and business-services arm of the group. It works with founders and business owners on the decisions that come before paperwork: which structure fits, what the obligations will be, and what has to be in place before the business can grow.",
    image: { src: companyConsultingPhoto, alt: "A bright, modern office interior" },
    href: "/services/business-consulting/",
    cta: "Explore Consulting",
    external: false,
  },
  {
    name: "Raulji Technologies",
    category: "Technology & Digital",
    body: "The group's technology brand, covering software and web application development, AI, cloud and digital transformation. It operates on its own website, where the full technology service catalogue lives.",
    image: { src: companyTechPhoto, alt: "A laptop glowing in a dark workspace" },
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

/** Ranges read from STRUCTURE_META so a changed estimate moves the bar too. */
const TIMELINES = [
  { slug: "pvt-registration", name: "Private Limited Company" },
  { slug: "llp-registration", name: "Limited Liability Partnership" },
].flatMap(({ slug, name }) => {
  const time = STRUCTURE_META[slug]?.time ?? "";
  const range = time.match(/(\d+)–(\d+)/);
  return range ? [{ name, time, from: Number(range[1]), to: Number(range[2]) }] : [];
});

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
const WHY_US: { title: string; body: string; icon: LucideIcon; tag: string; lines: [string, string][] }[] = [
  {
    title: "Clear guidance",
    body: "If a proprietorship is genuinely right for you, we will say so rather than sell you a company.",
    icon: Compass,
    tag: "Structure",
    lines: [["Who owns it", "Discussed"], ["Who is liable", "Explained"], ["Raising money", "Considered"]],
  },
  {
    title: "A structured process",
    body: "You know what happens from the first conversation through to filing.",
    icon: ClipboardList,
    tag: "Process",
    lines: [["Understand", "Step 1"], ["Advise", "Step 2"], ["Prepare and file", "Step 3"], ["Approval", "Step 4"]],
  },
  {
    title: "Transparent fees",
    body: "Our fee and the expected government fees are set out before any filing begins.",
    icon: Scale,
    tag: "Written quote",
    lines: [["Our fee", "Set out first"], ["Government fee", "Shown separately"], ["Stamp duty", "At actuals"]],
  },
  {
    title: "Straight about our remit",
    body: "Where a matter needs an advocate, CA or CS, we say so and coordinate.",
    icon: Check,
    tag: "Remit",
    lines: [["Advocate", "Coordinated"], ["CA", "Coordinated"], ["CS", "Coordinated"]],
  },
  {
    title: "Long-term relationships",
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
]
  .map((slug) => getArticle(slug))
  .filter((article): article is NonNullable<typeof article> => article !== null);

export default function HomePage() {
  return (
    <div className="bg-white text-[#47554f]">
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
            {SITE.taglineParts[0]} <span className="text-[#b9d87c]">{SITE.taglineParts[1]}</span>
          </>
        }
        photoAlt="Glass corporate office towers seen from street level against the sky"
        factsLabel="Key facts"
        facts={KEY_FACTS}
        stage={{ label: "Parts of the group", items: STAGE }}
      >
        <p className="max-w-[41rem] text-pretty text-base/[1.65] sm:text-lg/[1.65]">
          Raulji Group is a consulting-focused business group. We help entrepreneurs and business
          owners make informed decisions, set up the right structure, and move forward with
          clarity.
        </p>
        {/* Gujarat-first, India-wide (client instruction, 2026-12-19). "Filed
            online" is limited to company and LLP incorporation on purpose. */}
        <p className="-mt-3 max-w-[41rem] text-pretty text-[0.9375rem] leading-[1.65] text-[#a9c6bc]">
          Based in Vadodara and working across Gujarat, from Ahmedabad, Surat and Rajkot to Anand
          and Godhra. Company and LLP incorporation is filed online, so founders in any Indian state
          can register without visiting us.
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
        <ul className="flex flex-wrap justify-center gap-x-7 gap-y-1 text-sm">
          <li className="flex min-h-[2.25rem] items-center">
            <TrackedLink
              href={telHref}
              event="phone_click"
              params={{ label: "home_hero" }}
              className="underline decoration-white/40 underline-offset-4 hover:text-white"
            >
              {SITE.phone.display}
            </TrackedLink>
          </li>
          <li className="flex min-h-[2.25rem] items-center">
            <TrackedLink
              href={whatsappHref(
                "Hi Raulji Group, I would like to book the free 15-minute structure consultation.",
              )}
              external
              event="whatsapp_click"
              params={{ label: "home_hero_consultation" }}
              className="underline decoration-white/40 underline-offset-4 hover:text-white"
            >
              Free 15-minute structure consultation
            </TrackedLink>
          </li>
        </ul>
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
          <div className="rounded-[1.125rem] bg-[#6f9f48] bg-[linear-gradient(120deg,#5d8b3c,#7fae55)] p-4 sm:p-8 lg:pb-12">
            <HomeTabs
              label="Our companies"
              variant="brands"
              items={COMPANIES.map((c) => ({
                key: c.name,
                tab: c.name,
                panel: (
                  <article className="mx-auto grid max-w-[75rem] gap-6 rounded-[1.125rem] bg-white p-5 sm:p-7 lg:grid-cols-[5fr_6fr] lg:gap-12 lg:pl-10">
                    <div className="flex flex-col items-start justify-center gap-4 lg:py-4">
                      <p className="flex items-center gap-2.5 text-sm">
                        <span aria-hidden="true" className="h-2 w-2 bg-[#6f9f48]" />
                        {c.category}
                      </p>
                      <h3 className="text-2xl/[1.25] font-bold tracking-[-0.02em] text-[#0e211c]">{c.name}</h3>
                      <p className="text-pretty text-base/[1.7]">{c.body}</p>
                      {c.external ? (
                        <TrackedLink
                          href={c.href}
                          external
                          event="technology_click"
                          params={{ label: "home_brand_card" }}
                          className={`${BTN_DARK} mt-2`}
                        >
                          {c.cta}
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </TrackedLink>
                      ) : (
                        <Link href={c.href} className={`${BTN_DARK} mt-2`}>
                          {c.cta}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                    <div className="relative min-h-[15rem] overflow-hidden rounded-xl lg:min-h-[25rem]">
                      <Image
                        src={c.image.src}
                        alt={c.image.alt}
                        fill
                        placeholder="blur"
                        sizes="(min-width: 1024px) 38rem, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </article>
                ),
              }))}
            />
          </div>
        </div>
      </section>

      {/* 4. What people arrive asking, each to the page that answers it. */}
      <section aria-labelledby="ask-h" className={`bg-[#f4f8f1] ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-11`}>
          <div className="mx-auto flex max-w-[44rem] flex-col items-center gap-4 text-center">
            <h2 id="ask-h" className={H2}>What brings you to us?</h2>
            <p className="text-pretty text-base/[1.7]">Most first conversations start with a question rather than a service name. Pick the one that sounds like yours.</p>
          </div>
          <ul className="mx-auto flex max-w-[70rem] flex-wrap justify-center gap-3 sm:gap-4">
            {QUESTIONS.map((question, i) => (
              <li key={question.text} className="flex max-w-full items-end gap-2.5">
                <Link
                  href={question.href}
                  className={`group flex min-w-0 flex-col gap-1 rounded-2xl border px-5 py-3.5 text-[0.9375rem]/[1.4] font-medium text-[#0e211c] transition-colors sm:text-base/[1.4] ${
                    i % 4 === 1 || i % 4 === 2
                      ? "rounded-br-[4px] border-[#95bf47] bg-[#95bf47] hover:bg-[#a6cc5c]"
                      : "rounded-br-[4px] border-[#dce6d8] bg-white hover:border-[#004c3f]"
                  }`}
                >
                  <span className={`text-xs font-normal ${i % 4 === 1 || i % 4 === 2 ? "" : "text-[#55635c]"}`}>
                    {question.who}
                  </span>
                  <span className="flex items-center gap-3">
                    {question.text}
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
                <span
                  aria-hidden="true"
                  className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#d9e8cc] text-[#004c3f] sm:flex"
                >
                  <User className="h-4 w-4" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Why Raulji Group. */}
      <section id="why" aria-labelledby="why-h" className={`overflow-hidden bg-[linear-gradient(60deg,#004c3f_60%,#1f6a3d)] text-[#cfe3dc] ${SECTION}`}>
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
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
            {SERVICES.map((service) => {
              const summary = STRUCTURE_SUMMARY[service.slug];
              return (
                <li key={service.slug}>
                  <TrackedLink
                    href={service.path}
                    event="service_card_click"
                    params={{ label: `home_${service.slug}` }}
                    className="group relative isolate flex h-[20rem] flex-col justify-end gap-2 overflow-hidden rounded-[1.125rem] bg-[#00382e] p-6 text-white lg:h-[28rem]"
                  >
                    {summary ? (
                      <Image
                        src={summary.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 32rem, (min-width: 640px) 45vw, 100vw"
                        className="photo-zoom -z-20 object-cover"
                      />
                    ) : null}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(0,40,32,.95)_10%,rgba(0,40,32,.6)_45%,rgba(0,40,32,0)_80%)]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#004c3f] transition-transform group-hover:translate-x-1"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                    <h3 className="text-lg/[1.3] font-semibold text-white">{service.name}</h3>
                    {summary ? (
                      <p className="text-[0.9375rem] leading-[1.55] text-[#d9e9e3]">{summary.body}</p>
                    ) : null}
                  </TrackedLink>
                </li>
              );
            })}
          </ul>
          {/*
            GST, as one line rather than a fifth card (client instruction of
            2026-12-16). A card here would read as a fifth business structure,
            which it is not, and the homepage introduces services rather than
            detailing them (master rules 2 and 3). The sentence earns its place
            by naming the confusion it resolves: registering a business and
            registering for GST are different things, and plenty of businesses
            need the second before, or without, the first.
          */}
          <p className="max-w-3xl text-base/[1.7] leading-[1.7]">
            Registering a business is not the same as registering for GST.{" "}
            <TrackedLink
              href="/services/gst-registration/"
              event="service_card_click"
              params={{ label: "home_gst_registration" }}
              className="font-semibold text-[#004c3f] hover:underline"
            >
              GST registration and the GST certificate
            </TrackedLink>{" "}
            is a tax registration, handled separately, and it is compulsory from the first sale for
            anyone supplying goods to another state.
          </p>
          <p className="max-w-3xl text-sm/[1.625] leading-relaxed text-[#55635c]">
            Company and LLP incorporation is filed with the Registrar of Companies under the
            Ministry of Corporate Affairs. Current forms, fees and rules are published at{" "}
            <a
              href="https://www.mca.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#004c3f] hover:underline"
            >
              mca.gov.in
            </a>
            . Raulji Group prepares and files these applications on your behalf and is not a
            government body.{" "}
            <Link href="/compare/" className="font-semibold text-[#004c3f] hover:underline">
              Compare all four structures
            </Link>
            .
          </p>
        </div>
      </section>

      {/* 7. Everything the group does, in four groups. Consulting leads (master rule 8). */}
      <section id="services" aria-labelledby="svc-h" className={`bg-[#f4f8f1] ${SECTION}`}>
        <div className={`${CONTAINER} grid gap-10 lg:grid-cols-[15rem_1fr] lg:gap-14`}>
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
          <nav aria-label="Service groups" className="hidden lg:block">
            <ul className="sticky top-32 flex flex-col border-l border-[#c9d8c6]">
              {SERVICE_GROUPS.map((group) => (
                <li key={group.id}>
                  <a
                    href={`#${group.id}`}
                    className="-ml-px flex min-h-[2.75rem] items-center border-l-2 border-transparent pl-5 text-base font-medium text-[#47554f] transition-colors hover:border-[#004c3f] hover:text-[#0e211c]"
                  >
                    {group.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex min-w-0 flex-col gap-5">
            {SERVICE_GROUPS.map((group) => (
              <div
                key={group.id}
                id={group.id}
                className="scroll-mt-32 rounded-[1.125rem] border border-[#d9e8cc] bg-[#e6f1d8] p-4 sm:p-6"
              >
                <div className="grid items-center gap-5 pb-5 sm:grid-cols-2 sm:gap-8">
                  <div className="flex flex-col gap-2 sm:pl-1">
                    <h3 className="text-2xl/[1.25] font-semibold tracking-[-0.025em] text-[#0e211c]">{group.title}</h3>
                    <p className="text-[0.9375rem] leading-[1.6]">{group.body}</p>
                  </div>
                  <div className="relative h-44 overflow-hidden rounded-xl sm:h-48">
                    <Image
                      src={group.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 30rem, (min-width: 640px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <ul className="flex flex-wrap gap-px overflow-hidden rounded-xl border border-[#dce6d8] bg-[#dce6d8]">
                  {group.items.map(({ label, body, href, icon: Icon, external }) => {
                    const inner = (
                      <>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#d9e8cc] text-[#004c3f]">
                          <Icon className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.7} aria-hidden="true" />
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col gap-1">
                          <span className="flex items-start justify-between gap-2 text-base/[1.35] font-medium text-[#0e211c]">
                            {label}
                            {external ? (
                              <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#004c3f]" aria-hidden="true" />
                            ) : (
                              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#004c3f]" aria-hidden="true" />
                            )}
                          </span>
                          {body ? <span className="text-sm/[1.55]">{body}</span> : null}
                        </span>
                      </>
                    );
                    const cls = "flex h-full gap-3.5 p-5 transition-colors hover:bg-[#f7faf3]";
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
                  <span className="flex h-[3.25rem] w-[3.25rem] shrink-0 items-center justify-center rounded-full border border-[#d9e8cc] bg-[#e6f1d8] text-lg font-medium text-[#0e211c] group-aria-selected/tab:border-[#004c3f] group-aria-selected/tab:bg-[#004c3f] group-aria-selected/tab:text-white">
                    0{i + 1}
                  </span>
                  <span className="text-base/[1.3] font-semibold text-[#0e211c]">{step.tab}</span>
                </>
              ),
              panel: (
                <div className="grid gap-4 md:grid-cols-[5fr_8fr]">
                  <div className="flex flex-col justify-between gap-10 rounded-[1.125rem] bg-[#004c3f] p-7 text-[#cfe3dc] sm:p-10">
                    <h3 className="text-balance text-2xl/[1.25] font-semibold tracking-[-0.025em] text-white">
                      {step.title}
                    </h3>
                    <div className="border-t border-white/[0.16] pt-5">
                      <p className="text-sm font-semibold text-[#b9d87c]">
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
            {TIMELINES.map((row) => (
              <div
                key={row.name}
                className="grid items-center gap-x-6 gap-y-3 rounded-xl bg-[#f4f8f1] px-5 py-4 sm:grid-cols-[15rem_1fr_auto]"
              >
                <p className="text-[0.9375rem] font-medium text-[#0e211c]">{row.name}</p>
                <span aria-hidden="true" className="relative h-5 rounded-md bg-[#e6f1d8]">
                  <span
                    className="absolute inset-y-0 rounded-md bg-[linear-gradient(90deg,#5d8b3c,#004c3f)]"
                    style={{ left: `${((row.from - 1) / 14) * 100}%`, right: `${100 - (row.to / 14) * 100}%` }}
                  />
                </span>
                <p className="text-base font-semibold text-[#0e211c] sm:min-w-[10.5rem] sm:text-right">{row.time}</p>
              </div>
            ))}
            <p className="text-sm text-[#55635c]">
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
      <section id="structure-fees" aria-labelledby="fees-h" className={`bg-[#f4f8f1] ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <div className="flex max-w-[40rem] flex-col gap-3.5">
            <p className={EYEBROW}>Structures at a Glance</p>
            <h2 id="fees-h" className={H2}>
              Timelines and <span className="text-[#004c3f]">Starting Fees</span>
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
            <div className="relative h-full w-full overflow-hidden rounded-[1.125rem] bg-[#004c3f]">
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
              className="text-balance text-[2rem] font-medium leading-[1.1] tracking-[-0.045em] text-[#0e211c] sm:text-[2.75rem] lg:text-[3.25rem]"
            >
              Leadership Built on Relationships.{" "}
              <span className="text-[#004c3f]">Trust Built for the Long Term.</span>
            </h2>
            <p className="max-w-[37.5rem] text-pretty text-[1.0625rem] leading-[1.75]">
              Every engagement starts with understanding the person behind the business. Raulji
              Group is built to stay with a business beyond its first registration, into compliance
              and each stage of growth that follows.
            </p>
            <div className="flex max-w-[37.5rem] items-center gap-4 border-t border-[#dce6d8] pt-5">
              <span className="h-0.5 w-10 shrink-0 bg-[#95bf47]" aria-hidden="true" />
              <p className="text-[0.9375rem]">
                <strong className="block text-[1.0625rem] font-bold text-[#0e211c]">
                  {LEADERSHIP.chairman.name}
                </strong>
                {LEADERSHIP.chairman.roles[0]}
              </p>
              <Link
                href="/about/"
                className="ml-auto inline-flex min-h-[2.75rem] items-center gap-1.5 text-sm font-semibold text-[#0e211c] hover:text-[#004c3f]"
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
      <section aria-labelledby="pres-h" className={`overflow-hidden bg-[#00382e] text-white ${SECTION}`}>
        <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div className="flex flex-col gap-5">
            <p className="text-base font-semibold text-[#b9d87c]">
              Where We Work
            </p>
            <h2
              id="pres-h"
              className="text-[1.875rem] text-white font-medium leading-[1.14] tracking-[-0.04em] sm:text-4xl/[1.12] lg:text-[2.75rem]"
            >
              Serving Businesses{" "}
              <span className="block text-[#b9d87c]">Across Gujarat &amp; India.</span>
            </h2>
            <p className="max-w-[30rem] text-base/[1.7] leading-[1.7] text-[#cfe3dc]">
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
                  <Icon className="h-5 w-5 shrink-0 text-[#95bf47]" strokeWidth={1.6} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <div>
              <p className="text-sm font-semibold text-[#cfe3dc]">
                Key Gujarat hubs
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {HOME_HUBS.map((city) => (
                  <li key={city.slug}>
                    <TrackedLink
                      href={`/${city.slug}/`}
                      event="city_page_click"
                      params={{ city: city.name, label: "home_presence" }}
                      className="inline-flex min-h-[2.5rem] items-center btn-pill border border-white/20 px-3.5 text-sm font-medium text-white transition-colors hover:border-[#95bf47] hover:text-[#b9d87c]"
                    >
                      {city.name}
                      {city.slug === "vadodara" ? (
                        <span className="ml-1.5 text-xs font-semibold text-[#b9d87c]">HQ</span>
                      ) : null}
                    </TrackedLink>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <TrackedLink
                href="/gujarat/"
                event="gujarat_page_click"
                params={{ label: "home_presence" }}
                className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 btn-pill bg-white px-6 text-[0.9375rem] font-semibold text-[#0e211c] transition-colors hover:bg-[#e6f1d8]"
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
              src="/maps/india-headquarters-green.svg"
              alt={`Map of India marking the Raulji Group headquarters in ${SITE.locality}, ${SITE.region}`}
              width={600}
              height={640}
              loading="lazy"
              decoding="async"
              className="h-full w-full"
            />
          </div>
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
                <span className="block text-[#004c3f]">Deciding What to Register.</span>
              </h2>
            </div>
            <div className="flex flex-col items-start gap-4">
              <p className="text-pretty text-base/[1.7] leading-[1.7]">
                Written to answer the question rather than to rank for it. Each one names its
                sources.
              </p>
              <Link
                href="/blog/"
                className="inline-flex min-h-[2.75rem] items-center gap-2 text-[0.9375rem] font-semibold text-[#0e211c] hover:text-[#004c3f]"
              >
                All Business Guides
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ul className="grid gap-5 md:grid-cols-3">
            {HOME_GUIDES.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/blog/${guide.slug}/`}
                  className="flex h-full flex-col gap-3.5 rounded-[1.125rem] border border-[#dce6d8] bg-white px-7 py-8 transition duration-300 hover:-translate-y-[3px] hover:border-[#95bf47] hover:shadow-[0_16px_36px_-20px_rgba(0,56,46,0.35)]"
                >
                  <span className="flex items-center gap-2 text-sm font-semibold text-[#004c3f]">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    {guide.category}
                  </span>
                  <h3 className="text-lg/[1.3] font-bold leading-[1.3] text-[#0e211c]">{guide.title}</h3>
                  <p className="flex-1 text-[0.9375rem] leading-[1.6]">{guide.excerpt}</p>
                  <span className="pt-2 text-[0.8125rem] font-semibold text-[#004c3f]">
                    Read the guide <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {/* Collapsed, so six full answers no longer add several phone
              screens. The text stays in the HTML, which the FAQPage schema
              requires. */}
          <div className="grid gap-6 border-t border-[#dce6d8] pt-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
            <h3 className="text-2xl font-bold tracking-[-0.015em] text-[#0e211c]">
              Asked before anything is filed
            </h3>
            <FaqAccordion faqs={HOME_ANSWERS} idPrefix="home-faq" className="mx-0 max-w-none" />
          </div>
          <p className="text-sm">
            More questions are answered in the{" "}
            <Link href="/faqs/" className="font-semibold text-[#004c3f] hover:underline">
              full FAQ library
            </Link>
            .
          </p>
          <StructureCallCta source="home_faq" />
        </div>
      </section>

      {/* 13. Final CTA with the consultation form (master rule 23). */}
      <section id="enquiry" aria-labelledby="cta-h" className="px-5 pb-14 sm:px-8 md:pb-20 lg:pb-24">
        <div className="relative mx-auto max-w-[1328px] overflow-hidden rounded-[1.375rem] bg-[linear-gradient(160deg,#004c3f,#0e211c)] text-white">
          <Image
            src={ctaPhoto}
            alt=""
            fill
            sizes="(min-width: 1240px) 1240px, 100vw"
            className="object-cover opacity-[0.12]"
          />
          <div className="relative grid items-start gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-16">
            <div className="flex flex-col gap-[1.125rem] pt-2">
              <p className="text-base font-semibold text-[#d8eab4]">
                Talk to an Expert
              </p>
              <h2
                id="cta-h"
                className="text-balance text-white text-[1.875rem] font-medium leading-[1.1] tracking-[-0.04em] sm:text-4xl/[1.1] lg:text-5xl/[1.1]"
              >
                Let&rsquo;s Build Your{" "}
                <span className="block text-[#cfe6a3]">Future Together.</span>
              </h2>
              <p className="max-w-[30rem] text-pretty text-base/[1.7] leading-[1.7] text-[#d9e9e3]">
                Whether you are starting a new business, choosing a structure or planning the next
                stage, a short description of your situation is enough to start.
              </p>
              <p className="mt-3 font-semibold text-white">What happens next</p>
              <ol className="grid gap-5 sm:grid-cols-3 sm:gap-4">
                {NEXT_STEPS.map((step, i) => (
                  <li key={step.title} className="flex gap-4 sm:flex-col sm:gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-[#0e211c]"
                    >
                      {i + 1}
                    </span>
                    <span className="text-[0.9375rem] leading-[1.5] text-[#d9e9e3]">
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
                  className="inline-flex min-h-[2.75rem] items-center gap-2.5 text-[0.9375rem] font-semibold text-white hover:text-[#d8eab4]"
                >
                  <Phone className="h-[1.125rem] w-[1.125rem] text-[#cfe6a3]" strokeWidth={1.6} aria-hidden="true" />
                  {SITE.phone.display}
                </TrackedLink>
                <TrackedLink
                  href={mailHref}
                  event="email_click"
                  params={{ label: "home_cta" }}
                  className="inline-flex min-h-[2.75rem] items-center gap-2.5 text-[0.9375rem] font-semibold text-white hover:text-[#d8eab4]"
                >
                  <Mail className="h-[1.125rem] w-[1.125rem] text-[#cfe6a3]" strokeWidth={1.6} aria-hidden="true" />
                  {SITE.email}
                </TrackedLink>
              </div>
              <p className="text-sm text-[#d9e9e3]">{SITE.hours.display}</p>
            </div>
            <LeadForm
              heading="Get Business Guidance"
              lead="Send us the details and a member of the Raulji Group team will get back to you."
              className="rounded-[1.125rem] border-0 text-[#47554f] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
