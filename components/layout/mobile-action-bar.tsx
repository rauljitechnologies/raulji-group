"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { SITE, telHref, whatsappHref } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { findCityBySlug } from "@/lib/city-index";
import { track } from "@/lib/analytics";
import type { Chrome } from "@/lib/i18n/chrome";

/**
 * Fixed mobile action bar (spec section 25). Rendered once, in the root layout.
 * Pages carry `.mobile-bar-gutter` so it never covers content.
 */
export function MobileActionBar({ chrome }: { chrome: Chrome }) {
  const pathname = usePathname() ?? "/";
  const segments = pathname.split("/").filter(Boolean);

  const service = SERVICES.find((s) => pathname.startsWith(s.path.replace(/\/$/, "")));
  const city = findCityBySlug(segments[0]);

  const context = service
    ? `${service.name}`
    : city
      ? `business registration in ${city.name}`
      : null;

  const wa = whatsappHref(
    context
      ? `Hello Raulji Group, I would like to know more about ${context}.`
      : chrome.bar.message,
  );

  const params = { registration_type: service?.shortName, city: city?.name, label: "mobile_bar" };

  return (
    /*
     * Opaque for the same reason as the header (components/layout/header.tsx):
     * a translucent blurred layer fixed across the full width has to be
     * re-filtered on every scroll frame, and this one is mobile-only, which is
     * where that cost is felt. The border already marks the boundary.
     */
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="grid grid-cols-3">
        <a
          href={telHref}
          onClick={() => track("phone_click", params)}
          className="flex min-h-[3.5rem] flex-col items-center justify-center gap-0.5 border-r border-border text-xs font-semibold text-secondary"
        >
          <Phone className="h-4 w-4 text-primary-ink" aria-hidden="true" />
          {chrome.bar.call}
          <span className="sr-only">Raulji Group {SITE.phone.display}</span>
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_click", params)}
          className="flex min-h-[3.5rem] flex-col items-center justify-center gap-0.5 border-r border-border text-xs font-semibold text-secondary"
        >
          <MessageCircle className="h-4 w-4 text-primary-ink" aria-hidden="true" />
          WhatsApp
        </a>
        <Link
          href={chrome.contactHref}
          onClick={() => track("primary_cta_click", params)}
          className="flex min-h-[3.5rem] flex-col items-center justify-center gap-0.5 bg-secondary text-xs font-semibold text-secondary-foreground"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          {chrome.bar.start}
        </Link>
      </div>
    </div>
  );
}
