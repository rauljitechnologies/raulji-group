import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface HeroService {
  title: string;
  body: string;
  href: string;
  icon: LucideIcon;
  /** Path inside public/photos/. */
  image: string;
}

/** The three photographs beside the headline: consulting, paperwork, Vadodara. */
const COLLAGE = [
  "services/business-consulting-india.webp",
  "city-services/check-vendor-form.webp",
  "cities/vadodara/laxmi-vilas-palace.webp",
];

/** Behind the key facts, in the order they are passed. */
const FACT_PHOTOS = [
  "cities/vadodara/palace-domes.webp",
  "cities/rajkot/city-aerial.webp",
  "services/business-consulting-strategy-discussion.webp",
  "home-companyTech.webp",
];

/**
 * Homepage hero and key-facts grid, in all three languages.
 *
 * Copy beside three photographs, then a photograph card for each part of the
 * group. The client asked for photographs here again on 2027-01-02, having had
 * them taken out the same day. They are decorative, so their alt text is empty.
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
        className="overflow-hidden bg-[radial-gradient(90%_110%_at_85%_0%,rgb(var(--th-accent))_0%,rgb(var(--th-glow))_34%,rgb(var(--th-deep))_78%)] pt-[7.25rem] text-th-on sm:pt-36"
      >
        <div className="mx-auto grid max-w-[1328px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.12fr_1fr] lg:gap-14">
          <div className="flex min-w-0 flex-col items-start">
            <p className="text-base font-semibold text-th-glow-text">{eyebrow}</p>
            <h1
              id="hero-h"
              className="mt-4 text-balance text-[2.25rem] font-medium leading-[1.1] tracking-[-0.045em] text-white sm:text-5xl/[1.08] xl:text-[3.625rem]"
            >
              {heading}
            </h1>
            <p className="mt-5 text-pretty text-lg font-semibold tracking-[-0.01em] text-white sm:text-xl">{brandLine}</p>
            <div className="mt-4 flex w-full flex-col items-start gap-6">{children}</div>
          </div>
          <div className="relative mx-auto h-[22rem] w-full max-w-[36rem] sm:h-[30rem] lg:h-[34rem]">
            <div className="absolute inset-y-0 right-0 w-[78%] overflow-hidden rounded-[1.5rem] border-[6px] border-white/20 bg-th-mid2">
              <Image
                src={`/photos/${COLLAGE[0]}`}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 28rem, 78vw"
                className="object-cover object-[62%_50%]"
              />
            </div>
            <div className="absolute left-0 top-[9%] h-[36%] w-[44%] overflow-hidden rounded-[1.125rem] border-[6px] border-white bg-th-mid2 shadow-[0_26px_50px_-24px_rgb(var(--th-darkest)/0.9)]">
              <Image src={`/photos/${COLLAGE[1]}`} alt="" fill sizes="(min-width: 1024px) 16rem, 44vw" className="object-cover" />
            </div>
            <div className="absolute bottom-[7%] left-[5%] h-[34%] w-[50%] overflow-hidden rounded-[1.125rem] border-[6px] border-white bg-th-mid2 shadow-[0_26px_50px_-24px_rgb(var(--th-darkest)/0.9)]">
              <Image src={`/photos/${COLLAGE[2]}`} alt="" fill sizes="(min-width: 1024px) 18rem, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
        <ul className="mx-auto mt-12 grid max-w-[1328px] gap-3 px-5 pb-14 sm:grid-cols-2 sm:px-8 md:mt-16 md:pb-20 lg:grid-cols-4 lg:gap-4">
          {services.map(({ title, body, href, icon: Icon, image }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full flex-col overflow-hidden rounded-[1.125rem] bg-white text-th-body transition-shadow hover:shadow-[0_28px_50px_-26px_rgb(var(--th-darkest)/0.9)]"
              >
                <span className="relative block h-36 overflow-hidden bg-th-mid2">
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
      </section>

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
