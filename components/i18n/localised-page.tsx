import { Fragment } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Compass, FileText, Layers, MapPin, MessageCircle, Phone, Route, ShieldCheck, X } from "lucide-react";
import aerial from "@/public/photos/cities/rajkot/city-aerial.webp";
import giftCity from "@/public/photos/cities/gandhinagar/gift-city.webp";
import industry from "@/public/photos/city-services/hero-industry.webp";
import palace from "@/public/photos/cities/vadodara/laxmi-vilas-palace.webp";
import documents from "@/public/photos/city-services/documents.webp";
import consulting from "@/public/photos/home-consulting.webp";
import boardroom from "@/public/photos/services-hub/structures.webp";
import workspace from "@/public/photos/services-hub/insurance.webp";
import office from "@/public/photos/services-hub/pvt-compliance.webp";
import owner from "@/public/photos/services-hub/llp-compliance.webp";
import partners from "@/public/photos/services-hub/registration.webp";
import meeting from "@/public/photos/services-hub/stage.webp";
import { LeadForm } from "@/components/forms/lead-form";
import { FaqList, HERO_WASH, TRAY } from "@/components/pages/service-kit";
import { StructureCard } from "@/components/shared/structure-cards";
import { PhotoBand } from "@/components/shared/photo-band";
import { PAGE_PHOTOS } from "@/lib/page-photos";
import { HomeHero } from "@/components/shared/home-hero";
import { JsonLd } from "@/components/ui/json-ld";
import { TrackedLink } from "@/components/ui/tracked-link";
import { getArticle, getRelated, type Article } from "@/lib/blog";
import { CITIES } from "@/lib/cities";
import { CITY_INDEX, findCityBySlug } from "@/lib/city-index";
import { cityHeroPhoto } from "@/lib/i18n/city-photo";
import { CLIENTS } from "@/lib/clients";
import { getChrome, getFormCopy } from "@/lib/i18n/chrome";
import { LOCALE_META, localePath, type TranslatedLocale } from "@/lib/i18n/config";
import { CITY_NAMES, LABELS } from "@/lib/i18n/labels";
import { getPage } from "@/lib/i18n/pages";
import type { Block, Item, PageContent, PageImage } from "@/lib/i18n/types";
import { ORG_ID, abs, articleSchema, breadcrumbSchema, faqSchema, graph, personSchema, webPageSchema, type Crumb } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { LEADERSHIP, SITE, mailHref, whatsappHref } from "@/lib/site";
import { H2, H2_DARK } from "@/lib/typography";
import { cn } from "@/lib/utils";

/**
 * The template for every Hindi and Gujarati page.
 *
 * One template, because what differs between these pages is the content, and
 * the content is typed (lib/i18n/types.ts). It uses the English site's
 * colours, controls and type scale, with the leading Indic scripts need set in
 * app/globals.css.
 */

const PHOTOS: Record<PageImage, StaticImageData> = {
  gift: giftCity,
  palace,
  consulting,
  boardroom,
  office,
  documents,
  partners,
  owner,
  aerial,
  industry,
  workspace,
  meeting,
};

/** The homepage hero cards: consulting, registration, GST, insurance. */
const HERO_IMAGES = [
  "services/business-consulting-structure-options.webp",
  "services-hub/registration.webp",
  "services/gst-registration-gstin-on-laptop.webp",
  "services/insurance-advisory.webp",
];

