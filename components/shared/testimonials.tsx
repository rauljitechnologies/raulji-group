import { TESTIMONIALS } from "@/lib/testimonials";
import { H2 } from "@/lib/typography";

/**
 * Three-column client testimonials. Renders nothing until lib/testimonials.ts
 * holds real, client-approved entries (master rule 13).
 *
 * No Review or AggregateRating schema is emitted: Google does not show review
 * snippets for a business reviewing itself on its own site, and marking these
 * up would be the self-serving structured data master rule 20 warns against.
 */
export function Testimonials({
  sectionClass,
  containerClass,
  eyebrowClass,
}: {
  sectionClass: string;
  containerClass: string;
  eyebrowClass: string;
}) {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-h" className={`bg-[#eef5fa] ${sectionClass}`}>
      <div className={`${containerClass} flex flex-col gap-12`}>
        <div className="flex max-w-[40rem] flex-col gap-3.5">
          <p className={eyebrowClass}>Client Experiences</p>
          <h2 id="testimonials-h" className={H2}>
            In Our Clients&apos; Words
          </h2>
        </div>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <li key={`${t.name}-${t.service}`}>
              <figure className="flex h-full flex-col gap-6 rounded-[1.125rem] border border-[#e3e9ef] bg-white px-7 py-8">
                <span className="w-fit rounded-[4px] bg-[#e8f5fb] px-2.5 py-1 text-xs font-semibold text-[#1872a3]">
                  {t.service}
                </span>
                <blockquote className="flex-1 text-[1.0625rem] leading-[1.7] text-[#122640]">
                  <p>&ldquo;{t.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="border-t border-[#e3e9ef] pt-5 text-sm">
                  <strong className="block text-base font-bold text-[#122640]">{t.name}</strong>
                  {t.role}
                  <span className="block text-[#5b6778]">{t.city}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
