import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Compass, Layers, MapPin, MessageCircle, Phone, Plus, Route, X } from "lucide-react";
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
import { H2 } from "@/lib/typography";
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
const BTN_LIGHT = `${BTN} bg-white text-[#122640] hover:bg-[#e8f5fb]`;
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
    <div className="bg-white text-[1.0625rem] text-[#3a4656]">
      <JsonLd data={graph(...nodes)} />

      {isHome ? (
        <HomeHero
          eyebrow={page.eyebrow}
          heading={page.h1}
          brandLine={
            <>
              {t.brand[0]} <span className="text-[#1872a3]">{t.brand[1]}</span>
            </>
          }
          points={t.points}
          photoAlt={page.alt ?? ""}
          statement={chrome.footer.statement}
          factsLabel={t.glance}
          facts={(page.glance ?? []).map(([label, value], i) => ({
            label,
            value,
            icon: [MapPin, Route, Compass, Layers][i] ?? Layers,
          }))}
        >
          <p className="max-w-[34rem] text-pretty text-lg leading-[1.75]">{page.lead}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#enquiry" className={`${BTN} bg-[#1872a3] text-white hover:bg-[#122640]`}>
              {chrome.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href={localePath("/services/", locale)}
              className={`${BTN} border-[1.5px] border-[#122640] text-[#122640] hover:bg-white`}
            >
              {t.explore}
            </Link>
          </div>
        </HomeHero>
      ) : (
        <section aria-labelledby="page-h1" className="bg-[#0c1a2d] pt-[6.75rem] text-white sm:pt-28">
          <div className={CONTAINER}>
            <Trail crumbs={crumbs} label={t.breadcrumb} />
            <div
              className={cn(
                "grid items-center gap-10 pb-12 pt-6 sm:pb-16",
                photo && "lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-20",
              )}
            >
              <div className="flex min-w-0 flex-col gap-5">
                <p className="text-base font-semibold text-[#7cc8ec]">{page.eyebrow}</p>
                <h1
                  id="page-h1"
                  className="text-balance text-[2rem] font-extrabold text-white sm:text-[2.625rem] lg:text-[2.875rem]"
                >
                  {page.h1}
                </h1>
                <p className="max-w-[38rem] text-pretty text-lg leading-[1.75] text-[#c9d6e3]">{page.lead}</p>
                {isLegal ? null : <div className="mt-2">{actions}</div>}
              </div>
              {photo ? (
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.125rem] bg-[#122640]">
                  <Image
                    src={photo}
                    alt={page.alt ?? ""}
                    fill
                    priority
                    placeholder="blur"
                    sizes="(min-width: 1024px) 34rem, 100vw"
                    className="object-cover"
                  />
                </div>
              ) : null}
            </div>
          </div>
        </section>
      )}

      {!isHome && page.glance ? (
        <section aria-label={t.glance} className="border-b border-[#e3e9ef]">
          <div className={`${CONTAINER} py-10 md:py-12`}>
            <dl className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {page.glance.map(([label, value]) => (
                <div key={label} className="border-t border-[#e3e9ef] py-4">
                  <dt className="text-[0.9375rem] text-[#5b6778]">{label}</dt>
                  <dd className="mt-0.5 font-semibold leading-[1.6] text-[#122640]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      {isContact ? <Enquiry locale={locale} page={page} path={path} phone={phone} /> : null}

      {page.blocks.map((block, i) => (
        <BlockSection key={block.h} block={block} index={i} locale={locale} learn={t.learn} />
      ))}

      {path === "/about/" || path === "/team/" ? <Leadership locale={locale} /> : null}
      {path === "/our-clients/" ? <ClientGrid heading={page.crumb} /> : null}
      {city ? <Nearby slug={city.slug} locale={locale} /> : null}
      {path === "/gujarat/" ? <Cities locale={locale} /> : null}

      {page.faqs?.length ? (
        <section aria-labelledby="faq-h" className="border-t border-[#e3e9ef] py-14 md:py-20">
          <div className={`${CONTAINER} grid gap-8 lg:grid-cols-[1fr_1.9fr] lg:gap-16`}>
            <h2 id="faq-h" className={H2}>
              {t.faq}
            </h2>
            <div className="border-t border-[#d5dee7]">
              {page.faqs.map(([q, a]) => (
                <details key={q} className="group border-b border-[#d5dee7]">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-5 text-lg font-semibold leading-[1.6] text-[#122640] marker:hidden [&::-webkit-details-marker]:hidden">
                    <h3 className="text-lg font-semibold">{q}</h3>
                    <Plus
                      className="mt-1.5 h-5 w-5 shrink-0 text-[#1872a3] transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="max-w-[44rem] pb-6 leading-[1.8]">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {article ? <ArticleFoot article={article} locale={locale} /> : null}

      {isContact || isLegal ? null : <Enquiry locale={locale} page={page} path={path} phone={phone} />}

      <div className={`${CONTAINER} py-8 text-[0.9375rem] leading-[1.7] text-[#5b6778]`}>
        <p>
          {isLegal ? null : <>{article || path === "/blog/" ? t.articleNote : t.timeline} </>}
          <a href={path} hrefLang="en-IN" className="font-semibold text-[#1872a3] underline-offset-4 hover:underline">
            {t.english}
          </a>
        </p>
      </div>
    </div>
  );
}

function Trail({ crumbs, label }: { crumbs: Crumb[]; label: string }) {
  return (
    <nav aria-label={label} className="pt-3">
      <ol className="flex flex-wrap items-center gap-1 text-[0.9375rem] text-[#c9d6e3]">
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
}: {
  block: Block;
  index: number;
  locale: TranslatedLocale;
  learn: string;
}) {
  const id = `s${index + 1}`;
  const lead = "lead" in block ? block.lead : undefined;
  // Prose, lists and steps read as heading beside content; cards, tables and
  // the two-column fit block need the full measure.
  const split = block.t === "prose" || block.t === "list" || block.t === "steps";

  return (
    <section
      aria-labelledby={id}
      className={cn("py-14 md:py-20", index % 2 ? "bg-[#eef5fa]" : "bg-white")}
    >
      <div className={cn(CONTAINER, "grid gap-8", split && "lg:grid-cols-[1fr_1.35fr] lg:gap-16")}>
        <div className="flex max-w-[40rem] flex-col gap-4">
          <h2 id={id} className={H2}>
            {block.h}
          </h2>
          {lead ? <p className="text-pretty leading-[1.8]">{lead}</p> : null}
        </div>
        <BlockBody block={block} locale={locale} learn={learn} />
      </div>
    </section>
  );
}

function BlockBody({ block, locale, learn }: { block: Block; locale: TranslatedLocale; learn: string }) {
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
        <ul className="border-t border-[#d5dee7]">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3.5 border-b border-[#d5dee7] py-4 leading-[1.7]">
              <span className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 bg-[#329fd2]" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="flex flex-col">
          {block.items.map(([title, body], i) => (
            <li key={title} className="relative flex gap-5 pb-8 last:pb-0">
              {i < block.items.length - 1 ? (
                <span className="absolute bottom-0 left-5 top-10 w-px bg-[#c9d6e3]" aria-hidden="true" />
              ) : null}
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#122640] text-[0.9375rem] font-bold text-white"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div className="pt-1">
                <h3 className="text-lg font-bold text-[#122640]">{title}</h3>
                <p className="mt-1 leading-[1.75]">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "cards":
      return (
        <ul
          className={cn(
            "grid gap-px overflow-hidden rounded-[1.125rem] border border-[#dbe3eb] bg-[#dbe3eb] sm:grid-cols-2",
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
      );

    case "fit":
      return (
        <div className="grid gap-6 md:grid-cols-2">
          {[block.good, block.bad].map(([title, items], i) => (
            <div key={title} className="rounded-[1.125rem] border border-[#dbe3eb] bg-white p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[#122640]">{title}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item} className="flex gap-3 leading-[1.7]">
                    {i === 0 ? (
                      <Check className="mt-1.5 h-4 w-4 shrink-0 text-[#1872a3]" aria-hidden="true" />
                    ) : (
                      <X className="mt-1.5 h-4 w-4 shrink-0 text-[#5b6778]" aria-hidden="true" />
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
          <div className="hidden overflow-hidden rounded-[1.125rem] border border-[#dbe3eb] bg-white md:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">{block.h}</caption>
              <thead className="bg-[#122640] text-white">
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
                  <tr key={first} className="border-t border-[#e3e9ef] align-top">
                    <th scope="row" className="px-5 py-4 font-bold leading-[1.6] text-[#122640]">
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
          <ul className="border-t border-[#d5dee7] md:hidden">
            {block.rows.map(([first, ...rest]) => (
              <li key={first} className="border-b border-[#d5dee7] py-5">
                <p className="text-lg font-bold leading-[1.5] text-[#122640]">{first}</p>
                <dl className="mt-2 flex flex-col gap-1.5">
                  {rest.map((cell, i) => (
                    <div key={block.head[i + 1]} className="grid grid-cols-[8.5rem_1fr] gap-3 leading-[1.6]">
                      <dt className="text-[0.9375rem] text-[#5b6778]">{block.head[i + 1]}</dt>
                      <dd className="font-medium text-[#122640]">{cell}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          {block.note ? (
            <p className="mt-5 max-w-[52rem] text-[0.9375rem] leading-[1.75] text-[#5b6778]">{block.note}</p>
          ) : null}
        </div>
      );
  }
}

function Card({ item: [title, body, href], locale, learn }: { item: Item; locale: TranslatedLocale; learn: string }) {
  const inner = (
    <>
      <h3 className="text-xl font-bold text-[#122640]">{title}</h3>
      <p className="mt-2 leading-[1.75]">{body}</p>
      {href ? (
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-base font-semibold text-[#1872a3]">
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
      className={`${box} group transition-colors hover:bg-[#f4f9fc]`}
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
    <section aria-labelledby="lead-h" className="bg-[#0c1a2d] py-14 text-white md:py-20">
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
          <p className="text-base font-semibold text-[#7cc8ec]">{t.leadership}</p>
          <h2 id="lead-h" className="mt-3 text-[1.875rem] font-bold text-white sm:text-4xl">
            {chairman.name}
          </h2>
          <p className="mt-2 text-lg text-[#c9d6e3]">{t.chairman}</p>
          <p className="mt-6 max-w-[36rem] border-l-2 border-[#329fd2] pl-5 text-xl font-semibold leading-[1.6]">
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
    <section id="cities" aria-labelledby="cities-h" className="border-t border-[#e3e9ef] py-14 md:py-20">
      <div className={CONTAINER}>
        <h2 id="cities-h" className={H2}>
          {t.cities}
        </h2>
        <p className="mt-4">{t.citiesLead}</p>
        <ul className="mt-8 grid grid-cols-2 gap-x-8 sm:grid-cols-3 lg:grid-cols-5">
          {CITY_INDEX.map((city) => (
            <li key={city.slug} className="border-t border-[#e3e9ef]">
              <TrackedLink
                href={localePath(`/${city.slug}/`, locale)}
                event="city_page_click"
                params={{ city: city.name, label: `${locale}_gujarat` }}
                className="flex min-h-[3.25rem] items-center justify-between gap-2 font-semibold text-[#122640] hover:text-[#1872a3]"
              >
                {CITY_NAMES[city.slug]?.[locale] ?? city.name}
                <ArrowRight className="h-4 w-4 text-[#1872a3]" aria-hidden="true" />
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
    <section aria-labelledby="nearby-h" className="border-t border-[#e3e9ef] py-10 md:py-12">
      <div className={`${CONTAINER} flex flex-col gap-5 md:flex-row md:items-center md:gap-10`}>
        <h2 id="nearby-h" className="text-xl font-bold text-[#122640]">
          {LABELS[locale].nearby}
        </h2>
        <ul className="flex flex-wrap gap-2.5">
          {nearby.map((near) => (
            <li key={near}>
              <Link
                href={localePath(`/${near}/`, locale)}
                className="inline-flex min-h-[2.75rem] items-center btn-pill border border-[#cfd9e3] px-4 font-semibold text-[#122640] hover:border-[#1872a3] hover:text-[#1872a3]"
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
    <section aria-label={heading} className="border-t border-[#e3e9ef] py-14 md:py-20">
      <ul className={`${CONTAINER} grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5`}>
        {CLIENTS.map((client) => (
          <li key={client.slug} className="flex flex-col items-center gap-2 rounded-xl border border-[#e3e9ef] p-4 text-center">
            <Image src={client.logo} alt="" sizes="180px" className="h-auto w-full max-w-[10rem]" />
            <span lang="en" className="text-[0.9375rem] font-semibold leading-snug text-[#122640]">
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
    <section className="border-t border-[#e3e9ef] py-12 md:py-16">
      <div className={`${CONTAINER} grid gap-10 md:grid-cols-2 md:gap-16`}>
        <div>
          <h2 className="text-xl font-bold text-[#122640]">{t.related}</h2>
          <ul className="mt-4 border-t border-[#d5dee7]">
            {related.map((item) => (
              <li key={item.slug} className="border-b border-[#d5dee7]">
                <Link
                  href={localePath(`/blog/${item.slug}/`, locale)}
                  className="flex min-h-[3.25rem] items-center justify-between gap-4 py-2 font-semibold text-[#122640] hover:text-[#1872a3]"
                >
                  {getPage(locale, `/blog/${item.slug}/`).h1}
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#1872a3]" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#122640]">{t.sources}</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {article.sources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  lang="en"
                  className="font-medium text-[#1872a3] underline-offset-4 hover:underline"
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
  const row = "flex min-h-[3.25rem] items-center gap-4 border-t border-[#d5dee7] py-3 font-semibold text-[#122640]";

  return (
    <section id="enquiry" aria-labelledby="enquiry-h" className="bg-[#eaf1f6] py-14 md:py-20">
      <div className={`${CONTAINER} grid items-start gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16`}>
        <div>
          <h2 id="enquiry-h" className={H2}>
            {page.cta}
          </h2>
          <ul className="mt-8 border-b border-[#d5dee7]">
            <li>
              <TrackedLink
                href={`tel:${phone.e164}`}
                event="phone_click"
                params={{ label }}
                className={`${row} hover:text-[#1872a3]`}
              >
                <Phone className="h-5 w-5 text-[#1872a3]" aria-hidden="true" />
                {phone.display}
              </TrackedLink>
            </li>
            <li>
              <TrackedLink
                href={whatsappHref(chrome.whatsapp.message).replace(SITE.phone.whatsapp, phone.e164.slice(1))}
                external
                event="whatsapp_click"
                params={{ label }}
                className={`${row} hover:text-[#1872a3]`}
              >
                <MessageCircle className="h-5 w-5 text-[#1872a3]" aria-hidden="true" />
                WhatsApp
              </TrackedLink>
            </li>
            <li>
              <TrackedLink href={mailHref} event="email_click" params={{ label }} className={`${row} hover:text-[#1872a3]`}>
                <ArrowRight className="h-5 w-5 text-[#1872a3]" aria-hidden="true" />
                {SITE.email}
              </TrackedLink>
            </li>
            <li className={row}>
              <MapPin className="h-5 w-5 shrink-0 text-[#1872a3]" aria-hidden="true" />
              <span>
                {chrome.footer.place}
                <span className="block text-[0.9375rem] font-normal text-[#4a5668]">{chrome.footer.hours}</span>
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
