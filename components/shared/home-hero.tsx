import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface HeroService {
  title: string;
  body: string;
  href: string;
  icon: LucideIcon;
}

/**
 * Homepage hero and key-facts grid, in all three languages.
 *
 * Centred copy over four links to what the group does. No photographs: the
 * client asked for them to be taken out of this section on 2027-01-02.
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
      <section aria-labelledby="hero-h" className="overflow-hidden bg-[radial-gradient(120%_90%_at_50%_0%,rgb(var(--th-glow))_0%,rgb(var(--th-deep))_62%)] pt-[7.5rem] text-th-on sm:pt-36">
        <div className="mx-auto flex max-w-[1328px] flex-col items-center px-5 text-center sm:px-8">
          <p className="text-base font-semibold text-th-glow-text">{eyebrow}</p>
          <h1
            id="hero-h"
            className="mt-5 max-w-[58rem] text-balance text-[2.25rem] font-medium leading-[1.1] tracking-[-0.045em] text-white sm:text-5xl/[1.08] xl:text-[3.875rem]"
          >
            {heading}
          </h1>
          <p className="mt-5 text-pretty text-lg font-semibold tracking-[-0.01em] text-white sm:text-xl">{brandLine}</p>
          <div className="mt-4 flex flex-col items-center gap-6">{children}</div>
          <ul className="mt-12 grid w-full gap-3 pb-14 text-left sm:grid-cols-2 md:mt-16 md:pb-20 lg:grid-cols-4 lg:gap-4">
            {services.map(({ title, body, href, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex h-full flex-col gap-3 rounded-[1.125rem] border border-white/[0.14] bg-white/[0.06] p-6 transition-colors hover:border-white hover:bg-white"
                >
                  <span className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-th-accent text-th-ink">
                      <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <ArrowRight
                      className="h-5 w-5 text-th-glow-text transition group-hover:translate-x-1 group-hover:text-th-link"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-1 text-lg font-semibold leading-snug text-white group-hover:text-th-ink">{title}</span>
                  <span className="text-[0.9375rem] leading-[1.6] group-hover:text-th-body">{body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Verified facts only (master rule 13). One <dt> and one <dd> per group,
          the only shape a <dl> allows; the icon lives inside the <dd>. */}
      <section aria-label={factsLabel} className="border-t border-white/[0.14] bg-th-deeper py-10 text-white md:py-14">
        <div className="mx-auto max-w-[1328px] px-5 sm:px-8">
          <dl className="grid gap-px border border-white/[0.14] bg-white/[0.14] sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(({ value, label, icon: Icon }) => (
              <div
                key={label}
                className="flex flex-col-reverse items-center justify-end gap-1 bg-th-deeper px-4 py-7 text-center"
              >
                <dt className="text-sm text-th-on3">{label}</dt>
                <dd className="flex flex-col items-center gap-3 text-lg font-semibold tracking-[-0.01em]">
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
