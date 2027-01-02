import Image from "next/image";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { TrackedLink } from "@/components/ui/tracked-link";
import { GST_FEE } from "@/lib/gst";
import { LLP_OFFER } from "@/lib/offers";
import { PROFESSIONAL_FEE } from "@/lib/services";
import { whatsappHref } from "@/lib/site";
import photo from "@/public/photos/services/business-consulting-strategy-discussion.webp";

/**
 * What the group offers, directly under the homepage hero (client request,
 * 2027-01-02).
 *
 * Only what is real. The LLP offer has its own card in the hero. The free 15-minute structure consultation was confirmed by
 * the client on 2026-12-19, and the three prices are the published professional
 * fees, read from where the service pages read them. No deadline is shown
 * because none was given (master rules 12 and 13). Add one here only when the
 * client has confirmed its terms and its end date.
 */
const STARTING_FEES = [
  {
    name: LLP_OFFER ? "LLP, after your first" : "LLP",
    fee: PROFESSIONAL_FEE.llp,
    href: "/services/llp-registration/",
  },
  { name: "Private Limited", fee: PROFESSIONAL_FEE.pvt, href: "/services/pvt-registration/" },
  { name: "GST Registration", fee: GST_FEE.amount, note: GST_FEE.plusGst, href: "/services/gst-registration/" },
];

const COVERS = ["Which of the four structures fits", "The documents you will need", "What it costs and how long it takes"];

export function HomeOffer() {
  return (
    <section id="offer" aria-label="Offers" className="bg-white pt-12 md:pt-16">
      <div className="mx-auto max-w-[1328px] px-5 sm:px-8">
        <div className="grid overflow-hidden rounded-[1.5rem] border border-th-tint2 bg-th-tint lg:grid-cols-[1.25fr_1fr]">
          <div className="flex flex-col items-start gap-5 p-6 sm:p-10 lg:p-12">
            <p className="rounded-full bg-th-deep px-4 py-2 text-sm font-semibold text-white">Free, no obligation</p>
            <h2 className="text-balance text-[1.75rem] font-medium leading-[1.12] tracking-[-0.035em] text-th-ink sm:text-[2.25rem]">
              Free 15-minute structure consultation
            </h2>
            <p className="max-w-[34rem] text-base/[1.7]">
              Tell us what you are building. Before you pay for anything, we will talk through:
            </p>
            <ul className="flex flex-col gap-2.5">
              {COVERS.map((item) => (
                <li key={item} className="flex items-center gap-3 text-base font-medium text-th-ink">
                  <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-th-deep text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <TrackedLink
              href={whatsappHref("Hi Raulji Group, I would like to book the free 15-minute structure consultation.")}
              external
              event="whatsapp_click"
              params={{ label: "home_offer" }}
              className="btn-pill mt-1 inline-flex min-h-[3.5rem] items-center justify-center gap-2.5 bg-th-deep px-7 text-base font-semibold text-white transition-colors hover:bg-th-deeper"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Book on WhatsApp
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
          </div>
          <div className="relative order-first min-h-[15rem] sm:min-h-[20rem] lg:order-none">
            <Image
              src={photo}
              alt="Two people talking over a laptop at a table"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 38rem, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <ul className="mt-3 grid gap-3 sm:grid-cols-3 sm:gap-4">
          {STARTING_FEES.map(({ name, fee, note, href }) => (
            <li key={name}>
              <TrackedLink
                href={href}
                event="service_card_click"
                params={{ label: "home_offer_fee" }}
                className="group flex h-full items-center justify-between gap-4 rounded-[1.25rem] bg-th-deep px-6 py-5 text-white transition-colors hover:bg-th-deeper"
              >
                <span>
                  <span className="block text-[0.9375rem] text-th-on">{name}</span>
                  <span className="mt-0.5 block text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">
                    {fee}
                    <span className="text-base font-medium tracking-normal text-th-on">{note ? ` ${note}*` : "*"}</span>
                  </span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </TrackedLink>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[0.8125rem] leading-relaxed text-th-muted">
          *Raulji Group&apos;s professional fee, starting price. Any government fee and stamp duty are
          separate, and the exact quote is shared before filing begins.
        </p>
      </div>
    </section>
  );
}
