"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp, ArrowUpRight, MapPin, Minus, Plus } from "lucide-react";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { LocationDrawerTrigger } from "@/components/shared/location-drawer";
import type { Chrome, FooterLink } from "@/lib/i18n/chrome";
import type { Locale } from "@/lib/i18n/config";
import { LEADERSHIP, SITE, telHref, mailHref } from "@/lib/site";
import { track } from "@/lib/analytics";
import palace from "@/public/photos/cities/vadodara/laxmi-vilas-palace.webp";
import logoWhite from "@/public/raulji-group-logo-white.png";

/** Small strings that are only used here. */
const LABELS: Record<Locale, { talk: string; top: string; social: string }> = {
  en: { talk: "Talk to us", top: "Back to top", social: "Follow Raulji Technologies" },
  hi: { talk: "हमसे बात करें", top: "ऊपर जाएँ", social: "Raulji Technologies को फ़ॉलो करें" },
  gu: { talk: "અમારી સાથે વાત કરો", top: "ઉપર જાઓ", social: "Raulji Technologies ને ફૉલો કરો" },
};

/**
 * Raulji Technologies' own profiles, as its website links them. Labelled as
 * that brand's, because Raulji Group has supplied no profiles of its own: a
 * bare row of icons here would claim these are the group's (master rule 13).
 */
const SOCIAL = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/raulji-technologies",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6c.6-1 1.9-1.9 3.7-1.9 3.3 0 4.5 2 4.5 5.3V21h-4v-5.6c0-1.6-.5-2.6-1.9-2.6-1.5 0-2.1 1.1-2.1 2.6V21h-4z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/rauljitechnologies/",
    path: "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3zm4 2.75a4.25 4.25 0 1 1 0 8.5 4.25 4.25 0 0 1 0-8.5zm0 2a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5zM16.9 6a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/rauljitechnologies",
    path: "M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.2-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@rauljitechnologies",
    path: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.800A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.800zM10 15V9l5.2 3z",
  },
  {
    name: "X",
    href: "https://x.com/rauljitech",
    path: "M17.5 4h3l-6.6 7.500L21.7 20h-6.100l-4.8-6.200L5.3 20h-3l7.1-8.100L2 4h6.200l4.3 5.700zm-1.1 14.200h1.700L7.3 5.700H5.500z",
  },
];

/**
 * Corporate footer (master rule 30), laid out like rauljitechnologies.com's at
 * the client's request (2027-01-02): a picture band with the way in, then on
 * white the contact details beside the link columns, then social profiles and
 * the legal line. No city list, which lives in the shared drawer.
 *
 * Links and wording come from lib/i18n/chrome.ts, one set per language.
 */
