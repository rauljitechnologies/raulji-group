/**
 * Services that exist on the live site and are kept for their SEO value, but are
 * deliberately NOT Phase 1 focus (spec sections 4, 5, 20 and 43).
 *
 * They stay reachable from /services/ and the sitemap, and are kept out of the
 * primary navigation so the registration services carry the hierarchy.
 *
 * Land Investment and Rentals are absent on purpose: both are discontinued.
 * Land Investment 301s to /services/, Rentals returns 410.
 *
 * Business Consulting is absent for a different reason: it was promoted out of
 * this file into a full pillar page at /services/business-consulting/, because
 * consulting is the primary focus of the group and the compact template here
 * could not carry it. /services/consulting/ 301s to the pillar. Do not re-add a
 * consulting entry here; it would create two pages for the same intent.
 */

import type { ImageSlot } from "@/lib/images";
import type { FAQ } from "./services";

export interface SecondaryService {
  slug: string;
  path: string;
  name: string;
  h1: string;
  title: string;
  metaDescription: string;
  group: "Advisory" | "Compliance" | "Technology";
  intro: string;
  /**
   * Heading above the "what it covers" list.
   *
   * It used to be the shared string "What this covers" (or "What Raulji
   * Technologies covers" on the two technology pages), which the crawl of
   * 15 Oct 2026 flagged as a generic duplicate H2 across 26 pages: a heading
   * that tells a reader, a search engine or an answer engine nothing about
   * which page it is on (audit TF-16). Required, so a new service cannot
   * reintroduce the generic version by omission.
   */
  coversHeading: string;
  /**
   * Heading above the four registration-structure cards. Previously the shared
   * "Registering a business?" on every secondary page, for the same reason.
   */
  registrationHeading: string;
  /** What the service actually covers. No outcome guarantees. */
  includes: string[];
  note?: string;
  /**
   * The panel this page shows. These pages are compact by design, and the left
   * column runs out well before the enquiry form beside it does, which left a
   * blank half-page on every one of them. One image per service closes it.
   * Pages in the same group share a panel; nothing here is drawn twice for the
   * sake of having a different picture.
   */
  image: ImageSlot;
  /**
   * Blog guides to promote from this page, by slug.
   *
   * Optional and usually absent. Only set it where a guide genuinely covers
   * the same ground, so the block is a recommendation rather than filler.
   */
  guides?: string[];
  /**
   * The enquiry form option this page preselects, from the "What do you need
   * help with?" list in components/forms/lead-form.tsx. Only set where an
   * option genuinely matches the page and the page carries the form: the
   * compliance pages have no matching option, and the two technology pages
   * hand off to Raulji Technologies instead of showing a form.
   */
  formOption?: string;
  /**
   * Questions a reader actually asks, answered on the page.
   *
   * These pages had no FAQ at all, which left them with four to six H2s, no
   * H3 and no FAQPage schema -- nothing shaped like a question for an answer
   * engine to quote (master rule 20, and rule 21: these are questions worth
   * answering, not padding for word count).
   *
   * Every answer must be supported by something this page already states, or
   * by a fact already published elsewhere on the site. Nothing here may
   * introduce a figure, a timeline or a guarantee (master rule 13).
   *
   * Optional: a page with no genuine questions ships without the section
   * rather than with invented ones, and the schema is omitted with it so no
   * FAQPage is ever claimed for markup that is not on the page.
   *
   * The heading is bundled with the items rather than derived from the
   * service name, for the same reason `coversHeading` and
   * `registrationHeading` are fields: a shared string would be the identical
   * H2 on every page that has FAQs, which is what audit TF-16 flagged. Making
   * it part of the object means a page cannot add questions without also
   * saying what they are about.
   */
  faqs?: { heading: string; items: FAQ[] };
}

/*
 * Confirmed by the client on 2026-09-16: Legal & Compliance, Finance Advisory
 * and GST/DIN/MCA are not Raulji Group services. Their entries are removed
 * here, which takes them out of /services/, the sitemap and every internal
 * link at once, and next.config.ts redirects the three URLs.
 *
 * GST, partly reversed on 2026-12-16. The client asked for GST registration as
 * a service of its own, so /services/gst-registration/ now exists and
 * /services/gst-din-mca/ redirects there instead of to the homepage (CLAUDE.md
 * rules 15 and 17). It is deliberately NOT an entry in this file: these pages
 * are compact by design and are kept out of the primary navigation, and GST is
 * neither. It has a full page, a navigation entry and five city pages. See
 * lib/gst.ts. DIN and MCA filing remain part of the registration pillar and are
 * still not services in their own right.
 *
 * Nothing else in this list was touched: insurance, IT, digital and the two
 * compliance pages stay live on the client's instruction.
 */
