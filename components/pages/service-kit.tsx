import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getArticle } from "@/lib/blog";
import { blogImage } from "@/lib/blog/images";
import type { Crumb } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { H2, H2_DARK } from "@/lib/typography";
import { TwoTone } from "@/components/ui/two-tone";

/**
 * The service-page design system (service-page brief, section 15).
 *
 * Tokens and pieces lifted from the Business Registration pillar, which was the
 * first page built to the "Raulji" design, so the structure pages, the
 * consulting pillar, the services hub and the compact service pages all read as
 * one site: navy hero, 4px controls, 8px cards, one blue accent, a dash before
 * every eyebrow. Colour values are the pillar's, written out rather than mapped
 * to theme tokens, because that is how the pillar and the homepage set them and
 * two sources for the same blue is how they drift.
 */

export const CONTAINER = "mx-auto max-w-[1328px] px-5 sm:px-8";
export const SECTION = "py-16 md:py-24";
export const EYEBROW =
  "text-base font-semibold text-th-link";
export const EYEBROW_DARK =
  "text-base font-semibold text-th-glow-text";
export { H2, H2_DARK };
export const CARD = "rounded-[1.125rem] border border-th-line bg-white";
export const LIFT =
  "transition duration-300 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-1 hover:border-th-accent hover:shadow-[0_20px_40px_-26px_rgb(var(--th-deeper)/0.4)]";

const BTN =
  "inline-flex min-h-[3.25rem] items-center justify-center gap-2 btn-pill px-6 text-[0.9375rem] transition duration-200";
/** Primary on a dark band. */
export const BTN_LIGHT = `${BTN} bg-white font-bold text-th-ink hover:bg-th-tint`;
/** Secondary on a dark band. */
export const BTN_GHOST_DARK = `${BTN} border-[1.5px] border-th-accent font-semibold text-white hover:bg-th-accent hover:text-th-deeper`;
/** Primary on a light band. */
export const BTN_NAVY = `${BTN} bg-th-deep font-semibold text-white hover:bg-th-deeper`;
/** Secondary on a light band. */
export const BTN_OUTLINE = `${BTN} border-[1.5px] border-th-deep font-semibold text-th-ink hover:bg-th-deeper hover:text-white`;


