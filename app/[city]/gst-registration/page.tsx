import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck, MinusCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/ui/json-ld";
import { TrackedLink } from "@/components/ui/tracked-link";
import { LeadForm } from "@/components/forms/lead-form";
import {
  BTN_GHOST_DARK,
  BTN_LIGHT,
  CARD,
  CONTAINER,
  Dash,
  EYEBROW,
  EYEBROW_DARK,
  FaqList,
  H2,
  H2_DARK,
  SECTION,
  SectionHead,
} from "@/components/pages/service-kit";
import { getCityGst, getCityGstParams, GST_CITY_LINKS } from "@/lib/city-gst";
import {
  GST_COSTS,
  GST_DOCUMENTS,
  GST_FEE,
  GST_NOT_OUR_REMIT,
  GST_PATH,
  GST_PROCESS,
  GST_TIMELINE,
  GST_WE_HANDLE,
} from "@/lib/gst";
import {
  AUTHORITY_DISCLAIMER,
  TIMELINE_DISCLAIMER,
  telHref,
  mailHref,
  whatsappHref,
  SITE,
} from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, graph, gstServiceSchema, type Crumb } from "@/lib/schema";
import { H1 } from "@/lib/typography";
import { CITY_CARD_PHOTOS, CITY_PLACE_PHOTOS, CITY_SERVICE_PHOTOS } from "@/lib/city-photos";

