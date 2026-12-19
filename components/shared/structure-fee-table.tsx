import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { TrackedLink } from "@/components/ui/tracked-link";
import { PROFESSIONAL_FEE, SERVICES } from "@/lib/services";
import { STRUCTURE_META } from "@/lib/structure-meta";
import { whatsappHref } from "@/lib/site";

/*
 * Structure, timeline and starting-fee summary for the homepage.
 *
 * Added 2026-12-19 by client instruction, as a recorded exception to master
 * rules 3 and 12 (see CLAUDE.md rule 12). It is deliberately compact: one row
 * per structure, no package detail, and every row links on to its service
 * page, where the full cost breakdown lives. Nothing here is typed twice:
 *
 * - Best for, timeline and compliance come from STRUCTURE_META, which already
 *   draws them from lib/comparison.ts and the service pages.
 * - Fees come from PROFESSIONAL_FEE. Only Private Limited and LLP have a
 *   verified published fee; the other two say "Quoted on enquiry" rather than
 *   carry a placeholder or an invented figure (master rule 12).
 * - One Person Company is not in the table. The client's brief listed it, but
 *   the group does not offer it as a service (master rule 8).
 *
 * The "free 15-minute structure consultation" was confirmed by the client as
 * a real offer on 2026-12-19, which is why it can be named here.
 */

/** Brief's row order: simplest structure first. */
const ORDER = [
  "proprietorship-registration",
  "partnership-registration",
  "llp-registration",
  "pvt-registration",
] as const;

const FEE: Record<string, string | undefined> = {
  "pvt-registration": PROFESSIONAL_FEE.pvt,
  "llp-registration": PROFESSIONAL_FEE.llp,
};

/** STRUCTURE_META.load, 1 (lightest) to 4 (heaviest), in the words of lib/comparison.ts. */
const COMPLIANCE = ["", "Lowest", "Low", "Moderate", "Highest"] as const;

const CONSULT_MESSAGE =
  "Hi Raulji Group, I would like to book the free 15-minute structure consultation.";

const rows = ORDER.flatMap((slug) => {
  const service = SERVICES.find((s) => s.slug === slug);
  const meta = STRUCTURE_META[slug];
  if (!service || !meta) return [];
  const fee = FEE[slug];
  return [
    {
      slug,
      name: service.shortName === "Private Limited" ? "Private Limited Company" : service.name.replace(/ Registration$/, ""),
      path: service.path,
      bestFor: meta.body.replace(/^For /, "").replace(/^./, (c) => c.toUpperCase()),
      time: meta.time,
      fee: fee ? `${fee} onwards*` : "Quoted on enquiry*",
      compliance: COMPLIANCE[meta.load] ?? "",
    },
  ];
});

const TH = "px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.1em] text-white";

export function StructureFeeTable() {
  return (
    <div className="flex flex-col gap-6">
      {/* Desktop and tablet: a real table (master rule 25). */}
      <div className="hidden overflow-hidden rounded-md border border-[#e3e9ef] md:block">
        <table className="w-full border-collapse bg-white text-[0.9375rem]">
          <caption className="sr-only">
            Business structures compared by who they suit, typical timeline, Raulji Group&apos;s
            starting professional fee and compliance level
          </caption>
          <thead className="bg-[#122640]">
            <tr>
              <th scope="col" className={TH}>Business Structure</th>
              <th scope="col" className={TH}>Best For</th>
              <th scope="col" className={TH}>Typical Timeline</th>
              <th scope="col" className={TH}>Approx. Starting Fee</th>
              <th scope="col" className={TH}>Compliance Level</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.slug} className="border-t border-[#e3e9ef] align-top">
                <th scope="row" className="px-5 py-5 text-left font-bold text-[#122640]">
                  <Link href={row.path} className="hover:text-[#1872a3] hover:underline">
                    {row.name}
                  </Link>
                </th>
                <td className="px-5 py-5 leading-[1.6]">{row.bestFor}</td>
                <td className="whitespace-nowrap px-5 py-5">{row.time}</td>
                <td className="whitespace-nowrap px-5 py-5 font-semibold text-[#122640]">
                  {row.fee}
                </td>
                <td className="px-5 py-5">{row.compliance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: one card per structure, same data, no horizontal scroll. */}
      <ul className="flex flex-col gap-4 md:hidden">
        {rows.map((row) => (
          <li key={row.slug} className="rounded-md border border-[#e3e9ef] bg-white p-5">
            <h3 className="text-lg font-bold text-[#122640]">
              <Link href={row.path} className="hover:text-[#1872a3] hover:underline">
                {row.name}
              </Link>
            </h3>
            <p className="mt-1.5 text-[0.9375rem] leading-[1.6]">{row.bestFor}</p>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-[#e3e9ef] pt-4 text-sm">
              <dt className="text-[#5b6778]">Typical timeline</dt>
              <dd className="font-medium text-[#122640]">{row.time}</dd>
              <dt className="text-[#5b6778]">Starting fee</dt>
              <dd className="font-semibold text-[#122640]">{row.fee}</dd>
              <dt className="text-[#5b6778]">Compliance</dt>
              <dd className="font-medium text-[#122640]">{row.compliance}</dd>
            </dl>
          </li>
        ))}
      </ul>

      <p className="max-w-3xl text-sm leading-relaxed text-[#5b6778]">
        *Fees shown are Raulji Group&apos;s professional fee. Government fees, DSC, and stamp duty
        as applicable at actuals. Exact fee quote shared before filing begins. Timelines are
        estimates and depend on the authority.{" "}
        <Link href="/compare/" className="font-semibold text-[#1872a3] hover:underline">
          Full comparison of all four structures
        </Link>
        .
      </p>

      <div className="flex flex-col items-start gap-4 rounded-md border border-[#e3e9ef] bg-[#f4f7fa] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <p className="text-lg font-bold leading-snug text-[#122640]">
          Confused which structure is right for you?
        </p>
        <TrackedLink
          href={whatsappHref(CONSULT_MESSAGE)}
          external
          event="whatsapp_click"
          params={{ label: "home_structure_consultation" }}
          className="inline-flex min-h-[3.25rem] shrink-0 items-center justify-center gap-2 rounded-[4px] bg-[#122640] px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-[#0c1a2d]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Book a Free 15-Minute Structure Consultation
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </TrackedLink>
      </div>
    </div>
  );
}