export function SectionHead({
  eyebrow,
  title,
  id,
  lead,
  dark = false,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  id: string;
  lead?: React.ReactNode;
  dark?: boolean;
  /** Left where the heading shares its row with something else. */
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex max-w-[46rem] flex-col gap-3.5",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      <p className={dark ? EYEBROW_DARK : EYEBROW}>{eyebrow}</p>
      <h2 id={id} className={dark ? H2_DARK : H2}><TwoTone text={title} dark={dark} /></h2>
      {lead ? (
        <p className={cn("max-w-[40rem] text-pretty text-base leading-[1.7]", dark ? "text-th-on" : "text-th-body")}>
          {lead}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Service hero. The photograph fills the screen behind the copy, which is kept
 * to a label, the H1, one short paragraph and the actions (client instruction,
 * 2027-01-02). `aside` sits over the photograph, `wall` on the band beneath.
 */
export function ServiceHero({
  crumbs,
  eyebrow,
  title,
  lead,
  actions,
  photo,
  aside,
  wall,
  id = "service-h1",
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: React.ReactNode;
  lead: string;
  actions: React.ReactNode;
  photo?: { src: string | StaticImageData; alt: string };
  aside?: React.ReactNode;
  wall?: React.ReactNode;
  id?: string;
}) {
  return (
    <>
      <section
        aria-labelledby={id}
        className="relative isolate flex min-h-[88svh] flex-col overflow-hidden bg-th-deep pt-[7.25rem] text-th-on2 sm:pt-32 lg:min-h-[100svh]"
      >
        {photo ? (
          <Image src={photo.src} alt={photo.alt} fill priority sizes="100vw" className="-z-20 object-cover" />
        ) : null}
        <div aria-hidden="true" className={cn("absolute inset-0 -z-10", HERO_WASH)} />
        <div className="mx-auto flex w-full max-w-[1328px] flex-1 flex-col px-5 pb-12 sm:px-8 md:pb-16">
          <div className="[&_a:hover]:text-white [&_a]:text-th-on [&_li]:text-th-on [&_span[aria-current]]:font-semibold [&_span[aria-current]]:text-white [&_svg]:text-th-on3">
            <Breadcrumbs crumbs={crumbs} inline />
          </div>
          <div className={cn("grid flex-1 items-center gap-10 py-8", aside && "lg:grid-cols-[1.25fr_1fr] lg:gap-16")}>
            <div className="flex max-w-[44rem] flex-col items-start">
              <p className={EYEBROW_DARK}>{eyebrow}</p>
              <h1
                id={id}
                className="mt-4 text-balance text-[2.25rem] font-medium leading-[1.08] tracking-[-0.045em] text-white sm:text-[3.25rem] xl:text-[4rem]"
              >
                {title}
              </h1>
              <p className="mt-5 max-w-[37rem] text-pretty text-base leading-[1.7] sm:text-lg/[1.7]">{lead}</p>
              <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
                {actions}
              </div>
            </div>
            {aside}
          </div>
        </div>
      </section>
      {wall ? (
        <div className="bg-th-deeper py-10 text-white md:py-14">
          <div className={CONTAINER}>{wall}</div>
        </div>
      ) : null}
    </>
  );
}

/**
 * Over a hero photograph: solid enough on the copy's side to read against, and
 * clear on the other. Phones have no other side, so the wash is even there.
 */
export const HERO_WASH =
  "bg-th-deep/85 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgb(var(--th-deep)/.97)_0%,rgb(var(--th-deep)/.9)_38%,rgb(var(--th-deep)/.42)_72%,rgb(var(--th-deep)/.2)_100%)]";

/** One cell of a hero wall. Use inside WALL. */
export const WALL = "grid gap-px border border-white/[0.14] bg-white/[0.14]";
export const WALL_CELL =
  "flex h-full flex-col items-center gap-2.5 bg-th-deeper px-4 py-6 text-center text-white transition-colors hover:bg-th-mid";

/** A tinted tray of white tiles, for lists of what a service covers. */
export const TRAY = "rounded-[1.125rem] border border-th-tint2 bg-th-tint p-4 sm:p-6";
export const TILES = "flex flex-wrap gap-px overflow-hidden rounded-xl border border-th-line bg-th-line";

/**
 * FAQ list. Native details/summary, so it opens with the keyboard and works
 * without JavaScript. Every question here is also in the FAQPage schema, and
 * nothing is in the schema that is not visible here.
 */
export function FaqList({
  faqs,
  dark = false,
  idPrefix,
  after,
}: {
  faqs: { q: string; a: string }[];
  /** On a navy band. */
  dark?: boolean;
  /** Gives each row an id, `${idPrefix}-1` and so on, for links to it. */
  idPrefix?: string;
  /** Anything to add under an answer, such as a link. */
  after?: (index: number) => React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "min-w-0 rounded-[1.25rem] border p-2",
        dark ? "border-white/[0.12] bg-white/[0.05]" : "border-th-tint2 bg-th-mist",
      )}
    >
      {faqs.map((item, i) => (
        <details
          key={item.q}
          id={idPrefix ? `${idPrefix}-${i + 1}` : undefined}
          className={cn(
            "group rounded-xl border-t first:border-t-0 open:border-transparent",
            dark ? "border-white/[0.12] open:bg-white/[0.08]" : "border-th-tint2 open:bg-white",
          )}
        >
          <summary className="flex min-h-[3rem] cursor-pointer list-none items-center justify-between gap-5 rounded-xl px-4 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-th-accent sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
            <h3
              className={cn(
                "text-[1.0625rem] font-semibold leading-[1.4]",
                dark ? "text-white" : "text-th-ink",
              )}
            >
              {item.q}
            </h3>
            <span
              aria-hidden="true"
              className={cn(
                "flex h-9 w-9 flex-none items-center justify-center rounded-full transition-[transform,background-color,color] duration-200 group-open:rotate-180",
                dark
                  ? "bg-white/10 text-th-glow-text group-open:bg-white group-open:text-th-ink"
                  : "bg-white text-th-link group-open:bg-th-deep group-open:text-white",
              )}
            >
              <ChevronDown className="h-4 w-4" />
            </span>
          </summary>
          <div className="flex flex-col gap-3 px-4 pb-6 sm:px-6 sm:pr-14">
            <p className={cn("text-[0.9375rem] leading-[1.75]", dark ? "text-th-on2" : "text-th-body")}>
              {item.a}
            </p>
            {after?.(i)}
          </div>
        </details>
      ))}
    </div>
  );
}

/**
 * Related guides with their featured image. Slugs that do not resolve are
 * dropped, so a renamed article cannot leave a dead card behind. The image is
 * decorative here: the card's title already says what the guide is.
 */
export function GuideCards({ slugs }: { slugs: string[] }) {
  const articles = slugs
    .map((slug) => getArticle(slug))
    .filter((article): article is NonNullable<typeof article> => Boolean(article));
  if (!articles.length) return null;

  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {articles.map((article) => {
        const image = blogImage(article.image);
        return (
          <li key={article.slug} className="flex">
            <Link
              href={`/blog/${article.slug}/`}
              className={`flex flex-1 flex-col overflow-hidden ${CARD} ${LIFT}`}
            >
              {image ? (
                <Image
                  src={image.src}
                  alt=""
                  sizes="(min-width: 768px) 24rem, 100vw"
                  className="aspect-[16/9] w-full object-cover"
                />
              ) : null}
              <span className="flex flex-1 flex-col gap-2.5 p-6">
                <span className="text-sm font-semibold text-th-link">
                  {article.category}
                </span>
                <span className="text-lg font-bold leading-[1.35] text-th-ink">
                  {article.title}
                </span>
                <span className="flex-1 text-sm leading-[1.6] text-th-body">
                  {article.excerpt}
                </span>
                <span className="text-sm font-bold text-th-link">
                  Read the guide <span aria-hidden="true">→</span>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
