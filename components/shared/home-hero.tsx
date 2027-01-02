import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { HeroStage, type StageItem } from "@/components/shared/hero-stage";
import heroPhoto from "@/public/photos/home-hero.webp";

/**
 * Homepage hero and key-facts grid, in all three languages.
 *
 * Centred copy on deep green over a large photograph: the layout and colours
 * of rauljitechnologies.com/shopify-services/, which the client asked for on
 * 2027-01-02. Its conversion figures, rating and dotted ground are not copied
 * (master rules 1, 13 and 24).
 */
export function HomeHero({
  eyebrow,
  heading,
  brandLine,
  children,
  photoAlt,
  factsLabel,
  facts,
  stage,
}: {
  eyebrow: string;
  heading: React.ReactNode;
  brandLine: React.ReactNode;
  /** Supporting copy and the calls to action. */
  children: React.ReactNode;
  photoAlt: string;
  factsLabel: string;
  facts: { label: string; value: string; icon: LucideIcon }[];
  /** Tabs over the photograph. Without them the office towers stand alone. */
  stage?: { label: string; items: StageItem[] };
}) {
  return (
    <>
      <section aria-labelledby="hero-h" className="overflow-hidden bg-[#004c3f] pt-[7.5rem] text-[#cfe3dc] sm:pt-36">
        <div className="mx-auto flex max-w-[1328px] flex-col items-center px-5 text-center sm:px-8">
          <p className="text-base font-semibold text-[#b9d87c]">{eyebrow}</p>
          <h1
            id="hero-h"
            className="mt-5 max-w-[58rem] text-balance text-[2.25rem] font-medium leading-[1.1] tracking-[-0.045em] text-white sm:text-5xl/[1.08] xl:text-[3.875rem]"
          >
            {heading}
          </h1>
          <p className="mt-5 text-pretty text-lg font-semibold tracking-[-0.01em] text-white sm:text-xl">{brandLine}</p>
          <div className="mt-4 flex flex-col items-center gap-6">{children}</div>
          <div className="mt-10 w-full">
            {stage ? (
              <HeroStage {...stage} />
            ) : (
              <div className="relative mx-auto h-[18rem] max-w-[60rem] overflow-hidden rounded-t-[1.375rem] border-[6px] border-b-0 border-[#00261f] sm:h-[26rem]">
                <Image
                  src={heroPhoto}
                  alt={photoAlt}
                  fill
                  priority
                  placeholder="blur"
                  sizes="(min-width: 1024px) 60rem, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Verified facts only (master rule 13). One <dt> and one <dd> per group,
          the only shape a <dl> allows; the icon lives inside the <dd>. */}
      <section aria-label={factsLabel} className="border-t border-white/[0.14] bg-[#00382e] py-10 text-white md:py-14">
        <div className="mx-auto max-w-[1328px] px-5 sm:px-8">
          <dl className="grid gap-px border border-white/[0.14] bg-white/[0.14] sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(({ value, label, icon: Icon }) => (
              <div
                key={label}
                className="flex flex-col-reverse items-center justify-end gap-1 bg-[#00382e] px-4 py-7 text-center"
              >
                <dt className="text-sm text-[#a9c6bc]">{label}</dt>
                <dd className="flex flex-col items-center gap-3 text-lg font-semibold tracking-[-0.01em]">
                  <Icon className="h-6 w-6 text-[#b9d87c]" strokeWidth={1.6} aria-hidden="true" />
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
