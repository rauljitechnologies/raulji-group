import type { ImageSlot } from "@/lib/images";

/**
 * Photographs for the service pages (service-page brief, sections 8 to 14, and
 * the image-rich update that followed it).
 *
 * Each page tells its service as a sequence of scenes, and each scene has a
 * fixed place in the layout:
 *
 *   hero          beside the H1
 *   intro         beside the quick answer ("What is ...?")
 *   audience      beside "Who can consider ...?"
 *   benefits      above the structure figure, beside the benefits
 *   documents     beside "Information you may need"
 *   considerations beside "Common mistakes to avoid"
 *   after         beside "What happens after registration?"
 *
 * The consulting page uses its own scene names; see its entry.
 *
 * A slot renders only when its file exists in public/photos/services/, checked
 * at build time. Until then the section falls back to its text-only layout,
 * except the hero, which shows the page's drawn panel. So the handover is a
 * file drop and a rebuild, and no page ever shows a grey placeholder or a
 * stock picture standing in for one.
 *
 * The enquiry section on every page uses the Chairman's photograph instead of
 * a generated "consultant" scene, because the brief's own priority is real
 * Raulji photography first, and generated people may never stand in for the
 * team (master rule 1).
 *
 * Every slot has held a licensed photograph since 28 December 2026. Sources:
 * docs/photo-sources.md. The prompts are kept as the record of each concept.
 * Delivery spec: docs/SERVICE-IMAGE-BRIEF.md.
 * Alt text describes the scene, not keywords. Rewrite it if the photograph
 * supplied differs from the concept.
 */
export interface ServicePhoto {
  /** Filename inside public/photos/services/. Unique across the site. */
  file: string;
  alt: string;
  /** The concept, for whoever produces the image. */
  prompt: string;
}

export interface ServicePhotoSet {
  /** Drawn panel shown in the hero until the hero photograph exists. */
  fallback: ImageSlot;
  photos: Record<string, ServicePhoto>;
}

export const SERVICE_PHOTO_DIR = "photos/services";

/** Appended to every prompt so the set reads as one visual system. */
export const HOUSE_STYLE =
  "Photorealistic premium editorial photograph, authentic Indian business setting, natural daylight, realistic skin texture and natural expressions, clean composition, subtle navy blue and white tones. No text, no logos, no certificates, no government or MCA marks, no seals or stamps, no readable documents, no handshake, no posed group smiles, no futuristic or holographic effects.";

