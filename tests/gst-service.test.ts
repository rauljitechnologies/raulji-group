import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import nextConfig from "@/next.config";
import {
  CITY_GST,
  GST_CITY_LINKS,
  GST_CITY_SEGMENT,
  LOCAL_FIELD_GATE,
  isIndexable,
  localFieldScore,
} from "@/lib/city-gst";
import { GST_COSTS, GST_FEE, GST_FAQS, GST_PATH, GST_TITLE, GST_META_DESCRIPTION } from "@/lib/gst";
import { SERVICES } from "@/lib/services";
import { SECONDARY_SERVICES } from "@/lib/secondary-services";
import { SERVICE_OPTION_GROUPS } from "@/components/forms/lead-form";
import { NEEDS } from "@/components/forms/contact-wizard";
import { NAV } from "@/lib/nav";
import { getCity } from "@/lib/cities";

/**
 * Guards for the GST service added on the client's instruction of 2026-12-16
 * (CLAUDE.md rules 15 and 17).
 *
 * Four things here are worth a test rather than a comment, because each is a
 * rule that a later edit could break without anything else failing: the fee has
 * one source and is never shown as an all-inclusive figure, GST never becomes a
 * fifth business structure, the five city pages stay five and stay local, and
 * the enquiry forms can actually receive a GST lead.
 */

function grep(pattern: string, paths: string[]): string[] {
  try {
    return execFileSync("grep", ["-rnE", pattern, ...paths], { encoding: "utf8" })
      .split("\n")
      .filter(Boolean);
  } catch {
    return []; // grep exits 1 when nothing matches
  }
}

describe("the professional fee has one source and is never presented as a total", () => {
  it("is the figure the client set", () => {
    expect(GST_FEE.amount).toBe("₹3,999");
    expect(GST_FEE.full).toBe(`${GST_FEE.amount} ${GST_FEE.plusGst}`);
  });

  it("is not typed out again anywhere outside lib/gst.ts", () => {
    // Pages, components and the other data files must interpolate GST_FEE.
    // docs/ and public/llms.txt are prose for people and crawlers, not code
    // paths, so they are allowed their own copy.
    const hits = grep("₹3,999|Rs\\.? ?3,999", ["app", "components", "lib"]).filter(
      (line) => !line.startsWith("lib/gst.ts:"),
    );
    expect(hits).toEqual([]);
  });

  it("never claims to be all-inclusive", () => {
    // Comment lines are excluded: lib/gst.ts explains the rule in its own
    // header, and matching that would be the test reading the reason for
    // itself as a violation of itself.
    const hits = grep("all[- ]inclusive", [
      "app/(en)/services/gst-registration",
      "app/(en)/[city]/gst-registration",
      "lib/gst.ts",
      "lib/city-gst.ts",
    ]).filter((line) => !/:\s*(\*|\/\/|\/\*)/.test(line));
    expect(hits).toEqual([]);
  });

  it("keeps the nil government fee in the cost breakdown, which rule 12 requires", () => {
    // The client asked on 2026-12-16 for the fee to be displayed on its own,
    // so "government fee: nil" no longer sits beside the price. It must still
    // be stated somewhere, and the cost table both pages render is where.
    const row = GST_COSTS.find((line) => /government fee/i.test(line.item));
    expect(row).toBeDefined();
    expect(row!.detail).toMatch(/^Nil\./);
    for (const file of [
      "app/(en)/services/gst-registration/page.tsx",
      "app/(en)/[city]/gst-registration/page.tsx",
    ]) {
      expect(readFileSync(file, "utf8")).toContain("GST_COSTS");
    }
  });

  it("answers the government-fee question in the FAQ as well", () => {
    const faq = GST_FAQS.find((f) => /government fee/i.test(f.q));
    expect(faq?.a).toMatch(/^No\./);
  });
});

describe("GST is a tax registration, not a fifth business structure", () => {
  it("is not an entry in lib/services.ts", () => {
    expect(SERVICES.map((s) => s.slug)).not.toContain("gst-registration");
    expect(SERVICES.map((s) => s.shortName)).not.toContain("GST");
  });

  it("is not a secondary service either: it has a full page of its own", () => {
    expect(SECONDARY_SERVICES.map((s) => s.slug)).not.toContain("gst-registration");
  });

  it("sits after the four structures in the Services menu, not among them", () => {
    const services = NAV.find((group) => group.name === "Services");
    const names = services!.links.map((link) => link.name);
    const gst = names.indexOf("GST Registration");
    expect(gst).toBeGreaterThan(-1);
    for (const service of SERVICES) {
      const structure =
        service.shortName === "Private Limited"
          ? "Private Limited Company"
          : service.name.replace(" Registration", "");
      expect(names.indexOf(structure)).toBeLessThan(gst);
    }
  });
});

