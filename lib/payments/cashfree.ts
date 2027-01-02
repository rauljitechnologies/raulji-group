import { randomBytes } from "node:crypto";

/**
 * Cashfree Payments, on the server only.
 *
 * The app id and secret come from the environment and must never be prefixed
 * NEXT_PUBLIC_. Without them payments are off: /pay/ is a 404 and the routes
 * answer 503. CASHFREE_ENV has to say "production" in full before real money
 * moves; anything else is Cashfree's sandbox.
 *
 * Card and UPI details are typed into Cashfree's own window and never reach this
 * site.
 *
 * https://www.cashfree.com/docs/payments/online/web/redirect
 */
const API_VERSION = "2025-01-01";

/** In rupees. A wider range is a typing mistake more often than a quote. */
export const MIN_RUPEES = 100;
export const MAX_RUPEES = 200_000;

/** Which order this site opened for this browser. */
export const ORDER_COOKIE = "pay_order";
export const ORDER_ID = /^rg_[a-f0-9]{24}$/;

export interface PaymentConfig {
  appId: string;
  secret: string;
  mode: "sandbox" | "production";
}

export function paymentConfig(): PaymentConfig | null {
  const appId = process.env.CASHFREE_APP_ID?.trim();
  const secret = process.env.CASHFREE_SECRET_KEY?.trim();
  if (!appId || !secret) return null;
  return { appId, secret, mode: process.env.CASHFREE_ENV?.trim() === "production" ? "production" : "sandbox" };
}

async function call(config: PaymentConfig, path: string, body?: unknown) {
  const host = config.mode === "production" ? "api" : "sandbox";
  const response = await fetch(`https://${host}.cashfree.com/pg${path}`, {
    method: body ? "POST" : "GET",
    headers: {
      "x-client-id": config.appId,
      "x-client-secret": config.secret,
      "x-api-version": API_VERSION,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Cashfree answered ${response.status}`);
  return (await response.json()) as Record<string, unknown>;
}

export interface NewOrder {
  rupees: number;
  name: string;
  /** Ten digits, without a country code. */
  phone: string;
  email: string;
  purpose: string;
  returnUrl: string;
}

export async function createOrder(config: PaymentConfig, order: NewOrder) {
  const id = `rg_${randomBytes(12).toString("hex")}`;
  const result = await call(config, "/orders", {
    order_id: id,
    order_amount: order.rupees,
    order_currency: "INR",
    customer_details: {
      customer_id: `c${randomBytes(8).toString("hex")}`,
      customer_name: order.name,
      customer_email: order.email,
      customer_phone: order.phone,
    },
    order_meta: { return_url: order.returnUrl },
    // Cashfree rejects a note with any other character in it.
    order_note: `Payment for ${order.purpose.replace(/[^A-Za-z0-9 ,.:!?_*-]+/g, " ").trim()}`,
  });
  if (typeof result.payment_session_id !== "string") throw new Error("Cashfree returned no session");
  return { id, sessionId: result.payment_session_id };
}

/** What Cashfree, and not the browser, says about an order. */
export async function fetchOrder(config: PaymentConfig, id: string) {
  const order = await call(config, `/orders/${encodeURIComponent(id)}`);
  return { id: String(order.order_id ?? ""), status: String(order.order_status ?? ""), rupees: Number(order.order_amount ?? 0) };
}
