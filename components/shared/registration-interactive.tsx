"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { track } from "@/lib/analytics";
import { whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The two interactive pieces of a registration service page, from the
 * "Raulji Private Limited" design (claude.ai/design): the tick-what-you-have
 * document checklist, and the step-by-step process tabs.
 *
 * Both render every item into the HTML on the server, so the document list and
 * every step's description are in the page source whether or not script runs.
 */

export function DocChecklist({ docs, structure }: { docs: string[]; structure: string }) {
  const [have, setHave] = useState<Record<number, boolean>>({});
  const ready = docs.filter((_, k) => have[k]).length;
  const missing = docs.filter((_, k) => !have[k]);
  const message =
    `Hello Raulji Group, I am preparing ${structure} registration. I have ${ready} of ${docs.length} documents ready` +
    (missing.length ? `. Still missing: ${missing.join("; ")}.` : ".");

  return (
    <div className="flex min-w-0 flex-col gap-5 rounded-[1.125rem] bg-white p-6 text-th-body shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] sm:p-9">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold text-th-link">Document checklist</p>
          <h3 className="text-xl font-extrabold text-th-ink">Tick what you already have</h3>
        </div>
        <p aria-live="polite" className="text-sm font-bold text-th-ink">
          {ready} of {docs.length} ready
        </p>
      </div>
      <div aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-th-line">
        <div
          className="h-full rounded-full bg-[linear-gradient(90deg,rgb(var(--th-deep)),rgb(var(--th-accent)))] transition-[width] duration-500 ease-[cubic-bezier(.2,.7,.2,1)]"
          style={{ width: `${Math.round((ready / docs.length) * 100)}%` }}
        />
      </div>
      <ul className="flex flex-col gap-2">
        {docs.map((doc, k) => {
          const on = !!have[k];
          return (
            <li key={doc}>
              <button
                type="button"
                role="checkbox"
                aria-checked={on}
                onClick={() => setHave((h) => ({ ...h, [k]: !on }))}
                className={cn(
                  "flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-[0.9375rem] leading-[1.5] transition-colors duration-200 hover:border-th-accent",
                  on ? "border-th-tint2 bg-th-mist" : "border-th-line bg-white",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-[4px] border-[1.5px] text-xs font-bold text-white transition-colors duration-200",
                    on ? "border-th-deep bg-th-deep" : "border-th-line2 bg-white",
                  )}
                >
                  {on ? "✓" : ""}
                </span>
                <span className={cn("text-th-ink", on && "line-through opacity-60")}>{doc}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <a
        href={whatsappHref(message)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("whatsapp_click", { label: "doc_checklist", registration_type: structure })}
        className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 self-start btn-pill bg-th-deep px-[1.375rem] text-[0.9375rem] font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-th-deeper"
      >
        Send my checklist on WhatsApp <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}

export function ProcessTabs({
  steps,
  photos,
}: {
  steps: { title: string; body: string; actor?: string }[];
  /** One per step, by path. Decorative: the step says what happens. */
  photos: string[];
}) {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = steps.length - 1;

  const go = (k: number) => {
    setCurrent(k);
    tabs.current[k]?.focus();
  };

  return (
    <div className="flex flex-col gap-6">
      <ol
        role="tablist"
        aria-label="Registration steps"
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:auto-cols-fr lg:grid-flow-col lg:gap-4 lg:px-1"
      >
        {steps.map((s, k) => {
          const on = current === k;
          return (
            <li key={s.title} role="presentation" className="w-[12.5rem] shrink-0 lg:w-auto">
              <button
                ref={(el) => {
                  tabs.current[k] = el;
                }}
                type="button"
                role="tab"
                id={`step-tab-${k}`}
                aria-selected={on}
                aria-controls={`step-panel-${k}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setCurrent(k)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                    e.preventDefault();
                    go(k === last ? 0 : k + 1);
                  } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    go(k === 0 ? last : k - 1);
                  } else if (e.key === "Home") {
                    e.preventDefault();
                    go(0);
                  } else if (e.key === "End") {
                    e.preventDefault();
                    go(last);
                  }
                }}
                className="group/step flex w-full items-start gap-3 rounded-xl py-1.5 pr-2 text-left text-th-ink"
              >
                <span
                  className={cn(
                    "flex h-12 w-12 flex-none items-center justify-center rounded-full border text-base font-medium transition-colors",
                    on
                      ? "border-th-deep bg-th-deep text-white"
                      : "border-th-tint2 bg-th-tint group-hover/step:bg-th-tint2",
                  )}
                >
                  {k + 1}
                </span>
                <span className="min-w-0 flex-1 pt-1">
                  <span className="block text-[0.9375rem] font-semibold leading-[1.3]">{s.title}</span>
                {s.actor ? (
                  <span className="mt-1 block text-xs text-th-muted">{s.actor}</span>
                ) : null}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="grid gap-4 md:grid-cols-[5fr_7fr]">
      <div className="flex min-w-0 flex-col justify-between rounded-[1.125rem] bg-th-deep text-th-on">
        {steps.map((s, k) => (
          <div
            key={s.title}
            role="tabpanel"
            id={`step-panel-${k}`}
            aria-labelledby={`step-tab-${k}`}
            hidden={k !== current}
            className="flex flex-col gap-3.5 p-6 sm:p-9 [&[hidden]]:!hidden"
          >
            <p className="text-sm font-semibold text-th-glow-text">
              Step {k + 1} of {steps.length}
              {s.actor ? ` · ${s.actor}` : ""}
            </p>
            <h3 className="text-2xl font-semibold tracking-[-0.025em] text-white">{s.title}</h3>
            <p className="text-pretty text-base leading-[1.75]">{s.body}</p>
          </div>
        ))}
        <div className="flex flex-wrap gap-2.5 px-6 pb-6 sm:px-9 sm:pb-9">
          <button
            type="button"
            onClick={() => setCurrent((k) => Math.max(0, k - 1))}
            disabled={current === 0}
            className="min-h-12 btn-pill border-[1.5px] border-white/40 px-[1.125rem] text-sm font-semibold text-white transition duration-200 hover:border-white disabled:cursor-not-allowed disabled:opacity-35"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => setCurrent((k) => Math.min(last, k + 1))}
            disabled={current === last}
            className="min-h-12 btn-pill bg-white px-[1.125rem] text-sm font-semibold text-th-link transition duration-200 hover:bg-th-tint disabled:cursor-not-allowed disabled:opacity-35"
          >
            Next step →
          </button>
        </div>
      </div>
      <div className="relative min-h-[16rem] overflow-hidden rounded-[1.125rem] bg-th-mid2 md:min-h-[27rem]">
        {steps.map((s, k) => (
          <Image
            key={s.title}
            src={`/photos/${photos[k % photos.length]}`}
            alt=""
            fill
            hidden={k !== current}
            sizes="(min-width: 1024px) 44rem, 100vw"
            className="object-cover"
          />
        ))}
      </div>
      </div>
    </div>
  );
}
