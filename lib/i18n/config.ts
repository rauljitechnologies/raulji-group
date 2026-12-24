import { CITY_INDEX } from "@/lib/city-index";
import { LOCALISED_ARTICLES } from "./blog-slugs";

/**
 * Languages (client instruction, 2026-12-24).
 *
 * English is the default and keeps every URL it had. Hindi and Gujarati live
 * under /hi/ and /gu/ with the same path after the prefix, so a page's three
 * versions are always one string operation apart.
 *
 * A page is only offered in another language where a written translation of it
 * exists. LOCALISED_PATHS is that list, and everything that depends on it
 * (hreflang, the language selector, the sitemap, the routes) reads it from
 * here. lib/i18n/pages.ts fails the build if a path listed here has no
 * content, so hreflang can never point at a page that does not exist.
 */
export const LOCALES = ["en", "hi", "gu"] as const;
export type Locale = (typeof LOCALES)[number];
export type TranslatedLocale = Exclude<Locale, "en">;

export const LOCALE_META: Record<
  Locale,
  { htmlLang: string; ogLocale: string; name: string; label: string; /** For a tight header. */ short: string }
> = {
  en: { htmlLang: "en-IN", ogLocale: "en_IN", name: "English", label: "English", short: "EN" },
  hi: { htmlLang: "hi-IN", ogLocale: "hi_IN", name: "Hindi", label: "हिन्दी", short: "हि" },
  gu: { htmlLang: "gu-IN", ogLocale: "gu_IN", name: "Gujarati", label: "ગુજરાતી", short: "ગુ" },
};

/** English paths, other than the city pages, that also exist under /hi/ and /gu/. */
export const STATIC_PATHS = [
  "/",
  "/services/business-consulting/",
  "/services/business-registration/",
  "/services/pvt-registration/",
  "/services/llp-registration/",
  "/services/partnership-registration/",
  "/services/proprietorship-registration/",
  "/services/gst-registration/",
  "/services/pvt-compliance/",
  "/services/llp-compliance/",
  "/services/insurance/",
  "/services/",
  "/compare/",
  "/gujarat/",
  "/about/",
  "/faqs/",
  "/contact/",
  "/team/",
  "/our-clients/",
  "/services/it/",
  "/services/digital/",
  "/privacy/",
  "/terms/",
  "/disclaimer/",
  "/blog/",
] as const;

/** Every translated path: the pages above, the 33 city pages and the guides. */
export const LOCALISED_PATHS: readonly string[] = [
  ...STATIC_PATHS,
  ...CITY_INDEX.map((city) => `/${city.slug}/`),
  ...LOCALISED_ARTICLES.map((slug) => `/blog/${slug}/`),
];

const LOCALISED = new Set<string>(LOCALISED_PATHS);

const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);

/** Splits "/gu/contact/" into its language and its English path, "/contact/". */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const path = withSlash(pathname);
  for (const locale of ["hi", "gu"] as const) {
    if (path.startsWith(`/${locale}/`)) return { locale, path: path.slice(locale.length + 1) };
  }
  return { locale: "en", path };
}

export function isLocalised(path: string) {
  return LOCALISED.has(withSlash(path));
}

/**
 * The URL of an English path in `locale`. A path with no translation keeps its
 * English URL: the page is still reachable, just not in that language.
 */
export function localePath(path: string, locale: Locale): string {
  if (locale === "en" || !path.startsWith("/")) return path;
  const [base, hash] = path.split("#") as [string, string | undefined];
  if (!isLocalised(base)) return path;
  return `/${locale}${base}${hash ? `#${hash}` : ""}`;
}

/** hreflang map for a page that exists in all three languages, or undefined. */
export function languageAlternates(path: string, origin: string) {
  if (!isLocalised(path)) return undefined;
  return {
    "en-IN": `${origin}${path}`,
    "hi-IN": `${origin}${localePath(path, "hi")}`,
    "gu-IN": `${origin}${localePath(path, "gu")}`,
    "x-default": `${origin}${path}`,
  };
}
