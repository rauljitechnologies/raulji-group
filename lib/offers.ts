import { PROFESSIONAL_FEE } from "@/lib/services";

/**
 * Live offers, in one place: every page that mentions one reads it from here,
 * so setting it to null takes it off the whole site.
 *
 * LLP_OFFER is the client's, given on 2027-01-02: Raulji Group's own fee is
 * free on the first LLP registration, and the customer pays the government
 * fees and stamp duty. The digital signatures in the package are at the group's
 * cost, confirmed by the client on 2027-01-03. The struck-through price is the published fee, not an invented one
 * (master rules 12 and 13). Do not add a deadline or a limit the client has
 * not set.
 */
export const LLP_OFFER: {
  tag: string;
  title: string;
  was: string;
  now: string;
  body: string;
  terms: string;
  message: string;
} | null = {
  tag: "LLP offer",
  title: "Your first LLP registration, with our fee free",
  was: PROFESSIONAL_FEE.llp,
  now: "₹0",
  body: "We prepare and file your first LLP without charging our professional fee. You pay only the government fees.",
  terms: "For your first LLP registration with Raulji Group. Government fees and stamp duty are paid at actuals, and we confirm the amount in writing before filing.",
  message: "Hi Raulji Group, I would like to register my first LLP with the free professional fee offer.",
};