const STRUCTURE_BAND: Record<string, { file: string }[]> = {
  "/services/": [
    { file: "services/business-consulting-strategy-discussion.webp" },
    { file: "city-services/check-vendor-form.webp" },
    { file: "services/gst-registration-shop-owner-counter.webp" },
  ],
  "/services/business-consulting/": [
    { file: "services/business-consulting-india.webp" },
    { file: "services/business-consulting-growth-planning.webp" },
    { file: "services/business-consulting-founder-decision.webp" },
  ],
  "/services/pvt-registration/": [
    { file: "services/private-limited-company-registration-india.webp" },
    { file: "services/private-limited-company-startup-team-planning.webp" },
    { file: "services/private-limited-company-directors-meeting.webp" },
  ],
  "/services/llp-registration/": [
    { file: "services/llp-registration-india.webp" },
    { file: "services/llp-partners-business-agreement.webp" },
    { file: "services/llp-registration-documents.webp" },
  ],
  "/services/partnership-registration/": [
    { file: "services/partnership-firm-registration-india.webp" },
    { file: "services/partnership-firm-partners-roles.webp" },
    { file: "services/partnership-deed-review.webp" },
  ],
  "/services/proprietorship-registration/": [
    { file: "services/proprietorship-registration-india.webp" },
    { file: "services/sole-proprietor-working-independently.webp" },
    { file: "services/proprietorship-small-business-owner.webp" },
  ],
};

/**
 * Text on the generated share card stays English. The card renderer has no
 * Devanagari or Gujarati shaping, and would print the letters unjoined.
 */
const OG_HEADLINE: Record<string, string> = {
  "/": SITE.tagline,
  "/services/": "Business Consulting and Registration Services",
  "/services/business-consulting/": "Business Consulting Services",
  "/services/business-registration/": "Business Registration in India",
  "/services/pvt-registration/": "Private Limited Company Registration",
  "/services/llp-registration/": "LLP Registration",
  "/services/partnership-registration/": "Partnership Firm Registration",
  "/services/proprietorship-registration/": "Proprietorship Registration",
  "/services/gst-registration/": "GST Registration and GST Certificate",
  "/services/pvt-compliance/": "Private Limited Company Compliance",
  "/services/llp-compliance/": "LLP Annual Compliance",
  "/services/insurance/": "Business Insurance Advisory",
  "/compare/": "Compare Business Structures",
  "/gujarat/": "Business Registration in Gujarat",
  "/about/": "About Raulji Group",
  "/faqs/": "Business Registration FAQs",
  "/contact/": "Contact Raulji Group",
  "/team/": "The people behind Raulji Group",
  "/our-clients/": "The businesses we work with",
  "/services/it/": "IT and Digital Solutions",
  "/services/digital/": "Digital Marketing Services",
  "/privacy/": "Privacy Policy",
  "/terms/": "Terms of Service",
  "/disclaimer/": "Disclaimer",
};

const CONTAINER = "mx-auto max-w-[1328px] px-5 sm:px-8";
const BTN =
  "inline-flex min-h-[3.25rem] items-center justify-center gap-2 btn-pill px-6 text-base font-semibold transition-colors";
const BTN_LIGHT = `${BTN} bg-white text-th-ink hover:bg-th-tint`;
const BTN_GHOST = `${BTN} border-[1.5px] border-white/40 text-white hover:border-white hover:bg-white/5`;

export function localisedMetadata(locale: TranslatedLocale, path: string) {
  const page = getPage(locale, path);
  const city = cityFor(path);
  const article = articleFor(path);
  return pageMeta({
    title: page.title,
    description: page.description,
    path: localePath(path, locale),
    type: article ? "article" : "website",
    ogHeadline: article ? article.title : city ? `Business Registration in ${city.name}` : OG_HEADLINE[path],
  });
}

/** The English article behind a guide: its dates, author and sources. */
const articleFor = (path: string) => getArticle(path.match(/^\/blog\/([^/]+)\/$/)?.[1] ?? "");

