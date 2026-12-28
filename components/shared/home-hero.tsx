import Image from "next/image";
import Link from "next/link";
import { Building2, Code2, Compass, ShieldCheck, type LucideIcon } from "lucide-react";
import heroPhoto from "@/public/photos/home-hero.webp";

/**
 * Homepage hero and key-facts band, in all three languages: the office
 * towers across the full width, washed to a light ground behind the copy.
 *
 * The client chose this on 2026-12-28, light over navy, when the site took on
 * the layout language of Raulji Technologies. A navy version had been tried on
 * 2026-12-24 and turned down too, so do not redesign it without being asked.
 */
const POINT_ICONS = [Compass, Building2, ShieldCheck, Code2];

export function HomeHero({
  eyebrow,
  heading,
  brandLine,
  children,
  points,
  photoAlt,
  statement,
  factsLabel,
  facts,
  aside,
  callouts,
}: {
  eyebrow: string;
  heading: React.ReactNode;
  brandLine: React.ReactNode;
  /** Supporting copy and the calls to action. */
  children: React.ReactNode;
  /** Consulting, registration, insurance, technology, in that order. */
  points: string[];
  photoAlt: string;
  statement: string;
  factsLabel: string;
  facts: { label: string; value: string; icon: LucideIcon }[];
  /** Optional card over the photograph, in place of the brand statement. */
  aside?: React.ReactNode;
  /** Three services set over the photograph from lg, in place of `points`. */
  callouts?: { title: string; body: string; href: string; icon: LucideIcon }[];
}) {
  return (
    <>
      <section
        aria-labelledby="hero-h"
        className="relative isolate overflow-hidden bg-[#f0f6fa] pt-[6.5rem] sm:pt-28"
      >
        {/* Below lg the photograph sits under the copy; from lg it runs the full
            width behind it, and the wash keeps the copy on a plain ground. */}
        <div className="mx-auto grid max-w-[1328px] gap-10 px-5 pb-10 pt-8 sm:px-8 lg:min-h-[40rem] lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-14 lg:pb-14 lg:pt-8">
          <div className="flex flex-col gap-6 self-center">
            <p className="text-[1.0625rem] font-semibold text-[#1872a3]">{eyebrow}</p>
            <div className="flex flex-col gap-4">
              <h1
                id="hero-h"
                className="text-balance text-[2.125rem] font-bold leading-[1.1] tracking-[-0.03em] text-[#122640] sm:text-5xl/[1.08] xl:text-[3.5rem]"
              >
                {heading}
              </h1>
              <p className="text-pretty text-lg font-bold leading-[1.35] tracking-[-0.01em] text-[#122640] sm:text-xl">
                {brandLine}
              </p>
            </div>
            {children}
            <ul className={`mt-1 flex flex-wrap gap-x-6 gap-y-3 ${callouts ? "lg:hidden" : ""}`}>
              {points.map((label, i) => {
                const Icon = POINT_ICONS[i] ?? Compass;
                return (
                  <li key={label} className="flex items-center gap-2 text-sm font-medium text-[#122640]">
                    <Icon className="h-[1.125rem] w-[1.125rem] text-[#1872a3]" aria-hidden="true" />
                    {label}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={`relative -mx-5 flex min-h-[20rem] items-end px-5 pb-5 sm:-mx-8 sm:min-h-[26rem] sm:px-8 sm:pb-8 lg:static lg:mx-0 lg:min-h-0 lg:flex-col lg:items-end ${callouts ? "lg:justify-between" : "lg:justify-end"} lg:gap-10 lg:self-stretch lg:p-0`}>
            <div className="absolute inset-0 -z-10">
              <Image
                src={heroPhoto}
                alt={photoAlt}
                fill
                priority
                placeholder="blur"
                sizes="100vw"
                className="object-cover lg:object-[70%_50%]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 hidden bg-[linear-gradient(90deg,#f0f6fa_38%,rgba(240,246,250,0.86)_54%,rgba(240,246,250,0)_80%)] lg:block"
              />
            </div>
            {callouts ? (
              <ul className="hidden w-full flex-col gap-4 pt-6 lg:flex">
                {callouts.map(({ title, body, href, icon: Icon }, i) => (
                  <li key={title} className={["self-start", "self-end", "self-center"][i % 3]}>
                    <Link
                      href={href}
                      className="flex items-center gap-3 rounded-2xl bg-[#122640] py-2.5 pl-2.5 pr-5 text-white shadow-[0_18px_40px_-20px_rgba(12,26,45,0.7)] transition-colors hover:bg-[#1872a3]"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1872a3]"
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.7} />
                      </span>
                      <span className="flex flex-col">
                        <span className="text-[0.9375rem] font-semibold leading-tight">{title}</span>
                        <span className="mt-0.5 text-[0.8125rem] leading-tight text-[#d5e0ea]">{body}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
            {aside ?? (
              <p className="max-w-[20rem] rounded-[1.125rem] bg-[#122640] p-6 text-base/[1.5] font-medium text-white">
                {statement}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Verified facts only (master rule 13). One <dt> and one <dd> per group,
          the only shape a <dl> allows; the icon lives inside the <dd>. */}
      <section aria-label={factsLabel} className="bg-[#122640] text-white">
        <dl className="mx-auto grid max-w-[1328px] px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {facts.map(({ value, label, icon: Icon }) => (
            <div
              key={label}
              className="relative flex min-h-[5.5rem] flex-col-reverse justify-center border-t border-white/[0.14] pl-16 first:border-t-0 sm:[&:nth-child(2)]:border-t-0 lg:min-h-[7.5rem] lg:border-l lg:border-t-0 lg:pl-[5.75rem] lg:first:border-l-0 lg:first:pl-16"
            >
              <dt className="mt-0.5 text-sm text-[#c9d6e3]">{label}</dt>
              <dd className="text-lg font-bold tracking-[-0.01em]">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#7cc8ec] lg:left-7 lg:[div:first-child>dd>&]:left-0"
                >
                  <Icon className="h-[1.375rem] w-[1.375rem]" strokeWidth={1.6} />
                </span>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
