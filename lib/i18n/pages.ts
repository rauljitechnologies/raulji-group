import { LOCALISED_PATHS, type TranslatedLocale } from "./config";
import { ABOUT, COMPARE, CONTACT, FAQS, GUJARAT, HOME, REGISTRATION, SERVICES_HUB } from "./content/group";
import { CONSULTING, GST, INSURANCE, LLP_COMPLIANCE, PVT_COMPLIANCE } from "./content/services";
import { LLP, PARTNERSHIP, PROPRIETORSHIP, PVT } from "./content/structures";
import type { PageContent, PageSet } from "./types";

/**
 * English path to its translations. Typed against LOCALISED_PATHS, so a path
 * offered in the language selector and hreflang without content here is a type
 * error, and so is content for a path that is not offered.
 */
const PAGES: Record<(typeof LOCALISED_PATHS)[number], PageSet> = {
  "/": HOME,
  "/services/": SERVICES_HUB,
  "/services/business-consulting/": CONSULTING,
  "/services/business-registration/": REGISTRATION,
  "/services/pvt-registration/": PVT,
  "/services/llp-registration/": LLP,
  "/services/partnership-registration/": PARTNERSHIP,
  "/services/proprietorship-registration/": PROPRIETORSHIP,
  "/services/gst-registration/": GST,
  "/services/pvt-compliance/": PVT_COMPLIANCE,
  "/services/llp-compliance/": LLP_COMPLIANCE,
  "/services/insurance/": INSURANCE,
  "/compare/": COMPARE,
  "/gujarat/": GUJARAT,
  "/about/": ABOUT,
  "/faqs/": FAQS,
  "/contact/": CONTACT,
};

export function getPage(locale: TranslatedLocale, path: string): PageContent {
  const set = PAGES[path as keyof typeof PAGES];
  if (!set) throw new Error(`No ${locale} content for ${path}`);
  return set[locale];
}

/** Params for app/(hi)/hi/[[...path]] and app/(gu)/gu/[[...path]]. */
export function localisedParams(): { path: string[] }[] {
  // The confirmation page has a route but is not in LOCALISED_PATHS: it is
  // noindex, so it belongs in no sitemap, hreflang set or language selector.
  return [...LOCALISED_PATHS, "/thank-you/"].map((path) => ({
    path: path.split("/").filter(Boolean),
  }));
}
