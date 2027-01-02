import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { HERO_WASH } from "@/components/pages/service-kit";
import { cn } from "@/lib/utils";
import heroPhoto from "@/public/photos/registration/benefits.webp";

export interface HeroService {
  title: string;
  body: string;
  href: string;
  icon: LucideIcon;
  /** Path inside public/photos/. */
  image: string;
}

/** Behind the key facts, in the order they are passed. */
const FACT_PHOTOS = [
  "cities/vadodara/palace-domes.webp",
  "cities/rajkot/city-aerial.webp",
  "services/business-consulting-strategy-discussion.webp",
  "home-companyTech.webp",
];

/**
 * Homepage hero, in all three languages: one photograph across the whole
 * screen with a headline, one paragraph and two buttons over it, and a slim
 * row of links along the bottom (client instruction, 2027-01-02: fill the
 * screen, less text). The photograph cards and key facts follow beneath.
 */
export function HomeHero({
  eyebrow,
  heading,
  brandLine,
  children,
  factsLabel,
  facts,
  services,
}: {
  eyebrow: string;
  heading: React.ReactNode;
  brandLine: React.ReactNode;
  /** Supporting copy and the calls to action. */
  children: React.ReactNode;
  factsLabel: string;
  facts: { label: string; value: string; icon: LucideIcon }[];
  services: HeroService[];
}) {
  return (
    <>
      <section
        aria-labelledby="hero-h"
        className="relative isolate flex min-h-[92svh] flex-col overflow-hidden bg-th-deep pt-[7.25rem] text-th-on2 sm:pt-32 lg:min-h-[100svh]"
      >
        <Image
          src={heroPhoto}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="-z-20 object-cover object-[60%_50%]"
        />
        <div aria-hidden="true" className={cn("absolute inset-0 -z-10", HERO_WASH)} />
        <div className="mx-auto flex w-full max-w-[1328px] flex-1 flex-col justify-center px-5 py-10 sm:px-8">
          <p className="text-base font-semibold text-th-glow-text">{eyebrow}</p>
          <h1
            id="hero-h"
            className="mt-4 max-w-[50rem] text-balance text-[2.375rem] font-medium leading-[1.08] tracking-[-0.045em] text-white sm:text-[3.5rem] xl:text-[4.25rem]"
          >
            {heading}
          </h1>
          <p className="mt-5 text-pretty text-lg font-semibold tracking-[-0.01em] text-white sm:text-[1.375rem]">{brandLine}</p>
          <div className="mt-4 flex flex-col items-start gap-8">{children}</div>
        </div>
        <div className="hidden border-t border-white/20 bg-th-deeper/80 lg:block">
          <div className="mx-auto max-w-[1328px] px-8">
            <ul className="grid grid-cols-4 divide-x divide-white/20">
              {services.map(({ title, href, icon: Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex min-h-[5rem] items-center gap-3.5 px-5 text-base font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <Icon className="h-6 w-6 shrink-0 text-th-glow-text" strokeWidth={1.6} aria-hidden="true" />
                    {title}
                    <ArrowRight className="ml-auto h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="bg-th-mist py-12 md:py-16">
        <ul className="mx-auto grid max-w-[1328px] gap-3 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-4">
          {services.map(({ title, body, href, icon: Icon, image }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full flex-col overflow-hidden rounded-[1.125rem] bg-white text-th-body transition-shadow border border-th-line hover:shadow-[0_28px_50px_-26px_rgb(var(--th-darkest)/0.9)]"
              >
                <span className="relative block h-44 overflow-hidden bg-th-mid2">
                  <Image
                    src={`/photos/${image}`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 20rem, (min-width: 640px) 45vw, 100vw"
                    className="photo-zoom object-cover"
                  />
                </span>
                <span className="flex flex-1 flex-col gap-2 px-5 pb-6">
                  <span className="relative -mt-6 flex h-12 w-12 items-center justify-center rounded-xl bg-th-deep text-white ring-4 ring-white">
                    <Icon className="h-[1.375rem] w-[1.375rem]" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="mt-1 flex items-center justify-between gap-3 text-lg font-semibold leading-snug text-th-ink">
                    {title}
                    <ArrowRight
                      className="h-5 w-5 shrink-0 text-th-link transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[0.9375rem] leading-[1.6]">{body}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Verified facts only (master rule 13). One <dt> and one <dd> per group,
          the only shape a <dl> allows; the icon lives inside the <dd>. */}
      <section aria-label={factsLabel} className="border-t border-white/[0.14] bg-th-deeper py-10 text-white md:py-14">
        <div className="mx-auto max-w-[1328px] px-5 sm:px-8">
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {facts.map(({ value, label, icon: Icon }, i) => (
              <div
                key={label}
                className="relative isolate flex min-h-[10.5rem] flex-col-reverse justify-start gap-1 overflow-hidden rounded-[1.125rem] bg-th-deep p-5"
              >
                <dt className="text-sm text-th-on">{label}</dt>
                <dd className="flex flex-col gap-3 text-lg font-semibold tracking-[-0.01em]">
                  <span aria-hidden="true" className="absolute inset-0 -z-10">
                    <Image
                      src={`/photos/${FACT_PHOTOS[i % FACT_PHOTOS.length]}`}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 20rem, (min-width: 640px) 45vw, 100vw"
                      className="object-cover"
                    />
                    <span className="absolute inset-0 bg-[linear-gradient(0deg,rgb(var(--th-deeper)/0.95)_20%,rgb(var(--th-deeper)/0.45)_100%)]" />
                  </span>
                  <Icon className="h-6 w-6 text-th-glow-text" strokeWidth={1.6} aria-hidden="true" />
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
