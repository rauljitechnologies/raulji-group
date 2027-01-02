"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp, ArrowUpRight, ChevronDown, Mail, MapPin, MessageCircle, Minus, Phone, Plus } from "lucide-react";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { LocationDrawerTrigger } from "@/components/shared/location-drawer";
import type { Chrome, FooterLink } from "@/lib/i18n/chrome";
import type { Locale } from "@/lib/i18n/config";
import { LEADERSHIP, SITE, telHref, mailHref, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import palace from "@/public/photos/cities/vadodara/laxmi-vilas-palace.webp";
import logoWhite from "@/public/raulji-group-logo-white.png";

/** Small strings that are only used here. */
const LABELS: Record<Locale, { talk: string; top: string }> = {
  en: { talk: "Talk to us", top: "Back to top" },
  hi: { talk: "हमसे बात करें", top: "ऊपर जाएँ" },
  gu: { talk: "અમારી સાથે વાત કરો", top: "ઉપર જાઓ" },
};

/**
 * Corporate footer (master rule 30), laid out like rauljitechnologies.com's at
 * the client's request (2027-01-02): a picture band with the way in, then on
 * white the contact details beside the link columns, then the legal line,
 * with more about the group behind a toggle. Everything in it is raulji.com's own. No city list, which lives in the shared drawer.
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
      <div className="container-wide grid gap-x-14 gap-y-10 py-12 md:py-16 lg:grid-cols-[19rem_1fr]">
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
          <ul className="mt-5 flex gap-2.5">
            {[
              { name: "WhatsApp", href: whatsappHref(chrome.whatsapp.message), event: "whatsapp_click", icon: MessageCircle },
              { name: SITE.phone.display, href: telHref, event: "phone_click", icon: Phone },
              { name: SITE.email, href: mailHref, event: "email_click", icon: Mail },
            ].map(({ name, href, event, icon: Icon }) => (
              <li key={event}>
                <a
                  href={href}
                  target={event === "whatsapp_click" ? "_blank" : undefined}
                  rel={event === "whatsapp_click" ? "noopener noreferrer" : undefined}
                  aria-label={name}
                  onClick={() => track(event as "whatsapp_click" | "phone_click" | "email_click", { label: "footer_icon" })}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-th-line2 text-th-link transition duration-300 hover:-translate-y-1 hover:border-th-deep hover:bg-th-deep hover:text-white"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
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

        <div className="grid gap-x-8 md:grid-cols-3 md:gap-y-9 xl:grid-cols-5">
          {t.columns.map((column) => (
            <FooterColumn key={column.heading} column={column} />
          ))}
        </div>
      </div>

      {/* 3. The legal line, with more about the group behind it. */}
      <div className="container-wide">
        <div className="flex flex-col gap-4 border-t border-th-line py-6 text-sm lg:flex-row lg:items-center lg:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE.name}. {t.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <LanguageSwitcher locale={locale} label={chrome.language} className="-ml-2.5 lg:ml-0" />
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
        <div className="border-t border-th-line pb-10 pt-6 text-sm leading-relaxed text-th-muted">
          <p>{t.disclaimer}</p>
          {t.more ? (
            <details className="group mt-2">
              <summary className="inline-flex min-h-[2.75rem] cursor-pointer list-none items-center gap-2 text-[0.9375rem] font-semibold text-th-link marker:hidden [&::-webkit-details-marker]:hidden">
                <span className="footer-link">{t.more.title}</span>
                <ChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="mt-4 grid gap-x-10 gap-y-8 rounded-[1.25rem] bg-th-mist p-6 sm:grid-cols-2 sm:p-8 xl:grid-cols-4">
                {t.more.items.map((item) => (
                  <section key={item.title}>
                    <h3 className="text-base font-semibold text-th-ink">{item.title}</h3>
                    <p className="mt-2 text-[0.9375rem]/[1.65] text-th-body">{item.body}</p>
                    <ul className="mt-3 flex flex-col">
                      {item.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className="inline-flex min-h-[2.25rem] items-center gap-1.5 text-[0.9375rem] font-semibold text-th-link"
                          >
                            <span className="footer-link">{link.name}</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </details>
          ) : null}
        </div>
      </div>
    </footer>
  );
}

/** Plus while its `<details>` is closed, minus while it is open. */
function Toggle({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-th-tint text-th-link transition-colors group-open:bg-th-deep group-open:text-white",
        className,
      )}
    >
      <Plus className="h-4 w-4 group-open:hidden" />
      <Minus className="hidden h-4 w-4 group-open:block" />
    </span>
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
          <Toggle className="md:hidden" />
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
