import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Building2,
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
  Route,
  Scale,
  Settings2,
  ShieldCheck,
  Target,
  TrendingUp,
  User,
  Users,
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
import guidancePhoto from "@/public/photos/services/business-consulting-registration-explained.webp";
import bindersPhoto from "@/public/photos/services/private-limited-company-incorporation-documents.webp";
import feesPhoto from "@/public/photos/services/proprietorship-business-planning-finances.webp";
import remitPhoto from "@/public/photos/services/llp-professional-services-partners.webp";
import longTermPhoto from "@/public/photos/services/partnership-firm-partners-roles.webp";
import technologyPhoto from "@/public/photos/services/it-digital-solutions.webp";
import pvtPhoto from "@/public/photos/services/private-limited-company-registration-india.webp";
import llpPhoto from "@/public/photos/services/llp-registration-india.webp";
import partnershipPhoto from "@/public/photos/services/partnership-firm-registration-india.webp";
import proprietorPhoto from "@/public/photos/services/proprietorship-registration-india.webp";
import { PhotoCards } from "@/components/shared/photo-cards";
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
import { H2 } from "@/lib/typography";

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
const EYEBROW = "text-base font-semibold text-[#1872a3]";
const CARD = "rounded-[1.125rem] border border-[#d9e5ed] bg-white";
const ICON_BOX =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e8f5fb] text-[#1872a3]";
/** A tab panel: copy on a tint beside a photograph. */
const PANEL = "grid overflow-hidden rounded-[1.125rem] bg-[#eaf4fa] md:grid-cols-2";
const BTN_DARK =
  "inline-flex min-h-[3.25rem] items-center justify-center gap-2 btn-pill bg-[#1872a3] px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-[#122640]";
const BTN_WHITE =
  "inline-flex min-h-[3.25rem] items-center justify-center gap-2 btn-pill bg-white px-6 text-[0.9375rem] font-semibold text-[#122640] transition-colors hover:bg-[#e8f5fb]";
const CONTAINER = "mx-auto max-w-[1328px] px-5 sm:px-8";
const SECTION = "py-14 md:py-20 lg:py-28";

/** Verified facts only, in the design's key-figures band. */
const KEY_FACTS = [
  { value: `${SITE.locality}, ${SITE.region}`, label: "Headquarters", icon: MapPin },
  { value: "Gujarat & India", label: "Where we work", icon: Route },
  { value: "Consulting-led", label: "How we approach a business", icon: Compass },
  { value: "Two brands", label: "Consulting and technology", icon: Layers },
];

/** What a visitor arrives needing, each to the part of the group that does it. */
const JOURNEY = [
  {
    title: "Consulting",
    need: "I need to choose the right structure",
    heading: "Decide before you file",
    body: "Which structure fits, and what has to be in place before anything is filed.",
    icon: Compass,
    image: consultingPhoto,
    href: "/services/business-consulting/",
    cta: "Explore Consulting",
  },
  {
    title: "Registration",
    need: "I want to register a business",
    heading: "Private Limited, LLP, Partnership or Proprietorship",
    body: "Each has its own page covering eligibility, documents, process and cost.",
    icon: Building2,
    image: structuresPhoto,
    href: "/services/business-registration/",
    cta: "Explore Registration",
  },
  {
    title: "Compliance",
    need: "I have annual filings due",
    heading: "Annual filings, prepared and filed",
    body: "Annual filings for Private Limited companies and LLPs.",
    icon: ClipboardList,
    image: compliancePhoto,
    href: "/services/pvt-compliance/",
    cta: "Explore Compliance",
  },
  {
    title: "Insurance",
    need: "I need business or personal cover",
    heading: "Cover arranged with the insurer",
    body: "Business and personal cover, arranged with the insurer.",
    icon: ShieldCheck,
    image: insurancePhoto,
    href: "/services/insurance/",
    cta: "Explore Insurance",
  },
  {
    title: "Technology",
    need: "I need software or digital work",
    heading: "Technology, through our sister brand",
    body: "Software, AI and digital work through Raulji Technologies.",
    icon: Code2,
    image: companyTechPhoto,
    href: SITE.technologies,
    cta: "Explore Raulji Technologies",
    external: true,
  },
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

/** One line per structure, drawn from the verified FAQ answers. */
const STRUCTURE_SUMMARY: Record<string, { body: string; icon: typeof Briefcase; image: typeof pvtPhoto }> = {
  "pvt-registration": {
    body: "For founders planning to raise investment or issue shares.",
    icon: Briefcase,
    image: pvtPhoto,
  },
  "llp-registration": {
    body: "Two or more partners who want their liability capped.",
    icon: Link2,
    image: llpPhoto,
  },
  "partnership-registration": {
    body: "Two or more people starting together under a partnership deed.",
    icon: Users,
    image: partnershipPhoto,
  },
  "proprietorship-registration": {
    body: "A single owner starting small, with the least paperwork.",
    icon: User,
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
const WHY_US = [
  {
    title: "Clear guidance",
    body: "If a proprietorship is genuinely right for you, we will say so rather than sell you a company.",
    icon: Compass,
    image: guidancePhoto,
  },
  {
    title: "A structured process",
    body: "You know what happens from the first conversation through to filing.",
    icon: ClipboardList,
    image: bindersPhoto,
  },
  {
    title: "Transparent fees",
    body: "Our fee and the expected government fees are set out before any filing begins.",
    icon: Scale,
    image: feesPhoto,
  },
  {
    title: "Straight about our remit",
    body: "Where a matter needs an advocate, CA or CS, we say so and coordinate.",
    icon: Check,
    image: remitPhoto,
  },
  {
    title: "Long-term relationships",
    body: "The same team stays with you after registration, into compliance and growth.",
    icon: Handshake,
    image: longTermPhoto,
  },
  {
    title: "Business + technology",
    body: "Consulting here, and technology through Raulji Technologies, under one group.",
    icon: Code2,
    image: technologyPhoto,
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
    <div className="bg-white text-[#3a4656]">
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
        heading={
          <>
            Business Consulting & Registration Services{" "}
            <span className="text-[#1872a3]">for Entrepreneurs in India</span>
          </>
        }
        brandLine={
          <>
            {SITE.taglineParts[0]}{" "}
            <span className="text-[#1872a3]">{SITE.taglineParts[1]}</span>
          </>
        }
        points={["Business Consulting", "Business Registration", "Insurance Services", "Technology & Digital"]}
        photoAlt="Glass corporate office towers seen from street level against the sky"
        statement="Leadership Built on Relationships. Trust Built for the Long Term."
        factsLabel="Key facts"
        facts={KEY_FACTS}
        callouts={[
          { title: "Business Consulting", body: "Decide before you file", href: "/services/business-consulting/", icon: Compass },
          { title: "Business Registration", body: "Four structures, explained", href: "/services/business-registration/", icon: Building2 },
          { title: "Insurance Services", body: "Business and personal cover", href: "/services/insurance/", icon: ShieldCheck },
        ]}
        aside={
          <div className="w-full max-w-[24rem] rounded-[1.125rem] bg-white p-6 shadow-[0_30px_60px_-30px_rgba(18,38,64,0.45)]">
            <p className="text-sm font-semibold text-[#1872a3]">Free 15-minute consultation</p>
            <p className="mt-1.5 text-balance text-[1.375rem] font-bold leading-[1.25] tracking-[-0.02em] text-[#122640]">
              Not sure which structure is right for you?
            </p>
            <p className="mt-2 text-[0.9375rem] leading-[1.6]">
              Tell us what you are building and we will talk through the options.
            </p>
            <TrackedLink
              href={whatsappHref(
                "Hi Raulji Group, I would like to book the free 15-minute structure consultation.",
              )}
              external
              event="whatsapp_click"
              params={{ label: "home_hero_consultation" }}
              className="mt-3 inline-flex min-h-[2.75rem] items-center gap-2 text-[0.9375rem] font-semibold text-[#1872a3] hover:text-[#122640]"
            >
              Book on WhatsApp
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
          </div>
        }
      >
        <p className="max-w-[32.5rem] text-pretty text-base/[1.7] leading-[1.7] sm:text-lg/[1.7]">
          Raulji Group is a consulting-focused business group. We help entrepreneurs and business
          owners make informed decisions, set up the right structure, and move forward with
          clarity.
        </p>
        {/*
          Gujarat-first, India-wide (client instruction, 2026-12-19). The H1
          stays India-wide under master rules 4, 5 and 17; this line names the
          home market. "Filed online" is limited to company and LLP
          incorporation on purpose: partnership and shop registrations are
          state processes, and not every state's is verified as online.
        */}
        <p className="-mt-3 max-w-[32.5rem] text-pretty text-[0.9375rem] leading-[1.7] text-[#5b6778]">
          Based in Vadodara and working across Gujarat, from Ahmedabad, Surat and Rajkot to Anand
          and Godhra. Company and LLP incorporation is filed online, so founders in any Indian state
          can register without visiting us.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <TrackedLink
            href="/contact/"
            event="primary_cta_click"
            params={{ label: "home_hero" }}
            className={BTN_DARK}
          >
            Talk to an Expert
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </TrackedLink>
          <TrackedLink
            href="/services/"
            event="service_card_click"
            params={{ label: "home_hero_services" }}
            className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 btn-pill border-[1.5px] border-[#122640] px-6 text-[0.9375rem] font-semibold text-[#122640] transition-colors hover:bg-white"
          >
            Explore Our Services
          </TrackedLink>
        </div>
      </HomeHero>

      {/* 3. One group, end to end. */}
      <section aria-labelledby="e2e-h" className="pt-14 md:pt-20 lg:pt-24">
        <div className={`${CONTAINER} flex flex-col gap-11`}>
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-2">
            <div className="flex flex-col gap-3.5">
              <p className={EYEBROW}>One Group. End to End.</p>
              <h2 id="e2e-h" className={`${H2} text-balance`}>
                From the First Decision to Growth,{" "}
                <span className="text-[#1872a3]">in One Place.</span>
              </h2>
            </div>
            <p className="text-pretty text-base/[1.7] leading-[1.7]">
              Raulji Group covers the business journey from the structure decision through
              registration, compliance and insurance, with technology through its sister brand. One
              group that knows your file, rather than a new vendor at every stage.
            </p>
          </div>
          <HomeTabs
            label="What do you need help with?"
            variant="cards"
            items={JOURNEY.map(({ icon: Icon, ...step }) => {
              const cta = (
                <>
                  {step.cta}
                  {step.external ? (
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </>
              );
              return {
                key: step.title,
                tab: (
                  <>
                    <span className={`${ICON_BOX} group-aria-selected/tab:bg-white/15 group-aria-selected/tab:text-white`}>
                      <Icon className="h-[1.375rem] w-[1.375rem]" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="text-base/[1.35] font-bold text-[#122640] group-aria-selected/tab:text-white">
                      {step.need}
                    </span>
                    <span className="mt-auto text-sm">{step.title}</span>
                  </>
                ),
                panel: (
                  <div className={PANEL}>
                    <div className="relative min-h-[15rem] md:min-h-[23rem]">
                      <Image
                        src={step.image}
                        alt=""
                        fill
                        sizes="(min-width: 1240px) 620px, (min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col items-start justify-center gap-3 p-6 sm:p-9 lg:p-14">
                      <h3 className="text-balance text-2xl/[1.2] font-bold tracking-[-0.025em] text-[#122640] lg:text-[1.75rem]">
                        {step.heading}
                      </h3>
                      <p className="text-base/[1.7]">{step.body}</p>
                      {step.external ? (
                        <TrackedLink
                          href={step.href}
                          external
                          event="technology_click"
                          params={{ label: "home_journey" }}
                          className={`${BTN_DARK} mt-3`}
                        >
                          {cta}
                        </TrackedLink>
                      ) : (
                        <Link href={step.href} className={`${BTN_DARK} mt-3`}>
                          {cta}
                        </Link>
                      )}
                    </div>
                  </div>
                ),
              };
            })}
          />
        </div>
      </section>

      {/* 4. Our companies. The two verified brands of the group. */}
      <section id="group" aria-labelledby="co-h" className={SECTION}>
        <div className={`${CONTAINER} flex flex-col gap-12`}>
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-2">
            <div className="flex flex-col gap-3.5">
              <p className={EYEBROW}>Our Group</p>
              <h2 id="co-h" className={H2}>
                Two Brands.{" "}
                <span className="block text-[#1872a3]">One Shared Vision.</span>
              </h2>
            </div>
            <p className="text-pretty text-base/[1.7] leading-[1.7]">
              Raulji Group works through two brands, each focused on its own area, so you know
              which part of the group to speak to for a useful answer.
            </p>
          </div>
          <div className="grid gap-7 lg:grid-cols-2">
            {COMPANIES.map((c) => (
              <article
                key={c.name}
                className="group relative isolate flex min-h-[27rem] flex-col justify-end gap-3 overflow-hidden rounded-[1.125rem] bg-[#122640] p-6 text-[#dbe6f0] sm:p-9"
              >
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 38rem, 100vw"
                  className="photo-zoom -z-20 object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#122640_32%,rgba(18,38,64,0.78)_58%,rgba(18,38,64,0.08))]"
                />
                <p className="text-sm font-semibold text-[#7cc8ec]">{c.category}</p>
                <h3 className="text-2xl font-bold tracking-[-0.02em] text-white">{c.name}</h3>
                <p className="text-pretty text-[0.9375rem] leading-[1.7]">{c.body}</p>
                {c.external ? (
                  <TrackedLink
                    href={c.href}
                    external
                    event="technology_click"
                    params={{ label: "home_brand_card" }}
                    className={`${BTN_WHITE} mt-3 self-start`}
                  >
                    {c.cta}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </TrackedLink>
                ) : (
                  <Link href={c.href} className={`${BTN_WHITE} mt-3 self-start`}>
                    {c.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. What we do. Consulting, the primary focus (master rule 8). */}
      <section id="services" aria-labelledby="svc-h" className={`bg-[#eef5fa] ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-11`}>
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-2">
            <div className="flex flex-col gap-3.5">
              <p className={EYEBROW}>What We Do</p>
              <h2 id="svc-h" className={H2}>
                Clearer Decisions.{" "}
                <span className="block text-[#1872a3]">Stronger Business Direction.</span>
              </h2>
            </div>
            <p className="text-pretty text-base/[1.7] leading-[1.7]">
              Consulting is the primary focus of Raulji Group, for startups and established
              businesses alike, from our base in Vadodara. Before anything is filed, it is worth
              being certain the structure and the plan match what you are actually building.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CONSULTING_AREAS.map(({ label, icon: Icon }) => (
              <li key={label} className={`${CARD} flex items-center gap-4 p-5 sm:p-6`}>
                <span className={ICON_BOX}>
                  <Icon className="h-[1.375rem] w-[1.375rem]" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="text-[1.0625rem] font-bold leading-[1.35] text-[#122640]">{label}</h3>
              </li>
            ))}
          </ul>
          <Link href="/services/business-consulting/" className={`${BTN_DARK} self-start`}>
            Explore Business Consulting
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 6. Business registration. Four structures, each to its own page. */}
      <section id="registration" aria-labelledby="reg-h" className={SECTION}>
        <div className={`${CONTAINER} flex flex-col gap-12`}>
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-2">
            <div className="flex flex-col gap-3.5">
              <p className={EYEBROW}>Business Registration</p>
              <h2 id="reg-h" className={H2}>
                Start Your Business{" "}
                <span className="block text-[#1872a3]">the Right Way.</span>
              </h2>
            </div>
            <div className="flex flex-col items-start gap-4">
              <p className="text-pretty text-base/[1.7] leading-[1.7]">
                The right structure depends on ownership, liability, investment plans and how you
                intend to operate. Each page covers eligibility, documents, process and cost.
              </p>
              <Link
                href="/services/business-registration/"
                className="inline-flex min-h-[2.75rem] items-center gap-2 text-[0.9375rem] font-semibold text-[#122640] hover:text-[#1872a3]"
              >
                View All Registration Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => {
              const summary = STRUCTURE_SUMMARY[service.slug];
              const Icon = summary?.icon ?? Building2;
              return (
                <li key={service.slug}>
                  <TrackedLink
                    href={service.path}
                    event="service_card_click"
                    params={{ label: `home_${service.slug}` }}
                    className="group flex h-full flex-col gap-3 overflow-hidden rounded-[1.125rem] border border-[#d9e5ed] bg-white px-6 pb-7 transition duration-300 hover:-translate-y-[3px] hover:border-[#1872a3] hover:shadow-[0_22px_44px_-26px_rgba(18,38,64,0.45)]"
                  >
                    {summary ? (
                      <span className="relative -mx-6 block aspect-[16/11] overflow-hidden bg-[#122640]">
                        <Image
                          src={summary.image}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 20rem, (min-width: 640px) 45vw, 100vw"
                          className="photo-zoom object-cover"
                        />
                      </span>
                    ) : null}
                    <span className="relative -mt-9 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1872a3] text-white ring-4 ring-white">
                      <Icon className="h-[1.375rem] w-[1.375rem]" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <h3 className="mt-1 text-lg/[1.3] font-bold leading-[1.3] text-[#122640]">
                      {service.name}
                    </h3>
                    {summary ? (
                      <p className="text-[0.9375rem] leading-[1.6]">{summary.body}</p>
                    ) : null}
                    <span className="mt-auto pt-2 text-[0.8125rem] font-semibold text-[#1872a3]">
                      Learn more <span aria-hidden="true">→</span>
                    </span>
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
              className="font-semibold text-[#1872a3] hover:underline"
            >
              GST registration and the GST certificate
            </TrackedLink>{" "}
            is a tax registration, handled separately, and it is compulsory from the first sale for
            anyone supplying goods to another state.
          </p>
          <p className="max-w-3xl text-sm/[1.625] leading-relaxed text-[#5b6778]">
            Company and LLP incorporation is filed with the Registrar of Companies under the
            Ministry of Corporate Affairs. Current forms, fees and rules are published at{" "}
            <a
              href="https://www.mca.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1872a3] hover:underline"
            >
              mca.gov.in
            </a>
            . Raulji Group prepares and files these applications on your behalf and is not a
            government body.{" "}
            <Link href="/compare/" className="font-semibold text-[#1872a3] hover:underline">
              Compare all four structures
            </Link>
            .
          </p>
        </div>
      </section>

      {/*
        6b. Structures at a glance: timeline and starting fee. Added 2026-12-19
        by client instruction as a recorded exception to master rules 3 and 12
        (CLAUDE.md rule 12). Compact by design; the detail stays on each
        service page and on /compare/.
      */}
      <section id="structure-fees" aria-labelledby="fees-h" className={`border-t border-[#e3e9ef] ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <div className="flex max-w-[40rem] flex-col gap-3.5">
            <p className={EYEBROW}>Structures at a Glance</p>
            <h2 id="fees-h" className={H2}>
              Timelines and <span className="text-[#1872a3]">Starting Fees</span>
            </h2>
            <p className="text-pretty text-base/[1.7] leading-[1.7]">
              A quick view of who each structure suits, how long it usually takes and where our
              professional fee starts.
            </p>
          </div>
          <StructureFeeTable />
        </div>
      </section>

      {/* 7. How we work. */}
      <section id="process" aria-labelledby="pr-h" className={`bg-[#eef5fa] ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-9`}>
          <div className="flex max-w-[40rem] flex-col gap-3.5">
            <p className={EYEBROW}>How We Work</p>
            <h2 id="pr-h" className={H2}>
              A Simple, <span className="block text-[#1872a3]">Transparent Process.</span>
            </h2>
            <p className="text-base/[1.7] leading-[1.7]">
              You know what happens at each stage. Approval always rests with the relevant
              authority; our job is to make sure what reaches them is complete and correct.
            </p>
          </div>
          <HomeTabs
            label="The five steps"
            variant="pills"
            items={STEPS.map((step, i) => ({
              key: step.tab,
              tab: step.tab,
              panel: (
                <div className="grid overflow-hidden rounded-[1.125rem] bg-white md:grid-cols-2">
                  <div className="flex flex-col justify-center gap-3 p-6 sm:p-9 lg:p-14">
                    <span aria-hidden="true" className="mb-3 flex gap-1.5">
                      {STEPS.map((s, j) => (
                        <span
                          key={s.tab}
                          className={`h-[3px] flex-1 rounded-full ${j <= i ? "bg-[#122640]" : "bg-[#cfe0ea]"}`}
                        />
                      ))}
                    </span>
                    <p className="text-sm font-semibold text-[#1872a3]">
                      Step {i + 1} of {STEPS.length}
                    </p>
                    <h3 className="text-balance text-2xl/[1.2] font-bold tracking-[-0.025em] text-[#122640] lg:text-[1.75rem]">
                      {step.title}
                    </h3>
                    <p className="text-base/[1.7]">{step.body}</p>
                  </div>
                  <div className="relative min-h-[15rem] md:min-h-[23rem]">
                    <Image
                      src={step.image}
                      alt=""
                      fill
                      sizes="(min-width: 1240px) 620px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ),
            }))}
          />
        </div>
      </section>

      {/* 8. Why Raulji Group. */}
      <section id="why" aria-labelledby="why-h" className={SECTION}>
        <div className={`${CONTAINER} flex flex-col gap-11`}>
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-2">
            <div className="flex flex-col gap-3.5">
              <p className={EYEBROW}>Why Raulji Group</p>
              <h2 id="why-h" className={H2}>
                More Than Services.{" "}
                <span className="block text-[#1872a3]">A Long-Term Partner.</span>
              </h2>
            </div>
            <div className="flex flex-col items-start gap-5">
              <p className="text-pretty text-base/[1.7] leading-[1.7]">
                Setting up and running a business involves a lot of small decisions. Our job is to
                make sure the ones that matter are made deliberately.
              </p>
              <TrackedLink
                href="/contact/"
                event="primary_cta_click"
                params={{ label: "home_why" }}
                className={BTN_DARK}
              >
                Discuss Your Business
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>
            </div>
          </div>
          <PhotoCards
            label="Why Raulji Group"
            cards={WHY_US.map(({ icon: Icon, ...card }) => ({
              ...card,
              icon: <Icon className="h-5 w-5" strokeWidth={1.7} />,
            }))}
          />
        </div>
      </section>

      {/*
        9. Leadership. Name and title are confirmed by the client (lib/site.ts).
        The paragraph is the group's statement, not a quotation: no words are
        put in a named person's mouth (master rule 13).
      */}
      <section aria-labelledby="lead-h" className="px-5 pb-14 sm:px-8 md:pb-20 lg:pb-24">
        <div className="mx-auto grid max-w-[1328px] items-center gap-10 border-t border-[#e3e9ef] pt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16 md:pt-20">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[25rem]">
            <div className="relative h-full w-full overflow-hidden rounded-[1.125rem] bg-[#122640]">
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
              className="text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#122640] sm:text-[2.75rem] lg:text-[3.5rem]"
            >
              Leadership Built on Relationships.{" "}
              <span className="text-[#1872a3]">Trust Built for the Long Term.</span>
            </h2>
            <p className="max-w-[37.5rem] text-pretty text-[1.0625rem] leading-[1.75]">
              Every engagement starts with understanding the person behind the business. Raulji
              Group is built to stay with a business beyond its first registration, into compliance
              and each stage of growth that follows.
            </p>
            <div className="flex max-w-[37.5rem] items-center gap-4 border-t border-[#e3e9ef] pt-5">
              <span className="h-0.5 w-10 shrink-0 bg-[#329fd2]" aria-hidden="true" />
              <p className="text-[0.9375rem]">
                <strong className="block text-[1.0625rem] font-bold text-[#122640]">
                  {LEADERSHIP.chairman.name}
                </strong>
                {LEADERSHIP.chairman.roles[0]}
              </p>
              <Link
                href="/about/"
                className="ml-auto inline-flex min-h-[2.75rem] items-center gap-1.5 text-sm font-semibold text-[#122640] hover:text-[#1872a3]"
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
      <section aria-labelledby="pres-h" className={`overflow-hidden bg-[#0c1a2d] text-white ${SECTION}`}>
        <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div className="flex flex-col gap-5">
            <p className="text-base font-semibold text-[#7cc8ec]">
              Where We Work
            </p>
            <h2
              id="pres-h"
              className="text-[1.875rem] text-white font-bold leading-[1.12] tracking-[-0.02em] sm:text-4xl/[1.12] lg:text-[2.75rem]"
            >
              Serving Businesses{" "}
              <span className="block text-[#7cc8ec]">Across Gujarat &amp; India.</span>
            </h2>
            <p className="max-w-[30rem] text-base/[1.7] leading-[1.7] text-[#c9d6e3]">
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
                  <Icon className="h-5 w-5 shrink-0 text-[#329fd2]" strokeWidth={1.6} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <div>
              <p className="text-sm font-semibold text-[#c9d6e3]">
                Key Gujarat hubs
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {HOME_HUBS.map((city) => (
                  <li key={city.slug}>
                    <TrackedLink
                      href={`/${city.slug}/`}
                      event="city_page_click"
                      params={{ city: city.name, label: "home_presence" }}
                      className="inline-flex min-h-[2.5rem] items-center btn-pill border border-white/20 px-3.5 text-sm font-medium text-white transition-colors hover:border-[#329fd2] hover:text-[#7cc8ec]"
                    >
                      {city.name}
                      {city.slug === "vadodara" ? (
                        <span className="ml-1.5 text-xs font-semibold text-[#7cc8ec]">HQ</span>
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
                className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 btn-pill bg-white px-6 text-[0.9375rem] font-semibold text-[#122640] transition-colors hover:bg-[#e8f5fb]"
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
      </section>

      {/* 12. Insights, with three short answers (the FAQPage schema source). */}
      <section aria-labelledby="ins-h" className={SECTION}>
        <div className={`${CONTAINER} flex flex-col gap-12`}>
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-2">
            <div className="flex flex-col gap-3.5">
              <p className={EYEBROW}>Insights</p>
              <h2 id="ins-h" className={H2}>
                Guides for People{" "}
                <span className="block text-[#1872a3]">Deciding What to Register.</span>
              </h2>
            </div>
            <div className="flex flex-col items-start gap-4">
              <p className="text-pretty text-base/[1.7] leading-[1.7]">
                Written to answer the question rather than to rank for it. Each one names its
                sources.
              </p>
              <Link
                href="/blog/"
                className="inline-flex min-h-[2.75rem] items-center gap-2 text-[0.9375rem] font-semibold text-[#122640] hover:text-[#1872a3]"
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
                  className="flex h-full flex-col gap-3.5 rounded-[1.125rem] border border-[#e3e9ef] bg-white px-7 py-8 transition duration-300 hover:-translate-y-[3px] hover:border-[#329fd2] hover:shadow-[0_16px_36px_-20px_rgba(18,38,64,0.35)]"
                >
                  <span className="flex items-center gap-2 text-sm font-semibold text-[#1872a3]">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    {guide.category}
                  </span>
                  <h3 className="text-lg/[1.3] font-bold leading-[1.3] text-[#122640]">{guide.title}</h3>
                  <p className="flex-1 text-[0.9375rem] leading-[1.6]">{guide.excerpt}</p>
                  <span className="pt-2 text-[0.8125rem] font-semibold text-[#1872a3]">
                    Read the guide <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {/* Collapsed, so six full answers no longer add several phone
              screens. The text stays in the HTML, which the FAQPage schema
              requires. */}
          <div className="grid gap-6 border-t border-[#e3e9ef] pt-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
            <h3 className="text-2xl font-bold tracking-[-0.015em] text-[#122640]">
              Asked before anything is filed
            </h3>
            <FaqAccordion faqs={HOME_ANSWERS} idPrefix="home-faq" className="mx-0 max-w-none" />
          </div>
          <p className="text-sm">
            More questions are answered in the{" "}
            <Link href="/faqs/" className="font-semibold text-[#1872a3] hover:underline">
              full FAQ library
            </Link>
            .
          </p>
          <StructureCallCta source="home_faq" />
        </div>
      </section>

      {/* 13. Final CTA with the consultation form (master rule 23). */}
      <section id="enquiry" aria-labelledby="cta-h" className="px-5 pb-14 sm:px-8 md:pb-20 lg:pb-24">
        <div className="relative mx-auto max-w-[1328px] overflow-hidden rounded-[1.375rem] bg-[linear-gradient(160deg,#1872a3,#122640)] text-white">
          <Image
            src={ctaPhoto}
            alt=""
            fill
            sizes="(min-width: 1240px) 1240px, 100vw"
            className="object-cover opacity-[0.12]"
          />
          <div className="relative grid items-start gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-16">
            <div className="flex flex-col gap-[1.125rem] pt-2">
              <p className="text-base font-semibold text-[#cdeaf8]">
                Talk to an Expert
              </p>
              <h2
                id="cta-h"
                className="text-balance text-white text-[1.875rem] font-bold leading-[1.1] tracking-[-0.02em] sm:text-4xl/[1.1] lg:text-5xl/[1.1]"
              >
                Let&rsquo;s Build Your{" "}
                <span className="block text-[#bfe3f5]">Future Together.</span>
              </h2>
              <p className="max-w-[30rem] text-pretty text-base/[1.7] leading-[1.7] text-[#d5e0ea]">
                Whether you are starting a new business, choosing a structure or planning the next
                stage, a short description of your situation is enough to start.
              </p>
              <p className="mt-3 font-semibold text-white">What happens next</p>
              <ol className="grid gap-5 sm:grid-cols-3 sm:gap-4">
                {NEXT_STEPS.map((step, i) => (
                  <li key={step.title} className="flex gap-4 sm:flex-col sm:gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-[#122640]"
                    >
                      {i + 1}
                    </span>
                    <span className="text-[0.9375rem] leading-[1.5] text-[#d5e0ea]">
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
                  className="inline-flex min-h-[2.75rem] items-center gap-2.5 text-[0.9375rem] font-semibold text-white hover:text-[#cdeaf8]"
                >
                  <Phone className="h-[1.125rem] w-[1.125rem] text-[#bfe3f5]" strokeWidth={1.6} aria-hidden="true" />
                  {SITE.phone.display}
                </TrackedLink>
                <TrackedLink
                  href={mailHref}
                  event="email_click"
                  params={{ label: "home_cta" }}
                  className="inline-flex min-h-[2.75rem] items-center gap-2.5 text-[0.9375rem] font-semibold text-white hover:text-[#cdeaf8]"
                >
                  <Mail className="h-[1.125rem] w-[1.125rem] text-[#bfe3f5]" strokeWidth={1.6} aria-hidden="true" />
                  {SITE.email}
                </TrackedLink>
              </div>
              <p className="text-sm text-[#d5e0ea]">{SITE.hours.display}</p>
            </div>
            <LeadForm
              heading="Get Business Guidance"
              lead="Send us the details and a member of the Raulji Group team will get back to you."
              className="rounded-[1.125rem] border-0 text-[#3a4656] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
