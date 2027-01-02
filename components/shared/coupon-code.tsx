"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** A code to quote, and a button that copies it. */
export function CouponCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // No clipboard access: the code is on the page to be read.
    }
  }

  return (
    <div className="flex w-full items-center justify-between gap-3 rounded-xl border-2 border-dashed border-th-accent bg-th-tint py-2 pl-5 pr-2">
      <p className="text-[0.8125rem] text-th-body">
        Coupon code
        <strong className="block text-xl font-semibold tracking-[0.06em] text-th-ink">{code}</strong>
      </p>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-lg bg-white px-4 text-[0.9375rem] font-semibold text-th-link transition-colors hover:bg-th-deep hover:text-white"
      >
        {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
