"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A row that is swiped, or moved with two buttons, below lg, and laid out by
 * `className` from lg up, where the buttons are gone.
 */
export function ScrollRow({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const row = useRef<HTMLUListElement>(null);
  const move = (by: 1 | -1) => {
    const el = row.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (el && card) el.scrollBy({ left: by * (card.offsetWidth + 12), behavior: "smooth" });
  };
  const button =
    "flex h-12 w-12 items-center justify-center rounded-full border border-th-line2 bg-white text-th-link transition-colors hover:border-th-deep hover:bg-th-deep hover:text-white";
  return (
    <div>
      <ul
        ref={row}
        aria-label={label}
        className={cn(
          "no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:overflow-visible lg:px-0",
          className,
        )}
      >
        {children}
      </ul>
      <div className="mt-5 flex justify-center gap-3 lg:hidden">
        <button type="button" onClick={() => move(-1)} aria-label="Previous" className={button}>
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Next" className={button}>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
