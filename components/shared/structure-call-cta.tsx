import { MessageCircle } from "lucide-react";

import { TrackedLink } from "@/components/ui/tracked-link";
import { whatsappHref } from "@/lib/site";

/**
 * "Confused about the right structure?" WhatsApp call-to-action.
 *
 * Added 2026-12-19 by client instruction. It goes at the end of the FAQ blocks
 * and guides that are about choosing or registering a business structure:
 * the registration pillar, the four structure pages, the city x structure
 * pages, /compare/, /gujarat/, /faqs/, the homepage FAQ and the structure
 * guides listed in STRUCTURE_GUIDE_SLUGS. It is deliberately not on the
 * insurance, GST, consulting or technology pages, where "the right
 * structure" is not the reader's question.
 *
 * The free 15-minute call is an offer the client confirmed on 2026-12-19
 * (CLAUDE.md rule 12).
 */
const MESSAGE =
  "Hi Raulji Group, mujhe business registration ke baare mein free consultation chahiye.";

/** Blog guides about choosing or registering a structure. */
export const STRUCTURE_GUIDE_SLUGS = new Set([
  "how-to-choose-business-structure-india",
  "business-structure-guide-new-entrepreneurs-india",
  "private-limited-company-vs-llp",
  "partnership-vs-proprietorship-india",
  "documents-required-company-registration-india",
  "mca-company-registration-process-india",
  "partnership-deed-checklist-india",
  "common-business-registration-mistakes-india",
  "starting-business-gujarat-registration-guide",
]);

export function StructureCallCta({ source, className = "" }: { source: string; className?: string }) {
  return (
    <div
      className={`flex flex-col items-start gap-4 rounded-[1.125rem] border border-[#e3e9ef] bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7 ${className}`}
    >
      <p className="text-lg font-bold leading-snug text-[#122640]">
        Confused about the right structure?
      </p>
      <TrackedLink
        href={whatsappHref(MESSAGE)}
        external
        event="whatsapp_click"
        params={{ label: `structure_call_${source}` }}
        className="inline-flex min-h-[3.25rem] shrink-0 items-center justify-center gap-2 btn-pill bg-[#1872a3] px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-[#122640]"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        Book a Free 15-Min Call
      </TrackedLink>
    </div>
  );
}
