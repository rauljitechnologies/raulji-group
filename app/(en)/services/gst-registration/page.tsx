import Link from "next/link";
import { ArrowRight, CircleCheck, MinusCircle } from "lucide-react";
import { BrandImage } from "@/components/ui/brand-image";
import { JsonLd } from "@/components/ui/json-ld";
import { Illustration } from "@/components/shared/illustrations";
import { PhotoBand } from "@/components/shared/photo-band";
import { PAGE_PHOTOS } from "@/lib/page-photos";
import {
  PhotoFigure,
  ServiceHeroImage,
  resolvePhoto,
  type ResolvedPhoto,
} from "@/components/ui/service-hero-image";
import { LeadershipFigure, ProcessVisual } from "@/components/pages/service-visuals";
import { TrackedLink } from "@/components/ui/tracked-link";
import { LeadForm } from "@/components/forms/lead-form";
import {
  BTN_GHOST_DARK,
  BTN_LIGHT,
  CARD,
  CONTAINER,
  EYEBROW,
  EYEBROW_DARK,
  FaqList,
  GuideCards,
  H2,
  H2_DARK,
  LIFT,
  SECTION,
  SectionHead,
  ServiceHero,
} from "@/components/pages/service-kit";
import { GST_CITY_LINKS } from "@/lib/city-gst";
import {
  GST_AFTER,
  GST_AMENDMENT,
  GST_AUTHORITY,
  GST_CANCELLATION,
  GST_CERTIFICATE,
  GST_COMPULSORY,
  GST_COSTS,
  GST_DEFINITION,
  GST_DOCUMENTS,
  GST_FAQS,
  GST_FEE,
  GST_GUIDES,
  GST_H1,
  GST_LAW,
  GST_META_DESCRIPTION,
  GST_MISTAKES,
  GST_NOT_OUR_REMIT,
  GST_PATH,
  GST_PREMISES_PROOF,
  GST_PROCESS,
  GST_QUICK_ANSWER,
  GST_TAKEAWAYS,
  GST_THRESHOLDS,
  GST_TIMELINE,
  GST_TITLE,
  GST_WE_HANDLE,
  GST_WHO_ITS_FOR,
} from "@/lib/gst";
import type { ImageSlot } from "@/lib/images";
import {
  AUTHORITY_DISCLAIMER,
  SITE,
  TIMELINE_DISCLAIMER,
  telHref,
  whatsappHref,
} from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, graph, gstServiceSchema, type Crumb } from "@/lib/schema";
import { TwoTone } from "@/components/ui/two-tone";

/**
 * GST registration and the GST certificate.
 *
 * Added on the client's instruction of 2026-12-16, which reversed the
 * 2026-09-16 decision recorded in master rule 15 that GST was not a Raulji
 * Group service. The reasoning, the scope the client set and the factual basis
 * for every statement on this page are in lib/gst.ts; CLAUDE.md rules 15 and 17
 * carry the dated note. Read lib/gst.ts before changing anything here.
 *
 * Two search intents share this page on purpose, because they are the same
 * person at two moments: "GST registration" (I need to register) and "GST
 * certificate" (I need the document, or I have been asked for one). Splitting
 * them would put two of our own pages in front of one query. The certificate
 * section answers the second intent directly and early.
 *
 * The page states twice, in its own section and in an FAQ, that we do not file
 * GST returns. That is not hedging: returns are the recurring obligation this
 * registration creates, and a reader who assumes we take care of them has been
 * misled by omission (master rule 8).
 */

const PATH = GST_PATH;