export function Footer({ locale, chrome }: { locale: Locale; chrome: Chrome }) {
  const t = chrome.footer;
  const l = LABELS[locale];
  const place =
    "btn-pill inline-flex min-h-[3.25rem] items-center justify-center gap-2 border-[1.5px] border-white/50 px-6 text-[0.9375rem] font-semibold text-white transition-colors hover:border-white hover:bg-white/10";

  return (
    <footer className="bg-white text-th-body" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        {SITE.name}
      </h2>

      {/* 1. The brand line and the way in, over Vadodara. */}
      <div className="relative isolate overflow-hidden bg-th-deep text-white">
        <Image src={palace} alt="" fill sizes="100vw" className="-z-20 object-cover object-[50%_60%]" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-th-deep/85 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgb(var(--th-deep)/.97)_0%,rgb(var(--th-deep)/.86)_45%,rgb(var(--th-deep)/.35)_100%)]"
        />
        <div className="container-wide flex flex-col items-start gap-7 py-14 md:py-20 lg:py-24">
          <Link href={chrome.homeHref} aria-label={`${SITE.name} home`} className="inline-block">
            <Image src={logoWhite} alt={SITE.name} className="h-11 w-auto sm:h-12" sizes="190px" />
          </Link>
          <p className="max-w-[44rem] text-balance text-[1.875rem] font-medium leading-[1.14] tracking-[-0.035em] sm:text-[2.75rem]">
            {t.statement}
          </p>
          <p className="max-w-[36rem] text-base leading-[1.7] text-th-on2">{t.about}</p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href={chrome.contactHref}
              onClick={() => track("primary_cta_click", { label: "footer" })}
              className="btn-pill inline-flex min-h-[3.25rem] items-center justify-center gap-2 bg-white px-7 text-[0.9375rem] font-bold text-th-link transition-colors hover:bg-th-tint"
            >
              {t.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {locale === "en" ? (
              <LocationDrawerTrigger source="footer" className={place}>
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {t.locations}
              </LocationDrawerTrigger>
            ) : (
              <Link href={`/${locale}/gujarat/#cities`} className={place}>
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {t.locations}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* 2. Contact details beside the site's links. */}
      <div className="container-wide grid gap-x-14 gap-y-10 py-12 md:py-16 lg:grid-cols-[1fr_1.75fr]">
        <address className="flex flex-col items-start not-italic">
          <h3 className="text-[1.75rem] font-semibold tracking-[-0.03em] text-th-ink">{l.talk}</h3>
          <a
            href={mailHref}
            onClick={() => track("email_click", { label: "footer" })}
            className="footer-link mt-5 text-xl font-medium text-th-link sm:text-[1.375rem]"
          >
            {SITE.email}
          </a>
          <a
            href={telHref}
            onClick={() => track("phone_click", { label: "footer" })}
            className="footer-link mt-3 text-xl font-medium text-th-link sm:text-[1.375rem]"
          >
            {SITE.phone.display}
          </a>
          <p className="mt-4 text-[0.9375rem] leading-relaxed">
            <span className="block font-semibold text-th-ink">{t.place}</span>
            {t.hours}
          </p>
          <div className="mt-6 flex items-center gap-3.5">
            <Image
              src={LEADERSHIP.chairman.photo}
              alt=""
              width={56}
              height={56}
              className="h-14 w-14 rounded-full object-cover object-top"
            />
            <p className="text-[0.9375rem] leading-snug">
              <strong className="block font-semibold text-th-ink">{LEADERSHIP.chairman.name}</strong>
              {LEADERSHIP.chairman.roles[0]}
            </p>
          </div>
        </address>

        <div className="grid gap-x-10 md:grid-cols-3">
          {t.columns.map((column) => (
            <FooterColumn key={column.heading} column={column} />
          ))}
        </div>
      </div>

      {/* 3. Social profiles, language and the legal line. */}
      <div className="container-wide">
        <div className="flex flex-col gap-6 border-t border-th-line py-7 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-5">
            <h3 className="text-base font-semibold text-th-ink">{l.social}</h3>
            <ul className="flex gap-2.5">
              {SOCIAL.map(({ name, href, path }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Raulji Technologies, ${name}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-th-line2 text-th-link transition duration-300 hover:-translate-y-1 hover:border-th-deep hover:bg-th-deep hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                      <path d={path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <LanguageSwitcher locale={locale} label={chrome.language} className="-ml-2.5 md:ml-0" />
        </div>

        <div className="flex flex-col gap-4 border-t border-th-line py-6 text-sm lg:flex-row lg:items-center lg:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE.name}. {t.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
              {t.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-target hover:text-th-link hover:underline">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <a href="#top" className="link-target inline-flex items-center gap-1.5 font-semibold text-th-link">
              {l.top}
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Kept: we must not be mistaken for a government body (spec section 36). */}
        <p className="max-w-[70rem] border-t border-th-line pb-10 pt-6 text-[0.8125rem] leading-relaxed text-th-muted">
          {t.disclaimer}
        </p>
      </div>
    </footer>
  );
}

/**
 * Collapsed accordion on mobile, always expanded from md up (spec section 20).
 *
 * Native `<details>` rather than a JS accordion: correct keyboard and
 * screen-reader behaviour for free, and the links stay in the DOM for crawlers
 * whether or not the section is open.
 *
 * It renders closed so a phone gets a short footer, and `useExpandedOnDesktop`
 * opens it at md up after hydration. Doing that in an effect rather than in the
 * markup keeps the server and client HTML identical; CSS cannot do it, because
 * the content of a closed `<details>` is hidden by the UA in a way no stylesheet
 * reliably overrides across engines.
 */
function FooterColumn({ column }: { column: { heading: string; links: FooterLink[] } }) {
  const ref = useExpandedOnDesktop();

  return (
    <nav aria-label={column.heading} className="border-t border-th-line last:border-b md:border-0 md:last:border-b-0">
      <details ref={ref} className="group">
        <summary className="flex min-h-[3.75rem] cursor-pointer list-none items-center justify-between text-lg font-semibold text-th-ink marker:hidden md:pointer-events-none md:min-h-0 md:cursor-default">
          {column.heading}
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-th-tint text-th-link transition-colors group-open:bg-th-deep group-open:text-white md:hidden"
          >
            <Plus className="h-4 w-4 group-open:hidden" />
            <Minus className="hidden h-4 w-4 group-open:block" />
          </span>
        </summary>
        <ul className="pb-4 text-[0.9375rem] md:mt-3.5 md:pb-0">
          {column.links.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                onClick={
                  // Master rule 29 names these two specifically. Everything else
                  // in the footer is ordinary navigation and stays untracked.
                  link.href.endsWith("/gujarat/")
                    ? () => track("gujarat_page_click", { label: "footer" })
                    : link.href === SITE.technologies
                      ? () => track("technology_click", { label: "footer" })
                      : undefined
                }
                className="inline-flex min-h-[2.25rem] items-center gap-1.5 text-th-body transition-colors hover:text-th-link md:min-h-[2.25rem]"
              >
                <span className="footer-link">{link.name}</span>
                {link.external ? <ArrowUpRight className="h-3 w-3" aria-hidden="true" /> : null}
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}

/**
 * Keeps a `<details>` open whenever the viewport is md or wider, and closed
 * again when it drops back to a phone, so the footer is short on mobile without
 * the desktop layout ever showing a collapsed column.
 */
function useExpandedOnDesktop() {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const sync = () => {
      if (ref.current) ref.current.open = query.matches;
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return ref;
}
