"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface PhotoCard {
  title: string;
  body: string;
  image: StaticImageData;
  icon: React.ReactNode;
}

/**
 * A row of photograph cards. From xl one is open and wide and the rest are
 * narrow, and pressing a card opens it. Below xl they are a swipeable row with
 * every card open, since there is no width to trade.
 *
 * The wording of every card is always in the HTML. Nothing opens by itself
 * (master rule 24). Photographs are decorative: the card says what it says
 * without them.
 */
export function PhotoCards({ label, cards }: { label: string; cards: PhotoCard[] }) {
  const [active, setActive] = useState(0);

  return (
    <ul
      aria-label={label}
      className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 xl:mx-0 xl:gap-4 xl:overflow-visible xl:px-0"
    >
      {cards.map((card, i) => {
        const open = i === active;
        return (
          <li
            key={card.title}
            className={cn(
              "group relative isolate h-[25rem] w-[17.5rem] shrink-0 snap-start overflow-hidden rounded-[1.125rem] bg-[#122640] xl:h-[29rem] xl:w-auto xl:min-w-0 xl:shrink xl:basis-0 xl:transition-[flex-grow] xl:duration-500 xl:ease-[cubic-bezier(.16,1,.3,1)]",
              open ? "xl:grow-[2.8]" : "xl:grow",
            )}
          >
            <Image
              src={card.image}
              alt=""
              fill
              sizes="(min-width: 1280px) 34rem, 18rem"
              className="-z-20 object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(12,26,45,.96)_12%,rgba(12,26,45,.72)_45%,rgba(12,26,45,.12)_85%)]"
            />
            <div
              className={cn("absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 text-white", !open && "xl:px-4")}
            >
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#1872a3]"
              >
                {card.icon}
              </span>
              <h3
                className={cn(
                  "text-xl/[1.25] font-bold tracking-[-0.015em] text-white",
                  // Room for "relationships" in the narrow width.
                  !open && "xl:text-base/[1.3]",
                )}
              >{card.title}</h3>
              <p
                id={`photo-card-${i}`}
                className={cn(
                  "text-[0.9375rem] leading-[1.6] text-[#dbe6f0] xl:w-[24rem] xl:max-w-full",
                  !open && "xl:hidden",
                )}
              >
                {card.body}
              </p>
            </div>
            {/* Covers the card so all of it is the target. Only useful where
                cards open and close. */}
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`photo-card-${i}`}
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
