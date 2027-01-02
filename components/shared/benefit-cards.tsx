"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * "Why Raulji Group": drawn cards on green. From xl one is open, white and
 * wide, and pressing another opens it. Below xl they are a swipeable row with
 * every card open. The wording of each is always in the HTML.
 */
export function BenefitCards({
  label,
  cards,
}: {
  label: string;
  cards: { title: string; body: string; tag: string; icon: React.ReactNode; lines: [string, string][] }[];
}) {
  const [active, setActive] = useState(0);
  return (
    <ul
      aria-label={label}
      className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 xl:mx-0 xl:overflow-visible xl:px-0"
    >
      {cards.map((card, i) => {
        const open = i === active;
        return (
          <li
            key={card.title}
            className={cn(
              "relative flex h-[30rem] w-[18.5rem] shrink-0 snap-start flex-col overflow-hidden rounded-[1.125rem] border p-4 xl:w-auto xl:min-w-0 xl:shrink xl:basis-0 xl:transition-[flex-grow] xl:duration-500 xl:ease-[cubic-bezier(.3,.7,.1,1)]",
              open
                ? "border-white bg-white text-[#47554f] xl:grow-[2.4]"
                : "border-white/[0.14] bg-[#005a4b] text-[#bfd8d0] xl:grow",
            )}
          >
            <div
              aria-hidden="true"
              className={cn("flex flex-1 flex-col rounded-xl p-4", open ? "bg-[#edf5e3]" : "bg-[#003e33]")}
            >
              <span className="flex items-center gap-3 text-[0.8125rem]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#d9e8cc] text-[#004c3f]">
                  {card.icon}
                </span>
                {card.tag}
              </span>
              <span className="m-auto flex w-full max-w-[23rem] flex-col gap-2 pt-4">
                {card.lines.map(([name, state]) => (
                  <span
                    key={name}
                    className={cn(
                      "flex min-h-[2.75rem] items-center gap-2.5 rounded-[10px] border px-3 py-1.5 text-[0.8125rem] font-medium leading-tight",
                      open ? "border-[#dce6d8] bg-white text-[#0e211c]" : "border-white/10 bg-[#0b5f50] text-white",
                    )}
                  >
                    <span className={cn("h-2.5 w-2.5 shrink-0 rounded-full", open ? "bg-[#004c3f]" : "bg-[#95bf47]")} />
                    {name}
                    <span className={cn("ml-auto text-right font-normal", open ? "text-[#55635c]" : "text-[#bfd8d0] xl:hidden")}>
                      {state}
                    </span>
                  </span>
                ))}
              </span>
            </div>
            <h3
              className={cn(
                "mt-5 flex items-center justify-between gap-2 px-1 text-lg/[1.3] font-semibold tracking-[-0.01em]",
                open ? "text-[#0e211c]" : "text-white",
              )}
            >
              {card.title}
              {open ? null : <Plus className="hidden h-4 w-4 shrink-0 text-[#b9d87c] xl:block" aria-hidden="true" />}
            </h3>
            <p
              id={`benefit-${i}`}
              className={cn("mt-2 px-1 pb-2 text-[0.9375rem] leading-[1.6]", !open && "xl:hidden")}
            >
              {card.body}
            </p>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`benefit-${i}`}
              aria-label={card.title}
              onClick={() => setActive(i)}
              className="absolute inset-0 hidden rounded-[1.125rem] focus-visible:outline-offset-[-4px] xl:block"
            />
          </li>
        );
      })}
    </ul>
  );
}
