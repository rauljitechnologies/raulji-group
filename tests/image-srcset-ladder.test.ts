/**
 * SAI-21: a city page carried about 150 KB of inline RSC payload, and part of
 * it was srcset candidates no browser could ever select.
 *
 * Next builds the srcset of an image whose `sizes` is a fixed pixel width from
 * `imageSizes` followed by `deviceSizes`. The default `imageSizes` starts at
 * 16w, while the narrowest image drawn anywhere on this site is 88 CSS pixels,
 * so 16w, 32w, 48w and 64w were four dead URLs on 38 of the 54 images of a
 * city page -- written once into the HTML and again into the RSC payload.
 * Capping the list removed about 14 KB from each city page and 42 KB from
 * /our-clients/.
 *
 * These tests guard the two things that would quietly undo it: the ladder
 * being restored to its default, and a new image being drawn narrower than the
 * floor the ladder now starts at.
 */
import { describe, it, expect } from "vitest";
import { globSync, readFileSync } from "node:fs";

const config = readFileSync("next.config.ts", "utf8");

function ladder(name: "imageSizes" | "deviceSizes"): number[] {
  const match = config.match(new RegExp(`${name}:\\s*\\[([^\\]]*)\\]`));
  expect(match, `${name} not found in next.config.ts`).toBeTruthy();
  return match![1]
    .split(",")
    .map((n) => Number(n.trim()))
    .filter((n) => Number.isFinite(n));
}

/** Every fixed width authored in a `sizes` attribute, in CSS pixels. */
function authoredFixedWidths(): Array<{ file: string; px: number; sizes: string }> {
  const files = globSync(["components/**/*.tsx", "app/**/*.tsx", "lib/**/*.ts"]);
  const found: Array<{ file: string; px: number; sizes: string }> = [];

  for (const file of files) {
    const source = readFileSync(file, "utf8");
    for (const match of source.matchAll(/sizes=(?:"([^"]*)"|\{`([^`]*)`\})/g)) {
      const value = match[1] ?? match[2] ?? "";
      // A length inside calc() is an adjustment to a viewport width, not a
      // width of its own: calc(100vw - 2.5rem) is nearly the full viewport.
      const withoutCalc = value.replace(/calc\([^)]*\)/g, "");
      for (const [, n, unit] of withoutCalc.matchAll(/(\d+(?:\.\d+)?)(rem|px)\b/g)) {
        found.push({ file, px: Number(n) * (unit === "rem" ? 16 : 1), sizes: value });
      }
    }
  }
  return found;
}

describe("the image srcset ladder stays capped", () => {
  it("keeps imageSizes at the audited four widths", () => {
    expect(ladder("imageSizes")).toEqual([96, 128, 256, 384]);
  });

  it("keeps the deviceSizes cap from technical audit TF-08", () => {
    expect(ladder("deviceSizes")).toEqual([640, 750, 828, 1080, 1200, 1920]);
  });

  it("draws no image narrower than the smallest candidate", () => {
    const floor = Math.min(...ladder("imageSizes"));
    const widths = authoredFixedWidths();
    expect(widths.length).toBeGreaterThan(0);

    const tooSmall = widths.filter((w) => w.px < floor);
    expect(
      tooSmall,
      `These images are drawn narrower than the smallest srcset candidate (${floor}w), so they ` +
        `fetch a file wider than they need. Either widen them or put the smaller entries back ` +
        `in imageSizes:\n` +
        tooSmall.map((w) => `  ${w.file}: ${w.px}px in sizes="${w.sizes}"`).join("\n"),
    ).toEqual([]);
  });
});