describe("the enquiry forms can receive a GST lead", () => {
  const leadOptions = SERVICE_OPTION_GROUPS.flatMap((g) => g.options);

  it("the lead form offers the option the GST pages preselect", () => {
    expect(leadOptions).toContain("GST Registration");
    for (const file of [
      "app/(en)/services/gst-registration/page.tsx",
      "app/(en)/[city]/gst-registration/page.tsx",
    ]) {
      expect(readFileSync(file, "utf8")).toContain('defaultRegistrationType="GST Registration"');
    }
  });

  it("the contact wizard sends the same value, so the CRM reads one label", () => {
    expect(NEEDS.map((n) => n.value)).toContain("GST Registration");
  });

  it("does not group it with the four registration structures", () => {
    const registrationGroup = SERVICE_OPTION_GROUPS.find((g) => g.label === "Business Registration");
    expect(registrationGroup!.options).not.toContain("GST Registration");
  });
});

describe("the old bundled URL points at the new page", () => {
  it("/services/gst-din-mca/ 301s to the GST service page, not the homepage", async () => {
    const redirects = await nextConfig.redirects!();
    const rule = redirects.find((r) => r.source === "/services/gst-din-mca");
    expect(rule).toMatchObject({ destination: GST_PATH, statusCode: 301 });
  });
});

describe("master rule 17: five city GST pages, each genuinely local", () => {
  const permitted = ["ahmedabad", "vadodara", "surat", "rajkot", "gandhinagar"];

  it("exists for the five priority cities and no others", () => {
    expect(CITY_GST.map((e) => e.city).sort()).toEqual([...permitted].sort());
  });

  it("names a city that exists in lib/cities.ts", () => {
    for (const entry of CITY_GST) {
      expect(getCity(entry.city), entry.city).toBeDefined();
    }
  });

  it("clears the local-content gate, so every page is indexable", () => {
    for (const entry of CITY_GST) {
      expect(localFieldScore(entry), entry.city).toBeGreaterThanOrEqual(LOCAL_FIELD_GATE);
    }
    expect(GST_CITY_LINKS).toHaveLength(CITY_GST.length);
  });

  it("keeps a page below the gate out of the link modules and the sitemap", () => {
    // The gate is only worth having if it actually excludes. Proved against a
    // stripped copy rather than by shipping a thin page to look at.
    const thin = { ...CITY_GST[0], localContext: [], whoLocally: [], localFactors: [], faqs: [] };
    expect(localFieldScore(thin)).toBe(0);
    expect(isIndexable(thin)).toBe(false);
  });

  it("shares no sentence between two cities, which is what a template looks like", () => {
    const seen = new Map<string, string>();
    for (const entry of CITY_GST) {
      const strings = [
        ...entry.localContext,
        ...entry.whoLocally,
        ...entry.localFactors.flatMap((f) => [f.title, f.body]),
        ...entry.faqs.flatMap((f) => [f.q, f.a]),
      ];
      for (const text of strings) {
        const previous = seen.get(text);
        expect(previous, `"${text.slice(0, 60)}..." appears on both ${previous} and ${entry.city}`).toBeUndefined();
        seen.set(text, entry.city);
      }
    }
  });

  it("writes about its own city, by name, in its own body copy", () => {
    for (const entry of CITY_GST) {
      const name = getCity(entry.city)!.name;
      expect(entry.localContext.join(" "), entry.city).toContain(name);
    }
  });

  it("uses one URL segment, and the five URLs are the ones the links point to", () => {
    for (const link of GST_CITY_LINKS) {
      expect(link.path).toBe(`/${link.slug}/${GST_CITY_SEGMENT}/`);
    }
  });
});

describe("metadata stays inside what scripts/seo-validate.mjs enforces", () => {
  const rows: [string, string, string][] = [
    [GST_TITLE, GST_META_DESCRIPTION, "GST Registration and GST Certificate"],
    ...CITY_GST.map((e): [string, string, string] => [e.title, e.metaDescription, e.h1]),
  ];

  it("titles are 30-60 characters and unique", () => {
    const titles = rows.map(([title]) => title);
    for (const title of titles) {
      expect(title.length, title).toBeGreaterThanOrEqual(30);
      expect(title.length, title).toBeLessThanOrEqual(60);
    }
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("descriptions are 120-160 characters and unique", () => {
    const descriptions = rows.map(([, description]) => description);
    for (const description of descriptions) {
      expect(description.length, description).toBeGreaterThanOrEqual(120);
      expect(description.length, description).toBeLessThanOrEqual(160);
    }
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it("H1s are within 70 characters", () => {
    for (const [, , h1] of rows) expect(h1.length, h1).toBeLessThanOrEqual(70);
  });
});

describe("the page is honest about what the service is not", () => {
  it("says in its own words that returns are not filed", () => {
    const faq = GST_FAQS.find((f) => /file GST returns/i.test(f.q));
    expect(faq?.a).toMatch(/^No\./);
  });

  it("claims no affiliation with the GST department", () => {
    const src = readFileSync("app/(en)/services/gst-registration/page.tsx", "utf8");
    expect(src).toContain("AUTHORITY_DISCLAIMER");
  });

  it("promises no approval date, since approval is not ours to give", () => {
    const hits = grep(
      "guaranteed approval|approval guaranteed|100% approval|same[- ]day GSTIN",
      ["app/(en)/services/gst-registration", "app/(en)/[city]/gst-registration", "lib/gst.ts", "lib/city-gst.ts"],
    );
    expect(hits).toEqual([]);
  });
});
