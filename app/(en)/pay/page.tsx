import { notFound } from "next/navigation";
import { PayForm } from "@/components/forms/pay-form";
import { CONTAINER, H2 } from "@/components/pages/service-kit";
import { paymentConfig } from "@/lib/payments/cashfree";
import { pageMeta } from "@/lib/seo";
import { SITE, telHref } from "@/lib/site";

/** Read per request, so adding the keys turns the page on without a code change. */
export const dynamic = "force-dynamic";

/** For clients who have a quote, not for search. Linked from nowhere. */
export const metadata = pageMeta({
  title: "Pay Raulji Group",
  description: "Pay an amount Raulji Group has already quoted to you in writing, by UPI, card or net banking.",
  path: "/pay/",
  noindex: true,
});

const BEFORE = [
  "Pay only an amount we have already confirmed to you in writing.",
  "Our professional fee and government fees are shown separately in that quote.",
  "We never ask for an OTP, a UPI PIN or a card number by phone or WhatsApp.",
];

export default function PayPage() {
  const config = paymentConfig();
  if (!config) notFound();
  return (
    <div className="bg-th-mist pb-16 pt-[8.5rem] text-th-body md:pb-24 md:pt-40">
      <div className={`${CONTAINER} grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16`}>
        <div className="flex flex-col gap-5">
          <h1 className={H2}>Pay Raulji Group</h1>
          <p className="text-lg/[1.7]">By UPI, card or net banking, for work we have quoted to you.</p>
          <ul className="flex flex-col gap-3 border-t border-th-line2 pt-5">
            {BEFORE.map((item) => (
              <li key={item} className="text-base/[1.65]">
                {item}
              </li>
            ))}
          </ul>
          <p className="text-base">
            Not sure about the amount?{" "}
            <a href={telHref} className="font-semibold text-th-link underline underline-offset-4">
              Call {SITE.phone.display}
            </a>
          </p>
        </div>
        <PayForm testMode={config.mode !== "production"} />
      </div>
    </div>
  );
}
