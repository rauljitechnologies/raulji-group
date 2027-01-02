import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { CouponCode } from "@/components/shared/coupon-code";
import { Until } from "@/components/shared/until";
import { TrackedLink } from "@/components/ui/tracked-link";
import { LLP_OFFER } from "@/lib/offers";
import { whatsappHref } from "@/lib/site";

/** The LLP offer, on the homepage's first screen. Nothing when there is no offer. */
export function LlpOfferCard() {
  const offer = LLP_OFFER;
  if (!offer) return null;
  return (
    <Until ends={offer.ends}>
    <section
      id="llp-offer"
      aria-labelledby="llp-offer-h"
      className="w-full overflow-hidden rounded-[1.5rem] bg-white text-th-body shadow-[0_40px_80px_-36px_rgb(var(--th-darkest)/0.9)] lg:ml-auto lg:max-w-[27rem]"
    >
      <p className="flex items-center justify-between gap-3 bg-th-accent px-6 py-3 text-base font-semibold text-th-ink sm:px-8">
        {offer.tag}
        <span>Until {offer.endsLabel}</span>
      </p>
      <div className="flex flex-col gap-4 p-6 sm:px-8 sm:py-7">
        <h2 id="llp-offer-h" className="text-balance text-2xl font-semibold leading-[1.2] tracking-[-0.03em] text-th-ink">
          {offer.title}
        </h2>
        <p className="flex items-end gap-4 border-y border-th-line py-4">
          <span className="text-[4.25rem] font-semibold leading-[0.8] tracking-[-0.06em] text-th-link">{offer.now}</span>
          <span className="text-xl leading-snug text-th-muted">
            <span className="sr-only">instead of </span>
            <s>{offer.was}</s>
            <span className="block text-sm">our professional fee</span>
          </span>
        </p>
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
        <TrackedLink
          href={whatsappHref(offer.message)}
          external
          event="whatsapp_click"
          params={{ label: "home_hero_llp_offer" }}
          className="btn-pill inline-flex min-h-[3.5rem] items-center justify-center gap-2.5 bg-th-deep px-7 text-base font-semibold text-white transition-colors hover:bg-th-deeper"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Claim on WhatsApp
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </TrackedLink>
        <TrackedLink
          href="/offers/"
          event="service_card_click"
          params={{ label: "home_hero_all_offers" }}
          className="self-center text-[0.9375rem] font-semibold text-th-link underline underline-offset-4"
        >
          Terms and all offers
        </TrackedLink>
      </div>
    </section>
    </Until>
  );
}
