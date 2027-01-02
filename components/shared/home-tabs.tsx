"use client";

import { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Tabs for the homepage: the two brands and the process stages.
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
  /** Two boxes, or numbered stages. */
  variant: "brands" | "phases";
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
          variant === "brands"
            ? "grid grid-cols-2 gap-3 sm:gap-4"
            : "no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:px-1 lg:grid lg:grid-cols-5"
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
              "group/tab transition-colors duration-200",
              variant === "brands"
                ? "flex min-h-[5rem] items-center gap-3 rounded-[1.125rem] border p-3 text-left sm:min-h-[6rem] sm:gap-5 sm:p-6"
                : "flex min-h-[4.5rem] shrink-0 items-center gap-3.5 pr-4 text-left lg:pr-0",
              variant === "brands" && (i === active
                  ? "border-th-deep bg-th-deep text-white"
                  : "border-th-line bg-white text-th-ink hover:border-th-accent"),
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
