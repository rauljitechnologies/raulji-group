"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { LocationDrawerTrigger } from "@/components/shared/location-drawer";
import type { Chrome, FooterLink } from "@/lib/i18n/chrome";
import type { Locale } from "@/lib/i18n/config";
import { SITE, telHref, mailHref } from "@/lib/site";
import { track } from "@/lib/analytics";
import logoWhite from "@/public/raulji-group-logo-white.png";

const TILE =
  "flex min-h-[5.5rem] min-w-0 items-center gap-4 rounded-[1.125rem] border border-white/[0.14] bg-white/[0.05] px-5 py-4 text-base sm:px-6";

function TileIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-th-glow-text"
    >
      <Icon className="h-[1.375rem] w-[1.375rem]" strokeWidth={1.6} />
    </span>
  );
}

/**
 * Corporate footer (master rule 30).
 *
 * In the order someone at the bottom of a page needs them: the brand line, the
 * ways to reach the group, then the site, then the legal line. No city list (it lives in the shared drawer), and nothing for Rentals
 * or Land Investment, which are discontinued.
 *
 * Links and wording come from lib/i18n/chrome.ts, one set per language.
 */
export function Footer({ locale, chrome }: { locale: Locale; chrome: Chrome }) {
  const t = chrome.footer;

  return (
    <footer className="bg-th-deeper text-secondary-foreground" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Raulji Group
      </h2>

      {/* 1. The mark, the brand line and the way in. */}
      <div className="container-wide grid gap-x-16 gap-y-8 pb-10 pt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:pb-12 lg:pt-20">
        <div>
          <Link href={chrome.homeHref} aria-label={`${SITE.name} home`} className="inline-block">
            <Image src={logoWhite} alt={SITE.name} className="h-11 w-auto sm:h-12" sizes="190px" />
          </Link>
          <p className="mt-8 max-w-[44rem] text-balance text-[1.75rem] font-bold leading-[1.18] tracking-[-0.025em] sm:text-[2.5rem]">
            {t.statement}
          </p>
        </div>
        <Link
          href={chrome.contactHref}
          onClick={() => track("primary_cta_click", { label: "footer" })}
          className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 justify-self-start btn-pill bg-white px-7 text-[0.9375rem] font-bold text-th-ink transition-colors hover:bg-th-tint"
        >
          {t.cta}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* 2. Three ways to reach the group, large enough to tap. */}
      <address className="container-wide grid gap-3 not-italic md:grid-cols-3 md:gap-4">
        <a
          href={telHref}
          onClick={() => track("phone_click", { label: "footer" })}
          className={`${TILE} transition-colors hover:border-th-glow-text/60 hover:bg-white/[0.09]`}
        >
          <TileIcon icon={Phone} />
          <span className="font-semibold">{SITE.phone.display}</span>
        </a>
        <a
          href={mailHref}
          onClick={() => track("email_click", { label: "footer" })}
          className={`${TILE} transition-colors hover:border-th-glow-text/60 hover:bg-white/[0.09]`}
        >
          <TileIcon icon={Mail} />
          <span className="font-semibold">{SITE.email}</span>
        </a>
        <p className={TILE}>
          <TileIcon icon={MapPin} />
          <span>
            <span className="block font-semibold">{t.place}</span>
            <span className="mt-0.5 block text-sm text-white/70">{t.hours}</span>
          </span>
        </p>
      </address>

      {/* 3. The site. */}
      <div className="container-wide grid gap-x-10 gap-y-8 py-12 md:grid-cols-3 lg:grid-cols-[1.5fr_1.15fr_1fr_1fr] lg:py-16">
        <div className="md:col-span-3 lg:col-span-1">
          <p className="max-w-[20rem] text-lg/[1.4] font-bold text-th-glow-text">{t.tagline}</p>
          <p className="mt-4 max-w-[24rem] text-[0.9375rem] leading-relaxed text-white/75">{t.about}</p>
        </div>

        {t.columns.map((column) => (
          <FooterColumn key={column.heading} column={column} />
        ))}
      </div>

      {/* 4. Locations, language and the legal line. */}
      <div className="border-t border-white/10">
        <div className="container-wide py-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {locale === "en" ? (
              <LocationDrawerTrigger
                source="footer"
                className="inline-flex min-h-[2.75rem] items-center gap-2 self-start btn-pill border border-white/30 px-5 text-sm font-semibold hover:border-white hover:bg-white/5"
              >
                <MapPin className="h-4 w-4 text-th-glow-text" aria-hidden="true" />
                {t.locations}
              </LocationDrawerTrigger>
            ) : (
              <Link
                href={`/${locale}/gujarat/#cities`}
                className="inline-flex min-h-[2.75rem] items-center gap-2 self-start btn-pill border border-white/30 px-5 text-sm font-semibold hover:border-white hover:bg-white/5"
              >
                <MapPin className="h-4 w-4 text-th-glow-text" aria-hidden="true" />
                {t.locations}
              </Link>
            )}
            <LanguageSwitcher locale={locale} label={chrome.language} className="-ml-2.5 sm:ml-0" />
          </div>

          <div className="mt-6 flex flex-col gap-3 text-[0.8125rem] text-white/70 lg:flex-row lg:items-center lg:justify-between">
            <p>
              &copy; {new Date().getFullYear()} {SITE.name}. {t.rights}
            </p>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
              {t.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-target hover:text-white hover:underline">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kept: we must not be mistaken for a government body (spec section 36). */}
          <p className="mt-4 max-w-[70rem] text-[0.8125rem] leading-relaxed text-white/70">{t.disclaimer}</p>
        </div>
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
    <nav aria-label={column.heading} className="-my-4 border-b border-white/10 md:my-0 md:border-0">
      <details ref={ref} className="group">
        <summary className="flex min-h-[3.25rem] cursor-pointer list-none items-center justify-between text-base font-bold marker:hidden md:pointer-events-none md:min-h-0 md:cursor-default">
          {column.heading}
          <span
            aria-hidden="true"
            className="text-lg leading-none text-th-glow-text transition-transform group-open:rotate-45 md:hidden"
          >
            +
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
                className="inline-flex min-h-[2.25rem] items-center gap-1.5 text-white/75 hover:text-white hover:underline md:min-h-[2.125rem]"
              >
                {link.name}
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
