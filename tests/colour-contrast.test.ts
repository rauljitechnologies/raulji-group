/**
 * SAI-03: the brand blue `#329fd2` is 2.99:1 against white, so it failed WCAG
 * AA (master rule 26) both as text on a light surface and under white text on
 * a filled button.
 *
 * The fix keeps the brand blue as the fill and changes what sits on it, which
 * is what the client chose and what the /about/ sections already did:
 *  - a brand-blue fill carries navy text,
 *  - the brand blue as *text* on a light surface darkens to `--primary-ink`,
 *  - inside a navy surface `--primary-ink` points back at the brand blue,
 *    where the darker shade would be the one that fails.
 *
 * These tests compute the ratios from the tokens themselves rather than
 * asserting colour names, so editing a token to a failing value fails here
 * with the ratio it would have produced.
 */
import { describe, it, expect } from "vitest";
import { readFileSync, globSync } from "node:fs";

const css = readFileSync("app/globals.css", "utf8");
const AA_TEXT = 4.5;

type Rgb = [number, number, number];

/** An `h s% l%` triple, as the tokens are written, to RGB. */
function hslToRgb(h: number, s: number, l: number): Rgb {
  const sat = s / 100;
  const lig = l / 100;
  const c = (1 - Math.abs(2 * lig - 1)) * sat;
  const hp = h / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  const [r, g, b] =
    hp < 1 ? [c, x, 0] : hp < 2 ? [x, c, 0] : hp < 3 ? [0, c, x]
    : hp < 4 ? [0, x, c] : hp < 5 ? [x, 0, c] : [c, 0, x];
  const m = lig - c / 2;
  return [r + m, g + m, b + m].map((v) => Math.round(v * 255)) as Rgb;
}

function relativeLuminance([r, g, b]: Rgb): number {
  const f = (v: number) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrast(a: Rgb, b: Rgb): number {
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** The `:root` block, so a token redefined for a surface below is not read here. */
const rootBlock = (() => {
  const m = css.match(/:root\s*\{([\s\S]*?)\n  \}/);
  if (!m) throw new Error(":root block not found in globals.css");
  return m[1];
})();

/** A token's value as the light theme defines it. */
function token(name: string): Rgb {
  const match = rootBlock.match(new RegExp(`--${name}:\\s*([\\d.]+)\\s+([\\d.]+)%\\s+([\\d.]+)%`));
  expect(match, `--${name} not found in :root`).toBeTruthy();
  return hslToRgb(Number(match![1]), Number(match![2]), Number(match![3]));
}

/** The same token redefined inside the navy-surface override. */
function navySurfaceInk(): Rgb {
  const block = css.match(/\.text-secondary-foreground\s*\{([^}]*)\}/);
  expect(block, "the .text-secondary-foreground override is missing").toBeTruthy();
  const m = block![1].match(/--primary-ink:\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%/);
  expect(m, "the override does not set --primary-ink").toBeTruthy();
  return hslToRgb(Number(m![1]), Number(m![2]), Number(m![3]));
}

const WHITE: Rgb = [255, 255, 255];

describe("brand colours clear WCAG AA", () => {
  it("darkens the brand blue enough to be text on white", () => {
    expect(contrast(token("primary-ink"), WHITE)).toBeGreaterThanOrEqual(AA_TEXT);
  });

  it("keeps it legible on the accent tint, the other light surface it sits on", () => {
    expect(contrast(token("primary-ink"), token("accent"))).toBeGreaterThanOrEqual(AA_TEXT);
  });

  it("puts navy on the brand-blue fill, rather than white", () => {
    expect(contrast(token("secondary"), token("primary"))).toBeGreaterThanOrEqual(AA_TEXT);
  });

  it("would have failed with white on that fill, which is why this changed", () => {
    expect(contrast(WHITE, token("primary"))).toBeLessThan(AA_TEXT);
  });

  it("points the ink back at the brand blue inside a navy surface", () => {
    expect(contrast(navySurfaceInk(), token("secondary"))).toBeGreaterThanOrEqual(AA_TEXT);
  });

  it("would have failed with the light theme's ink on navy", () => {
    expect(contrast(token("primary-ink"), token("secondary"))).toBeLessThan(AA_TEXT);
  });

  it("starts the brand gradient dark enough for the white text on it", () => {
    const m = css.match(/--brand-gradient:\s*linear-gradient\([^,]+,\s*hsl\(([\d.]+)\s+([\d.]+)%\s+([\d.]+)%\)/);
    expect(m, "--brand-gradient not found").toBeTruthy();
    const lightEnd = hslToRgb(Number(m![1]), Number(m![2]), Number(m![3]));
    expect(contrast(WHITE, lightEnd)).toBeGreaterThanOrEqual(AA_TEXT);
  });
});

describe("nothing uses the brand blue as bare text any more", () => {
  it("has no `text-primary` class left outside the ink and foreground tokens", () => {
    const offenders: string[] = [];
    for (const file of globSync(["components/**/*.tsx", "app/**/*.tsx"])) {
      const source = readFileSync(file, "utf8");
      for (const [, line] of source.split("\n").entries()) {
        // `text-primary` not followed by `-ink` or `-foreground`.
        if (/text-primary(?![-\w])/.test(line)) offenders.push(`${file}: ${line.trim().slice(0, 80)}`);
      }
    }
    expect(
      offenders,
      "Use text-primary-ink for the brand blue as text; it is the shade that clears AA:\n" +
        offenders.join("\n"),
    ).toEqual([]);
  });
});
