"use client";

import { whatsappHref } from "@/lib/site";
import { track } from "@/lib/analytics";

/**
 * Floating WhatsApp button, bottom right, on every page and every screen size
 * (client instruction, 2026-12-19). Rendered once, in the root layout.
 *
 * Below lg it sits above the fixed mobile action bar (3.5rem plus the safe
 * area), so it never covers the bar's buttons. The consent banner (z-60)
 * still sits above it while it is open.
 *
 * WhatsApp green is used rather than a brand colour because the green circle
 * is what visitors recognise as WhatsApp; the rest of the site stays in the
 * brand palette.
 */
const MESSAGE =
  "Hi Raulji Group, mujhe naya business register karwana hai. Please free consultation share karein.";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappHref(MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        track("whatsapp_click", { label: "floating_button" });
        track("click_external_link", { label: "floating_button", link_domain: "wa.me" });
      }}
      aria-label="Chat with Raulji Group on WhatsApp"
      className="fixed right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-10px_rgba(12,26,45,0.55)] transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#122640] bottom-[calc(3.5rem+env(safe-area-inset-bottom)+1rem)] lg:bottom-6 lg:right-6"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M16.004 3C8.832 3 3 8.83 3 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.95 12.95 0 0 0 16.004 29C23.17 29 29 23.17 29 16S23.17 3 16.004 3Zm0 23.62c-1.95 0-3.86-.52-5.53-1.52l-.4-.24-3.96 1.04 1.06-3.86-.26-.4A10.57 10.57 0 0 1 5.38 16c0-5.86 4.77-10.62 10.63-10.62 5.85 0 10.61 4.76 10.61 10.62 0 5.86-4.76 10.62-10.62 10.62Zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.3-.1-.51-.16-.72.16-.21.32-.83 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.08 1.3 3.3.16.2 2.25 3.43 5.44 4.81.76.33 1.35.52 1.81.67.76.24 1.46.2 2.01.12.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z" />
      </svg>
    </a>
  );
}
