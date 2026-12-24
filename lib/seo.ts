import type { Metadata } from "next";
import { SITE } from "./site";
import { abs } from "./schema";
import { LOCALE_META, languageAlternates, splitLocale } from "./i18n/config";

interface PageMetaInput {
  title: string;
  description: string;
  /** Path with leading and trailing slash, e.g. "/services/llp-registration/". */
  path: string;
  /** Headline drawn on the generated OG card. Defaults to the page title. */
  ogHeadline?: string;
  /** Explicit image URL, when a generated card is not wanted. */
  ogImage?: string;
  type?: "website" | "article";
  noindex?: boolean;
}

/** Branded 1200x630 card generated per page (spec section 39). */
export function ogImageUrl(headline: string) {
  return `${SITE.url}/og/?title=${encodeURIComponent(headline)}`;
}

/**
 * Single place where canonical, Open Graph and Twitter metadata are built,
 * so no page can ship without them (spec sections 31, 39, 40).
 */
export function pageMeta({
  title,
  description,
  path,
  ogHeadline,
  ogImage,
  type = "website",
  noindex = false,
}: PageMetaInput): Metadata {
  const url = abs(path);
  const { locale, path: englishPath } = splitLocale(path);
  // Only on pages with real translations; undefined leaves the tags out.
  const languages = noindex ? undefined : languageAlternates(englishPath, SITE.url);
  // The client's metadata sheet of 15 Oct 2026 shortens several titles to
  // "| Raulji" or "| Raulji Technologies" to stay inside 60 characters, so the
  // brand suffix is matched in all three forms rather than only the long one.
  const image =
    ogImage ??
    ogImageUrl(ogHeadline ?? title.replace(/\s*\|\s*Raulji(?:\s+(?:Group|Technologies))?\s*$/, ""));

  return {
    // Page titles already end in "| Raulji Group", so bypass the layout template
    // rather than have the brand appended a second time.
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages },
    robots: noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      type,
      locale: LOCALE_META[locale].ogLocale,
      alternateLocale: languages
        ? Object.values(LOCALE_META)
            .map((meta) => meta.ogLocale)
            .filter((ogLocale) => ogLocale !== LOCALE_META[locale].ogLocale)
        : undefined,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
