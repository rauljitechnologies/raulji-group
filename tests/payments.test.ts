import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const jar = new Map<string, string>();
vi.mock("next/headers", () => ({
  cookies: async () => ({ get: (name: string) => (jar.has(name) ? { value: jar.get(name) } : undefined) }),
}));

import { POST as order } from "@/app/api/pay/order/route";
import { POST as verify } from "@/app/api/pay/verify/route";

const SECRET = "unit-test-secret";
const ORDER = `rg_${"a1".repeat(12)}`;
const good = { name: "Test Person", phone: "+91 98765 43210", email: "test@example.com", purpose: "LLP fee (govt) & stamp", rupees: 1500 };
let ip = 0;
const request = (body: unknown, headers: Record<string, string> = {}) =>
  new Request("http://localhost:3187/api/pay/", {
    method: "POST",
    headers: { "x-forwarded-for": `10.0.0.${(ip += 1)}`, ...headers },
    body: JSON.stringify(body),
  });
const answer = (body: unknown, status = 200) => vi.fn(async () => new Response(JSON.stringify(body), { status }));
const firstCall = (fetch: ReturnType<typeof answer>) =>
  fetch.mock.calls[0] as unknown as [string, { body: string; headers: Record<string, string> }];

beforeEach(() => {
  jar.clear();
  vi.stubEnv("CASHFREE_APP_ID", "unit-test-app");
  vi.stubEnv("CASHFREE_SECRET_KEY", SECRET);
  vi.stubEnv("CASHFREE_ENV", "");
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("opening a payment", () => {
  it("is off without keys, and calls nobody", async () => {
    vi.stubEnv("CASHFREE_SECRET_KEY", "");
    const fetch = answer({});
    vi.stubGlobal("fetch", fetch);
    expect((await order(request(good))).status).toBe(503);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("sends rupees and a clean note, and never returns the secret", async () => {
    const fetch = answer({ payment_session_id: "session_1" });
    vi.stubGlobal("fetch", fetch);
    const response = await order(request(good));
    const text = await response.text();
    expect(response.status).toBe(200);
    expect(JSON.parse(text)).toEqual({ sessionId: "session_1", mode: "sandbox" });
    expect(text).not.toContain(SECRET);
    const sent = JSON.parse(firstCall(fetch)[1].body);
    expect(sent).toMatchObject({ order_amount: 1500, order_currency: "INR" });
    expect(sent.order_id).toMatch(/^rg_[a-f0-9]{24}$/);
    expect(sent.customer_details.customer_phone).toBe("9876543210");
    expect(sent.customer_details.customer_id).toMatch(/^[a-z0-9]{3,50}$/);
    expect(sent.order_note).toMatch(/^[A-Za-z0-9 ,.:!?_*-]{3,250}$/);
    expect(response.headers.get("set-cookie")).toMatch(new RegExp(`pay_order=${sent.order_id}.*HttpOnly`, "i"));
  });

  it("takes real money only when told to in full", async () => {
    const sandbox = answer({ payment_session_id: "s" });
    vi.stubGlobal("fetch", sandbox);
    vi.stubEnv("CASHFREE_ENV", "prod");
    await order(request(good));
    expect(firstCall(sandbox)[0]).toBe("https://sandbox.cashfree.com/pg/orders");

    const live = answer({ payment_session_id: "s" });
    vi.stubGlobal("fetch", live);
    vi.stubEnv("CASHFREE_ENV", "production");
    await order(request(good));
    expect(firstCall(live)[0]).toBe("https://api.cashfree.com/pg/orders");
    expect(JSON.parse(firstCall(live)[1].body).order_meta.return_url).toBe("https://www.raulji.com/pay/?returned=1");
  });

  it.each([[{ rupees: 0 }], [{ rupees: -500 }], [{ rupees: 99.5 }], [{ rupees: 5_000_000 }], [{ rupees: "1500" }], [{ phone: "12345" }], [{ email: "x" }], [{ purpose: "***" }]])(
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

  it("says nothing was charged when Cashfree fails", async () => {
    vi.stubGlobal("fetch", answer({}, 500));
    const response = await order(request(good));
    expect(response.status).toBe(502);
    expect((await response.json()).error).toContain("Nothing was charged");
  });
});

describe("confirming a payment", () => {
  it("confirms an order Cashfree reports paid", async () => {
    jar.set("pay_order", ORDER);
    vi.stubGlobal("fetch", answer({ order_id: ORDER, order_status: "PAID", order_amount: 1500 }));
    const response = await verify(request({}));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ orderId: ORDER, rupees: 1500 });
  });

  it.each(["ACTIVE", "EXPIRED", "TERMINATED", ""])("does not call a %s order paid", async (status) => {
    jar.set("pay_order", ORDER);
    vi.stubGlobal("fetch", answer({ order_id: ORDER, order_status: status, order_amount: 1500 }));
    const response = await verify(request({}));
    expect(response.status).toBe(409);
    expect((await response.json()).error).toContain("do not pay again");
  });

  it("ignores what the browser claims and asks only about its own order", async () => {
    const fetch = answer({});
    vi.stubGlobal("fetch", fetch);
    expect((await verify(request({ orderId: ORDER, status: "PAID" }))).status).toBe(400);
    jar.set("pay_order", "../settlements");
    expect((await verify(request({}))).status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("refuses an answer about a different order", async () => {
    jar.set("pay_order", ORDER);
    vi.stubGlobal("fetch", answer({ order_id: "rg_other", order_status: "PAID", order_amount: 1500 }));
    expect((await verify(request({}))).status).toBe(409);
  });
});
