import type { TranslatedLocale } from "./config";

/** [title, body] or [title, body, English path]. */
export type Item = [string, string] | [string, string, string];

export type Block =
  | { t: "prose"; h: string; p: string[] }
  | { t: "cards"; h: string; lead?: string; items: Item[] }
  | { t: "steps"; h: string; lead?: string; items: Item[] }
  | { t: "list"; h: string; lead?: string; items: string[] }
  | { t: "table"; h: string; lead?: string; head: string[]; rows: string[][]; note?: string }
  | { t: "fit"; h: string; good: [string, string[]]; bad: [string, string[]] };

export type PageImage =
  | "gift"
  | "palace"
  | "consulting"
  | "boardroom"
  | "office"
  | "documents"
  | "partners"
  | "owner"
  | "aerial"
  | "industry"
  | "workspace"
  | "meeting";

/**
 * One translated page.
 *
 * Written for a reader of that language, not mapped sentence by sentence from
 * the English page. It may be shorter than the English one. It may not say
 * anything the English page does not: every figure, form number and deadline
 * here is one already verified there (master rules 11 to 13).
 */
export interface PageContent {
  title: string;
  description: string;
  h1: string;
  /** Name in the breadcrumb and in links to this page. */
  crumb: string;
  eyebrow: string;
  lead: string;
  /** Absent on the legal pages, which open on their text. */
  image?: PageImage;
  alt?: string;
  /** Enquiry form option to preselect, in the English the CRM reads. */
  need?: string;
  glance?: [string, string][];
  blocks: Block[];
  faqs?: [string, string][];
  /** Heading over the enquiry form. Absent on the legal pages, which have none. */
  cta?: string;
}

export type PageSet = Record<TranslatedLocale, PageContent>;
