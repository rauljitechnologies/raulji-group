/**
 * The lead brief asks the notification pipeline for three things the transport
 * did not have: a retry, prevention of duplicate notifications, and a secure
 * link into the CRM.
 *
 * The retry is one extra attempt, and which failures earn it is the whole
 * point. A refusal (429, 5xx) queued nothing, so a second attempt cannot
 * duplicate. A **timeout is not retried**, because the provider may have
 * accepted the message and only the reply was lost -- retrying that risks a
 * second email to the team about one enquiry. A 4xx is not retried either: a
 * bad key or a rejected sender will fail identically a moment later.
 */
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { sendEmail } from "@/lib/email/provider";
import { crmLeadUrl } from "@/lib/email/lead-emails";

const MESSAGE = {
  to: ["admin@raulji.com"],
  subject: "NEW WEBSITE LEAD — RAULJI GROUP — Test Person",
  html: "<p>x</p>",
  text: "x",
};

function ok() {
  return new Response(JSON.stringify({ id: "email-1" }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
const status = (code: number) => new Response("", { status: code });

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  vi.stubEnv("EMAIL_PROVIDER_API_KEY", "test-email-key-not-real");
  vi.stubEnv("EMAIL_FROM_ADDRESS", "admin@raulji.com");
  fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

/** Runs a send to completion with the retry's backoff fast-forwarded. */
async function send() {
  const task = sendEmail(MESSAGE);
  await vi.runAllTimersAsync();
  return task;
}

describe("the admin notification is retried once, when that is safe", () => {
  it("does not retry at all when the first attempt is accepted", async () => {
    fetchMock.mockResolvedValue(ok());
    await expect(send()).resolves.toEqual({ status: "sent", id: "email-1", attempts: 1 });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("retries a 429 and reports success on the second attempt", async () => {
    fetchMock.mockResolvedValueOnce(status(429)).mockResolvedValueOnce(ok());
    await expect(send()).resolves.toEqual({ status: "sent", id: "email-1", attempts: 2 });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("retries a provider 5xx", async () => {
    fetchMock.mockResolvedValueOnce(status(503)).mockResolvedValueOnce(ok());
    await expect(send()).resolves.toMatchObject({ status: "sent", attempts: 2 });
  });

  it("retries a transport error, which cannot have queued anything", async () => {
    fetchMock
      .mockRejectedValueOnce(Object.assign(new Error("down"), { name: "TypeError" }))
      .mockResolvedValueOnce(ok());
    await expect(send()).resolves.toMatchObject({ status: "sent", attempts: 2 });
  });

  it("does NOT retry a timeout, which may already have been queued", async () => {
    fetchMock.mockRejectedValue(Object.assign(new Error("t"), { name: "TimeoutError" }));
    await expect(send()).resolves.toEqual({
      status: "failed",
      detail: "provider timeout",
      attempts: 1,
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("does NOT retry a 401, which will fail the same way next time", async () => {
    fetchMock.mockResolvedValue(status(401));
    await expect(send()).resolves.toEqual({
      status: "failed",
      detail: "provider responded 401",
      attempts: 1,
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("gives up after two attempts rather than looping", async () => {
    fetchMock.mockResolvedValue(status(503));
    await expect(send()).resolves.toMatchObject({ status: "failed", attempts: 2 });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("sends an idempotency key so a retried send collapses at the provider", async () => {
    fetchMock.mockResolvedValueOnce(status(503)).mockResolvedValueOnce(ok());
    // Start the send, then let the retry's backoff elapse before awaiting it.
    const task = sendEmail({ ...MESSAGE, idempotencyKey: "req-1-admin" });
    await vi.runAllTimersAsync();
    await task;
    for (const call of fetchMock.mock.calls) {
      expect(call[1].headers["Idempotency-Key"]).toBe("req-1-admin");
    }
  });

  it("never attempts a send when the provider is not configured", async () => {
    vi.stubEnv("EMAIL_PROVIDER_API_KEY", "");
    await expect(sendEmail(MESSAGE)).resolves.toMatchObject({ status: "misconfigured" });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("the CRM link in the notification", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("is omitted while RAULJI_CRM_LEAD_URL is unset, which is today's state", () => {
    vi.stubEnv("RAULJI_CRM_LEAD_URL", "");
    expect(crmLeadUrl("LEAD-1")).toBeNull();
  });

  it("substitutes the CRM's own lead id", () => {
    vi.stubEnv("RAULJI_CRM_LEAD_URL", "https://crm.raulji.com/leads/{id}");
    expect(crmLeadUrl("LEAD-1")).toBe("https://crm.raulji.com/leads/LEAD-1");
  });

  it("encodes the id, so a CRM value cannot break out of the URL", () => {
    vi.stubEnv("RAULJI_CRM_LEAD_URL", "https://crm.raulji.com/leads/{id}");
    expect(crmLeadUrl("a b/../admin")).toBe(
      "https://crm.raulji.com/leads/a%20b%2F..%2Fadmin",
    );
  });

  it("refuses a template that is not https", () => {
    vi.stubEnv("RAULJI_CRM_LEAD_URL", "http://crm.raulji.com/leads/{id}");
    expect(crmLeadUrl("LEAD-1")).toBeNull();
    vi.stubEnv("RAULJI_CRM_LEAD_URL", "javascript:alert(1)/{id}");
    expect(crmLeadUrl("LEAD-1")).toBeNull();
  });

  it("refuses a template with no {id} placeholder", () => {
    vi.stubEnv("RAULJI_CRM_LEAD_URL", "https://crm.raulji.com/leads");
    expect(crmLeadUrl("LEAD-1")).toBeNull();
  });

  it("has nothing to link to when the CRM returned no lead id", () => {
    vi.stubEnv("RAULJI_CRM_LEAD_URL", "https://crm.raulji.com/leads/{id}");
    expect(crmLeadUrl(null)).toBeNull();
  });
});