/** The city a path belongs to, or undefined. */
const cityFor = (path: string) => findCityBySlug(path.replace(/\//g, ""));

function crumbsFor(locale: TranslatedLocale, path: string, page: PageContent): Crumb[] {
  const t = LABELS[locale];
  const crumbs: Crumb[] = [{ name: t.home, path: localePath("/", locale) }];
  if (path.startsWith("/services/") && path !== "/services/") {
    crumbs.push({ name: t.services, path: localePath("/services/", locale) });
  }
  if (cityFor(path)) {
    crumbs.push({ name: getPage(locale, "/gujarat/").crumb, path: localePath("/gujarat/", locale) });
  }
  if (articleFor(path)) {
    crumbs.push({ name: getPage(locale, "/blog/").crumb, path: localePath("/blog/", locale) });
  }
  crumbs.push({ name: page.crumb, path: localePath(path, locale) });
  return crumbs;
}

export function LocalisedPage({ locale, path }: { locale: TranslatedLocale; path: string }) {
  const page = getPage(locale, path);
  const t = LABELS[locale];
  const chrome = getChrome(locale);
  const url = localePath(path, locale);
  const isHome = path === "/";
  const isContact = path === "/contact/";
  const city = cityFor(path);
  const isLegal = !page.cta;
  const article = articleFor(path);
  // The insurance guides are answered by the Chairman on a separate number.
  const phone = article?.author.phone ?? SITE.phone;
  const photo = city ? cityHeroPhoto(city.slug) : page.image ? PHOTOS[page.image] : undefined;
  const crumbs = crumbsFor(locale, path, page);

  const nodes: object[] = [
    {
      ...webPageSchema({ path: url, name: page.title }),
      description: page.description,
      inLanguage: LOCALE_META[locale].htmlLang,
    },
  ];
  if (!isHome) nodes.push(breadcrumbSchema(crumbs));
  if (city || (path.startsWith("/services/") && path !== "/services/")) {
    nodes.push({
      "@type": "Service",
      "@id": `${abs(url)}#service`,
      name: page.h1,
      description: page.description,
      url: abs(url),
      provider: { "@id": ORG_ID },
      areaServed: [
        ...(city ? [{ "@type": "City", name: city.name }] : []),
        { "@type": "AdministrativeArea", name: "Gujarat" },
        { "@type": "Country", name: "India" },
      ],
    });
  }
  if (article) {
    nodes.push({
      ...articleSchema({
        title: page.h1,
        description: page.description,
        slug: article.slug,
        published: article.published,
        updated: article.updated,
        author: article.category === "Insurance Awareness" ? "chairman" : "organization",
      }),
      url: abs(url),
      mainEntityOfPage: { "@type": "WebPage", "@id": abs(url) },
      inLanguage: LOCALE_META[locale].htmlLang,
    });
    if (article.category === "Insurance Awareness") nodes.push(personSchema());
  }
  if (page.faqs?.length) nodes.push(faqSchema(page.faqs.map(([q, a]) => ({ q, a }))));

  // On the homepage the first set of cards is the hero's links, not a section.
  const first = page.blocks[0];
  const stage = isHome && first?.t === "cards" ? first : undefined;
  const blocks = stage ? page.blocks.slice(1) : page.blocks;

  // Captions are English, so a translated page shows the photographs without them.
  const band = (PAGE_PHOTOS[path] ?? STRUCTURE_BAND[path])?.map(({ file }) => ({ file, alt: "" }));

  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a href="#enquiry" className={BTN_LIGHT}>
        {chrome.cta}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
      <TrackedLink
        href={`tel:${phone.e164}`}
        event="phone_click"
        params={{ label: `${locale}_hero` }}
        className={BTN_GHOST}
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        {phone.display}
      </TrackedLink>
    </div>
  );

  return (
    <div
      data-theme={path === "/services/pvt-registration/" ? "navy" : path === "/services/llp-registration/" ? "teal" : undefined}
      className="bg-white text-[1.0625rem] text-th-body">
      <JsonLd data={graph(...nodes)} />

      {isHome ? (
        <HomeHero
          eyebrow={page.eyebrow}
          heading={page.h1}
          brandLine={
            <>
              {t.brand[0]} <span className="text-th-glow-text">{t.brand[1]}</span>
            </>
          }
          factsLabel={t.glance}
          facts={(page.glance ?? []).map(([label, value], i) => ({
            label,
            value,
            icon: [MapPin, Route, Compass, Layers][i] ?? Layers,
          }))}
          services={(stage?.items ?? []).map(([title, body, href], i) => ({
            title,
            body,
            href: localePath(href ?? "/services/", locale),
            icon: [Compass, Layers, FileText, ShieldCheck][i] ?? Layers,
            image: HERO_IMAGES[i % HERO_IMAGES.length] ?? "home-consulting.webp",
          }))}
        >
          <p className="max-w-[34rem] text-pretty text-lg leading-[1.75]">{page.lead}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#enquiry" className={`${BTN} bg-white text-th-link hover:bg-th-tint`}>
              {chrome.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href={localePath("/services/", locale)}
              className={`${BTN} border-[1.5px] border-white/50 text-white hover:border-white`}
            >
              {t.explore}
            </Link>
          </div>
        </HomeHero>
      ) : (
        <section
          aria-labelledby="page-h1"
          className={cn(
            "relative isolate flex flex-col overflow-hidden bg-th-deep pt-[7.25rem] text-white sm:pt-32",
            photo && "min-h-[80svh] lg:min-h-[100svh]",
          )}
        >
          {photo ? (
            <>
              <Image
                src={photo}
                alt={page.alt ?? ""}
                fill
                priority
                placeholder="blur"
                sizes="100vw"
                className="-z-20 object-cover"
              />
              <div aria-hidden="true" className={cn("absolute inset-0 -z-10", HERO_WASH)} />
            </>
          ) : null}
          <div className={cn(CONTAINER, "flex w-full flex-1 flex-col pb-12 sm:pb-16")}>
            <Trail crumbs={crumbs} label={t.breadcrumb} />
            <div className="flex max-w-[46rem] flex-1 flex-col items-start justify-center pt-8">
              <p className="text-base font-semibold text-th-glow-text">{page.eyebrow}</p>
              <h1
                id="page-h1"
                className="mt-3 text-balance text-[2rem] font-semibold text-white sm:text-[2.75rem] lg:text-[3.25rem]"
              >
                {page.h1}
              </h1>
              <p className="mt-4 max-w-[40rem] text-pretty text-lg leading-[1.75] text-th-on2">{page.lead}</p>
              {isLegal ? null : <div className="mt-7 w-full sm:w-auto">{actions}</div>}
            </div>
          </div>
        </section>
      )}

      {!isHome && page.glance ? (
        <section aria-label={t.glance} className="border-b border-th-line">
          <div className={`${CONTAINER} py-10 md:py-12`}>
            <dl className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {page.glance.map(([label, value]) => (
                <div key={label} className="border-t border-th-line py-4">
                  <dt className="text-[0.9375rem] text-th-muted">{label}</dt>
                  <dd className="mt-0.5 font-semibold leading-[1.6] text-th-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      {isContact ? <Enquiry locale={locale} page={page} path={path} phone={phone} /> : null}

      {blocks.map((block, i) => (
        <Fragment key={block.h}>
          <BlockSection block={block} index={i} onGreen={isHome && block.t === "cards" && !block.items.some((item) => item[2])} locale={locale} learn={t.learn} />
          {i === 0 && band ? (
            <div className={cn(CONTAINER, "pb-14 md:pb-20")}>
              <PhotoBand photos={band} />
            </div>
          ) : null}
        </Fragment>
      ))}

      {path === "/about/" || path === "/team/" ? <Leadership locale={locale} /> : null}
      {path === "/our-clients/" ? <ClientGrid heading={page.crumb} /> : null}
      {city ? <Nearby slug={city.slug} locale={locale} /> : null}
      {path === "/gujarat/" ? <Cities locale={locale} /> : null}

      {page.faqs?.length ? (
        <section aria-labelledby="faq-h" className="border-t border-th-line py-14 md:py-20">
          <div className={`${CONTAINER} grid gap-8 lg:grid-cols-[1fr_1.9fr] lg:gap-16`}>
            <h2 id="faq-h" className={H2}>
              {t.faq}
            </h2>
            <FaqList faqs={page.faqs.map(([q, a]) => ({ q, a }))} />
          </div>
        </section>
      ) : null}

      {article ? <ArticleFoot article={article} locale={locale} /> : null}

      {isContact || isLegal ? null : <Enquiry locale={locale} page={page} path={path} phone={phone} />}

      <div className={`${CONTAINER} py-8 text-[0.9375rem] leading-[1.7] text-th-muted`}>
        <p>
          {isLegal ? null : <>{article || path === "/blog/" ? t.articleNote : t.timeline} </>}
          <a href={path} hrefLang="en-IN" className="font-semibold text-th-link underline-offset-4 hover:underline">
            {t.english}
          </a>
        </p>
        {isLegal || city ? (
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {(isLegal ? [...chrome.footer.legal, ...chrome.footer.legalMore] : chrome.footer.legalMore.slice(-1)).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="font-semibold text-th-link underline-offset-4 hover:underline">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

function Trail({ crumbs, label }: { crumbs: Crumb[]; label: string }) {
  return (
    <nav aria-label={label} className="pt-3">
      <ol className="flex flex-wrap items-center gap-1 text-[0.9375rem] text-th-on">
        {crumbs.map((crumb, i) => (
          <li key={crumb.path} className="flex items-center gap-1">
            {i > 0 ? <ChevronRight className="h-4 w-4 text-white/40" aria-hidden="true" /> : null}
            {i === crumbs.length - 1 ? (
              <span aria-current="page" className="py-1 font-semibold text-white">
                {crumb.name}
              </span>
            ) : (
              <Link href={crumb.path} className="link-target py-1 hover:text-white hover:underline">
                {crumb.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function BlockSection({
  block,
  index,
  locale,
  learn,
  onGreen,
}: {
  block: Block;
  index: number;
  /** White on green, for the homepage's reasons to choose the group. */
  onGreen: boolean;
  locale: TranslatedLocale;
  learn: string;
}) {
  const id = `s${index + 1}`;
  const lead = "lead" in block ? block.lead : undefined;
  // Prose and lists read as heading beside content; everything else needs the
  // full measure, under a centred heading.
  const split = block.t === "prose" || block.t === "list";

  return (
    <section
      aria-labelledby={id}
      className={cn("py-14 md:py-20", onGreen ? "bg-[linear-gradient(60deg,rgb(var(--th-deep))_60%,rgb(var(--th-glow)))] text-th-on" : index % 2 ? "bg-th-mist" : "bg-white")}
    >
      <div className={cn(CONTAINER, "grid gap-8", split ? "lg:grid-cols-[1fr_1.35fr] lg:gap-16" : "gap-10")}>
        <div className={cn("flex max-w-[44rem] flex-col gap-4", !split && "mx-auto items-center text-center")}>
          <h2 id={id} className={onGreen ? H2_DARK : H2}>
            {block.h}
          </h2>
          {lead ? <p className="text-pretty leading-[1.8]">{lead}</p> : null}
        </div>
        <BlockBody block={block} locale={locale} learn={learn} onGreen={onGreen} />
      </div>
    </section>
  );
}

/** The registration structure a card links to, if it is one of the four. */
function structureSlug(href?: string) {
  return href?.match(/^\/services\/((?:pvt|llp|partnership|proprietorship)-registration)\/$/)?.[1];
}

function BlockBody({
  block,
  locale,
  learn,
  onGreen,
}: {
  block: Block;
  locale: TranslatedLocale;
  learn: string;
  onGreen: boolean;
}) {
  switch (block.t) {
    case "prose":
      return (
        <div className="flex flex-col gap-5 text-lg leading-[1.85]">
          {block.p.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      );

    case "list":
      return (
        <ul className="border-t border-th-line2">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3.5 border-b border-th-line2 py-4 leading-[1.7]">
              <span className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 bg-th-accent" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol
          className={cn(
            "grid gap-x-6 gap-y-9 sm:grid-cols-2",
            block.items.length % 5 === 0 ? "lg:grid-cols-5" : block.items.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3",
          )}
        >
          {block.items.map(([title, body], i) => (
            <li key={title} className="flex flex-col gap-3">
              <span aria-hidden="true" className="flex items-center gap-4">
                <span className="flex h-[3.25rem] w-[3.25rem] shrink-0 items-center justify-center rounded-full border border-th-tint2 bg-th-tint text-lg font-medium text-th-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 bg-th-line" />
              </span>
              <h3 className="text-lg font-semibold text-th-ink">{title}</h3>
              <p className="leading-[1.75]">{body}</p>
            </li>
          ))}
        </ol>
      );

    case "cards":
      if (onGreen) {
        return (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {block.items.map(([title, body]) => (
              <li key={title} className="flex flex-col gap-3 rounded-[1.125rem] border border-white/[0.14] bg-th-mid p-6">
                <Check className="h-6 w-6 text-th-glow-text" aria-hidden="true" />
                <h3 className="text-xl font-semibold text-white">{title}</h3>
                <p className="leading-[1.75]">{body}</p>
              </li>
            ))}
          </ul>
        );
      }
      if (block.items.length === 4 && block.items.every((item) => structureSlug(item[2]))) {
        return (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
            {block.items.map(([title, body, href]) => (
              <li key={title}>
                <StructureCard
                  slug={structureSlug(href) ?? ""}
                  href={localePath(href ?? "/services/", locale)}
                  title={title}
                  body={body}
                  label={`${locale}_structures`}
                />
              </li>
            ))}
          </ul>
        );
      }
      return (
        <div className={TRAY}>
          <ul
            className={cn(
              "grid gap-px overflow-hidden rounded-xl border border-th-line bg-th-line sm:grid-cols-2",
              block.items.length % 3 === 0 && "lg:grid-cols-3",
              block.items.length === 4 && "lg:grid-cols-4",
            )}
          >
            {block.items.map((item) => (
              <li key={item[0]} className="bg-white last:odd:sm:col-span-2 lg:last:odd:col-auto">
                <Card item={item} locale={locale} learn={learn} />
              </li>
            ))}
          </ul>
        </div>
      );

    case "fit":
      return (
        <div className="grid gap-6 md:grid-cols-2">
          {[block.good, block.bad].map(([title, items], i) => (
            <div key={title} className="rounded-[1.125rem] border border-th-line bg-white p-6 sm:p-8">
              <h3 className="text-xl font-bold text-th-ink">{title}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item} className="flex gap-3 leading-[1.7]">
                    {i === 0 ? (
                      <Check className="mt-1.5 h-4 w-4 shrink-0 text-th-link" aria-hidden="true" />
                    ) : (
                      <X className="mt-1.5 h-4 w-4 shrink-0 text-th-muted" aria-hidden="true" />
                    )}
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    case "table":
      return (
        <div>
          {/* md and up: a table. Below: one block per row, so nothing scrolls sideways. */}
          <div className="hidden overflow-hidden rounded-[1.125rem] border border-th-line bg-white md:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">{block.h}</caption>
              <thead className="bg-th-deep text-white">
                <tr>
                  {block.head.map((cell) => (
                    <th key={cell} scope="col" className="px-5 py-4 text-base font-semibold leading-[1.5]">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map(([first, ...rest]) => (
                  <tr key={first} className="border-t border-th-line align-top">
                    <th scope="row" className="px-5 py-4 font-bold leading-[1.6] text-th-ink">
                      {first}
                    </th>
                    {rest.map((cell, i) => (
                      <td key={block.head[i + 1]} className="px-5 py-4 leading-[1.6]">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="border-t border-th-line2 md:hidden">
            {block.rows.map(([first, ...rest]) => (
              <li key={first} className="border-b border-th-line2 py-5">
                <p className="text-lg font-bold leading-[1.5] text-th-ink">{first}</p>
                <dl className="mt-2 flex flex-col gap-1.5">
                  {rest.map((cell, i) => (
                    <div key={block.head[i + 1]} className="grid grid-cols-[8.5rem_1fr] gap-3 leading-[1.6]">
                      <dt className="text-[0.9375rem] text-th-muted">{block.head[i + 1]}</dt>
                      <dd className="font-medium text-th-ink">{cell}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          {block.note ? (
            <p className="mt-5 max-w-[52rem] text-[0.9375rem] leading-[1.75] text-th-muted">{block.note}</p>
          ) : null}
        </div>
      );
  }
}

function Card({ item: [title, body, href], locale, learn }: { item: Item; locale: TranslatedLocale; learn: string }) {
  const inner = (
    <>
      <h3 className="text-xl font-bold text-th-ink">{title}</h3>
      <p className="mt-2 leading-[1.75]">{body}</p>
      {href ? (
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-base font-semibold text-th-link">
          {learn}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      ) : null}
    </>
  );
  const box = "flex h-full flex-col p-6 sm:p-7";
  if (!href) return <div className={box}>{inner}</div>;

  const external = !href.startsWith("/");
  return (
    <TrackedLink
      href={localePath(href, locale)}
      external={external}
      event={external ? "technology_click" : "service_card_click"}
      params={{ label: `${locale}_${href}` }}
      className={`${box} group transition-colors hover:bg-th-mist`}
    >
      {inner}
    </TrackedLink>
  );
}

/** Name and title as confirmed by the client (lib/site.ts). No quotation. */
function Leadership({ locale }: { locale: TranslatedLocale }) {
  const t = LABELS[locale];
  const { chairman } = LEADERSHIP;
  return (
    <section aria-labelledby="lead-h" className="bg-th-deeper py-14 text-white md:py-20">
      <div className={`${CONTAINER} grid items-center gap-10 md:grid-cols-[18rem_1fr] md:gap-16`}>
        <div className="relative aspect-[4/5] w-full max-w-[18rem] overflow-hidden rounded-[1.125rem]">
          <Image
            src={chairman.photo}
            alt={`${chairman.name}, ${t.chairman}`}
            fill
            sizes="18rem"
            className="object-cover object-[center_30%]"
          />
        </div>
        <div>
          <p className="text-base font-semibold text-th-glow-text">{t.leadership}</p>
          <h2 id="lead-h" className="mt-3 text-[1.875rem] font-bold text-white sm:text-4xl">
            {chairman.name}
          </h2>
          <p className="mt-2 text-lg text-th-on">{t.chairman}</p>
          <p className="mt-6 max-w-[36rem] border-l-2 border-th-accent pl-5 text-xl font-semibold leading-[1.6]">
            {getChrome(locale).footer.statement}
          </p>
        </div>
      </div>
    </section>
  );
}

function Cities({ locale }: { locale: TranslatedLocale }) {
  const t = LABELS[locale];
  return (
    <section id="cities" aria-labelledby="cities-h" className="border-t border-th-line py-14 md:py-20">
      <div className={CONTAINER}>
        <h2 id="cities-h" className={H2}>
          {t.cities}
        </h2>
        <p className="mt-4">{t.citiesLead}</p>
        <ul className="mt-8 grid grid-cols-2 gap-x-8 sm:grid-cols-3 lg:grid-cols-5">
          {CITY_INDEX.map((city) => (
            <li key={city.slug} className="border-t border-th-line">
              <TrackedLink
                href={localePath(`/${city.slug}/`, locale)}
                event="city_page_click"
                params={{ city: city.name, label: `${locale}_gujarat` }}
                className="flex min-h-[3.25rem] items-center justify-between gap-2 font-semibold text-th-ink hover:text-th-link"
              >
                {CITY_NAMES[city.slug]?.[locale] ?? city.name}
                <ArrowRight className="h-4 w-4 text-th-link" aria-hidden="true" />
              </TrackedLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Nearby({ slug, locale }: { slug: string; locale: TranslatedLocale }) {
  const nearby = CITIES.find((city) => city.slug === slug)?.nearby ?? [];
  if (!nearby.length) return null;
  return (
    <section aria-labelledby="nearby-h" className="border-t border-th-line py-10 md:py-12">
      <div className={`${CONTAINER} flex flex-col gap-5 md:flex-row md:items-center md:gap-10`}>
        <h2 id="nearby-h" className="text-xl font-bold text-th-ink">
          {LABELS[locale].nearby}
        </h2>
        <ul className="flex flex-wrap gap-2.5">
          {nearby.map((near) => (
            <li key={near}>
              <Link
                href={localePath(`/${near}/`, locale)}
                className="inline-flex min-h-[2.75rem] items-center btn-pill border border-th-line2 px-4 font-semibold text-th-ink hover:border-th-deep hover:text-th-link"
              >
                {CITY_NAMES[near]?.[locale] ?? near}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The same 37 logos as the English page (lib/clients.ts), as a still grid. */
function ClientGrid({ heading }: { heading: string }) {
  return (
    <section aria-label={heading} className="border-t border-th-line py-14 md:py-20">
      <ul className={`${CONTAINER} grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5`}>
        {CLIENTS.map((client) => (
          <li key={client.slug} className="flex flex-col items-center gap-2 rounded-xl border border-th-line p-4 text-center">
            <Image src={client.logo} alt="" sizes="180px" className="h-auto w-full max-w-[10rem]" />
            <span lang="en" className="text-[0.9375rem] font-semibold leading-snug text-th-ink">
              {client.name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Related guides and the official sources, both from the English article. */
function ArticleFoot({ article, locale }: { article: Article; locale: TranslatedLocale }) {
  const t = LABELS[locale];
  const related = getRelated(article);
  return (
    <section className="border-t border-th-line py-12 md:py-16">
      <div className={`${CONTAINER} grid gap-10 md:grid-cols-2 md:gap-16`}>
        <div>
          <h2 className="text-xl font-bold text-th-ink">{t.related}</h2>
          <ul className="mt-4 border-t border-th-line2">
            {related.map((item) => (
              <li key={item.slug} className="border-b border-th-line2">
                <Link
                  href={localePath(`/blog/${item.slug}/`, locale)}
                  className="flex min-h-[3.25rem] items-center justify-between gap-4 py-2 font-semibold text-th-ink hover:text-th-link"
                >
                  {getPage(locale, `/blog/${item.slug}/`).h1}
                  <ArrowRight className="h-4 w-4 shrink-0 text-th-link" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-bold text-th-ink">{t.sources}</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {article.sources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  lang="en"
                  className="font-medium text-th-link underline-offset-4 hover:underline"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Enquiry({
  locale,
  page,
  path,
  phone,
}: {
  locale: TranslatedLocale;
  page: PageContent;
  path: string;
  phone: { display: string; e164: string };
}) {
  const chrome = getChrome(locale);
  const label = `${locale}_enquiry`;
  const row = "flex min-h-[3.25rem] items-center gap-4 border-t border-th-line2 py-3 font-semibold text-th-ink";

  return (
    <section id="enquiry" aria-labelledby="enquiry-h" className="bg-th-mist py-14 md:py-20">
      <div className={`${CONTAINER} grid items-start gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16`}>
        <div>
          <h2 id="enquiry-h" className={H2}>
            {page.cta}
          </h2>
          <ul className="mt-8 border-b border-th-line2">
            <li>
              <TrackedLink
                href={`tel:${phone.e164}`}
                event="phone_click"
                params={{ label }}
                className={`${row} hover:text-th-link`}
              >
                <Phone className="h-5 w-5 text-th-link" aria-hidden="true" />
                {phone.display}
              </TrackedLink>
            </li>
            <li>
              <TrackedLink
                href={whatsappHref(chrome.whatsapp.message).replace(SITE.phone.whatsapp, phone.e164.slice(1))}
                external
                event="whatsapp_click"
                params={{ label }}
                className={`${row} hover:text-th-link`}
              >
                <MessageCircle className="h-5 w-5 text-th-link" aria-hidden="true" />
                WhatsApp
              </TrackedLink>
            </li>
            <li>
              <TrackedLink href={mailHref} event="email_click" params={{ label }} className={`${row} hover:text-th-link`}>
                <ArrowRight className="h-5 w-5 text-th-link" aria-hidden="true" />
                {SITE.email}
              </TrackedLink>
            </li>
            <li className={row}>
              <MapPin className="h-5 w-5 shrink-0 text-th-link" aria-hidden="true" />
              <span>
                {chrome.footer.place}
                <span className="block text-[0.9375rem] font-normal text-th-body">{chrome.footer.hours}</span>
              </span>
            </li>
          </ul>
        </div>
        <LeadForm
          key={path}
          copy={getFormCopy(locale)}
          headingLevel="h3"
          defaultRegistrationType={page.need}
          thankYouPath={`/${locale}/thank-you/`}
        />
      </div>
    </section>
  );
}
