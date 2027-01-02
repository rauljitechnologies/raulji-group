import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/section";
import { PageHeader } from "@/components/ui/page-header";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { JsonLd } from "@/components/ui/json-ld";
import { PhotoBand } from "@/components/shared/photo-band";
import { PAGE_PHOTOS } from "@/lib/page-photos";
import { ComparisonTable } from "@/components/shared/comparison-table";
import { StructureFigure } from "@/components/shared/structure-diagram";
import { CtaBanner } from "@/components/shared/cta-banner";
import { GuideLinks } from "@/components/blog/guide-links";
import { LeadForm } from "@/components/forms/lead-form";
import { SERVICES, type FAQ } from "@/lib/services";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, graph, type Crumb } from "@/lib/schema";
import { StructureCallCta } from "@/components/shared/structure-call-cta";
import { TwoTone } from "@/components/ui/two-tone";

export const metadata = pageMeta({
  title: "Compare Pvt Ltd, LLP, Partnership & Proprietorship | Raulji",
  description:
    "See all four Indian business structures side by side on liability, compliance cost, tax and funding, then pick the one that fits. Compare structures now.",
  path: "/compare/",
  ogHeadline: "Choose the Right Business Structure",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Compare Business Structures", path: "/compare/" },
];

const DECISION_POINTS = [
  {
    q: "Will you have co-owners?",
    a: "If you are the only owner, a proprietorship is the only one of the four open to you without bringing someone else in, because a partnership firm, an LLP and a Private Limited Company all require at least two people. A One Person Company exists as a separate route for single founders who want a corporate structure, and is worth asking about if limited liability matters to you but you have no co-founder.",
  },
  {
    q: "Do you intend to raise outside investment?",
    a: "If yes, a Private Limited Company is effectively the only workable answer. It is the only one of the four that can issue equity shares, create an ESOP pool and take money on a priced or convertible basis. Founders who start as an LLP to save on compliance and then raise funding usually have to pay to convert, which costs more than incorporating correctly at the start.",
  },
  {
    q: "How much liability does the business carry?",
    a: "This is the question most people underweight. In a proprietorship and a partnership firm, liability is unlimited and personal: business debts reach your own assets. In an LLP and a Private Limited Company it is confined to the entity. If you handle other people's goods or money, hold hazardous material, borrow significantly, or employ people, that difference is real rather than theoretical.",
  },
  {
    q: "How much annual compliance can you carry?",
    a: "A Private Limited Company needs a statutory audit and annual ROC filings from its first year, whether or not it traded. An LLP files Form 8 and Form 11 annually regardless of activity. A partnership firm and a proprietorship have no ROC filings at all. For a seasonal or very small business, that recurring cost can outweigh the benefits of incorporating.",
  },
  {
    q: "What do your customers and lenders expect?",
    a: "Frequently this settles the matter before you weigh anything else. Large industrial buyers, government tenders and many overseas customers require a registered entity they can verify, and some specify a company rather than an LLP. Check the vendor or tender requirements of the customers you actually intend to serve before you register.",
  },
];

const COMPARE_FAQS: FAQ[] = [
  {
    q: "Which is better, a Private Limited Company or an LLP?",
    a: "Neither is better in the abstract. A Private Limited Company can issue equity and is what investors expect, but it carries a statutory audit from its first year and more ongoing filing. An LLP has lighter compliance and flexible profit sharing, but cannot raise equity. If funding is in your plan, choose the company; if the business will be owned and run by the same small group, the LLP usually costs less to maintain.",
  },
  {
    q: "Is a partnership firm or an LLP better for two people starting a business?",
    a: "An LLP, in most cases, for one reason: liability. In a partnership firm both partners are personally liable without limit, including for each other's acts in the firm's name. In an LLP each partner's liability is capped at their agreed contribution and they are not liable for another partner's wrongful acts. The trade-off is two annual ROC filings that a partnership firm does not have.",
  },
  {
    q: "Can I start as a proprietorship and change later?",
    a: "Yes, and many businesses do. A proprietor can incorporate a company or an LLP and transfer the business into it, or bring in a partner to form a partnership. Conversion is not free: it means new registrations, a new bank account, new GST registration and updating vendor and customer records. That is an argument for thinking it through at the start, not for avoiding a proprietorship if it genuinely fits now.",
  },
  {
    q: "Which structure has the lowest tax?",
    a: "There is no single answer, because it depends on your income level and the nature of the business. A proprietorship is taxed at individual slab rates, which can be lower than corporate rates at modest income and higher at large income. Firms and LLPs are taxed at the rate applicable to firms. A company is taxed at corporate rates, but dividends are then taxable for the shareholder. Tax should inform the decision rather than drive it.",
  },
  {
    q: "Which structure is fastest to set up?",
    a: "A proprietorship, because there is nothing to incorporate. It can trade once the registrations that apply to it and a current account are in place; Udyam registration, for example, is usually issued online the same day. A partnership deed can be executed within a few days. An LLP commonly takes around 7 to 10 working days and a Private Limited Company around 7 to 12, subject to government processing.",
  },
];

export default function ComparePage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs), faqSchema(COMPARE_FAQS))} />
      <PageHeader
        crumbs={crumbs}
        title="Choose the Right Business Structure"
        lead="Private Limited Company, LLP, Partnership Firm and Proprietorship differ in ways that are expensive to reverse: who is liable, what you must file every year, how you are taxed and whether you can ever raise equity. Here is the comparison, and the questions that usually settle it."
      />

      {/* The four structures drawn side by side. The table below has the detail;
          this is the shape of the decision, which is what most people are
          actually comparing. */}
      <Section>
        <SectionHeading
          eyebrow="At a glance"
          title="The four structures, side by side"
          lead="Who owns the business, who runs it, and where personal liability stops."
          align="left"
        />
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {(
            [
              ["pvt", "Private Limited Company"],
              ["llp", "LLP"],
              ["partnership", "Partnership Firm"],
              ["proprietorship", "Proprietorship"],
            ] as const
          ).map(([kind, label]) => (
            <li key={kind}>
              <StructureFigure kind={kind} className="h-full" />
              <p className="sr-only">{label}</p>
            </li>
          ))}
        </ul>
      </Section>

      <div className="container-wide pb-14 md:pb-20">
        <PhotoBand photos={PAGE_PHOTOS["/compare/"] ?? []} />
      </div>

      <Section tone="muted">
        <SectionHeading
          eyebrow="Side by side"
          title="The differences that cost money to reverse"
          align="left"
        />
        <ComparisonTable />
      </Section>

      <Section>
        <SectionHeading
          title="Five questions that usually decide it"
          lead="Work through these in order. By the end, the field is normally down to one or two options."
        />
        <ol className="mx-auto max-w-3xl space-y-6">
          {DECISION_POINTS.map((point, i) => (
            <li key={point.q} className="rounded-2xl border border-border bg-card p-6">
              {/*
               * The number sits beside the heading, not inside it. Inside, the
               * heading's text was "1Will you have co-owners?", which is what a
               * crawler, an answer engine and a screen reader all read. The
               * <ol> already carries the order, so the badge is decorative.
               * h3, not h2: these are the five items under the section's own
               * h2, "Five questions that usually decide it".
               */}
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="brand-gradient inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold text-primary-foreground"
                >
                  {i + 1}
                </span>
                <h3 className="text-lg">{point.q}</h3>
              </div>
              <p className="mt-3 leading-relaxed text-muted-foreground">{point.a}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeading
          title="Read about each structure in detail"
          lead="Eligibility, documents, process, cost and the obligations that follow."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <li key={service.slug}>
              <Link
                href={service.path}
                className="hover-lift flex h-full flex-col rounded-2xl border border-border bg-card p-6"
              >
                <h3 className="text-lg">{service.shortName}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.definition}
                </p>
                <span className="mt-4 text-sm font-semibold text-primary-ink">{service.cardCta} &rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="text-3xl"><TwoTone text="Still not sure?" /></h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Tell us what you are building, who is involved and whether investment is likely. That is
              usually enough for us to narrow it to one option and explain why.
            </p>
          </div>
          <LeadForm
            defaultRegistrationType="Not sure yet, help me choose"
            heading="Help me choose a structure"
          />
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="FAQs" title="Comparing business structures" />
        <FaqAccordion faqs={COMPARE_FAQS} idPrefix="compare-faq" />
        <StructureCallCta source="compare" className="mt-8" />
      </Section>

      <GuideLinks
        slugs={[
          "business-structure-guide-new-entrepreneurs-india",
          "private-limited-company-vs-llp",
          "partnership-vs-proprietorship-india",
        ]}
        title="The same comparison, explained at length"
        lead="This table is the summary. These guides work through the trade-offs behind it."
      />

      <CtaBanner />
    </>
  );
}
