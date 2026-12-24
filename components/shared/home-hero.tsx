import Image from "next/image";
import { Building2, Code2, Compass, ShieldCheck, type LucideIcon } from "lucide-react";
import heroPhoto from "@/public/photos/home-hero.webp";
import { H1_LONG } from "@/lib/typography";

/**
 * Homepage hero and key-facts band, in all three languages: copy left on light
 * grey, photograph right, full bleed.
 *
 * This is the client's approved hero. A navy version with a different
 * photograph was tried on 2026-12-24 and the client asked for this one back
 * the next day, so do not redesign it without being asked.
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
}) {
  return (
    <>
      <section
        aria-labelledby="hero-h"
        className="grid overflow-hidden bg-[#f4f7fa] pt-[5.5rem] sm:pt-24 lg:grid-cols-2"
      >
        <div className="flex flex-col justify-center gap-7 px-5 py-12 sm:px-8 md:py-20 lg:py-24 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))] lg:pr-14">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1872a3]">{eyebrow}</p>
          <div className="flex flex-col gap-3.5">
            <h1 id="hero-h" className={`${H1_LONG} text-[#122640]`}>
              {heading}
            </h1>
            <p className="text-pretty text-lg font-bold leading-[1.35] tracking-[-0.01em] text-[#122640] sm:text-xl">
              {brandLine}
            </p>
          </div>
          {children}
          <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#dde4ec] pt-6">
            {points.map((label, i) => {
              const Icon = POINT_ICONS[i] ?? Compass;
              return (
                <li
                  key={label}
                  className="flex items-center gap-2 text-[0.8125rem] font-medium text-[#122640]"
                >
                  <Icon className="h-[1.125rem] w-[1.125rem] text-[#329fd2]" aria-hidden="true" />
                  {label}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative min-h-[20rem] bg-[#122640] sm:min-h-[28rem] lg:min-h-[40rem]">
          <Image
            src={heroPhoto}
            alt={photoAlt}
            fill
            priority
            placeholder="blur"
            // The column is half the page but stretches to the copy beside it,
            // so the photograph is drawn wider than the column. Measured.
            sizes="(min-width: 1024px) 1180px, (min-width: 640px) 100vw, 480px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,38,64,0)_55%,rgba(18,38,64,0.45))]"
          />
          <div className="absolute bottom-0 right-0 flex max-w-[18rem] flex-col gap-4 bg-[#122640] px-7 py-6 text-white sm:px-8 sm:py-7">
            <p className="text-base/[1.5] font-medium leading-normal sm:text-[1.0625rem]">{statement}</p>
            <span className="h-0.5 w-8 bg-[#329fd2]" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Verified facts only (master rule 13). One <dt> and one <dd> per group,
          the only shape a <dl> allows; the icon lives inside the <dd>. */}
      <section aria-label={factsLabel} className="bg-[#122640] text-white">
        <dl className="mx-auto grid max-w-[1240px] gap-6 px-5 py-8 sm:grid-cols-2 sm:px-8 md:py-10 lg:grid-cols-4">
          {facts.map(({ value, label, icon: Icon }) => (
            <div key={label} className="relative flex min-h-8 flex-col-reverse justify-center pl-12">
              <dt className="mt-0.5 text-sm text-[#c9d6e3]">{label}</dt>
              <dd className="text-xl font-bold tracking-[-0.01em] sm:text-[1.375rem]">
                <Icon
                  className="absolute left-0 top-1/2 h-8 w-8 -translate-y-1/2 text-[#329fd2]"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