/**
 * City GST pages: /ahmedabad/gst-registration/ and four more.
 *
 * A literal segment beside the [service] segment, not another entry in it. The
 * [service] route is built on RegistrationService and its build-time guard
 * requires each city to have exactly four structure pages, so adding GST there
 * would have meant adding GST to lib/services.ts and thereby into the
 * four-structure comparison, the structure diagrams and /compare/. GST is a tax
 * registration, not a business structure. Next resolves the static segment
 * before the dynamic one, so these five URLs are served from here and every
 * other /{city}/{anything}/ still falls through to [service], which 404s
 * anything outside its twenty pairings.
 *
 * Only the five cities in lib/city-gst.ts exist, dynamicParams is false, and a
 * page that falls below rule 17's local-content gate renders noindex and is
 * absent from the sitemap and from every automatic link module. The local
 * content is the page: the shared factual material is summarised and linked to
 * the service page rather than reproduced five times (master rule 35, no
 * duplicate city pages).
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return getCityGstParams();
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const found = getCityGst(city);
  if (!found) return {};

  return pageMeta({
    title: found.entry.title,
    description: found.entry.metaDescription,
    path: found.path,
    ogHeadline: found.entry.h1,
    // Rule 17's gate: a page without enough local content stays out of the
    // index rather than being published thin.
    noindex: !found.indexable,
  });
}

export default async function CityGstPage({ params }: { params: Promise<{ city: string }> }) {
  const { city: citySlug } = await params;
  const found = getCityGst(citySlug);
  if (!found) notFound();

  const { entry, city, path, indexable } = found;

  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Gujarat", path: "/gujarat/" },
    { name: city.name, path: `/${city.slug}/` },
    { name: "GST Registration", path },
  ];

  const trackParams = { service: "GST Registration", city: city.name };
  const otherCities = GST_CITY_LINKS.filter((item) => item.slug !== city.slug);

  /*
   * The city's own photograph behind the hero (client instruction of
   * 2026-12-16), from the same sets the city and city + service pages already
   * use, so these pages are illustrated with real approved photography of the
   * place rather than anything generated (master rule 1). Four of the five
   * cities have a full place set; Surat has only its card photograph, which is
   * why the fallback exists rather than an empty hero. Decorative: the H1
   * beside it already names the city, so alt is empty by design.
   */
  const place = CITY_PLACE_PHOTOS[city.slug]?.hero ?? CITY_CARD_PHOTOS[city.slug];

  const whatsapp = whatsappHref(
    `Hello Raulji Group, I need GST registration help for my business in ${city.name}.`,
  );

  return (
    <div className="bg-white text-[#3a4656]">
      <JsonLd
        data={graph(
          breadcrumbSchema(crumbs),
          gstServiceSchema({
            name: `GST Registration in ${city.name}`,
            description: entry.metaDescription,
            path,
            city,
            price: GST_FEE.amount.replace(/[^\d]/g, ""),
            priceNote: `Raulji Group professional fee for a new GST registration, ${GST_FEE.plusGst}. There is no government fee for the application.`,
          }),
          // Only where the page is indexable: FAQ markup on a noindex page is
          // markup nothing will read, and the schema should never describe a
          // page we are asking search engines to skip.
          ...(indexable ? [faqSchema(entry.faqs)] : []),
        )}
      />

      {/* Hero. */}
      <section
        aria-labelledby="city-gst-h"
        className="relative overflow-hidden bg-[#0c1a2d] pt-[5.5rem] text-white sm:pt-24"
      >
        {place ? (
          <>
            <Image
              src={place.src}
              alt=""
              fill
              priority
              sizes="100vw"
              placeholder="blur"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,26,45,.96)_0%,rgba(12,26,45,.9)_45%,rgba(12,26,45,.6)_100%)]"
            />
          </>
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-56 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(50,159,210,0.26),rgba(50,159,210,0)_65%)]"
          />
        )}
        <div className="relative mx-auto flex max-w-[1240px] flex-col gap-8 px-5 pb-14 pt-6 sm:px-8 md:gap-12 md:pb-20 md:pt-8">
          <div className="[&_a:hover]:text-white [&_a]:text-[#c9d6e3] [&_li]:text-[#c9d6e3] [&_span[aria-current]]:font-semibold [&_span[aria-current]]:text-white [&_svg]:text-[#5b6f88]">
            <Breadcrumbs crumbs={crumbs} inline />
          </div>
          <div className="grid items-end gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <div className="flex min-w-0 flex-col gap-5">
              <p className={EYEBROW_DARK}>
                <Dash />
                {city.district} district, Gujarat
              </p>
              <h1 id="city-gst-h" className={`${H1} text-white`}>
                {entry.h1}
              </h1>
              <p className="max-w-[36rem] text-pretty text-base leading-[1.75] text-[#c9d6e3] sm:text-lg/[1.75]">
                {entry.localContext[0]}
              </p>
              <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <TrackedLink
                  href="#enquiry"
                  event="primary_cta_click"
                  params={{ label: "city_gst_hero", ...trackParams }}
                  className={BTN_LIGHT}
                >
                  Get Business Guidance
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>
                <TrackedLink
                  href={telHref}
                  event="phone_click"
                  params={{ label: "city_gst_hero", ...trackParams }}
                  className={BTN_GHOST_DARK}
                >
                  Call {SITE.phone.display}
                </TrackedLink>
              </div>
              <p className="text-sm text-[#9fb3c8]">Professional fee {GST_FEE.full}.</p>
            </div>
            <aside
              aria-labelledby="city-glance-h"
              className="flex flex-col gap-4 rounded-lg border border-white/[0.14] bg-white/[0.04] p-7"
            >
              <h2
                id="city-glance-h"
                className="text-sm font-bold uppercase tracking-[0.1em] text-[#7cc8ec]"
              >
                Who in {city.name} needs this
              </h2>
              <ul className="flex flex-col gap-2.5">
                {entry.whoLocally.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.9375rem] leading-[1.65] text-[#c9d6e3]">
                    <CircleCheck className="mt-1 h-4 w-4 flex-none text-[#7cc8ec]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* The local picture. This is what makes the page worth having. */}
      <section aria-labelledby="local-h" className={SECTION}>
        <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16`}>
          <div className="flex min-w-0 flex-col gap-5">
            <p className={EYEBROW}>
              <Dash />
              Locally
            </p>
            <h2 id="local-h" className={H2}>
              Why GST registration comes up the way it does in {city.name}
            </h2>
            {entry.localContext.slice(1).map((para) => (
              <p key={para} className="text-[1.0625rem] leading-[1.8] text-[#26354a]">
                {para}
              </p>
            ))}
            <p className="leading-[1.7]">
              The thresholds, the documents and the process are national. What differs here is which
              of them you are likely to run into first. The full detail, including amendments and
              cancellation, is on the{" "}
              <Link href={GST_PATH} className="font-semibold text-[#1872a3] hover:underline">
                GST registration service page
              </Link>
              .
            </p>
          </div>
          <div className={`${CARD} h-fit p-7`}>
            <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-[#122640]">
              What the application needs
            </h3>
            <figure className="relative mt-5 aspect-[16/9] overflow-hidden rounded-lg bg-[#e8f5fb]">
              <Image
                src={CITY_SERVICE_PHOTOS.documents.src}
                alt={CITY_SERVICE_PHOTOS.documents.alt}
                fill
                sizes="(min-width: 1024px) 24rem, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </figure>
            <ul className="mt-5 flex flex-col gap-2.5">
              {GST_DOCUMENTS.map((item) => (
                <li key={item} className="flex gap-3 text-[0.9375rem] leading-[1.65]">
                  <CircleCheck className="mt-1 h-4 w-4 flex-none text-[#1872a3]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Local factors. */}
      <section aria-labelledby="factors-h" className={`bg-[#f4f7fa] ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <SectionHead
            eyebrow="Local considerations"
            id="factors-h"
            title={`What to get right in ${city.name}`}
            lead="Four things that decide whether an application here goes through in seven working days or turns into a query."
          />
          <figure className="relative aspect-[16/9] overflow-hidden rounded-lg bg-[#e8f5fb] md:aspect-[21/9]">
            <Image
              src={CITY_SERVICE_PHOTOS.market.src}
              alt={CITY_SERVICE_PHOTOS.market.alt}
              fill
              sizes="(min-width: 1280px) 1176px, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </figure>
          <ul className="grid gap-5 md:grid-cols-2">
            {entry.localFactors.map((item) => (
              <li key={item.title} className={`${CARD} flex flex-col gap-2.5 border-t-4 border-t-[#329fd2] p-6`}>
                <h3 className="text-lg font-bold leading-[1.35] text-[#122640]">{item.title}</h3>
                <p className="text-[0.9375rem] leading-[1.7]">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process and timeline, summarised. The full version is on the service page. */}
      <section aria-labelledby="steps-h" className={`bg-[#0c1a2d] text-white ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-10`}>
          <SectionHead
            dark
            eyebrow="How it runs"
            id="steps-h"
            title="The filing, from first question to certificate"
            lead="The same seven stages wherever the business is. Approval is the department's decision, not ours, and the timeline reflects that."
          />
          <ol className="grid gap-px overflow-hidden rounded-lg bg-white/[0.12] md:grid-cols-2 lg:grid-cols-4">
            {GST_PROCESS.map((step, i) => (
              <li key={step.title} className="flex flex-col gap-2.5 bg-[#0c1a2d] p-6">
                <span aria-hidden="true" className="text-sm font-bold text-[#7cc8ec]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[1.0625rem] font-bold leading-[1.35] text-white">{step.title}</h3>
                <p className="text-sm leading-[1.7] text-[#c9d6e3]">{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="grid gap-6 rounded-lg border border-white/[0.12] p-7 md:grid-cols-2 md:gap-10">
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-[#7cc8ec]">
                Our part
              </h3>
              <p className="leading-[1.7] text-[#c9d6e3]">{GST_TIMELINE.ours}</p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-[#7cc8ec]">
                The department&rsquo;s part
              </h3>
              <p className="leading-[1.7] text-[#c9d6e3]">{GST_TIMELINE.authority}</p>
            </div>
            <p className="text-[0.8125rem] leading-[1.6] text-[#9fb3c8] md:col-span-2">
              {TIMELINE_DISCLAIMER}
            </p>
          </div>
        </div>
      </section>

      {/* Scope and cost. */}
      <section aria-labelledby="scope-h" className={SECTION}>
        <div className={`${CONTAINER} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div className="flex min-w-0 flex-col gap-5">
            <p className={EYEBROW}>
              <Dash />
              Scope
            </p>
            <h2 id="scope-h" className={H2}>
              What we handle for a {city.name} business
            </h2>
            <ul className="flex flex-col border-t border-[#e3e9ef]">
              {GST_WE_HANDLE.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-b border-[#e3e9ef] py-3.5 text-[0.9375rem] leading-[1.7]"
                >
                  <CircleCheck className="mt-1 h-4 w-4 flex-none text-[#1872a3]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-[0.9375rem] leading-[1.7]">
              <MinusCircle className="mr-2 inline h-4 w-4 text-[#5b6778]" aria-hidden="true" />
              {GST_NOT_OUR_REMIT[0]}
            </p>
          </div>
          <div className="flex min-w-0 flex-col gap-5">
            <p className={EYEBROW}>
              <Dash />
              Cost
            </p>
            <h2 className={H2}>What it costs</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[26rem] border-collapse text-left text-[0.9375rem]">
                <caption className="sr-only">
                  What a GST registration costs in {city.name}, and who sets each charge
                </caption>
                <thead>
                  <tr className="border-b-2 border-[#122640]">
                    <th scope="col" className="py-3 pr-4 font-bold text-[#122640]">
                      Item
                    </th>
                    <th scope="col" className="py-3 pr-4 font-bold text-[#122640]">
                      Set by
                    </th>
                    <th scope="col" className="py-3 font-bold text-[#122640]">
                      Detail
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {GST_COSTS.map((row) => (
                    <tr key={row.item} className="border-b border-[#dde4ec]">
                      <th scope="row" className="py-3.5 pr-4 font-semibold text-[#26354a]">
                        {row.item}
                      </th>
                      <td className="py-3.5 pr-4 leading-[1.6]">{row.setBy}</td>
                      <td className="py-3.5 leading-[1.6]">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Local FAQs. */}
      <section aria-labelledby="faq-h" className={`bg-[#f4f7fa] ${SECTION}`}>
        <div className={`${CONTAINER} grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16`}>
          <div className="flex min-w-0 flex-col gap-4">
            <p className={EYEBROW}>
              <Dash />
              FAQs
            </p>
            <h2 id="faq-h" className={H2}>
              GST questions we are asked in {city.name}
            </h2>
            <p className="leading-[1.7]">
              The general questions, including the cost, the certificate and cancellation, are
              answered on the{" "}
              <Link href={GST_PATH} className="font-semibold text-[#1872a3] hover:underline">
                service page
              </Link>
              .
            </p>
          </div>
          <FaqList faqs={entry.faqs} />
        </div>
      </section>

      {/* Where to go next (master rule 19). */}
      <section aria-labelledby="next-h" className={SECTION}>
        <div className={`${CONTAINER} flex flex-col gap-8`}>
          <SectionHead
            eyebrow="Related"
            id="next-h"
            title={`Registration and consulting in ${city.name}`}
            lead="GST is one registration among several. These are the pages next to it."
          />
          <ul className="flex flex-wrap gap-2.5">
            {[
              { href: `/${city.slug}/`, label: `Business registration in ${city.name}` },
              { href: "/services/business-registration/", label: "Choosing a business structure" },
              { href: "/services/proprietorship-registration/", label: "Proprietorship registration" },
              { href: "/services/business-consulting/", label: "Business consulting" },
              { href: "/gujarat/", label: "Across Gujarat" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex rounded-[4px] border border-[#cfd9e3] px-4 py-2 text-[0.9375rem] font-semibold text-[#122640] transition-colors hover:border-[#1872a3] hover:bg-[#e8f5fb] hover:text-[#1872a3]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          {otherCities.length ? (
            <div className="flex flex-col gap-3 border-t border-[#e3e9ef] pt-8">
              <h3 className="text-lg font-bold text-[#122640]">GST registration elsewhere in Gujarat</h3>
              <ul className="flex flex-wrap gap-2.5">
                {otherCities.map((item) => (
                  <li key={item.path}>
                    <TrackedLink
                      href={item.path}
                      event="city_page_click"
                      params={{ label: "city_gst_sibling", city: item.name }}
                      className="inline-flex rounded-[4px] border border-[#cfd9e3] px-4 py-2 text-[0.9375rem] font-semibold text-[#122640] transition-colors hover:border-[#1872a3] hover:bg-[#e8f5fb] hover:text-[#1872a3]"
                    >
                      {item.name}
                    </TrackedLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {/* Enquiry. */}
      <section
        id="enquiry"
        aria-labelledby="enq-h"
        className={`scroll-mt-24 bg-[#0c1a2d] text-white ${SECTION}`}
      >
        <div className={`${CONTAINER} grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16`}>
          <div className="flex min-w-0 flex-col gap-5">
            <p className={EYEBROW_DARK}>
              <Dash />
              Talk to our team
            </p>
            <h2 id="enq-h" className={H2_DARK}>
              Start your {city.name} GST registration
            </h2>
            <p className="text-lg leading-[1.7] text-[#c9d6e3]">
              Tell us what the business supplies and where its customers are. That is usually enough
              for us to say whether registration applies, which threshold you are tested against, and
              what the application will need from you.
            </p>
            <ul className="flex flex-col gap-2 text-[0.9375rem]">
              <li>
                <TrackedLink
                  href={telHref}
                  event="phone_click"
                  params={{ label: "city_gst_enquiry", ...trackParams }}
                  className="font-bold text-white hover:text-[#7cc8ec] hover:underline"
                >
                  Call {SITE.phone.display}
                </TrackedLink>
              </li>
              <li>
                <TrackedLink
                  href={whatsapp}
                  external
                  event="whatsapp_click"
                  params={{ label: "city_gst_enquiry", ...trackParams }}
                  className="font-bold text-white hover:text-[#7cc8ec] hover:underline"
                >
                  WhatsApp us
                </TrackedLink>
              </li>
              <li>
                <TrackedLink
                  href={mailHref}
                  event="email_click"
                  params={{ label: "city_gst_enquiry", ...trackParams }}
                  className="font-bold text-white hover:text-[#7cc8ec] hover:underline"
                >
                  {SITE.email}
                </TrackedLink>
              </li>
            </ul>
            <p className="rounded-[4px] border border-white/[0.12] px-4 py-3.5 text-[0.8125rem] leading-[1.6] text-[#9fb3c8]">
              {AUTHORITY_DISCLAIMER}
            </p>
          </div>
          <div className="text-[#3a4656]">
            <LeadForm
              defaultRegistrationType="GST Registration"
              defaultCity={city.name}
              heading="Get business guidance"
              lead="We will come back to you on the details you provide."
              className="rounded-lg border-0"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
