import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import giftCity from "@/public/photos/cities/gandhinagar/gift-city.webp";

/**
 * Homepage hero, in all three languages.
 *
 * The headline and the case for it sit side by side on navy, then one wide
 * photograph runs the full measure below them. The photograph is GIFT City in
 * Gandhinagar: a real business district in the group's home state, in place of
 * the anonymous glass towers that were here (master rule 1). It is captioned
 * so nobody takes it for a Raulji Group office.
 */
export function HomeHero({
  eyebrow,
  heading,
  brandLine,
  children,
  photoAlt,
  photoCaption,
  factsLabel,
  facts,
}: {
  eyebrow: string;
  heading: React.ReactNode;
  brandLine: React.ReactNode;
  /** Supporting copy and the calls to action. */
  children: React.ReactNode;
  photoAlt: string;
  photoCaption: string;
  factsLabel: string;
  facts: { label: string; value: string; icon: LucideIcon }[];
}) {
  return (
    <>
      <section aria-labelledby="hero-h" className="bg-[#0c1a2d] pt-[6.75rem] text-white sm:pt-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid gap-x-16 gap-y-7 py-10 sm:py-14 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:py-16">
            <div className="flex min-w-0 flex-col gap-5">
              <p className="text-sm font-semibold text-[#7cc8ec]">{eyebrow}</p>
              <h1
                id="hero-h"
                className="text-balance text-[2.125rem] font-extrabold leading-[1.1] tracking-[-0.028em] text-white sm:text-5xl/[1.08] lg:text-[3.5rem]"
              >
                {heading}
              </h1>
              <p className="text-pretty text-lg font-bold leading-snug text-white/90 sm:text-xl">{brandLine}</p>
            </div>
            <div className="flex min-w-0 flex-col gap-5 text-[#c9d6e3]">{children}</div>
          </div>
        </div>
        <figure className="relative mx-auto max-w-[1440px]">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#122640] sm:aspect-[16/9] lg:aspect-[21/8]">
            <Image
              src={giftCity}
              alt={photoAlt}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1440px) 1440px, (min-width: 640px) 100vw, 640px"
              className="object-cover object-[22%_40%] lg:object-[50%_42%]"
            />
          </div>
          <figcaption className="absolute bottom-0 left-0 bg-[#0c1a2d] px-4 py-2 text-xs text-[#c9d6e3] sm:px-5">
            {photoCaption}
          </figcaption>
        </figure>
      </section>

      {/* Verified facts only (master rule 13). One <dt> and one <dd> per group,
          the only shape a <dl> allows. */}
      <section aria-label={factsLabel} className="border-b border-[#e3e9ef] bg-white">
        <dl className="mx-auto grid max-w-[1240px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {facts.map(({ value, label, icon: Icon }, i) => (
            <div
              key={label}
              className={`relative flex flex-col-reverse justify-end gap-1 border-[#e3e9ef] py-6 pr-3 md:py-8 ${
                i % 2 ? "border-l pl-4 sm:pl-6" : "lg:pl-6 lg:first:pl-0"
              } ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="text-[0.8125rem] text-[#5b6778] sm:text-sm">{label}</dt>
              <dd className="text-base font-bold leading-snug tracking-[-0.01em] text-[#122640] sm:text-xl">
                <Icon className="mb-3 h-6 w-6 text-[#1872a3]" strokeWidth={1.5} aria-hidden="true" />
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
