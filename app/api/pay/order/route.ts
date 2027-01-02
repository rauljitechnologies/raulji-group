import { NextResponse } from "next/server";
import { z } from "zod";
import { crossSite, tooMany } from "@/lib/payments/guard";
import { MAX_RUPEES, MIN_RUPEES, ORDER_COOKIE, createOrder, paymentConfig } from "@/lib/payments/razorpay";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";

const range = `Enter the amount in your written quote, from ₹${MIN_RUPEES} to ₹${MAX_RUPEES.toLocaleString("en-IN")}`;

const OrderSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z
    .string()
    .transform((v) => v.replace(/[\s()-]/g, ""))
    .refine((v) => /^(\+?91|0)?[6-9]\d{9}$/.test(v), "Please enter a valid 10-digit mobile number"),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  purpose: z.string().trim().min(3, "Please say what the payment is for").max(120),
  rupees: z.number({ message: range }).int("Please enter whole rupees").min(MIN_RUPEES, range).max(MAX_RUPEES, range),
});

/** Opens an order with Razorpay. Nothing is charged here. */
export async function POST(request: Request) {
  const fail = (status: number, message: string) => NextResponse.json({ error: message }, { status });
  const config = paymentConfig();
  if (!config) return fail(503, `Online payment is not available. Please call ${SITE.phone.display}.`);
  if (crossSite(request)) return fail(403, "This request was not accepted.");
  if (tooMany(request)) return fail(429, "Too many attempts. Please wait a minute and try again.");

  const parsed = OrderSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail(400, parsed.error.issues[0]?.message ?? "Please check the details.");
  const { name, phone, email, purpose, rupees } = parsed.data;

  try {
    const receipt = `rg_${Date.now().toString(36)}`;
    const order = await createOrder(config, { rupees, receipt, notes: { name, phone, email, purpose } });
    const response = NextResponse.json({ orderId: order.id, amount: order.amount, keyId: config.keyId });
    // Read back at verification, so the order is the one this site opened and
    // not whichever one the browser names.
    response.cookies.set(ORDER_COOKIE, order.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/api/pay",
      maxAge: 60 * 60,
    });
    return response;
  } catch (error) {
    console.error("Payment order failed:", error instanceof Error ? error.message : "unknown");
    return fail(502, `We could not start the payment. Nothing was charged. Please call ${SITE.phone.display}.`);
  }
}
