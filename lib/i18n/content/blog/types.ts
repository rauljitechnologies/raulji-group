import type { TranslatedLocale } from "../../config";
import type { Block, Item } from "../../types";

/**
 * A guide in Hindi or Gujarati: a shorter version of the English article,
 * holding only figures, forms and deadlines that article already states.
 * Dates, author, photograph and official sources are read from the English
 * article, so they are never typed twice.
 */
export interface ArticleText {
  /** Headline, breadcrumb and, with the brand added, the <title>. 18 to 47 characters. */
  t: string;
  /** Meta description, 120 to 160 characters. */
  d: string;
  /** The direct answer, shown first. */
  l: string;
  b: Block[];
  f: [string, string][];
}

export type ArticleSet = Record<string, Record<TranslatedLocale, ArticleText>>;

export const p = (h: string, ...text: string[]): Block => ({ t: "prose", h, p: text });
export const li = (h: string, items: string[], lead?: string): Block => ({ t: "list", h, items, lead });
export const st = (h: string, items: Item[], lead?: string): Block => ({ t: "steps", h, items, lead });
export const tb = (h: string, head: string[], rows: string[][], note?: string): Block => ({
  t: "table",
  h,
  head,
  rows,
  note,
});
