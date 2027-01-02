"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Lock } from "lucide-react";

interface CheckoutResult {
  error?: { message?: string };
  redirect?: boolean;
  paymentDetails?: unknown;
}

declare global {
  interface Window {
    Cashfree?: (options: { mode: string }) => {
      checkout(options: { paymentSessionId: string; redirectTarget: string }): Promise<CheckoutResult>;
    };
  }
}

const SCRIPT = "https://sdk.cashfree.com/js/v3/cashfree.js";
const NOT_LOADED = "The payment window could not load. Nothing was charged. Please check your connection and try again.";

/** Cashfree's script is fetched when someone pays, not on every visit. */
function loadCheckout(): Promise<void> {
  if (window.Cashfree) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(NOT_LOADED));
    document.head.appendChild(script);
  });
}

async function post(path: string, body: unknown) {
  const response = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await response.json().catch(() => ({}))) as Record<string, unknown>;
  if (!response.ok) throw new Error(String(data.error ?? "Something went wrong. Please try again."));
  return data;
}

const FIELD =
  "mt-1.5 w-full rounded-[10px] border border-th-line2 bg-white px-4 py-3 text-base text-th-ink focus-visible:border-th-deep";

export function PayForm({ testMode }: { testMode: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [paid, setPaid] = useState<{ orderId: string; rupees: number } | null>(null);

  /** Asks our server, which asks Cashfree. */
  async function confirm() {
    const done = await post("/api/pay/verify/", {});
    setPaid({ orderId: String(done.orderId), rupees: Number(done.rupees) });
  }

  // Some in-app browsers leave the page to pay, and come back with this set.
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has("returned")) return;
    setBusy(true);
    confirm()
      .catch((e: Error) => setError(e.message))
      .finally(() => setBusy(false));
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "");
    setError("");
    setBusy(true);
    try {
      const details = {
        name: text("name"),
        phone: text("phone"),
        email: text("email"),
        purpose: text("purpose"),
        rupees: Number(text("rupees")),
      };
      const order = await post("/api/pay/order/", details);
      await loadCheckout();
      if (!window.Cashfree) throw new Error(NOT_LOADED);
      const result = await window.Cashfree({ mode: String(order.mode) }).checkout({
        paymentSessionId: String(order.sessionId),
        redirectTarget: "_modal",
      });
      // The window closing says nothing about the money, so always ask.
      if (!result.redirect) await confirm();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (paid) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-[1.5rem] border border-th-line bg-white p-7 sm:p-10">
        <span aria-hidden="true" className="flex h-14 w-14 items-center justify-center rounded-full bg-th-deep text-white">
          <Check className="h-7 w-7" strokeWidth={2.5} />
        </span>
        <h2 className="text-[1.75rem] font-semibold tracking-[-0.03em] text-th-ink">Payment received</h2>
        <p className="text-base/[1.7]">
          We have received ₹{paid.rupees.toLocaleString("en-IN")}. Keep this order number for your records:
        </p>
        <p className="break-all rounded-xl bg-th-tint px-4 py-3 font-semibold text-th-ink">{paid.orderId}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5 rounded-[1.5rem] border border-th-line bg-white p-6 sm:p-10">
      {testMode ? (
        <p className="rounded-xl bg-[#fdf3e7] px-4 py-3 text-[0.9375rem] font-semibold text-[#8a5a12]">
          Test mode. No real money is taken.
        </p>
      ) : null}
      <label className="text-[0.9375rem] font-semibold text-th-ink">
        Amount in your written quote (₹)
        <input name="rupees" type="number" inputMode="numeric" min={100} max={200000} step={1} required className={`${FIELD} text-2xl font-semibold`} />
      </label>
      <label className="text-[0.9375rem] font-semibold text-th-ink">
        What is it for?
        <input name="purpose" required minLength={3} maxLength={120} placeholder="LLP registration, government fee" className={FIELD} />
      </label>
      <label className="text-[0.9375rem] font-semibold text-th-ink">
        Full name
        <input name="name" autoComplete="name" required minLength={3} maxLength={100} className={FIELD} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-[0.9375rem] font-semibold text-th-ink">
          Mobile number
          <input name="phone" type="tel" autoComplete="tel" required className={FIELD} />
        </label>
        <label className="text-[0.9375rem] font-semibold text-th-ink">
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={100} className={FIELD} />
        </label>
      </div>
      <p className="text-sm/[1.6]">
        By continuing you accept our{" "}
        <Link href="/terms/" className="font-semibold text-th-link underline underline-offset-4">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link href="/refund-policy/" className="font-semibold text-th-link underline underline-offset-4">
          Refund Policy
        </Link>
        . Government fees cannot be refunded once paid.
      </p>
      {error ? (
        <p role="alert" className="rounded-xl bg-[#fdf1f0] px-4 py-3 text-[0.9375rem] text-[#a5281b]">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={busy}
        className="btn-pill inline-flex min-h-[3.5rem] items-center justify-center gap-2 bg-th-deep px-7 text-base font-semibold text-white transition-colors hover:bg-th-deeper disabled:opacity-60"
      >
        {busy ? "Please wait" : "Continue to payment"}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
      <p className="flex items-start gap-2.5 text-sm/[1.6] text-th-muted">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-th-link" aria-hidden="true" />
        You enter your UPI or card details in Cashfree&apos;s window. This website never sees them.
      </p>
    </form>
  );
}
