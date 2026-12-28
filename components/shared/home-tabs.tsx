"use client";

import { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Tabs for the homepage: the "what do you need" cards and the process steps.
 *
 * Every panel is in the HTML the server sends, hidden rather than absent, so
 * the links and wording inside a closed one are still there for crawlers.
 * Nothing advances by itself (master rule 24).
 */
export function HomeTabs({
  label,
  variant,
  items,
}: {
  label: string;
  /** Large cards with an icon, or a row of pills. */
  variant: "cards" | "pills";
  items: { key: string; tab: React.ReactNode; panel: React.ReactNode }[];
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = items.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className={
          variant === "cards"
            ? "no-scrollbar -mx-5 flex snap-x gap-3 overflow-x-auto scroll-px-5 px-5 py-1 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0"
            : "flex flex-wrap gap-2"
        }
      >
        {items.map((item, i) => (
          <button
            key={item.key}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "group/tab border transition-colors duration-200",
              variant === "cards"
                ? "flex w-[13rem] shrink-0 snap-start flex-col gap-3.5 rounded-[1.125rem] p-5 text-left lg:w-auto"
                : "min-h-[2.875rem] rounded-full px-5 text-[0.9375rem] font-medium",
              i === active
                ? "border-[#1872a3] bg-[#1872a3] text-white"
                : "border-[#d9e5ed] bg-white text-[#3a4656] hover:border-[#1872a3]",
            )}
          >
            {item.tab}
          </button>
        ))}
      </div>
      {items.map((item, i) => (
        <div
          key={item.key}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
        >
          {item.panel}
        </div>
      ))}
    </div>
  );
}
