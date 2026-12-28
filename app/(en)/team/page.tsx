import Link from "next/link";
import Image from "next/image";
import { Linkedin, Mail, Phone } from "lucide-react";
import { Section } from "@/components/ui/section";
import { PageHeader } from "@/components/ui/page-header";
import { JsonLd } from "@/components/ui/json-ld";
import { CtaBanner } from "@/components/shared/cta-banner";
import { getTeamMembers } from "@/lib/content";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import type { FAQ } from "@/lib/services";
import { AUTHORITY_DISCLAIMER, SITE, LEADERSHIP, mailHref, telHref } from "@/lib/site";
import chairmanPhoto from "@/public/leadership/dharmendrasinh-raulji.jpg";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, graph, personSchema, type Crumb } from "@/lib/schema";
import { TwoTone } from "@/components/ui/two-tone";

export const revalidate = 3600;

/*
 * The title, the description and the H1 all named registration and compliance
 * and left out consulting, which master rules 8 and 39 make the group's
 * primary focus -- the same framing the header and footer straplines carried
 * until they were corrected. The H1 now names the group rather than one of its
 * services, which is also what an answer engine is looking for on a page about
 * who the people are.
 */
export const metadata = pageMeta({
  title: "Our Team: Consulting & Registration | Raulji Group",
  description:
    "Meet the Raulji Group team in Vadodara, Gujarat, who handle business consulting, registration and compliance work, led by Chairman Dharmendrasinh Raulji.",
  path: "/team/",
  ogHeadline: "The people behind Raulji Group",
});

/*
 * Entity questions, answered from verified facts only: LEADERSHIP and SITE in
 * lib/site.ts, and copy already on this page. No headcount appears anywhere
 * here -- "small" is what the client confirmed and a number would be invented
 * (master rule 13).
 *
 * These are also what gave the page a sub-heading level. It had five H2s and
 * no H3 at all, the thinnest non-legal page on the site at 567 words, which is
 * a poor showing for the page an answer engine reads to work out who runs
 * Raulji Group and where it is.
 */
const FAQS: FAQ[] = [
  {
    q: "Who leads Raulji Group?",
    a: `${LEADERSHIP.chairman.name} is ${LEADERSHIP.chairman.jobTitle}. The same person leads both brands, which is why a structure decision, the registration that follows from it and the technology a business needs afterwards can be handled as one conversation rather than three.`,
  },
  {
    q: "Where is Raulji Group based?",
    a: `Raulji Group works from ${SITE.locality}, ${SITE.region}, and works with entrepreneurs and businesses across Gujarat and India.`,
  },
  {
    q: "How large is the team?",
    a: "Deliberately small. You deal with the same people throughout rather than being passed between desks, which is the main practical reason the team is kept that way. An enquiry reaches someone who does the work rather than a call centre.",
  },
  {
    q: "When can I reach the team?",
    a: `${SITE.hours.display}. Call ${SITE.phone.display} or email ${SITE.email}.`,
  },
  {
    q: "Is Raulji Technologies a separate company?",
    a: "Raulji Technologies is the group's technology brand and runs on its own website with its own team. Software, AI and digital work is delivered there; raulji.com covers business consulting and registration.",
  },
  {
    q: "Is Raulji Group a government department?",
    a: AUTHORITY_DISCLAIMER,
  },
];

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Team", path: "/team/" },
];

