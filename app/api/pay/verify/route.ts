import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ORDER_COOKIE, ORDER_ID, fetchOrder, paymentConfig } from "@/lib/payments/cashfree";
import { crossSite, tooMany } from "@/lib/payments/guard";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";

/**
 * Says an order is paid only when Cashfree reports it PAID. The browser sends
 * nothing: its word about a payment is never used.
 */
export async function POST(request: Request) {
  const config = paymentConfig();
  const orderId = (await cookies()).get(ORDER_COOKIE)?.value ?? "";
  const unsure = (status: number) =>
    NextResponse.json(
      {
        error: `We could not confirm a payment. If money has left your account, do not pay again. Call ${SITE.phone.display}${
          ORDER_ID.test(orderId) ? ` and quote ${orderId}` : ""
        }.`,
      },
      { status },
    );
  if (!config) return unsure(503);
  if (crossSite(request)) return unsure(403);
  if (tooMany(request)) return unsure(429);
  if (!ORDER_ID.test(orderId)) return unsure(400);

  try {
    const order = await fetchOrder(config, orderId);
    if (order.id !== orderId || order.status !== "PAID") return unsure(409);
    return NextResponse.json({ orderId, rupees: order.rupees });
  } catch (error) {
    console.error("Payment check failed:", error instanceof Error ? error.message : "unknown");
    return unsure(502);
  }
}
