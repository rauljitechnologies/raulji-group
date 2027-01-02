"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Question {
  who: string;
  text: string;
  /** Two sentences at most, taken from the page it links to. */
  answer: string;
  /** Path inside public/photos/, showing what the question is about. */
  image: string;
  href: string;
  cta: string;
  icon: React.ReactNode;
}

/**
 * Questions, each opening its own photograph, short answer and link. From lg
 * the open one fills the right-hand side; below lg it opens under its question.
 * One is always open. Every answer is in the HTML.
 */
export function QuestionPicker({ questions }: { questions: Question[] }) {
  const [active, setActive] = useState(0);
  return (
    <ul className="flex flex-col gap-2 lg:relative lg:min-h-[41rem]">
      {questions.map((q, i) => {
        const open = i === active;
        return (
          <li key={q.text}>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`question-${i}`}
              onClick={() => setActive(i)}
              className={cn(
                "flex min-h-[4rem] w-full items-center gap-4 rounded-xl border px-4 py-2.5 text-left transition-colors lg:w-[43%]",
                open ? "border-th-deep bg-th-deep text-white" : "border-th-line bg-white text-th-ink hover:border-th-accent",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px]",
                  open ? "bg-white/15 text-white" : "bg-th-tint text-th-link",
                )}
              >
                {q.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className={cn("block text-[0.8125rem]", open ? "text-th-on" : "text-th-muted")}>{q.who}</span>
                <span className="block text-base font-semibold leading-snug">{q.text}</span>
              </span>
              <ChevronDown
                aria-hidden="true"
                className={cn("h-5 w-5 shrink-0 transition-transform lg:-rotate-90", open && "rotate-180 lg:-rotate-90")}
              />
            </button>
            <div
              id={`question-${i}`}
              className={cn(
                "relative isolate mt-2 min-h-[22rem] flex-col justify-end overflow-hidden rounded-[1.25rem] bg-th-mid2 p-6 text-white sm:p-10 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-[54.5%]",
                open ? "flex" : "hidden",
              )}
            >
              <Image
                src={`/photos/${q.image}`}
                alt=""
                fill
                sizes="(min-width: 1024px) 44rem, 100vw"
                className="-z-20 object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(var(--th-darkest)/.95)_0%,rgb(var(--th-darkest)/.78)_36%,rgb(var(--th-darkest)/0)_72%)]"
              />
              <h3 className="text-2xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-[2rem]">{q.text}</h3>
              <p className="mt-3 max-w-[34rem] text-base leading-[1.65] text-th-on2">{q.answer}</p>
              <Link
                href={q.href}
                className="btn-pill mt-5 inline-flex min-h-[3rem] items-center gap-2 self-start bg-white px-5 text-[0.9375rem] font-semibold text-th-link transition-colors hover:bg-th-tint"
              >
                {q.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
