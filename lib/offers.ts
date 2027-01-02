import { PROFESSIONAL_FEE } from "@/lib/services";

/**
 * Every offer, current and past, in one place.
 *
 * To add one: add an entry. To end one early: move its `ends` back. An offer
 * whose `ends` has passed leaves the homepage, the strip and the service pages
 * by itself and is listed under past offers on /offers/. Never delete an entry
 * that has run: the page is the record of what was promised.
 *
 * Only offers the client has set, with the client's own dates and terms (master
 * rules 12 and 13). A struck-through price must be the published fee.
 */
export interface Offer {
  slug: string;
  tag: string;
  title: string;
  /** What it costs now, and what it normally costs. */
  now: string;
  was?: string;
  /** What `now` and `was` are. */
  unit?: string;
  body: string;
  points: string[];
  terms: string;
  /** Quoted to us by the customer. Nothing on the site redeems it. */
  code?: string;
  /** The first moment it is over, with the offset. Absent while open-ended. */
  ends?: string;
  /** The last day, as shown to readers. */
  endsLabel?: string;
  /** Opens WhatsApp with this written. */
  message: string;
  href: string;
  /** Path inside public/photos/. */
  image: string;
}

/**
 * The client's, given on 2027-01-02 and dated on 2027-01-03: Raulji Group's own
 * fee is free on a customer's first LLP registration until 20 January 2027. The
 * customer pays the government fees and stamp duty; the digital signatures in
 * the package are at the group's cost.
 */
const LLP: Offer = {
  slug: "first-llp",
  tag: "LLP offer",
  title: "Register your first LLP with zero professional fee",
  now: "₹0",
  was: PROFESSIONAL_FEE.llp,
  unit: "our professional fee",
  body: "We prepare and file your first LLP without charging our professional fee. You pay only the government fees and stamp duty.",
  points: [
    "You pay only the government fees and stamp duty",
    "Name approval, filing, LLP Agreement, PAN and TAN done by us",
    "The amount is confirmed in writing before we file",
  ],
  terms:
    "For your first LLP registration with Raulji Group, when you contact us by 20 January 2027. Government fees and stamp duty are paid at actuals, and we confirm the amount in writing before filing.",
  code: "LLPFREE",
  ends: "2027-01-21T00:00:00+05:30",
  endsLabel: "20 January 2027",
  message: "Hi Raulji Group, I would like to register my first LLP with the free professional fee offer. Code: LLPFREE",
  href: "/services/llp-registration/",
  image: "services/llp-partners-business-agreement.webp",
};

/** Confirmed by the client on 2026-12-19. It has no end date. */
const CONSULTATION: Offer = {
  slug: "structure-consultation",
  tag: "Free, no obligation",
  title: "Talk to us free for 15 minutes before you register",
  now: "Free",
  body: "Tell us what you are building. Before you pay for anything, we will talk through your options.",
  points: ["Which of the four structures fits", "The documents you will need", "What it costs and how long it takes"],
  terms: "One call of about 15 minutes, by phone or WhatsApp, during our working hours.",
  message: "Hi Raulji Group, I would like to book the free 15-minute structure consultation.",
  href: "/services/business-consulting/",
  image: "services/business-consulting-strategy-discussion.webp",
};

export const OFFERS: Offer[] = [LLP, CONSULTATION];

export const isOver = (offer: Pick<Offer, "ends">, now = Date.now()) =>
  Boolean(offer.ends && now >= Date.parse(offer.ends));

/**
 * The LLP offer, or null once it is over. This is decided when the page is
 * built; `<Until>` takes it off a page that was built before the end.
 */
export const LLP_OFFER: Offer | null = isOver(LLP) ? null : LLP;
