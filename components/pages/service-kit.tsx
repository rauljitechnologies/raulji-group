import Image from "next/image";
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
  "text-base font-semibold text-[#004c3f]";
export const EYEBROW_DARK =
  "text-base font-semibold text-[#b9d87c]";
export { H2, H2_DARK };
export const CARD = "rounded-[1.125rem] border border-[#dce6d8] bg-white";
export const LIFT =
  "transition duration-300 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-1 hover:border-[#95bf47] hover:shadow-[0_20px_40px_-26px_rgba(0,56,46,0.4)]";

const BTN =
  "inline-flex min-h-[3.25rem] items-center justify-center gap-2 btn-pill px-6 text-[0.9375rem] transition duration-200";
/** Primary on a dark band. */
export const BTN_LIGHT = `${BTN} bg-white font-bold text-[#0e211c] hover:bg-[#e6f1d8]`;
/** Secondary on a dark band. */
export const BTN_GHOST_DARK = `${BTN} border-[1.5px] border-[#95bf47] font-semibold text-white hover:bg-[#95bf47] hover:text-[#00382e]`;
/** Primary on a light band. */
export const BTN_NAVY = `${BTN} bg-[#004c3f] font-semibold text-white hover:bg-[#00382e]`;
/** Secondary on a light band. */
export const BTN_OUTLINE = `${BTN} border-[1.5px] border-[#004c3f] font-semibold text-[#0e211c] hover:bg-[#00382e] hover:text-white`;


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
        <p className={cn("max-w-[40rem] text-pretty text-base leading-[1.7]", dark ? "text-[#cfe3dc]" : "text-[#47554f]")}>
          {lead}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Service hero: breadcrumb, label, H1, a short value proposition and the
 * actions, centred on deep green, over a large framed photograph. The layout is
 * the homepage's (client instruction, 2027-01-02). `wall` is an optional grid
 * of links on the darker band beneath.
 */
export function ServiceHero({
  crumbs,
  eyebrow,
  title,
  lead,
  actions,
  media,
  footnote,
  wall,
  id = "service-h1",
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: React.ReactNode;
  lead: string;
  actions: React.ReactNode;
  media?: React.ReactNode;
  footnote?: React.ReactNode;
  wall?: React.ReactNode;
  id?: string;
}) {
  return (
    <>
      <section
        aria-labelledby={id}
        className="overflow-hidden bg-[#004c3f] pt-[7.25rem] text-[#cfe3dc] sm:pt-32"
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1328px] flex-col items-center px-5 text-center sm:px-8",
            !media && "pb-14 md:pb-20",
          )}
        >
          <div className="[&_a:hover]:text-white [&_a]:text-[#cfe3dc] [&_li]:text-[#cfe3dc] [&_ol]:justify-center [&_span[aria-current]]:font-semibold [&_span[aria-current]]:text-white [&_svg]:text-[#7fa79a]">
            <Breadcrumbs crumbs={crumbs} inline />
          </div>
          <p className={cn(EYEBROW_DARK, "mt-6")}>{eyebrow}</p>
          <h1
            id={id}
            className="mt-4 max-w-[56rem] text-balance text-[2.125rem] font-medium leading-[1.1] tracking-[-0.045em] text-white sm:text-5xl/[1.08] xl:text-[3.625rem]"
          >
            {title}
          </h1>
          <p className="mt-5 max-w-[42rem] text-pretty text-base leading-[1.7] sm:text-lg/[1.7]">{lead}</p>
          <div className="mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            {actions}
          </div>
          {footnote ? (
            <div className="mt-5 flex max-w-[42rem] flex-col gap-1.5 text-[0.8125rem] leading-[1.6] text-[#a9c6bc]">
              {footnote}
            </div>
          ) : null}
          {media ? (
            <div className="mt-10 w-full max-w-[60rem] overflow-hidden rounded-t-[1.375rem] border-[6px] border-b-0 border-[#00261f] shadow-[0_-10px_70px_-20px_rgba(0,0,0,0.6)] sm:border-8 sm:border-b-0 [&>*]:rounded-none [&>*]:border-0">
              {media}
            </div>
          ) : null}
        </div>
      </section>
      {wall ? (
        <div className="border-t border-white/[0.14] bg-[#00382e] py-10 text-white md:py-14">
          <div className={CONTAINER}>{wall}</div>
        </div>
      ) : null}
    </>
  );
}

/** One cell of a hero wall. Use inside WALL. */
export const WALL = "grid gap-px border border-white/[0.14] bg-white/[0.14]";
export const WALL_CELL =
  "flex h-full flex-col items-center gap-2.5 bg-[#00382e] px-4 py-6 text-center text-white transition-colors hover:bg-[#005a4b]";

/** A lime tray of white tiles, for lists of what a service covers. */
export const TRAY = "rounded-[1.125rem] border border-[#d9e8cc] bg-[#e6f1d8] p-4 sm:p-6";
export const TILES = "flex flex-wrap gap-px overflow-hidden rounded-xl border border-[#dce6d8] bg-[#dce6d8]";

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
        dark ? "border-white/[0.12] bg-white/[0.05]" : "border-[#d9e8cc] bg-[#f1f6ea]",
      )}
    >
      {faqs.map((item, i) => (
        <details
          key={item.q}
          id={idPrefix ? `${idPrefix}-${i + 1}` : undefined}
          className={cn(
            "group rounded-xl border-t first:border-t-0 open:border-transparent",
            dark ? "border-white/[0.12] open:bg-white/[0.08]" : "border-[#d9e8cc] open:bg-white",
          )}
        >
          <summary className="flex min-h-[3rem] cursor-pointer list-none items-center justify-between gap-5 rounded-xl px-4 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#95bf47] sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
            <h3
              className={cn(
                "text-[1.0625rem] font-semibold leading-[1.4]",
                dark ? "text-white" : "text-[#0e211c]",
              )}
            >
              {item.q}
            </h3>
            <span
              aria-hidden="true"
              className={cn(
                "flex h-9 w-9 flex-none items-center justify-center rounded-full transition-[transform,background-color,color] duration-200 group-open:rotate-180",
                dark
                  ? "bg-white/10 text-[#b9d87c] group-open:bg-white group-open:text-[#0e211c]"
                  : "bg-white text-[#004c3f] group-open:bg-[#004c3f] group-open:text-white",
              )}
            >
              <ChevronDown className="h-4 w-4" />
            </span>
          </summary>
          <div className="flex flex-col gap-3 px-4 pb-6 sm:px-6 sm:pr-14">
            <p className={cn("text-[0.9375rem] leading-[1.75]", dark ? "text-[#d9e9e3]" : "text-[#47554f]")}>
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
                <span className="text-sm font-semibold text-[#004c3f]">
                  {article.category}
                </span>
                <span className="text-lg font-bold leading-[1.35] text-[#0e211c]">
                  {article.title}
                </span>
                <span className="flex-1 text-sm leading-[1.6] text-[#47554f]">
                  {article.excerpt}
                </span>
                <span className="text-sm font-bold text-[#004c3f]">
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
