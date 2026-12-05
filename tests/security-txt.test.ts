/**
 * SAI-24: the site published no security contact, so anyone finding a problem
 * had to guess an address.
 *
 * RFC 9116 makes `Expires` mandatory, and a lapsed date is worse than no file
 * at all: it tells a finder the address is abandoned. The date cannot be
 * computed at request time either, because a file that renews itself forever
 * defeats the point of the field. So it is written down, and this test fails
 * while there is still time to move it rather than after it has lapsed.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { SITE } from "@/lib/site";

const PATH = "public/.well-known/security.txt";
const text = readFileSync(PATH, "utf8");

/** The value of a single-occurrence field, ignoring comments. */
function field(name: string): string | undefined {
  for (const line of text.split("\n")) {
    if (line.startsWith("#")) continue;
    const match = line.match(new RegExp(`^${name}:\\s*(.+)$`));
    if (match) return match[1].trim();
  }
  return undefined;
}

describe("security.txt", () => {
  it("names a contact, which RFC 9116 requires", () => {
    expect(field("Contact")).toBe(`mailto:${SITE.email}`);
  });

  it("points at the address the rest of the site publishes", () => {
    // A security contact nobody reads is worse than none. This is the inbox in
    // the footer and on /contact/, not a new one invented for this file.
    expect(text).toContain(SITE.email);
  });

  it("carries an Expires date, which RFC 9116 requires", () => {
    const expires = field("Expires");
    expect(expires, "Expires is mandatory").toBeTruthy();
    expect(Number.isNaN(Date.parse(expires!)), `unparseable: ${expires}`).toBe(false);
  });

  it("has at least 30 days left to run", () => {
    const expires = Date.parse(field("Expires")!);
    const daysLeft = (expires - Date.now()) / 86_400_000;
    expect(
      daysLeft,
      `security.txt expires in ${Math.round(daysLeft)} days. Move the Expires date ` +
        `forward (and check the contact address still reaches someone) in ${PATH}.`,
    ).toBeGreaterThan(30);
  });

  it("does not claim a date more than a year out, which RFC 9116 advises against", () => {
    const expires = Date.parse(field("Expires")!);
    const daysLeft = (expires - Date.now()) / 86_400_000;
    expect(daysLeft).toBeLessThan(366);
  });

  it("declares its canonical URL on the www host the site canonicalises to", () => {
    expect(field("Canonical")).toBe(`${SITE.url}/.well-known/security.txt`);
  });
});
