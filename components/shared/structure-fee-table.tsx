import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { Until } from "@/components/shared/until";
import { TrackedLink } from "@/components/ui/tracked-link";
import { LLP_OFFER } from "@/lib/offers";
import { PROFESSIONAL_FEE, SERVICES } from "@/lib/services";
import { STRUCTURE_META } from "@/lib/structure-meta";
import { whatsappHref } from "@/lib/site";
import llpPhoto from "@/public/photos/services/llp-professional-services-partners.webp";
import partnershipPhoto from "@/public/photos/services/partnership-firm-partners-roles.webp";
import ownerPhoto from "@/public/photos/services/sole-proprietor-working-independently.webp";
import companyPhoto from "@/public/photos/services/private-limited-company-startup-team-planning.webp";

/*
 * Structure, timeline and starting-fee summary for the homepage.
 *
 * Added 2026-12-19 by client instruction, as a recorded exception to master
 * rules 3 and 12 (see CLAUDE.md rule 12). It is deliberately compact: one card
 * per structure, no package detail, and every card links on to its service
 * page, where the full cost breakdown lives. Nothing here is typed twice:
 *
 * - Best for, timeline and compliance come from STRUCTURE_META, which already
 *   draws them from lib/comparison.ts and the service pages.
 * - Fees come from PROFESSIONAL_FEE. Only Private Limited and LLP have a
 *   verified published fee; the other two say "On enquiry" rather than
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

/** Who each structure is for. None repeats the registration cards above. */
const PHOTO = {
  "proprietorship-registration": ownerPhoto,
  "partnership-registration": partnershipPhoto,
  "llp-registration": llpPhoto,
  "pvt-registration": companyPhoto,
} as const;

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
      amount: fee,
      load: meta.load,
      compliance: COMPLIANCE[meta.load] ?? "",
    },
  ];
});

export function StructureFeeTable() {
  return (
    <div className="flex flex-col gap-6">
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {rows.map((row) => (
          <li key={row.slug} className="rise-in flex">
            <article className="group flex w-full flex-col overflow-hidden rounded-[1.5rem] border border-th-line bg-white transition-shadow duration-300 hover:shadow-[0_28px_56px_-32px_rgb(var(--th-deeper)/0.55)]">
              <div className="relative h-56 overflow-hidden bg-th-mid2">
                <Image
                  src={PHOTO[row.slug]}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1280px) 20rem, (min-width: 640px) 45vw, 100vw"
                  className="photo-zoom object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold leading-tight tracking-[-0.02em] text-th-ink">{row.name}</h3>
                <p className="mt-2 text-[0.9375rem] leading-[1.6]">{row.bestFor}</p>
                <dl className="mt-auto flex flex-col pt-6 text-[0.9375rem]">
                  <div className="flex flex-col-reverse justify-end border-t border-th-line py-4">
                    <dd className="text-2xl font-semibold leading-tight tracking-[-0.03em] text-th-link">
                      {row.amount ?? "On enquiry"}
                      {row.amount ? (
                        <span className="text-base font-medium tracking-normal text-th-muted"> onwards*</span>
                      ) : (
                        "*"
                      )}
                    </dd>
                    <dt className="mb-1 text-sm text-th-muted">
                      Starting fee
                      {row.slug === "llp-registration" && LLP_OFFER ? (
                        <Until ends={LLP_OFFER.ends}>
                          <span className="ml-2 rounded-full bg-th-deep px-2.5 py-1 text-xs font-semibold text-white">
                            First LLP {LLP_OFFER.now}
                          </span>
                        </Until>
                      ) : null}
                    </dt>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-th-line py-3.5">
                    <dt className="text-sm text-th-muted">Typical timeline</dt>
                    <dd className="text-right font-semibold text-th-ink">{row.time}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-th-line py-3.5">
                    <dt className="text-sm text-th-muted">Compliance</dt>
                    <dd className="flex items-center gap-2.5 font-semibold text-th-ink">
                      <span aria-hidden="true" className="flex items-end gap-[3px]">
                        {[1, 2, 3, 4].map((k) => (
                          <span
                            key={k}
                            className={k <= row.load ? "w-1.5 rounded-sm bg-th-deep" : "w-1.5 rounded-sm bg-th-tint2"}
                            style={{ height: `${6 + k * 3}px` }}
                          />
                        ))}
                      </span>
                      {row.compliance}
                    </dd>
                  </div>
                </dl>
                <Link
                  href={row.path}
                  className="btn-pill mt-3 inline-flex min-h-[3rem] items-center justify-center gap-2 border-[1.5px] border-th-deep px-5 text-[0.9375rem] font-semibold text-th-link transition-colors hover:bg-th-deep hover:text-white"
                >
                  Explore
                  <span className="sr-only"> {row.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <p className="max-w-3xl text-sm leading-relaxed text-th-muted">
        *Fees shown are Raulji Group&apos;s professional fee. Government fees, DSC, and stamp duty
        as applicable at actuals. Exact fee quote shared before filing begins. Timelines are
        estimates and depend on the authority.{" "}
        <Link href="/compare/" className="font-semibold text-th-link hover:underline">
          Full comparison of all four structures
        </Link>
        .
      </p>

      <div className="flex flex-col items-start gap-4 rounded-[1.125rem] border border-th-line bg-th-mist p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <p className="text-lg font-bold leading-snug text-th-ink">
          Confused which structure is right for you?
        </p>
        <TrackedLink
          href={whatsappHref(CONSULT_MESSAGE)}
          external
          event="whatsapp_click"
          params={{ label: "home_structure_consultation" }}
          className="inline-flex min-h-[3.25rem] shrink-0 items-center justify-center gap-2 btn-pill bg-th-deep px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-th-deeper"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Book a Free 15-Minute Structure Consultation
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </TrackedLink>
      </div>
    </div>
  );
}
