import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Razorpay, on the server only.
 *
 * Both keys come from the environment and the secret must never be prefixed
 * NEXT_PUBLIC_. Without them payments are off: /pay/ is a 404 and the routes
 * answer 503. Test keys (rzp_test_...) take no real money.
 *
 * Card and UPI details are typed into Razorpay's own window and never reach this
 * site.
 */
const API = "https://api.razorpay.com/v1";

/** In rupees. A wider range is a typing mistake more often than a quote. */
export const MIN_RUPEES = 100;
export const MAX_RUPEES = 200_000;

/** The browser's proof of which order this site opened for it. */
export const ORDER_COOKIE = "pay_order";

export interface PaymentConfig {
  keyId: string;
  keySecret: string;
}

export function paymentConfig(): PaymentConfig | null {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
  return keyId && keySecret ? { keyId, keySecret } : null;
}

async function call(config: PaymentConfig, path: string, body?: unknown) {
  const response = await fetch(`${API}${path}`, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Basic ${Buffer.from(`${config.keyId}:${config.keySecret}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Razorpay answered ${response.status}`);
  return (await response.json()) as Record<string, unknown>;
}

export async function createOrder(
  config: PaymentConfig,
  { rupees, receipt, notes }: { rupees: number; receipt: string; notes: Record<string, string> },
) {
  // Razorpay counts in paise.
  const order = await call(config, "/orders", { amount: rupees * 100, currency: "INR", receipt, notes });
  if (typeof order.id !== "string") throw new Error("Razorpay returned no order id");
  return { id: order.id, amount: rupees * 100 };
}

/**
 * Whether Razorpay, and not the browser, says this payment belongs to this
 * order: HMAC-SHA256 of "order_id|payment_id" under the key secret, compared in
 * constant time.
 */
export function signatureIsValid(secret: string, orderId: string, paymentId: string, signature: string) {
  const expected = createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest();
  const given = Buffer.from(signature, "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export async function fetchPayment(config: PaymentConfig, paymentId: string) {
  const payment = await call(config, `/payments/${encodeURIComponent(paymentId)}`);
  return {
    status: String(payment.status ?? ""),
    orderId: String(payment.order_id ?? ""),
    rupees: Number(payment.amount ?? 0) / 100,
  };
}
