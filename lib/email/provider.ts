/**
 * Transactional email transport.
 *
 * The repository had no email provider and no SMTP integration before this, so
 * one had to be chosen. This talks to **Resend**'s REST API over `fetch`:
 *
 *   POST https://api.resend.com/emails     header: Authorization: Bearer <key>
 *
 * Why an HTTP API and not SMTP: no dependency. Nodemailer would be a new
 * runtime dependency and a TCP connection out of a serverless function, which
 * is the awkward case for both cold starts and Vercel's network egress. This
 * adds no package at all.
 *
 * Swapping provider is this one file. `sendEmail` is the only surface the rest
 * of the codebase uses, and nothing above it knows which provider is behind it
 * -- the message shape (from/to/subject/html/text) is common to every
 * transactional provider. To move to Postmark or SES, rewrite `deliver` below
 * and leave everything else alone.
 *
 * Server-only. `EMAIL_PROVIDER_API_KEY` is read inside the function, never at
 * module scope, and must never be given a NEXT_PUBLIC_ prefix.
 */

export interface EmailMessage {
  to: string[];
  subject: string;
  html: string;
  /** Always set. A transactional email without a text part looks like spam. */
  text: string;
  replyTo?: string;
  /**
   * Collapses a retried send into one email at the provider.
   *
   * `deliver` below retries a transient failure, and a retry is only safe if a
   * send the provider already accepted cannot arrive twice. Resend treats this
   * as an idempotency key for 24 hours. A provider that ignores the header is
   * no worse off than before -- the retry rules are written so that nothing
   * ambiguous is retried in the first place.
   */
  idempotencyKey?: string;
}

export type EmailResult =
  | { status: "sent"; id: string | null; attempts: number }
  /** No API key, or no verified From address, on this deployment. */
  | { status: "misconfigured"; detail: string }
  /** Provider rejected or was unreachable, after any retries. */
  | { status: "failed"; detail: string; attempts: number };

const DEFAULT_ENDPOINT = "https://api.resend.com/emails";
const TIMEOUT_MS = 10_000;

/**
 * One retry, not a loop.
 *
 * The admin notification is the one email whose loss actually costs the
 * business a lead it has already captured, and the common transient failures --
 * a 429, or a provider 5xx -- clear in well under a second. A second attempt
 * recovers those. More attempts would mostly extend how long the serverless
 * function stays alive after the response has already gone to the visitor,
 * which on Vercel is billed and bounded.
 */
const MAX_ATTEMPTS = 2;
const RETRY_DELAY_MS = 400;

/**
 * Whether a failed attempt may be tried again.
 *
 * The test is not "did it fail" but "is it certain the provider did not accept
 * the message". A 429 or a 5xx is a refusal, so nothing was queued and a retry
 * cannot duplicate. A transport error before any response is the same.
 *
 * A **timeout is deliberately not retried**: the request may have been received
 * and queued, and the reply merely lost, so retrying risks a second email to
 * the team. The idempotency key above is what would make that safe, and it
 * would be safe on Resend -- but it depends on provider behaviour this
 * repository has never exercised against a live key, so the conservative rule
 * stands until it has been.
 */
function isRetryable(httpStatus: number | null): boolean {
  if (httpStatus === null) return false;
  return httpStatus === 429 || httpStatus >= 500;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Where messages are posted. Defaults to Resend and almost never needs setting.
 *
 * It is overridable for two real reasons: moving to a provider with a
 * compatible JSON shape needs no code change, and the integration can be
 * verified end to end against a local mock before live credentials and domain
 * verification exist -- which is the state this was built in. It is not a
 * secret, so it carries no NEXT_PUBLIC_ risk, but it is still read server-side
 * only because nothing in the browser sends email.
 */
function endpoint(): string {
  return process.env.EMAIL_PROVIDER_ENDPOINT?.trim() || DEFAULT_ENDPOINT;
}

/**
 * The verified sender. A visitor can never influence this: it comes from the
 * environment only, and `replyTo` is where the customer's own address goes, so
 * replying to an admin notification reaches the customer without ever letting
 * the form choose the From header.
 */
export function fromAddress(): string | null {
  const value = process.env.EMAIL_FROM_ADDRESS?.trim();
  return value || null;
}

/**
 * Admin notification recipients, parsed from a comma-separated list.
 *
 * Filtered to things that look like addresses, so a stray comma or a trailing
 * separator in the environment variable cannot turn into an empty recipient and
 * a provider-side 400 that looks like an outage.
 */
export function adminRecipients(): string[] {
  return (process.env.RAULJI_ADMIN_EMAILS ?? "")
    .split(",")
    .map((address) => address.trim())
    .filter((address) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address));
}