export default async function TeamPage() {
  const members = await getTeamMembers();

  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs), personSchema(), faqSchema(FAQS))} />
      {/* The leadership sentence is confirmed by the client on 2026-09-16 and
          recorded in LEADERSHIP in lib/site.ts. "Founder" is deliberately not
          used: the confirmation covered Chairman only (master rule 13). */}
      <PageHeader
        crumbs={crumbs}
        title="The people behind Raulji Group"
        lead={`Raulji Group works from ${SITE.locality}, ${SITE.region}. When you work with us you deal with the same people throughout rather than being passed between desks, which is the main practical reason we keep the team small.`}
      />

      {/*
        The page opened on a heading, a paragraph and then a small centred
        "profiles are being updated" card marooned in white space, because the
        Supabase team table is empty. The named, accountable person at the top
        of the group is verified, so the page leads with him and the empty
        table becomes a note rather than the entire page.
      */}
      <Section>
        <div className="grid gap-8 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-12">
          <Image
            src={chairmanPhoto}
            alt={`${LEADERSHIP.chairman.name}, ${LEADERSHIP.chairman.roles[0]}`}
            placeholder="blur"
            sizes="280px"
            className="aspect-[4/5] w-full max-w-[14rem] rounded-2xl border border-border object-cover object-top"
          />
          <div>
            <p className="text-sm font-semibold text-primary-ink">Leadership</p>
            <h2 className="mt-3 text-2xl md:text-3xl">{LEADERSHIP.chairman.name}</h2>
            <ul className="mt-3 space-y-0.5">
              {LEADERSHIP.chairman.roles.map((role) => (
                <li key={role} className="font-medium text-muted-foreground">
                  {role}
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              The same person leads both brands, which is why a structure decision, the registration
              that follows from it and the technology a business needs afterwards can be handled as
              one conversation rather than three.
            </p>
            <p className="mt-6">
              <Link href="/about/" className="link-target font-semibold text-primary-ink hover:underline">
                More about Raulji Group &rarr;
              </Link>
            </p>
          </div>
        </div>
      </Section>

      {/*
        Questions, immediately after the one profile the page can verify.

        Placement is deliberate: the leadership block is short and the sections
        below it are contact routes, which left a long run of empty ground in
        the middle of the page. The answer to a page that looks sparse is
        content a reader wants, not decoration (master rule 21), and these are
        the questions this page exists to answer.

        `headed` puts each question in an <h3>, which is the sub-heading level
        the page did not have.
      */}
      <Section tone="muted">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl md:text-3xl"><TwoTone text="Raulji Group, answered." /></h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Who runs the group, where it works from and how to reach it.
          </p>
          <FaqAccordion faqs={FAQS} idPrefix="team-faq" headed className="mt-8" />
        </div>
      </Section>

      {members.length > 0 ? (
        <Section>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((member) => (
              <li key={member.id} className="rounded-2xl border border-border bg-card p-6">
                {member.photo_url ? (
                  <Image
                    src={member.photo_url}
                    alt=""
                    width={96}
                    height={96}
                    className="h-24 w-24 rounded-full object-cover"
                    unoptimized
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="brand-gradient flex h-24 w-24 items-center justify-center rounded-full text-2xl font-bold text-primary-foreground"
                  >
                    {member.name
                      .split(" ")
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                )}
                <h2 className="mt-5 text-lg">{member.name}</h2>
                <p className="text-sm font-medium text-primary-ink">{member.role}</p>
                {member.bio ? (
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
                ) : null}
                {member.linkedin_url ? (
                  <a
                    href={member.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink hover:underline"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    LinkedIn
                    <span className="sr-only"> profile of {member.name}</span>
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </Section>
      ) : (
        /*
          No placeholder profiles (master rule 13), and no placeholder heading
          either. This block used to be headed "Team profiles are being
          updated", which the audit flagged as visible placeholder text telling
          every reader and crawler that the page is unfinished (TF-17). The
          contact routes under it are genuinely useful, so the section keeps
          them and is headed by what it actually offers. When the team table
          has profiles, the branch above renders them instead and this never
          shows.
        */
        <Section tone="muted">
          <div className="grid gap-6 rounded-2xl border border-border bg-card p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10">
            <div>
              <h2 className="text-xl">Speak to the person who would handle your work</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
                Raulji Group keeps a small team, so an enquiry reaches someone who does the work
                rather than a call centre. Call or email and you will be speaking to the person who
                would advise on the structure or prepare and file the application.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:w-[15rem] md:flex-col">
              <a
                href={telHref}
                className="inline-flex min-h-[3rem] flex-1 items-center justify-center gap-2 btn-pill border-2 border-primary px-5 text-sm font-semibold text-primary-ink transition-colors hover:bg-primary hover:text-secondary"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {SITE.phone.display}
              </a>
              <a
                href={mailHref}
                className="inline-flex min-h-[3rem] flex-1 items-center justify-center gap-2 btn-pill border border-border px-5 text-sm font-semibold text-secondary transition-colors hover:border-primary hover:text-primary-ink"
              >
                <Mail className="h-4 w-4 text-primary-ink" aria-hidden="true" />
                {SITE.email}
              </a>
            </div>
          </div>
        </Section>
      )}

      {/* Careers. A short note, not a centred display heading over two lines of
          text: there is no vacancy list to justify the weight.

          `pt-0` because this block draws its own rule and pads below it. With
          the section's own top padding as well, the rule sat under roughly
          140px of empty ground, which was the largest of the dead bands on
          this page. The rule does the separating; the padding was doing
          nothing but making the page look unfinished. */}
      <Section className="pt-0">
        <div className="grid gap-6 border-t border-border pt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl"><TwoTone text="Work with us" /></h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              We are open to hearing from people who want to do this work properly. If you are
              interested in joining Raulji Group, email your details and we will read them.
            </p>
          </div>
          <a
            href={mailHref}
            className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 btn-pill border-2 border-primary px-7 font-semibold text-primary-ink transition-colors hover:bg-primary hover:text-secondary"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {SITE.email}
          </a>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
