import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, MessageCircle } from "lucide-react";
import { BTN_GHOST_DARK, BTN_LIGHT, CONTAINER, H2, H2_DARK, SECTION, ServiceHero } from "@/components/pages/service-kit";
import { CouponCode } from "@/components/shared/coupon-code";
import { PastOffers } from "@/components/shared/past-offers";
import { Until } from "@/components/shared/until";
import { JsonLd } from "@/components/ui/json-ld";
import { TrackedLink } from "@/components/ui/tracked-link";
import { OFFERS, isOver } from "@/lib/offers";
import { breadcrumbSchema, graph, type Crumb } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { SITE, telHref, whatsappHref } from "@/lib/site";
import heroPhoto from "@/public/photos/registration/enquiry.webp";

export const metadata = pageMeta({
  title: "Current Offers on Business Registration | Raulji Group",
  description:
    "Current Raulji Group offers on LLP registration and business consultation, with coupon codes, end dates and terms. Past offers are listed too.",
  path: "/offers/",
  ogHeadline: "Current offers",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Offers", path: "/offers/" },
];

const STEPS = [
  { title: "Pick your offer", body: "Check its last date and terms, then copy the code if it has one." },
  { title: "Send us the code", body: "On WhatsApp, or read it out when you call." },
  { title: "See the amount in writing", body: "We confirm exactly what you pay before anything is filed." },
];

export default function OffersPage() {
  return (
    <div className="bg-white text-th-body">
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
      <ServiceHero
        crumbs={crumbs}
        eyebrow="Current offers"
        title={
          <>
            Start your business <span className="text-th-glow-text">for less.</span>
          </>
        }
        lead="Every Raulji Group offer in one place, with its coupon code, its last date and its full terms."
        actions={
          <>
            <a href="#current" className={BTN_LIGHT}>
              See current offers
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <TrackedLink href={telHref} event="phone_click" params={{ label: "offers_hero" }} className={BTN_GHOST_DARK}>
              Call {SITE.phone.display}
            </TrackedLink>
          </>
        }
        photo={{ src: heroPhoto, alt: "Two people shaking hands across a desk" }}
      />

      <section id="current" aria-labelledby="current-h" className={`scroll-mt-24 ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-8`}>
          <div className="flex max-w-[44rem] flex-col gap-3.5">
            <h2 id="current-h" className={H2}>
              Offers you can <span className="text-th-link">claim today</span>
            </h2>
            <p className="text-base/[1.7]">Copy the code, or press the WhatsApp button and it is filled in for you.</p>
          </div>
          {OFFERS.filter((offer) => !isOver(offer)).map((offer) => (
            <Until key={offer.slug} ends={offer.ends}>
              <article
                id={offer.slug}
                className="grid scroll-mt-32 overflow-hidden rounded-[1.5rem] border border-th-line lg:grid-cols-[1fr_1.35fr]"
              >
                <div className="relative min-h-[15rem] bg-th-mid2 sm:min-h-[20rem]">
                  <Image
                    src={`/photos/${offer.image}`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 34rem, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col items-start gap-5 p-6 sm:p-10">
                  <p className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-th-deep px-4 py-2 text-sm font-semibold text-white">{offer.tag}</span>
                    {offer.endsLabel ? (
                      <span className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-th-ink">
                        <CalendarDays className="h-5 w-5 text-th-link" aria-hidden="true" />
                        Until {offer.endsLabel}
                      </span>
                    ) : null}
                  </p>
                  <h3 className="text-balance text-[1.75rem] font-medium leading-[1.15] tracking-[-0.035em] text-th-ink sm:text-[2.25rem]">
                    {offer.title}
                  </h3>
                  <p className="flex items-end gap-4">
                    <span className="text-[3.5rem] font-semibold leading-[0.9] tracking-[-0.05em] text-th-link">{offer.now}</span>
                    {offer.was ? (
                      <span className="text-lg leading-snug text-th-muted">
                        <span className="sr-only">instead of </span>
                        <s>{offer.was}</s>
                        <span className="block text-sm">{offer.unit}</span>
                      </span>
                    ) : null}
                  </p>
                  <p className="text-base/[1.7]">{offer.body}</p>
                  <ul className="flex flex-col gap-2.5">
                    {offer.points.map((point) => (
                      <li key={point} className="flex gap-3 text-base/[1.45] font-medium text-th-ink">
                        <span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-th-deep text-white">
                          <Check className="h-3 w-3" strokeWidth={3.5} />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  {offer.code ? <CouponCode code={offer.code} /> : null}
                  <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                    <TrackedLink
                      href={whatsappHref(offer.message)}
                      external
                      event="whatsapp_click"
                      params={{ label: `offers_${offer.slug}` }}
                      className="btn-pill inline-flex min-h-[3.5rem] items-center justify-center gap-2.5 bg-th-deep px-7 text-base font-semibold text-white transition-colors hover:bg-th-deeper"
                    >
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      Claim on WhatsApp
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </TrackedLink>
                    <Link href={offer.href} className="text-base font-semibold text-th-link underline underline-offset-4">
                      About the service
                    </Link>
                  </div>
                  <p className="border-t border-th-line pt-4 text-sm/[1.65] text-th-muted">
                    <strong className="text-th-ink">Terms:</strong> {offer.terms}
                  </p>
                </div>
              </article>
            </Until>
          ))}
        </div>
      </section>

      <section aria-labelledby="use-h" className={`bg-th-deep text-white ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <h2 id="use-h" className={H2_DARK}>
            Claim your offer <span className="text-th-glow-text">in three steps</span>
          </h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex flex-col gap-3 rounded-[1.25rem] bg-white/10 p-7">
                <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-lg font-semibold text-th-link">
                  {i + 1}
                </span>
                <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                <p className="text-base/[1.65] text-th-on2">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="text-[0.9375rem]/[1.65] text-th-on">
            One offer per registration. Our{" "}
            <Link href="/refund-policy/" className="font-semibold text-white underline underline-offset-4">
              Refund Policy
            </Link>{" "}
            applies to what you pay.
          </p>
        </div>
      </section>

      <PastOffers
        offers={OFFERS.map(({ slug, title, now, was, unit, ends, endsLabel }) => ({ slug, title, now, was, unit, ends, endsLabel }))}
      />
    </div>
  );
}