export const SECONDARY_SERVICES: SecondaryService[] = [
  {
    slug: "insurance",
    path: "/services/insurance/",
    name: "Insurance Services",
    h1: "Business Insurance Advisory",
    title: "Business Insurance Advisory in Gujarat | Raulji Group",
    metaDescription:
      "Advice on commercial, property, health and motor insurance for Gujarat businesses, plus help when a claim is made. Talk to us before you buy or renew.",
    group: "Advisory",
    intro:
      "Raulji Group advises on the cover a business actually needs, and supports you when a claim has to be made. It matters most where the structure does not cap personal liability.",
    coversHeading: "What our business insurance advice covers",
    registrationHeading:
      "Registering a business? Start with the right structure",
    includes: [
      "Reviewing what cover a business activity actually needs",
      "Commercial and property insurance guidance",
      "Health and group cover for employees",
      "Motor and transit cover",
      "Support through the claims process",
    ],
    note: "Policy terms, premiums and claim outcomes are set by the insurer, not by us. We help you understand and arrange cover; we do not underwrite it.",
    image: "insurance",
    guides: [
      "health-insurance-policy-guide-india",
      "health-insurance-panchmahal-gujarat",
    ],
    formOption: "Insurance",
    faqs: {
      heading: "Business insurance questions, answered.",
      items: [
        {
          q: "Does Raulji Group sell insurance policies?",
          a: "No. We advise on the cover a business needs and help arrange it, but we do not underwrite insurance. Policy terms, premiums and claim outcomes are set by the insurer.",
        },
        {
          q: "What kinds of business insurance does the advisory cover?",
          a: "Commercial and property insurance, health and group cover for employees, and motor and transit cover. The starting point is a review of what the business activity actually needs, rather than what happens to be on offer.",
        },
        {
          q: "Why does the business structure affect the cover a business needs?",
          a: "Cover matters most where liability is not capped by the structure. A proprietorship or a partnership firm carries unlimited liability, so the owner's own assets sit behind the business; a private limited company or an LLP limits that exposure. If the structure is not settled yet, compare the four before deciding what cover to carry.",
        },
        {
          q: "Can you help when a claim has to be made?",
          a: "Yes. Support through the claims process is part of the advisory. The decision on a claim rests with the insurer, not with us.",
        },
        {
          q: "When is the right time to talk to you about insurance?",
          a: "Before you buy a policy or renew an existing one, while the terms can still be changed.",
        },
      ],
    },
  },
  {
    slug: "it",
    path: "/services/it/",
    name: "IT & Digital Solutions",
    h1: "IT and Digital Solutions",
    title: "IT & Software Solutions by Raulji Technologies | Vadodara",
    metaDescription:
      "Software, web, AI and digital transformation for businesses, delivered by Raulji Technologies, the technology brand of Raulji Group in Vadodara. Learn more.",
    group: "Technology",
    intro:
      "Technology work is delivered through our separate technology brand, Raulji Technologies. This page remains for businesses that came here looking for it.",
    coversHeading: "IT and software services from Raulji Technologies",
    registrationHeading:
      "Need a company registered before your software project?",
    includes: [
      "Website and web application development",
      "Mobile applications",
      "Business software and automation",
      "AI and data work",
      "Cloud and infrastructure support",
    ],
    note: "Technology services are offered through Raulji Technologies at rauljitechnologies.com.",
    image: "technologies",
    faqs: {
      heading: "Which brand does the technology work?",
      items: [
        {
          q: "Does Raulji Group build software and websites?",
          a: "Not under the Raulji Group name. Software, web, AI and infrastructure work is delivered by Raulji Technologies, the group's separate technology brand, on its own website with its own team.",
        },
        {
          q: "Is Raulji Technologies the same company as Raulji Group?",
          a: "Raulji Technologies is the technology brand of Raulji Group. It operates on its own website at rauljitechnologies.com, and technology enquiries are handled there rather than here.",
        },
        {
          q: "Can Raulji Group register the company behind a software project?",
          a: "Yes. Business consulting and registration are what raulji.com covers, so the structure can be set up here while the technology work runs through Raulji Technologies.",
        },
      ],
    },
  },
  {
    slug: "digital",
    path: "/services/digital/",
    name: "Digital Marketing",
    h1: "Digital Marketing Services",
    title: "Digital Marketing, SEO & Branding | Raulji Technologies",
    metaDescription:
      "Digital marketing, SEO and branding for growing businesses, delivered through Raulji Technologies, the digital brand of Raulji Group in Vadodara.",
    group: "Technology",
    intro:
      "Marketing and brand work is delivered through Raulji Technologies. This page remains for businesses that came here looking for it.",
    coversHeading: "Digital marketing services from Raulji Technologies",
    registrationHeading: "Registering a business before you launch online?",
    includes: [
      "Search engine optimisation",
      "Paid search and social campaigns",
      "Brand identity and design",
      "Content and social media",
      "Analytics and reporting",
    ],
    note: "Digital marketing services are offered through Raulji Technologies at rauljitechnologies.com.",
    image: "technologies",
    faqs: {
      heading: "Which brand does the marketing work?",
      items: [
        {
          q: "Does Raulji Group offer SEO and digital marketing?",
          a: "Not under the Raulji Group name. Marketing, SEO and brand work is delivered by Raulji Technologies, the group's separate technology brand, on its own website.",
        },
        {
          q: "Why is marketing on a separate website?",
          a: "Raulji.com covers business consulting and registration. Technology and digital work has its own brand, its own team and its own site, so enquiries reach the people who do the work.",
        },
      ],
    },
  },
  {
    slug: "pvt-compliance",
    path: "/services/pvt-compliance/",
    name: "Private Limited Company Compliance",
    h1: "Private Limited Company Annual Compliance",
    title: "Private Limited Company Annual Compliance | Raulji Group",
    metaDescription:
      "Stay compliant every year: AOC-4, MGT-7A, director KYC, auditor appointment and board records for your Private Limited Company. Ask for a compliance quote.",
    group: "Compliance",
    intro:
      "A Private Limited Company carries statutory obligations from the day it is incorporated, whether or not it has traded. This covers the recurring filings that follow.",
    coversHeading: "What Private Limited annual compliance covers",
    registrationHeading:
      "Not registered yet? Start with Private Limited registration",
    includes: [
      "Annual financial statement filing in Form AOC-4",
      "Annual return filing in Form MGT-7A for small companies",
      "First auditor appointment, with Form ADT-1 filed to notify the Registrar",
      "Commencement of business declaration in Form INC-20A",
      "Director KYC through Form DIR-3 KYC",
      "Board meeting and minute record-keeping",
    ],
    note: "Statutory audit is required for a Private Limited Company from its first financial year regardless of turnover. Late ROC filing attracts additional fees that accrue over time.",
    image: "compliance",
    guides: ["after-company-incorporation-compliance-checklist"],
    faqs: {
      heading: "Private Limited compliance questions, answered.",
      items: [
        {
          q: "Does a Private Limited Company have to file if it has not traded?",
          a: "Yes. The statutory obligations run from the day the company is incorporated, whether or not it traded in that year.",
        },
        {
          q: "Which forms does a Private Limited Company file each year?",
          a: "Form AOC-4 for the annual financial statement, and Form MGT-7A for the annual return in the case of a small company. Form ADT-1 notifies the Registrar of the first auditor's appointment, and directors file Form DIR-3 KYC.",
        },
        {
          q: "Is a statutory audit required for a small Private Limited Company?",
          a: "Yes. A statutory audit is required from the company's first financial year, regardless of turnover.",
        },
        {
          q: "What is Form INC-20A?",
          a: "It is the declaration of commencement of business, filed with the Registrar after incorporation.",
        },
        {
          q: "What happens if an ROC filing is late?",
          a: "Late filing attracts additional fees, and those accrue the longer the delay runs.",
        },
      ],
    },
  },
  {
    slug: "llp-compliance",
    path: "/services/llp-compliance/",
    name: "LLP Compliance",
    h1: "LLP Annual Compliance",
    title: "LLP Annual Compliance: Form 11 & Form 8 Filing | Raulji",
    metaDescription:
      "File your LLP's Form 11 annual return and Form 8 statement of account and solvency on time, and know when an audit applies. Get LLP compliance support.",
    group: "Compliance",
    intro:
      "An LLP must file with the Registrar of Companies every year, including in a year with no business activity. These are the filings involved.",
    coversHeading: "What LLP annual compliance covers",
    registrationHeading: "Not registered yet? Start with LLP registration",
    includes: [
      "Form 11 annual return, due by 30 May each year",
      "Form 8 statement of account and solvency, due by 30 October",
      "Form 3 filing for any change to the LLP Agreement",
      "Form 4 filing for admission, retirement or change of partners",
      "Designated partner KYC",
    ],
    note: "Audit is required where turnover exceeds ₹40 lakh or contribution exceeds ₹25 lakh. Late filing of Form 8 or Form 11 attracts an additional fee that steps up the longer the delay runs.",
    image: "compliance",
    guides: ["after-company-incorporation-compliance-checklist"],
    faqs: {
      heading: "LLP compliance questions, answered.",
      items: [
        {
          q: "Does an LLP have to file in a year with no business activity?",
          a: "Yes. An LLP must file with the Registrar of Companies every year, including a year in which it did no business.",
        },
        {
          q: "When are an LLP's annual filings due?",
          a: "Form 11, the annual return, is due by 30 May each year. Form 8, the statement of account and solvency, is due by 30 October.",
        },
        {
          q: "When does an LLP need an audit?",
          a: "Where turnover exceeds \u20B940 lakh, or contribution exceeds \u20B925 lakh.",
        },
        {
          q: "When do Form 3 and Form 4 have to be filed?",
          a: "Form 3 for any change to the LLP Agreement, and Form 4 for the admission, retirement or change of partners.",
        },
        {
          q: "What happens if Form 8 or Form 11 is filed late?",
          a: "An additional fee applies, and it steps up the longer the delay runs.",
        },
      ],
    },
  },
];

export function getSecondaryService(slug: string) {
  return SECONDARY_SERVICES.find((s) => s.slug === slug);
}

export const SECONDARY_SLUGS = SECONDARY_SERVICES.map((s) => s.slug);
