"use client";

import { useEffect, useState } from "react";
import { isOver, type Offer } from "@/lib/offers";

/** Offers that have run, and nothing until one has. */
export function PastOffers({ offers }: { offers: Pick<Offer, "slug" | "title" | "now" | "was" | "unit" | "ends" | "endsLabel">[] }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => setNow(Date.now()), []);
  const past = now === null ? [] : offers.filter((offer) => isOver(offer, now));
  if (!past.length) return null;

  return (
    <section aria-labelledby="past-h" className="bg-th-mist py-16 md:py-24">
      <div className="mx-auto max-w-[1328px] px-5 sm:px-8">
        <h2 id="past-h" className="text-[1.875rem] font-medium tracking-[-0.04em] text-th-ink sm:text-4xl">
          Past offers
        </h2>
        <p className="mt-3 text-base/[1.7]">These have ended and can no longer be claimed.</p>
        <ul className="mt-8 flex flex-col divide-y divide-th-line2 border-y border-th-line2">
          {past.map((offer) => (
            <li key={offer.slug} className="grid gap-2 py-6 sm:grid-cols-[1fr_auto_auto] sm:items-center sm:gap-10">
              <h3 className="text-lg font-semibold text-th-ink">{offer.title}</h3>
              <p className="text-base">
                {offer.now}
                {offer.was ? <> (normally {offer.was})</> : null}
              </p>
              <p className="text-[0.9375rem] text-th-muted">Ended {offer.endsLabel}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
