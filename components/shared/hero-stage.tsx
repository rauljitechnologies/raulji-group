"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StageItem {
  tab: string;
  title: string;
  body: string;
  image: StaticImageData;
  href: string;
  cta: string;
}

/**
 * The large photograph under the homepage hero, with a tab for each part of
 * the group. The photographs either side are the neighbouring tabs' and are
 * decorative. Every panel is in the HTML, and nothing advances by itself.
 */
export function HeroStage({ label, items }: { label: string; items: StageItem[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = items.length;

  const onKeyDown = (e: React.KeyboardEvent) => {
    const next = { ArrowRight: (active + 1) % n, ArrowLeft: (active + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const side = (offset: number, className: string) => {
    const item = items[(active + offset + n) % n];
    if (!item) return null;
    return (
      <div
        aria-hidden="true"
        className={cn(
          "absolute bottom-0 hidden h-[78%] w-[32%] overflow-hidden rounded-t-[1.125rem] border-[6px] border-b-0 border-[#00261f] lg:block",
          className,
        )}
      >
        <Image src={item.image} alt="" fill sizes="26rem" className="object-cover opacity-60" />
      </div>
    );
  };

  return (
    <div className="w-full">
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="flex flex-wrap justify-center gap-x-6 sm:gap-x-9"
      >
        {items.map((item, i) => (
          <button
            key={item.tab}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`stage-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`stage-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "min-h-[2.75rem] border-b-[3px] text-sm font-medium transition-colors focus-visible:outline-white sm:text-[0.9375rem]",
              i === active ? "border-[#95bf47] text-white" : "border-white/20 text-[#cfe3dc] hover:text-white",
            )}
          >
            {item.tab}
          </button>
        ))}
      </div>
      <div className="relative mt-8">
        {side(-1, "left-[2%] -rotate-2")}
        {side(1, "right-[2%] rotate-2")}
        <div className="relative mx-auto h-[24rem] max-w-[50rem] overflow-hidden rounded-t-[1.375rem] border-[6px] border-b-0 border-[#00261f] bg-[#00261f] shadow-[0_-10px_70px_-20px_rgba(0,0,0,0.6)] sm:h-[27rem] sm:border-8 sm:border-b-0">
          {items.map((item, i) => (
            <div
              key={item.tab}
              role="tabpanel"
              id={`stage-panel-${i}`}
              aria-labelledby={`stage-tab-${i}`}
              hidden={i !== active}
              className="absolute inset-0"
            >
              <Image
                src={item.image}
                alt=""
                fill
                priority={i === 0}
                sizes="(min-width: 860px) 50rem, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 flex flex-col items-start justify-end gap-3 bg-[linear-gradient(0deg,rgba(0,30,24,.94)_8%,rgba(0,30,24,.55)_48%,rgba(0,30,24,0)_85%)] p-6 text-left sm:p-10">
                <p className="max-w-[28rem] text-balance text-[1.75rem] font-medium leading-[1.1] tracking-[-0.04em] text-white sm:text-[2.5rem]">
                  {item.title}
                </p>
                <p className="max-w-[28rem] text-[0.9375rem] leading-[1.6] text-[#d9e9e3]">{item.body}</p>
                <Link
                  href={item.href}
                  className="btn-pill mt-1 inline-flex min-h-[2.75rem] items-center gap-2 bg-white px-5 text-sm font-semibold text-[#004c3f] hover:bg-[#e6f1d8]"
                >
                  {item.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
