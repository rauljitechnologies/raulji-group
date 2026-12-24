import { findCityBySlug } from "@/lib/city-index";
import { articlePage, BLOG_INDEX } from "./article-page";
import { cityPage } from "./city-page";
import { LOCALISED_PATHS, type STATIC_PATHS, type TranslatedLocale } from "./config";
import { CLIENTS_PAGE, DIGITAL, DISCLAIMER, IT, PRIVACY, TEAM, TERMS } from "./content/company";
import { ABOUT, COMPARE, CONTACT, FAQS, GUJARAT, HOME, REGISTRATION, SERVICES_HUB } from "./content/group";
import { CONSULTING, GST, INSURANCE, LLP_COMPLIANCE, PVT_COMPLIANCE } from "./content/services";
import { LLP, PARTNERSHIP, PROPRIETORSHIP, PVT } from "./content/structures";
import type { PageContent, PageSet } from "./types";

/**
 * English path to its translations. Typed against STATIC_PATHS, so a path
 * offered in the language selector and hreflang without content here is a type
 * error, and so is content for a path that is not offered.
 */
const PAGES: Record<(typeof STATIC_PATHS)[number], PageSet> = {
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
  "/team/": TEAM,
  "/our-clients/": CLIENTS_PAGE,
  "/services/it/": IT,
  "/services/digital/": DIGITAL,
  "/privacy/": PRIVACY,
  "/terms/": TERMS,
  "/disclaimer/": DISCLAIMER,
  "/blog/": BLOG_INDEX,
};

export function getPage(locale: TranslatedLocale, path: string): PageContent {
  const city = findCityBySlug(path.replace(/\//g, ""));
  if (city) return cityPage(locale, city.slug);
  const slug = path.match(/^\/blog\/([^/]+)\/$/)?.[1];
  if (slug) return articlePage(locale, slug);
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
