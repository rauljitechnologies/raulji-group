/**
 * Client testimonials for the homepage (components/shared/testimonials.tsx).
 *
 * EMPTY ON PURPOSE. Master rule 13 forbids invented testimonials, and a
 * placeholder review left in place by mistake would go live as a fake one. The
 * section renders nothing at all while this list is empty, so there is no
 * placeholder to forget.
 *
 * Add an entry only when all of these are true:
 * - the quote is the client's own words, or an edit of them the client approved;
 * - the client has agreed, in writing, to be named on the website;
 * - the service named is one they actually took from Raulji Group.
 *
 * Keep the approval (email or WhatsApp message) on file. Three entries fill one
 * row on desktop; any number works.
 *
 * Example shape, NOT real data -- do not uncomment as is:
 *
 *   {
 *     quote: "The client's words, as approved by them.",
 *     name: "Full name as the client wants it shown",
 *     role: "Founder, Business Name Pvt Ltd",
 *     city: "Vadodara",
 *     service: "Private Limited Incorporation",
 *   },
 */

export interface Testimonial {
  quote: string;
  name: string;
  /** Role and business, e.g. "Founder, Business Name LLP". */
  role: string;
  city: string;
  /** The service taken, e.g. "LLP Registration" or "Business Advisory". */
  service: string;
}

export const TESTIMONIALS: Testimonial[] = [];
