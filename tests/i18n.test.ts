import { describe, expect, it } from "vitest";
import { LOCALISED_PATHS, languageAlternates, localePath, splitLocale } from "@/lib/i18n/config";
import { getChrome, getFormCopy } from "@/lib/i18n/chrome";
import { CITY_TEXT } from "@/lib/i18n/content/cities";
import { CITY_INDEX } from "@/lib/city-index";
import { LOCALISED_ARTICLES } from "@/lib/i18n/blog-slugs";
import { ARTICLES, ARTICLE_SLUGS } from "@/lib/blog";
import { getPage } from "@/lib/i18n/pages";
import { FORM_EN } from "@/lib/i18n/form-copy";
import { SERVICE_OPTION_GROUPS } from "@/components/forms/lead-form";
import { NAV } from "@/lib/nav";
import { GST_FEE } from "@/lib/gst";
import { PROFESSIONAL_FEE } from "@/lib/services";

/**
 * The Hindi and Gujarati site (client instruction, 2026-12-24).
 *
 * Length limits are the ones scripts/seo-validate.mjs applies to every page;
 * checking them here too means a long title fails in seconds, not after a build.
 */
const LANGS = ["hi", "gu"] as const;
const SCRIPT = { hi: /[\u0900-\u097F]/, gu: /[\u0A80-\u0AFF]/ };
const OTHER = { hi: SCRIPT.gu, gu: /[\u0900-\u0963\u0966-\u097F]/ };

describe("every translated page", () => {
  for (const locale of LANGS) {
    for (const path of LOCALISED_PATHS) {
      it(`${locale} ${path} fits the metadata limits and is in one script`, () => {
        const page = getPage(locale, path);
        expect(page.title.length, page.title).toBeGreaterThanOrEqual(30);
        expect(page.title.length, page.title).toBeLessThanOrEqual(60);
        expect(page.description.length, page.description).toBeGreaterThanOrEqual(120);
        expect(page.description.length, page.description).toBeLessThanOrEqual(160);
        expect(page.h1.length).toBeLessThanOrEqual(70);
        expect((page.alt ?? "").length).toBeLessThanOrEqual(100);
        const text = JSON.stringify(page);
        expect(text).toMatch(SCRIPT[locale]);
        expect(text).not.toMatch(OTHER[locale]);
      });

      it(`${locale} ${path} links only to pages that have a translation`, () => {
        for (const block of getPage(locale, path).blocks) {
          if (block.t !== "cards" && block.t !== "steps") continue;
          for (const [, , href] of block.items) {
            if (href?.startsWith("/")) expect(LOCALISED_PATHS).toContain(href);
          }
        }
      });
    }
  }

  it("Hindi and Gujarati carry the same sections, tables and questions", () => {
    for (const path of LOCALISED_PATHS) {
      const [hi, gu] = [getPage("hi", path), getPage("gu", path)];
      expect(gu.blocks.map((b) => b.t), path).toEqual(hi.blocks.map((b) => b.t));
      expect(gu.faqs?.length, path).toBe(hi.faqs?.length);
      expect(gu.glance?.length, path).toBe(hi.glance?.length);
    }
  });

  it("states no rupee amount that is not a verified fee or statutory threshold", () => {
    const allowed = new Set([PROFESSIONAL_FEE.pvt, PROFESSIONAL_FEE.llp, GST_FEE.amount, "₹40", "₹20", "₹25"]);
    for (const locale of LANGS) {
      for (const path of LOCALISED_PATHS) {
        // The guides quote statutory limits; they are checked below instead.
        if (path.startsWith("/blog/")) continue;
        for (const [amount] of JSON.stringify(getPage(locale, path)).matchAll(/₹[\d,]+\d/g)) {
          expect(allowed, `${locale} ${path}`).toContain(amount);
        }
      }
    }
  });
});

describe("city pages", () => {
  // Master rule 17: a page that differs only by the city's name must not ship.
  it("gives every city its own text", () => {
    expect(Object.keys(CITY_TEXT).sort()).toEqual(CITY_INDEX.map((c) => c.slug).sort());
    for (const locale of LANGS) {
      for (const field of ["trades", "lead", "economy", "advice"] as const) {
        const values = Object.values(CITY_TEXT).map((c) => c[locale][field]);
        expect(new Set(values).size, `${locale} ${field}`).toBe(values.length);
      }
    }
  });

  it("claims no office outside Vadodara", () => {
    for (const { slug } of CITY_INDEX) {
      if (slug === "vadodara") continue;
      expect(getPage("hi", `/${slug}/`).faqs?.[0]?.[1]).toMatch(/^नहीं/);
      expect(getPage("gu", `/${slug}/`).faqs?.[0]?.[1]).toMatch(/^ના/);
    }
  });
});

describe("guides", () => {
  it("translates every article, and lists each one", () => {
    expect([...LOCALISED_ARTICLES].sort()).toEqual([...ARTICLE_SLUGS].sort());
  });

  // A figure the English article does not state is either a typo or invented.
  it("states no rupee amount the English article does not", () => {
    for (const article of ARTICLES) {
      const english = JSON.stringify(article).replace(/Rs\.? /g, "₹");
      for (const locale of LANGS) {
        const text = JSON.stringify(getPage(locale, `/blog/${article.slug}/`));
        for (const [amount] of text.matchAll(/₹\d[\d,.]*\d|₹\d/g)) {
          expect(english, `${locale} ${article.slug}: ${amount}`).toContain(amount);
        }
      }
    }
  });
});

describe("language URLs", () => {
  it("round-trips a path through its prefix", () => {
    for (const path of LOCALISED_PATHS) {
      for (const locale of LANGS) {
        expect(splitLocale(localePath(path, locale))).toEqual({ locale, path });
      }
    }
  });

  it("leaves a page with no translation at its English URL and out of hreflang", () => {
    expect(localePath("/surat/llp-registration/", "hi")).toBe("/surat/llp-registration/");
    expect(languageAlternates("/surat/llp-registration/", "https://www.raulji.com")).toBeUndefined();
  });

  it("gives all three versions and x-default for a translated page", () => {
    expect(languageAlternates("/contact/", "https://www.raulji.com")).toEqual({
      "en-IN": "https://www.raulji.com/contact/",
      "hi-IN": "https://www.raulji.com/hi/contact/",
      "gu-IN": "https://www.raulji.com/gu/contact/",
      "x-default": "https://www.raulji.com/contact/",
    });
  });
});

describe("interface text", () => {
  it("translates every enquiry option without changing what the CRM receives", () => {
    const values = SERVICE_OPTION_GROUPS.flatMap((g) => g.options);
    for (const locale of LANGS) {
      const copy = getFormCopy(locale);
      for (const group of SERVICE_OPTION_GROUPS) expect(copy.groups).toHaveProperty([group.label]);
      for (const value of values) expect(copy.options).toHaveProperty([value]);
    }
    expect(FORM_EN.options).toEqual({});
  });

  it("preselects a real enquiry option", () => {
    const values = SERVICE_OPTION_GROUPS.flatMap((g) => g.options);
    for (const path of LOCALISED_PATHS) {
      const need = getPage("hi", path).need;
      if (need) expect(values).toContain(need);
      expect(getPage("gu", path).need).toBe(need);
    }
  });

  it("leaves the English navigation exactly as lib/nav.ts defines it", () => {
    expect(getChrome("en").nav).toBe(NAV);
  });
});