export const SERVICE_PHOTOS: Record<string, ServicePhotoSet> = {
  "pvt-registration": {
    fallback: "pvtStructure",
    photos: {
      hero: {
        file: "private-limited-company-registration-india.webp",
        alt: "Four people working through papers together around a table",
        prompt:
          "Two or three Indian entrepreneurs discussing the formation of a private limited company with a business consultant in a modern Indian office. Documents, a laptop and a notebook lie naturally on the table. Thoughtful, professional, discussing company structure and ownership.",
      },
      intro: {
        file: "private-limited-company-founders-ownership.webp",
        alt: "Three men in discussion in an office, one explaining a point with his hands",
        prompt:
          "A small Indian founding team of three in their late twenties around a table, one sketching a simple ownership split on a notepad while the others look on. Early-stage office, whiteboard softly out of focus.",
      },
      audience: {
        file: "private-limited-company-startup-team-planning.webp",
        alt: "A small team planning around a shared table with notebooks and a phone",
        prompt:
          "A growing Indian startup team of four or five planning expansion in a bright meeting room, one person presenting from a laptop screen that is not readable, the others engaged. Real working atmosphere, not posed.",
      },
      benefits: {
        file: "private-limited-company-directors-meeting.webp",
        alt: "Three people in business dress studying a document over coffee",
        prompt:
          "Two founders and an adviser at a small board table discussing management and growth, papers and a tablet in front of them. Calm, serious, established company feel.",
      },
      documents: {
        file: "private-limited-company-incorporation-documents.webp",
        alt: "Shelves of labelled office binders",
        prompt:
          "Overhead view of an organised desk: labelled folders, a small stack of identity and address papers with nothing readable, a laptop and a pen. Tidy and methodical, suggesting documents being prepared for company registration.",
      },
    },
  },
  "llp-registration": {
    fallback: "llpStructure",
    photos: {
      hero: {
        file: "llp-registration-india.webp",
        alt: "Two professionals talking across the corner of a table, a tablet between them",
        prompt:
          "Two Indian professionals, a man and a woman in their thirties, discussing forming an LLP at a wooden table in a small professional services office. Laptop and pen nearby. Collaborative and careful.",
      },
      intro: {
        file: "llp-partners-business-agreement.webp",
        alt: "A man and a woman reading through a large sheet together at a table",
        prompt:
          "Two Indian partners reading through a printed agreement together, one pointing to a clause, the other considering it. Close to medium shot, focus on the discussion rather than the paper.",
      },
      audience: {
        file: "llp-professional-services-partners.webp",
        alt: "Two colleagues in an office reviewing a printed page",
        prompt:
          "Partners in an Indian consultancy or accounting practice reviewing client work together at a shared desk, bookshelves and files behind them. Professional services atmosphere.",
      },
      documents: {
        file: "llp-registration-documents.webp",
        alt: "A person placing a sheet into a blue document folder",
        prompt:
          "A partner's hands arranging a neat set of folders and papers into order beside a laptop, nothing readable. Suggests preparing documents for registration.",
      },
    },
  },
  "partnership-registration": {
    fallback: "partnershipStructure",
    photos: {
      hero: {
        file: "partnership-firm-registration-india.webp",
        alt: "Two people packing boxes together at the front of their shop",
        prompt:
          "Two Indian business partners in their forties planning a new venture in the back office of a trading business, shelves of stock softly out of focus. A notebook and ledger on the desk. Practical and familiar with each other.",
      },
      intro: {
        file: "partnership-firm-partners-roles.webp",
        alt: "Two people in aprons behind the counter of a small shop",
        prompt:
          "Two partners standing at a shop counter or workshop bench discussing who will handle what, one gesturing towards the premises. Everyday Indian small-business setting.",
      },
      benefits: {
        file: "partnership-deed-review.webp",
        alt: "Two people going over a printed document at a table",
        prompt:
          "Two partners seated side by side reviewing a printed deed before signing, pen in hand, nothing readable on the paper. Serious, considered moment.",
      },
      documents: {
        file: "partnership-firm-registration-documents.webp",
        alt: "Paper files sorted upright in a desk box",
        prompt:
          "An office desk with a neat set of folders, a closed file and a laptop, arranged for a registration application. No readable text.",
      },
      considerations: {
        file: "partnership-profit-sharing-planning.webp",
        alt: "Two people working out figures on paper between their laptops",
        prompt:
          "Two partners working through figures on a notepad and calculator, discussing how profits and duties will be shared. Close shot of hands and faces, warm office light.",
      },
    },
  },
  "proprietorship-registration": {
    fallback: "proprietorshipStructure",
    photos: {
      hero: {
        file: "proprietorship-registration-india.webp",
        alt: "A tailor standing at the counter of his workshop, a tape measure round his neck",
        prompt:
          "A single Indian entrepreneur in their late twenties planning a new business at a desk in a small, tidy workspace, writing in a notebook next to a laptop and phone. Focused and optimistic.",
      },
      intro: {
        file: "sole-proprietor-working-independently.webp",
        alt: "A dressmaker taking a call at her worktable beside a laptop",
        prompt:
          "An Indian business owner working alone in their own small shop or studio, attending to the business. Independent, capable, everyday setting.",
      },
      audience: {
        file: "proprietorship-small-business-owner.webp",
        alt: "A shopkeeper sitting inside a small general store stacked with goods",
        prompt:
          "An Indian small-business owner at their counter, mid-conversation with a customer who is seen from behind. Local retail or service business, natural light.",
      },
      documents: {
        file: "proprietorship-registration-documents.webp",
        alt: "A stack of printed papers held in clips",
        prompt:
          "A proprietor at a desk sorting a small folder of papers beside a phone and laptop, nothing readable. Simple and organised.",
      },
      after: {
        file: "proprietorship-business-planning-finances.webp",
        alt: "A calculator and printed charts on a desk beside an open notebook",
        prompt:
          "A business owner reviewing figures on a laptop with a notebook open beside it, in the evening after work, thoughtful. Home office or back office.",
      },
    },
  },
  "business-consulting": {
    fallback: "consulting",
    photos: {
      hero: {
        file: "business-consulting-india.webp",
        alt: "Two people in conversation across a desk in a bright office",
        prompt:
          "An Indian business owner in conversation with an experienced consultant across a meeting table in a modern office. The consultant sketches options on a notepad. Calm, advisory rather than sales-driven.",
      },
      planning: {
        file: "business-consulting-strategy-discussion.webp",
        alt: "Two women talking at a table, one taking notes beside a laptop",
        prompt:
          "A consultant and an owner leaning over a sheet of paper, working through the order of a plan, arrows and boxes sketched but not readable.",
      },
      structure: {
        file: "business-consulting-structure-options.webp",
        alt: "Two people comparing layouts spread out on a worktable",
        prompt:
          "A founder looking at several printed option sheets laid side by side on a table, weighing them up, a consultant beside them. Wide shot suitable for a banner crop.",
      },
      registration: {
        file: "business-consulting-registration-explained.webp",
        alt: "Two people going through something on a laptop at a cafe table",
        prompt:
          "A consultant explaining steps to a client using a laptop turned towards them, screen not readable. Clear, patient explanation.",
      },
      growth: {
        file: "business-consulting-growth-planning.webp",
        alt: "A team in a meeting, one person standing beside a pinboard",
        prompt:
          "A small Indian business team of three or four discussing expansion around a table with a floor plan or map, engaged and practical.",
      },
      decision: {
        file: "business-consulting-founder-decision.webp",
        alt: "A man at his desk studying a printed pie chart",
        prompt:
          "A founder alone at a desk reviewing a printed business plan, pen in hand, considering a decision. Quiet, focused.",
      },
    },
  },

  /*
   * GST registration (client instruction of 2026-12-16).
   *
   * Its own scene names, like the consulting set, because the page is not a
   * structure page and does not have an eligibility or benefits section to sit
   * beside. None of these may show a certificate, a seal, a government mark or
   * a readable document: the house style forbids it, and on this page of all
   * pages an image of an official-looking certificate would imply an
   * affiliation the site states twice that we do not have (master rule 13).
   * Until the files exist the hero shows the drawn `documents` panel and every
   * other section falls back to its text-only layout.
   */
  "gst-registration": {
    fallback: "documents",
    photos: {
      hero: {
        file: "gst-registration-business-owner-consultant.webp",
        alt: "A shop owner and a man in a suit reading a document at a table outside the shop",
        prompt:
          "An Indian business owner and a consultant side by side at a desk, laptop open and turned slightly away so nothing is readable, working through a tax registration application together. Practical and unhurried, a small office with daylight.",
      },
      intro: {
        file: "gst-registration-trader-reviewing-sales.webp",
        alt: "An older man writing in a notebook at his desk",
        prompt:
          "An Indian trader in their forties at a counter or small office desk, going through a sales register and a calculator, working out where the year's turnover has reached. Thoughtful, everyday, not posed.",
      },
      certificate: {
        file: "gst-registration-gstin-on-laptop.webp",
        alt: "A clothing shop owner typing on a laptop beside her stock",
        prompt:
          "A small business owner at a laptop in their own shop or workshop, checking registration details on screen. The screen is angled so nothing is readable. No certificate, no printed document, no official seal of any kind.",
      },
      documents: {
        file: "gst-registration-documents-prepared.webp",
        alt: "A drawer of paper folders with index tabs",
        prompt:
          "Overhead view of an organised desk: a slim stack of identity and address papers with nothing readable, a labelled folder, a phone and a pen. Tidy and methodical, documents being prepared for an online application.",
      },
      shop: {
        file: "gst-registration-shop-owner-counter.webp",
        alt: "A shop owner sitting behind glass display counters, shelves of bangles around him",
        prompt:
          "An Indian shop or small wholesale business owner standing at their counter during working hours, goods stacked behind them, natural and unposed. No name board text, no signage, no readable branding.",
      },
    },
  },
};
