import { createHmac } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const jar = new Map<string, string>();
vi.mock("next/headers", () => ({
  cookies: async () => ({ get: (name: string) => (jar.has(name) ? { value: jar.get(name) } : undefined) }),
}));

import { POST as order } from "@/app/api/pay/order/route";
import { POST as verify } from "@/app/api/pay/verify/route";

const SECRET = "unit-test-secret";
const good = { name: "Test Person", phone: "9876543210", email: "test@example.com", purpose: "LLP government fee", rupees: 1500 };
let ip = 0;
const request = (body: unknown, headers: Record<string, string> = {}) =>
  new Request("http://localhost/api/pay/", {
    method: "POST",
    headers: { "x-forwarded-for": `10.0.0.${(ip += 1)}`, ...headers },
    body: JSON.stringify(body),
  });
const sign = (orderId: string, paymentId: string) =>
  createHmac("sha256", SECRET).update(`${orderId}|${paymentId}`).digest("hex");
const answer = (body: unknown, status = 200) => vi.fn(async () => new Response(JSON.stringify(body), { status }));

beforeEach(() => {
  jar.clear();
  vi.stubEnv("RAZORPAY_KEY_ID", "rzp_test_unit");
  vi.stubEnv("RAZORPAY_KEY_SECRET", SECRET);
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("opening a payment", () => {
  it("is off without keys, and calls nobody", async () => {
    vi.stubEnv("RAZORPAY_KEY_SECRET", "");
    const fetch = answer({});
    vi.stubGlobal("fetch", fetch);
    expect((await order(request(good))).status).toBe(503);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("asks for the amount in paise and never returns the secret", async () => {
    const fetch = answer({ id: "order_A1" });
    vi.stubGlobal("fetch", fetch);
    const response = await order(request(good));
    const text = await response.text();
    expect(response.status).toBe(200);
    expect(JSON.parse(text)).toEqual({ orderId: "order_A1", amount: 150000, keyId: "rzp_test_unit" });
    expect(text).not.toContain(SECRET);
    const sent = JSON.parse((fetch.mock.calls[0] as unknown as [string, { body: string }])[1].body);
    expect(sent.amount).toBe(150000);
    expect(response.headers.get("set-cookie")).toMatch(/pay_order=order_A1.*HttpOnly/i);
  });

  it.each([[{ rupees: 0 }], [{ rupees: -500 }], [{ rupees: 99.5 }], [{ rupees: 5_000_000 }], [{ rupees: "1500" }], [{ phone: "12345" }], [{ email: "x" }]])(
    "rejects %j",
    async (change) => {
      const fetch = answer({});
      vi.stubGlobal("fetch", fetch);
      expect((await order(request({ ...good, ...change }))).status).toBe(400);
      expect(fetch).not.toHaveBeenCalled();
    },
  );

  it("rejects another site's request", async () => {
    expect((await order(request(good, { "sec-fetch-site": "cross-site" }))).status).toBe(403);
  });

  it("says nothing was charged when Razorpay fails", async () => {
    vi.stubGlobal("fetch", answer({}, 500));
    const response = await order(request(good));
    expect(response.status).toBe(502);
    expect((await response.json()).error).toContain("Nothing was charged");
  });
});

describe("confirming a payment", () => {
  const body = { paymentId: "pay_B2", signature: sign("order_A1", "pay_B2") };

  it("confirms a signed, captured payment", async () => {
    jar.set("pay_order", "order_A1");
    vi.stubGlobal("fetch", answer({ status: "captured", order_id: "order_A1", amount: 150000 }));
    const response = await verify(request(body));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ paymentId: "pay_B2", rupees: 1500 });
  });

  it("refuses a forged signature without asking Razorpay", async () => {
    jar.set("pay_order", "order_A1");
    const fetch = answer({});
    vi.stubGlobal("fetch", fetch);
    expect((await verify(request({ ...body, signature: "0".repeat(64) }))).status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("refuses a real payment presented for another order", async () => {
    jar.set("pay_order", "order_OTHER");
    expect((await verify(request(body))).status).toBe(400);
  });

  it("does not call a failed payment paid", async () => {
    jar.set("pay_order", "order_A1");
    vi.stubGlobal("fetch", answer({ status: "failed", order_id: "order_A1", amount: 150000 }));
    const response = await verify(request(body));
    expect(response.status).toBe(409);
    expect((await response.json()).error).toContain("do not pay again");
  });
});
