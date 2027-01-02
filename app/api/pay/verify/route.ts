import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import { crossSite, tooMany } from "@/lib/payments/guard";
import { ORDER_COOKIE, fetchPayment, paymentConfig, signatureIsValid } from "@/lib/payments/razorpay";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";

const VerifySchema = z.object({
  paymentId: z.string().regex(/^pay_[A-Za-z0-9]+$/),
  signature: z.string().regex(/^[a-f0-9]{64}$/),
});

/**
 * Says a payment is complete only when its signature is Razorpay's and Razorpay
 * itself reports it paid. The browser's word is never enough.
 */
export async function POST(request: Request) {
  const unsure = (status: number) =>
    NextResponse.json(
      {
        error: `We could not confirm this payment yet. If money has left your account, do not pay again. Call ${SITE.phone.display} with your payment ID.`,
      },
      { status },
    );
  const config = paymentConfig();
  if (!config) return unsure(503);
  if (crossSite(request)) return unsure(403);
  if (tooMany(request)) return unsure(429);

  const parsed = VerifySchema.safeParse(await request.json().catch(() => null));
  const orderId = (await cookies()).get(ORDER_COOKIE)?.value;
  if (!parsed.success || !orderId) return unsure(400);
  const { paymentId, signature } = parsed.data;
  if (!signatureIsValid(config.keySecret, orderId, paymentId, signature)) return unsure(400);

  try {
    const payment = await fetchPayment(config, paymentId);
    if (payment.orderId !== orderId || !["captured", "authorized"].includes(payment.status)) return unsure(409);
    return NextResponse.json({ paymentId, rupees: payment.rupees });
  } catch (error) {
    console.error("Payment check failed:", error instanceof Error ? error.message : "unknown");
    return unsure(502);
  }
}