/**
 * The outcome of a single POST, before the attempt count is known. Spelled out
 * rather than derived with Omit<EmailResult, "attempts">, which collapses the
 * union and loses the per-variant fields.
 */
type AttemptOutcome =
  | { status: "sent"; id: string | null }
  | { status: "failed"; detail: string };

/** One POST. Reports the HTTP status so the caller can apply the retry rule. */
async function attempt(
  message: EmailMessage,
  from: string,
  apiKey: string,
): Promise<{ result: AttemptOutcome; httpStatus: number | null }> {
  try {
    const response = await fetch(endpoint(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        ...(message.idempotencyKey ? { "Idempotency-Key": message.idempotencyKey } : {}),
      },
      body: JSON.stringify({
        from,
        to: message.to,
        subject: message.subject,
        html: message.html,
        text: message.text,
        ...(message.replyTo ? { reply_to: message.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });

    if (!response.ok) {
      /*
       * Provider error bodies can echo the payload, which here contains the
       * customer's name, address and message. Only the status is kept: enough
       * to tell a bad key (401) from a bounce (422) from an outage (5xx),
       * without copying personal data into the logs.
       */
      return {
        result: { status: "failed", detail: `provider responded ${response.status}` },
        httpStatus: response.status,
      };
    }

    const body = (await response.json().catch(() => null)) as { id?: unknown } | null;
    return {
      result: { status: "sent", id: typeof body?.id === "string" ? body.id : null },
      httpStatus: response.status,
    };
  } catch (error) {
    const name = error instanceof Error ? error.name : "error";
    const timedOut = name === "TimeoutError";
    return {
      result: {
        status: "failed",
        detail: timedOut ? "provider timeout" : "provider unreachable",
      },
      // null means no response was seen. A timeout is reported as a timeout so
      // isRetryable can refuse it; an unreachable provider never queued
      // anything, so it is retried as a 503 would be.
      httpStatus: timedOut ? null : 503,
    };
  }
}

async function deliver(message: EmailMessage, from: string, apiKey: string): Promise<EmailResult> {
  let last: AttemptOutcome = { status: "failed", detail: "not attempted" };
  let made = 0;

  for (let n = 1; n <= MAX_ATTEMPTS; n += 1) {
    const { result, httpStatus } = await attempt(message, from, apiKey);
    last = result;
    made = n;
    if (result.status === "sent") return { ...result, attempts: n };
    if (n === MAX_ATTEMPTS || !isRetryable(httpStatus)) break;
    await sleep(RETRY_DELAY_MS);
  }

  // `made` rather than MAX_ATTEMPTS: a 401 stops after one attempt, and the log
  // should say one, not two.
  return { ...last, attempts: made };
}

/**
 * Send one message. Never throws, and never reports success it cannot see:
 * the only `sent` path is a 2xx from the provider.
 *
 * Note what this does and does not prove. A `sent` result means the provider
 * accepted the message for delivery -- not that it reached an inbox. Nothing in
 * this codebase may describe it as delivered.
 */
export async function sendEmail(message: EmailMessage): Promise<EmailResult> {
  const apiKey = process.env.EMAIL_PROVIDER_API_KEY;
  const from = fromAddress();
  if (!apiKey) return { status: "misconfigured", detail: "EMAIL_PROVIDER_API_KEY is not set" };
  if (!from) return { status: "misconfigured", detail: "EMAIL_FROM_ADDRESS is not set" };
  if (!message.to.length) return { status: "misconfigured", detail: "no recipients configured" };
  return deliver(message, from, apiKey);
}
