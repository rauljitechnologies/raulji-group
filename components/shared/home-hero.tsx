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
  offer,
  card,
}: {
  eyebrow: string;
  heading: React.ReactNode;
  brandLine: React.ReactNode;
  /** Supporting copy and the calls to action. */
  children: React.ReactNode;
  factsLabel: string;
  /** The first is the headquarters, and is set over the photograph. */
  facts: { label: string; value: string; note?: string; icon: LucideIcon }[];
  services: HeroService[];
  /** Shown directly under the hero, above the service cards. */
  offer?: React.ReactNode;
  /** Beside the headline, on the first screen. */
  card?: React.ReactNode;
}) {
  const [base, ...rest] = facts;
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
        <div
          className={cn(
            "mx-auto grid w-full max-w-[1328px] flex-1 items-center gap-10 px-5 py-10 sm:px-8",
            card && "lg:grid-cols-[1.35fr_1fr] lg:gap-12",
          )}
        >
          <div className="min-w-0">
            <p className="text-base font-semibold text-th-glow-text">{eyebrow}</p>
            <h1
              id="hero-h"
              className="mt-4 max-w-[50rem] text-balance text-[2.375rem] font-medium leading-[1.08] tracking-[-0.045em] text-white sm:text-[3.5rem] xl:text-[4rem]"
            >
              {heading}
            </h1>
            <p className="mt-5 text-pretty text-lg font-semibold tracking-[-0.01em] text-white sm:text-[1.375rem]">{brandLine}</p>
            <div className="mt-4 flex flex-col items-start gap-8">{children}</div>
          </div>
          {card}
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

      {offer}

      <div className="bg-white py-12 md:py-16">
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

      {/* Verified facts only (master rule 13). One <dt> and one or two <dd> per
          group, the only shape a <dl> allows. */}
      <section aria-label={factsLabel} className="bg-th-mist py-14 md:py-20">
        <dl className="mx-auto grid max-w-[1328px] gap-4 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:gap-6">
          {base ? (
            <div className="relative isolate flex min-h-[21rem] flex-col justify-end overflow-hidden rounded-[1.5rem] bg-th-mid2 p-6 text-white sm:min-h-[26rem] sm:p-10 lg:row-span-3">
              <dt className="order-1 flex items-center gap-2.5 text-base font-medium text-th-on2">
                <base.icon className="h-5 w-5 text-th-glow-text" strokeWidth={1.8} aria-hidden="true" />
                {base.label}
              </dt>
              <dd className="order-2 mt-2 text-[2rem] font-medium leading-[1.1] tracking-[-0.04em] sm:text-[2.75rem]">
                <span aria-hidden="true" className="absolute inset-0 -z-10">
                  <Image
                    src="/photos/cities/vadodara/laxmi-vilas-palace.webp"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 44rem, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute inset-0 bg-[linear-gradient(0deg,rgb(var(--th-darkest)/.92)_0%,rgb(var(--th-darkest)/.45)_38%,rgb(var(--th-darkest)/0)_68%)]" />
                </span>
                {base.value}
              </dd>
              {base.note ? (
                <dd className="order-3 mt-3 max-w-[32rem] text-base leading-[1.65] text-th-on2">{base.note}</dd>
              ) : null}
            </div>
          ) : null}
          {rest.map(({ label, value, note, icon: Icon }) => (
            <div
              key={label}
              className="grid grid-cols-[3.25rem_1fr] content-center gap-x-5 rounded-[1.5rem] border border-th-line bg-white p-6 sm:p-7"
            >
              <dt className="col-start-2 text-[0.9375rem] text-th-muted">{label}</dt>
              <dd className="col-start-2 mt-0.5 text-xl font-semibold leading-snug tracking-[-0.02em] text-th-ink sm:text-2xl/[1.3]">
                <span
                  aria-hidden="true"
                  className="float-left -ml-[4.5rem] -mt-5 flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-xl bg-th-deep text-white"
                >
                  <Icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                {value}
              </dd>
              {note ? <dd className="col-start-2 mt-1.5 text-[0.9375rem] leading-[1.6] text-th-body">{note}</dd> : null}
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
