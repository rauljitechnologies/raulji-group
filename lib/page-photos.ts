import type { BandPhoto } from "@/components/shared/photo-band";

/**
 * Photographs for the bands and steps of pages that had few. Every file was
 * already on the site and is recorded in docs/photo-sources.md or
 * docs/image-manifest.md. Alt text describes the scene.
 */
export const PAGE_PHOTOS: Record<string, BandPhoto[]> = {
  "/services/pvt-compliance/": [
    { file: "services/private-limited-company-directors-meeting.webp", alt: "Three people in suits reading papers at a table", caption: "Board meetings" },
    { file: "services/proprietorship-business-planning-finances.webp", alt: "A calculator and charts on a desk", caption: "Accounts" },
    { file: "services/private-limited-company-incorporation-documents.webp", alt: "Shelves of labelled ring binders", caption: "Records" },
  ],
  "/services/llp-compliance/": [
    { file: "services/llp-professional-services-partners.webp", alt: "Two people reviewing papers at a desk", caption: "Partners" },
    { file: "services/partnership-profit-sharing-planning.webp", alt: "Hands writing beside two laptops", caption: "Accounts" },
    { file: "services/llp-registration-documents.webp", alt: "A person placing papers into a blue folder", caption: "Filings" },
  ],
  "/services/insurance/": [
    { file: "services/private-limited-company-startup-team-planning.webp", alt: "A team talking around a shared desk", caption: "The people who work with you" },
    { file: "services/gst-registration-shop-owner-counter.webp", alt: "A shopkeeper behind a full counter", caption: "Premises and stock" },
    { file: "city-services/hero-industry.webp", alt: "An engineer working beside factory machinery", caption: "Plant and equipment" },
  ],
  "/services/it/": [
    { file: "services/business-consulting-founder-decision.webp", alt: "A man holding a printed chart beside a laptop", caption: "Start from the business problem" },
    { file: "services-hub/it.webp", alt: "An office desk with two monitors", caption: "Systems" },
    { file: "home-companyTech.webp", alt: "A laptop glowing in a dark workspace", caption: "Software" },
  ],
  "/services/digital/": [
    { file: "home-consulting.webp", alt: "A team planning with notes on a whiteboard", caption: "Plan" },
    { file: "services/gst-registration-gstin-on-laptop.webp", alt: "A shop owner using a laptop among clothing racks", caption: "Sell online" },
    { file: "services/business-consulting-growth-planning.webp", alt: "Colleagues discussing pages pinned to a board", caption: "Review" },
  ],
  "/services/business-registration/": [
    { file: "services/business-consulting-structure-options.webp", alt: "Two women comparing notes over a tablet", caption: "Choose the structure" },
    { file: "city-services/check-vendor-form.webp", alt: "A hand signing a document", caption: "Prepare the documents" },
    { file: "registration/enquiry.webp", alt: "Two people shaking hands across a desk", caption: "Start trading" },
  ],
  "/services/gst-registration/": [
    { file: "city-services/check-industrial-unit.webp", alt: "Lorries parked at a warehouse, seen from above", caption: "Goods sent to another state" },
    { file: "city-services/market-fabrication.webp", alt: "Sparks from a metal grinder", caption: "Job work and manufacturing" },
    { file: "services/proprietorship-small-business-owner.webp", alt: "A man in a densely stocked small shop", caption: "Local retail" },
  ],
  "/compare/": [
    { file: "services/partnership-firm-partners-roles.webp", alt: "Two shop owners standing behind their counter", caption: "Who owns it" },
    { file: "services/business-consulting-registration-explained.webp", alt: "Two people talking over papers at a table", caption: "Who carries the risk" },
    { file: "city-services/check-audit.webp", alt: "A phone calculator on top of tax forms", caption: "What you file" },
  ],
  "/faqs/": [
    { file: "services/business-consulting-strategy-discussion.webp", alt: "Two women talking beside a laptop", caption: "Ask before you file" },
    { file: "services/partnership-firm-registration-documents.webp", alt: "Files standing in a box", caption: "Documents" },
    { file: "services/proprietorship-registration-documents.webp", alt: "A stack of printed pages", caption: "Costs in writing" },
  ],
};

/** One photograph per process step, in order. Used by the registration pages. */
export const STEP_PHOTOS = [
  "services-hub/registration.webp",
  "services/business-consulting-structure-options.webp",
  "city-services/check-vendor-form.webp",
  "services/partnership-profit-sharing-planning.webp",
  "services/llp-registration-documents.webp",
  "registration/enquiry.webp",
  "services/business-consulting-growth-planning.webp",
];

/** What follows registration, in order. */
export const AFTER_PHOTOS = [
  "city-services/check-partners.webp",
  "city-services/check-audit.webp",
  "services/partnership-deed-review.webp",
  "services/private-limited-compliance.webp",
];

/** The four steps on the contact page. */
export const CONTACT_PHOTOS = [
  "services/sole-proprietor-working-independently.webp",
  "services/business-consulting-india.webp",
  "services/llp-partners-business-agreement.webp",
  "city-services/documents.webp",
];