export const metadata = pageMeta({
  title: GST_TITLE,
  description: GST_META_DESCRIPTION,
  path: PATH,
  ogHeadline: "GST Registration Services",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services/" },
  { name: "GST Registration", path: PATH },
];

export default function GstRegistrationPage() {
  const glance: [string, string][] = [
    ["Our professional fee", `${GST_FEE.full}, for a new registration`],
    ["Governed by", GST_LAW],
    ["Granted by", GST_AUTHORITY],
    ["Certificate", "Form GST REG-06, downloaded from the GST portal"],
    ["Covers", "One state per registration. Gujarat carries state code 24"],
  ];
  const trackParams = { service: "GST Registration" };
  const whatsapp = whatsappHref(
    "Hello Raulji Group, I would like help with GST registration for my business.",
  );

  const photo = {
    intro: resolvePhoto("gst-registration", "intro"),
    certificate: resolvePhoto("gst-registration", "certificate"),
    documents: resolvePhoto("gst-registration", "documents"),
    shop: resolvePhoto("gst-registration", "shop"),
  };
  const split = "(min-width: 1024px) 30rem, 100vw";

  /*
   * Every illustrated section shows something now (client instruction of
   * 2026-12-16). The photographs in lib/service-photos.ts do not exist yet, so
   * each slot falls back to one of the group's own drawn panels from
   * lib/images.ts rather than to nothing, which is what left these sections
   * bare. The panels are existing approved brand assets, already used elsewhere
   * on the site: no stock photography and no generated people (master rule 1).
   * When a photograph is dropped into public/photos/services/ it wins
   * automatically and the panel stops being drawn.
   */
  const illustration = (slot: ResolvedPhoto | null, fallback: ImageSlot, aspect?: string) =>
    slot ? (
      <PhotoFigure photo={slot} sizes={split} aspect={aspect} />
    ) : (
      <BrandImage slot={fallback} sizes={split} aspect={aspect ?? "aspect-[4/3]"} />
    );

  return (
    <div className="bg-white text-th-body">
      <JsonLd
        data={graph(
          breadcrumbSchema(crumbs),
          gstServiceSchema({
            name: "GST Registration",
            description: GST_DEFINITION,
            path: PATH,
            price: GST_FEE.amount.replace(/[^\d]/g, ""),
            priceNote: `Raulji Group professional fee for a new GST registration, ${GST_FEE.plusGst}. There is no government fee for the application.`,
          }),
          faqSchema(GST_FAQS),
        )}
      />

      <ServiceHero
        crumbs={crumbs}
        eyebrow="Tax Registration"
        title={GST_H1}
        lead="Registering for GST, changing a registration you already hold, or cancelling one you no longer need. We prepare and file the application, answer any query the officer raises, and hand over the GSTIN and the certificate."
        actions={
          <>
            <TrackedLink
              href="#enquiry"
              event="primary_cta_click"
              params={{ label: "gst_hero", ...trackParams }}
              className={BTN_LIGHT}
            >
              Get Business Guidance
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
            <a href="#process" className={BTN_GHOST_DARK}>
              See the Process
            </a>
          </>
        }
        media={<ServiceHeroImage slug="gst-registration" />}
        footnote={`Professional fee ${GST_FEE.full}.`}
      />

      {/* Quick answer and the facts at a glance. */}
      <section aria-labelledby="what-h" className={SECTION}>
        <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16`}>
          <div className="flex min-w-0 flex-col gap-5">
            <p className={EYEBROW}>
              Quick answer
            </p>
            <h2 id="what-h" className={H2}><TwoTone text="What is GST registration, and what is a GST certificate?" /></h2>
            <p className="text-[1.0625rem] leading-[1.8] text-th-ink">{GST_QUICK_ANSWER}</p>
            <ul className="mt-1 flex flex-col gap-3">
              {GST_TAKEAWAYS.map((item) => (
                <li key={item} className="flex gap-3 leading-[1.7]">
                  <CircleCheck className="mt-1 h-4 w-4 flex-none text-th-link" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex min-w-0 flex-col gap-6">
            {illustration(photo.intro, "consulting")}
            <aside aria-labelledby="glance-h" className={`${CARD} h-fit p-7`}>
              <h3
                id="glance-h"
                className="text-sm font-semibold text-th-ink"
              >
                At a glance
              </h3>
              <dl className="mt-5 divide-y divide-th-line">
                {glance.map(([term, value]) => (
                  <div key={term} className="grid gap-1 py-3.5 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                    <dt className="text-sm text-th-muted">{term}</dt>
                    <dd className="text-[0.9375rem] font-semibold leading-[1.5] text-th-ink">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <div className={`${CONTAINER} pb-16 md:pb-24`}>
        <PhotoBand photos={PAGE_PHOTOS["/services/gst-registration/"] ?? []} />
      </div>

      {/* Who has to register. The threshold question, answered first. */}
      <section aria-labelledby="who-must-h" className={`bg-th-mist ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <SectionHead
            eyebrow="Eligibility"
            id="who-must-h"
            title="Who has to register for GST?"
            lead="Two tests, in this order: has aggregate turnover crossed the threshold that applies to what you supply, and does anything in section 24 require registration regardless of turnover."
          />
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div className="flex min-w-0 flex-col gap-5">
              <h3 className="text-lg font-bold text-th-ink">
                The turnover threshold in Gujarat
              </h3>
              <p className="leading-[1.7]">
                Section 22 of the CGST Act sets ₹20 lakh. Gujarat applies the higher ₹40 lakh limit,
                notified in Notification 10/2019-Central Tax, but only to businesses supplying{" "}
                <strong className="font-semibold text-th-ink">exclusively</strong> goods. A
                trader who also earns commission, rent or job-work income is no longer an exclusive
                supplier of goods, so the ₹20 lakh limit applies to the whole business.
              </p>
              {/* Rule 25: a real table on desktop, scrollable within its own box on mobile. */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[22rem] border-collapse text-left text-[0.9375rem]">
                  <caption className="sr-only">
                    Which GST turnover threshold applies to a business in Gujarat
                  </caption>
                  <thead>
                    <tr className="border-b-2 border-th-deep">
                      <th scope="col" className="py-3 pr-4 font-bold text-th-ink">
                        What the business supplies
                      </th>
                      <th scope="col" className="py-3 font-bold text-th-ink">
                        Threshold for registration
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {GST_THRESHOLDS.map((row) => (
                      <tr key={row.supplies} className="border-b border-th-line">
                        <th scope="row" className="py-3.5 pr-4 font-semibold text-th-ink">
                          {row.supplies}
                        </th>
                        <td className="py-3.5 leading-[1.6]">{row.threshold}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[0.9375rem] leading-[1.7]">
                Aggregate turnover is defined in section 2(6): every taxable supply, exempt supply,
                export and inter-state supply made by everyone sharing one PAN, across India.
                Exempt sales count towards it even though no tax is charged on them.
              </p>
              <Illustration name="truck" className="mt-3" />
            </div>
            <div className="flex min-w-0 flex-col gap-5">
              <h3 className="text-lg font-bold text-th-ink">
                When registration is compulsory whatever your turnover
              </h3>
              <ul className="flex flex-col gap-4">
                {GST_COMPULSORY.map((item) => (
                  <li key={item.title} className={`${CARD} flex flex-col gap-2 p-5`}>
                    <h4 className="font-bold text-th-ink">{item.title}</h4>
                    <p className="text-[0.9375rem] leading-[1.7]">{item.body}</p>
                  </li>
                ))}
              </ul>
              <p className="border-l-2 border-th-accent pl-4 text-[0.9375rem] leading-[1.7]">
                Exemptions from compulsory registration carry conditions, and the conditions change
                by notification. Before treating your business as exempt, have the current position
                checked against what you actually supply.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The certificate itself. The second of the two search intents. */}
      <section aria-labelledby="cert-h" className={SECTION}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <SectionHead
            eyebrow="The certificate"
            id="cert-h"
            title="Your GST certificate: what Form GST REG-06 is and proves"
            lead="If a customer, a bank or a marketplace has asked you for a GST certificate, this is the document they mean."
          />
          <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <div className="flex min-w-0 flex-col gap-5">
              <p className="text-[1.0625rem] leading-[1.8] text-th-ink">
                {GST_CERTIFICATE.what}
              </p>
              <p className="leading-[1.7]">{GST_CERTIFICATE.display}</p>
              <div className="mt-1">{illustration(photo.certificate, "office")}</div>
            </div>
            <div className="flex min-w-0 flex-col gap-6">
              <div className={`${CARD} flex flex-col gap-3 border-t-4 border-t-th-accent p-6`}>
                <h3 className="text-lg font-bold text-th-ink">What it establishes</h3>
                <ul className="flex flex-col gap-2.5">
                  {GST_CERTIFICATE.proves.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.9375rem] leading-[1.7]">
                      <CircleCheck
                        className="mt-1 h-4 w-4 flex-none text-th-link"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`${CARD} flex flex-col gap-3 border-t-4 border-t-th-muted p-6`}>
                <h3 className="text-lg font-bold text-th-ink">What it does not</h3>
                <ul className="flex flex-col gap-2.5">
                  {GST_CERTIFICATE.doesNotProve.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.9375rem] leading-[1.7]">
                      <MinusCircle
                        className="mt-1 h-4 w-4 flex-none text-th-muted"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-1 text-[0.9375rem] leading-[1.7]">
                  If what you actually need is a registered business rather than a tax number, start
                  with{" "}
                  <Link
                    href="/services/business-registration/"
                    className="font-semibold text-th-link hover:underline"
                  >
                    choosing a business structure
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who comes to us for this. */}
      <section aria-labelledby="situations-h" className={`bg-th-mist ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <SectionHead
            eyebrow="Who it is for"
            id="situations-h"
            title="Six situations that bring businesses to us for GST"
            lead="Each one needs a different answer. The first job is working out which of them you are in, because one of them does not need a registration at all."
          />
          <ol className="grid gap-px overflow-hidden rounded-[1.125rem] border border-th-line bg-th-line md:grid-cols-2 lg:grid-cols-3">
            {GST_WHO_ITS_FOR.map((item, i) => (
              <li key={item.title} className="flex flex-col gap-3 bg-white p-7">
                <span aria-hidden="true" className="text-sm font-bold text-th-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-bold leading-[1.35] text-th-ink">{item.title}</h3>
                <p className="flex-1 text-[0.9375rem] leading-[1.7]">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Documents. */}
      <section aria-labelledby="docs-h" className={SECTION}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <SectionHead
            eyebrow="Documents"
            id="docs-h"
            title="What the GST application asks you for"
            lead="The portal shows only the documents relevant to the constitution and premises you select. Scan clearly and compress before you start: each upload has a size limit."
          />
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <ul className="flex flex-col border-t border-th-line">
              {GST_DOCUMENTS.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-b border-th-line py-4 text-[0.9375rem] leading-[1.7]"
                >
                  <CircleCheck className="mt-1 h-4 w-4 flex-none text-th-link" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex min-w-0 flex-col gap-5">
              <h3 className="text-lg font-bold text-th-ink">
                Proof of the principal place of business
              </h3>
              <p className="text-[0.9375rem] leading-[1.7]">
                This is where most applications are queried, so it is worth getting right the first
                time. What the portal accepts depends on how the premises are held.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[22rem] border-collapse text-left text-[0.9375rem]">
                  <caption className="sr-only">
                    Proof of the principal place of business, as the GST portal lists it
                  </caption>
                  <thead>
                    <tr className="border-b-2 border-th-deep">
                      <th scope="col" className="py-3 pr-4 font-bold text-th-ink">
                        How the premises are held
                      </th>
                      <th scope="col" className="py-3 font-bold text-th-ink">
                        What to upload
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {GST_PREMISES_PROOF.map((row) => (
                      <tr key={row.held} className="border-b border-th-line">
                        <th scope="row" className="py-3.5 pr-4 font-semibold text-th-ink">
                          {row.held}
                        </th>
                        <td className="py-3.5 leading-[1.6]">{row.upload}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-1">{illustration(photo.documents, "documents")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Process. */}
      <section
        id="process"
        aria-labelledby="process-h"
        className={`scroll-mt-24 bg-th-deeper text-white ${SECTION}`}
      >
        <div className={`${CONTAINER} flex flex-col gap-12`}>
          <SectionHead
            dark
            eyebrow="The process"
            id="process-h"
            title="How a GST registration is filed, step by step"
            lead="Seven stages. The first one is the one most providers skip, and it is the only one that can save you a registration you did not need."
          />
          <ProcessVisual steps={GST_PROCESS} />
          <div className="grid gap-6 rounded-[1.125rem] border border-white/[0.12] p-7 md:grid-cols-2 md:gap-10">
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-th-glow-text">
                Our part of the timeline
              </h3>
              <p className="leading-[1.7] text-th-on">{GST_TIMELINE.ours}</p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-th-glow-text">
                The department&rsquo;s part
              </h3>
              <p className="leading-[1.7] text-th-on">{GST_TIMELINE.authority}</p>
            </div>
            <p className="text-[0.8125rem] leading-[1.6] text-th-on3 md:col-span-2">
              {TIMELINE_DISCLAIMER}
            </p>
          </div>
        </div>
      </section>

      {/* Scope: what we do, and what we do not. */}
      <section aria-labelledby="scope-h" className={SECTION}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <SectionHead
            eyebrow="Scope"
            id="scope-h"
            title="What Raulji Group handles on a GST registration"
            lead="And, just as usefully, what it does not. Knowing where we stop is more use to you than a list of everything we could claim."
          />
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <ul className="flex flex-col border-t border-th-line">
              {GST_WE_HANDLE.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-b border-th-line py-4 text-[0.9375rem] leading-[1.7]"
                >
                  <CircleCheck className="mt-1 h-4 w-4 flex-none text-th-link" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex min-w-0 flex-col gap-5">
              <h3 className="text-lg font-bold text-th-ink">Outside our remit</h3>
              <ul className="flex flex-col border-t border-th-line">
                {GST_NOT_OUR_REMIT.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b border-th-line py-4 text-[0.9375rem] leading-[1.7]"
                  >
                    <MinusCircle
                      className="mt-1 h-4 w-4 flex-none text-th-muted"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Cost. */}
      <section aria-labelledby="cost-h" className={`bg-th-mist ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <SectionHead
            eyebrow="Cost"
            id="cost-h"
            title="What GST registration costs, and who charges what"
            lead="One figure for a new registration, and the table sets out every component of the cost and who sets each one, so nothing on this page can be read as a charge we do not make."
          />
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <div className={`${CARD} flex h-fit flex-col gap-3 border-t-4 border-t-th-accent p-7`}>
              <p className="text-sm font-semibold text-th-muted">
                New GST registration
              </p>
              <p className="text-[2.25rem] font-bold leading-none text-th-ink">
                {GST_FEE.amount}
              </p>
              <p className="text-[0.9375rem] leading-[1.6]">
                Raulji Group professional fee, {GST_FEE.plusGst}, for a new registration.
              </p>
              <TrackedLink
                href="#enquiry"
                event="primary_cta_click"
                params={{ label: "gst_price", ...trackParams }}
                className="mt-2 text-sm font-bold text-th-link hover:underline"
              >
                Start your registration <span aria-hidden="true">→</span>
              </TrackedLink>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[30rem] border-collapse text-left text-[0.9375rem]">
                <caption className="sr-only">
                  Every component of the cost of a GST registration, and who sets it
                </caption>
                <thead>
                  <tr className="border-b-2 border-th-deep">
                    <th scope="col" className="py-3 pr-4 font-bold text-th-ink">
                      Item
                    </th>
                    <th scope="col" className="py-3 pr-4 font-bold text-th-ink">
                      Set by
                    </th>
                    <th scope="col" className="py-3 font-bold text-th-ink">
                      Detail
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {GST_COSTS.map((row) => (
                    <tr key={row.item} className="border-b border-th-line">
                      <th scope="row" className="py-3.5 pr-4 font-semibold text-th-ink">
                        {row.item}
                      </th>
                      <td className="py-3.5 pr-4 leading-[1.6]">{row.setBy}</td>
                      <td className="py-3.5 leading-[1.6]">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Amendment and cancellation. */}
      <section aria-labelledby="change-h" className={SECTION}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <SectionHead
            eyebrow="Existing registrations"
            id="change-h"
            title="Changing or cancelling a GST registration you already hold"
            lead="Both are applications in their own right, and both have deadlines that run from the event rather than from when you get round to them."
          />
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="flex min-w-0 flex-col gap-5">
              <h3 className="text-xl font-bold text-th-ink">Amendment</h3>
              <p className="leading-[1.7]">{GST_AMENDMENT.lead}</p>
              <div className={`${CARD} flex flex-col gap-3 p-6`}>
                <h4 className="font-bold text-th-ink">{GST_AMENDMENT.core.heading}</h4>
                <ul className="flex flex-col gap-2 text-[0.9375rem] leading-[1.7]">
                  {GST_AMENDMENT.core.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-1 w-3 flex-none bg-th-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-[0.875rem] leading-[1.65] text-th-body">
                  {GST_AMENDMENT.core.note}
                </p>
              </div>
              <div className={`${CARD} flex flex-col gap-3 p-6`}>
                <h4 className="font-bold text-th-ink">{GST_AMENDMENT.nonCore.heading}</h4>
                <ul className="flex flex-col gap-2 text-[0.9375rem] leading-[1.7]">
                  {GST_AMENDMENT.nonCore.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-1 w-3 flex-none bg-th-on3" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-[0.875rem] leading-[1.65] text-th-body">
                  {GST_AMENDMENT.nonCore.note}
                </p>
              </div>
              <p className="border-l-2 border-th-accent pl-4 text-[0.9375rem] leading-[1.7]">
                {GST_AMENDMENT.newState}
              </p>
            </div>
            <div className="flex min-w-0 flex-col gap-5">
              <h3 className="text-xl font-bold text-th-ink">Cancellation</h3>
              <p className="leading-[1.7]">{GST_CANCELLATION.lead}</p>
              <ul className="flex flex-col border-t border-th-line">
                {GST_CANCELLATION.points.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b border-th-line py-4 text-[0.9375rem] leading-[1.7]"
                  >
                    <CircleCheck
                      className="mt-1 h-4 w-4 flex-none text-th-link"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-1">{illustration(photo.shop, "meeting")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mistakes, and what starts on registration. */}
      <section aria-labelledby="mistakes-h" className={`bg-th-mist ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <SectionHead
            eyebrow="Common mistakes"
            id="mistakes-h"
            title="What delays or sinks a GST application"
            lead="None of these is unusual. All of them are avoidable before filing, and expensive to fix afterwards."
          />
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {GST_MISTAKES.map((item) => (
              <li key={item.title} className={`${CARD} flex flex-col gap-2.5 p-6`}>
                <h3 className="text-lg font-bold leading-[1.35] text-th-ink">{item.title}</h3>
                <p className="text-[0.9375rem] leading-[1.7]">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="after-h" className={SECTION}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <SectionHead
            eyebrow="After registration"
            id="after-h"
            title="What begins on the date your GSTIN is granted"
            lead="Registration is the start of an obligation, not the end of a task. These apply from the date on the certificate, whether or not you have started trading."
          />
          {/* The filing-dates panel, which is what this section is about. */}
          <BrandImage
            slot="compliance"
            sizes="(min-width: 1280px) 1176px, 100vw"
            aspect="aspect-[16/9] md:aspect-[21/9]"
          />
          <ol className="grid gap-px overflow-hidden rounded-[1.125rem] border border-th-line bg-th-line md:grid-cols-2 lg:grid-cols-4">
            {GST_AFTER.map((item, i) => (
              <li key={item.title} className="flex flex-col gap-3 bg-white p-7">
                <span aria-hidden="true" className="text-sm font-bold text-th-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-bold leading-[1.35] text-th-ink">{item.title}</h3>
                <p className="flex-1 text-[0.9375rem] leading-[1.7]">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQs. */}
      <section aria-labelledby="faq-h" className={`bg-th-mist ${SECTION}`}>
        <div className={`${CONTAINER} grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16`}>
          <div className="flex min-w-0 flex-col gap-4">
            <p className={EYEBROW}>
              FAQs
            </p>
            <h2 id="faq-h" className={H2}><TwoTone text="GST registration questions, answered" /></h2>
            <p className="leading-[1.7]">
              The thresholds, the certificate, the cost and the obligations that follow. If your
              question is about a specific supply or rate, that is a question for a GST practitioner
              and we will say so.
            </p>
          </div>
          <FaqList faqs={GST_FAQS} />
        </div>
      </section>

      {/* Where GST registration sits next to everything else (master rule 19). */}
      <section aria-labelledby="rel-h" className={SECTION}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <SectionHead
            eyebrow="Related"
            id="rel-h"
            title="GST registration alongside the rest of setting up"
            lead="A GSTIN is one registration among several. These are the ones it most often sits next to."
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                href: "/services/proprietorship-registration/",
                title: "Proprietorship registration",
                body: "A proprietorship has no certificate of its own. Udyam, GST where it applies and a shops and establishment registration are what establish it.",
              },
              {
                href: "/services/business-registration/",
                title: "Business registration",
                body: "Choosing between a Private Limited Company, an LLP, a partnership firm and a proprietorship, before the tax registration follows.",
              },
              {
                href: "/services/business-consulting/",
                title: "Business consulting",
                body: "Whether to register at all, voluntarily or otherwise, and what the obligations will cost you once you do.",
              },
              {
                href: "/gujarat/",
                title: "Business support across Gujarat",
                body: "What is national, what is specific to this state, and city pages for the main markets.",
              },
            ].map((item) => (
              <li key={item.href} className="flex">
                <TrackedLink
                  href={item.href}
                  event="service_card_click"
                  params={{ label: "gst_related" }}
                  className={`flex flex-1 flex-col gap-2.5 p-6 ${CARD} ${LIFT}`}
                >
                  <span className="text-lg font-bold leading-[1.3] text-th-ink">
                    {item.title}
                  </span>
                  <span className="flex-1 text-sm leading-[1.6]">{item.body}</span>
                  <span className="mt-2 text-sm font-bold text-th-link">
                    Explore Service <span aria-hidden="true">→</span>
                  </span>
                </TrackedLink>
              </li>
            ))}
          </ul>
          {GST_CITY_LINKS.length ? (
            <div className="flex flex-col gap-4 border-t border-th-line pt-8">
              <h3 className="text-lg font-bold text-th-ink">GST registration in your city</h3>
              <p className="max-w-[48rem] leading-[1.7]">
                Written for each city: the local supply patterns that decide which threshold applies,
                and what to expect at the GST Suvidha Kendra for biometric authentication.
              </p>
              <ul className="flex flex-wrap gap-2.5">
                {GST_CITY_LINKS.map((city) => (
                  <li key={city.path}>
                    <TrackedLink
                      href={city.path}
                      event="city_page_click"
                      params={{ label: "gst_service", city: city.name }}
                      className="inline-flex btn-pill border border-th-line2 px-4 py-2 text-[0.9375rem] font-semibold text-th-ink transition-colors hover:border-th-deep hover:bg-th-tint hover:text-th-link"
                    >
                      GST registration in {city.name}
                    </TrackedLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {/* Guides. */}
      <section aria-labelledby="gd-h" className={`bg-th-mist ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <SectionHead
            eyebrow="Related guides"
            id="gd-h"
            title="Read before you apply"
            lead="The long-form version of the thresholds and the process, and the two registrations GST is most often confused with."
          />
          <GuideCards slugs={GST_GUIDES} />
        </div>
      </section>

      {/* Enquiry. */}
      <section
        id="enquiry"
        aria-labelledby="enq-h"
        className={`scroll-mt-24 bg-th-deeper text-white ${SECTION}`}
      >
        <div className={`${CONTAINER} grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16`}>
          <div className="flex min-w-0 flex-col gap-5">
            <p className={EYEBROW_DARK}>
              Talk to our team
            </p>
            <h2 id="enq-h" className={H2_DARK}><TwoTone text="Tell us what you supply, and to whom" dark /></h2>
            <p className="text-lg leading-[1.7] text-th-on">
              That is usually enough for us to say whether GST registration applies to you, which
              threshold you are tested against, and what the application will need. If you already
              hold a registration and need it changed or cancelled, say which.
            </p>
            <p className="text-[0.9375rem] leading-[1.7] text-th-on">
              Call{" "}
              <TrackedLink
                href={telHref}
                event="phone_click"
                params={{ label: "gst_enquiry", ...trackParams }}
                className="font-semibold text-white hover:underline"
              >
                {SITE.phone.display}
              </TrackedLink>{" "}
              if it is urgent, which it often is when a first inter-state order has already been
              placed, or{" "}
              <TrackedLink
                href={whatsapp}
                external
                event="whatsapp_click"
                params={{ label: "gst_enquiry", ...trackParams }}
                className="font-semibold text-white hover:underline"
              >
                message us on WhatsApp
              </TrackedLink>
              .
            </p>
            <LeadershipFigure className="mt-2" />
            <p className="rounded-xl border border-white/[0.12] px-4 py-3.5 text-[0.8125rem] leading-[1.6] text-th-on3">
              {AUTHORITY_DISCLAIMER}
            </p>
          </div>
          <div className="text-th-body">
            <LeadForm
              defaultRegistrationType="GST Registration"
              heading="Get business guidance"
              lead="Tell us what the business supplies and where its customers are. We will come back to you on the details you provide."
              className="rounded-[1.125rem] border-0"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
