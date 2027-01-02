import { LegalPage, type LegalSection } from "@/components/pages/legal-page";
import type { Crumb } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

/**
 * The policy is the client's, given on 2027-01-03: no refund once government
 * fees are paid, a refund where the delay is ours, and none otherwise. What
 * counts as a delay on our side is spelled out so that both sides can apply it.
 * No refund timeline is stated, because the client has not set one.
 */
export const metadata = pageMeta({
  title: "Refund and Cancellation Policy | Raulji Group",
  description:
    "When Raulji Group refunds its professional fee, why government fees cannot be refunded once paid, and how to ask for a refund.",
  path: "/refund-policy/",
  ogHeadline: "Refund and Cancellation Policy",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Refund Policy", path: "/refund-policy/" },
];

const SECTIONS: LegalSection[] = [
  {
    heading: "In short",
    bullets: [
      "We refund our professional fee if the work is delayed by us.",
      "Government fees and stamp duty are not refunded once they have been paid to the authority.",
      "Apart from a delay on our side, payments are not refundable.",
    ],
  },
  {
    heading: "When we refund",
    paragraphs: [
      "We refund our professional fee where we did not do the work by the date we confirmed to you in writing, and the reason for the delay was ours.",
    ],
  },
  {
    heading: "What is not a delay on our side",
    bullets: [
      "Time taken by the Registrar of Companies, the GST department or any other authority.",
      "A query, a rejection or a request for resubmission from the authority.",
      "Documents, signatures, approvals or payments that reach us late or are incomplete.",
      "Changes you ask for after the work has started.",
      "Government portals or payment systems that are not working.",
    ],
  },
  {
    heading: "Government fees",
    paragraphs: [
      "Government fees and stamp duty go to the authority, not to Raulji Group. Once they have been paid, we cannot take them back, even if the application is withdrawn or refused.",
    ],
  },
  {
    heading: "If you change your mind",
    paragraphs: [
      "Payments are not refunded because plans change after you have paid. Ask us anything you are unsure about first: we confirm the full amount in writing, and nothing is filed until you agree.",
    ],
  },
  {
    heading: "How to ask for a refund",
    paragraphs: [
      "Email or call us using the details below with your name, the service and your payment ID. We will check the dates on your file and reply to you in writing.",
      "A refund goes back to the account or card the payment came from.",
    ],
  },
  {
    heading: "Your legal rights",
    paragraphs: ["Nothing in this policy takes away any right you have under Indian law."],
  },
];

export default function RefundPolicyPage() {
  return <LegalPage title="Refund and Cancellation Policy" updated="January 2027" sections={SECTIONS} crumbs={crumbs} />;
}
