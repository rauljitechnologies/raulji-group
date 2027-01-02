import { describe, expect, it } from "vitest";
import { OFFERS, isOver } from "@/lib/offers";

const llp = OFFERS.find((offer) => offer.slug === "first-llp")!;

describe("offers", () => {
  it("runs the LLP offer to the end of 20 January 2027, Indian time", () => {
    expect(isOver(llp, Date.parse("2027-01-20T23:59:59+05:30"))).toBe(false);
    expect(isOver(llp, Date.parse("2027-01-21T00:00:00+05:30"))).toBe(true);
  });

  it("never ends an offer that has no date", () => {
    const open = OFFERS.find((offer) => !offer.ends)!;
    expect(isOver(open, Date.parse("2099-01-01"))).toBe(false);
  });

  it.each(OFFERS.map((offer) => [offer.slug, offer] as const))("%s says what it needs to", (_slug, offer) => {
    // A dated offer shows its date, in its terms too, and a code reaches us in the message.
    expect(Boolean(offer.ends)).toBe(Boolean(offer.endsLabel));
    if (offer.endsLabel) expect(offer.terms).toContain(offer.endsLabel);
    if (offer.code) expect(offer.message).toContain(offer.code);
    if (offer.was) expect(offer.terms).toMatch(/government fees/i);
  });

  it("gives each offer its own slug and code", () => {
    const codes = OFFERS.flatMap((offer) => offer.code ?? []);
    expect(new Set(codes).size).toBe(codes.length);
    expect(new Set(OFFERS.map((offer) => offer.slug)).size).toBe(OFFERS.length);
  });
});
