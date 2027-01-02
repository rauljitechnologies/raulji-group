"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X, ChevronDown, Phone, Mail, ExternalLink } from "lucide-react";
import type { NavGroup, NavLink } from "@/lib/nav";
import type { Chrome } from "@/lib/i18n/chrome";
import type { Locale } from "@/lib/i18n/config";
import { LanguageDropdown } from "@/components/layout/language-switcher";
import { useLocationDrawer } from "@/components/shared/location-drawer";
import type { Offer } from "@/lib/offers";
import { Until } from "@/components/shared/until";
import { SITE, telHref, mailHref } from "@/lib/site";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import logo from "@/public/raulji-group-logo-white.png";

export function Header({
  locale,
  chrome,
  offer,
}: {
  locale: Locale;
  chrome: Chrome;
  /** Passed in, not read here: the browser's clock and the build's may differ. */
  offer: Offer | null;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // Route change closes everything, so the menu never survives navigation.
  useEffect(() => {
    setMobileOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  // Escape closes the mega menu, and focus leaving the nav closes it too.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenGroup(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href?: string) =>
    !!href && (href === "/" || href === "/hi/" || href === "/gu/" ? pathname === href : pathname.startsWith(href.replace(/\/$/, "")));

  const strap = (
    <span className="hidden whitespace-nowrap text-secondary-foreground/75 lg:block">
      {chrome.strap}
    </span>
  );

  return (
    /*
     * Opaque, not translucent-and-blurred.
     *
     * `bg-card/95 backdrop-blur-lg` meant the browser had to re-filter
     * everything passing under a full-width fixed layer on every scroll
     * frame, which is the one header cost that shows up as dropped frames on
     * a mid-range Android -- and the same class of effect master rule 1 names
     * ("excessive glassmorphism") and rule 24 asks us to avoid. A solid
     * surface renders once. The elevation that the blur was standing in for
     * is in `.header-chrome`, which fades a shadow in on scroll for free.
     */
    <header className="header-chrome fixed inset-x-0 top-0 z-50 border-b border-white/[0.14] bg-th-deep">
      {/*
        Contact bar.

        `header-band` collapses it over the first 5rem of scroll where the
        browser supports a scroll timeline, handing 2.5rem of viewport back
        once a visitor is reading rather than orienting. It is pure CSS: no
        scroll listener, so nothing here runs on the interaction budget
        (master rule 27), and where the timeline is unsupported the band just
        stays, which is exactly what the header did before. The phone number
        is never the only way to call on mobile -- the action bar carries it.

        The 2.5rem height lives in `.header-band` rather than as a utility
        here, because `height` is what the keyframes interpolate and `auto`
        gives them nothing to start from. See app/globals.css.
      */}
      <div className="header-band overflow-hidden bg-th-deeper text-secondary-foreground">
        <div className="container-wide flex h-full items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-4">
            <a
              href={telHref}
              onClick={() => track("phone_click", { label: "header_bar" })}
              className="flex min-h-[1.75rem] items-center gap-1.5 py-1 hover:text-primary-ink"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              {SITE.phone.display}
            </a>
            <a
              href={mailHref}
              onClick={() => track("email_click", { label: "header_bar" })}
              className="hidden min-h-[1.75rem] items-center gap-1.5 py-1 hover:text-primary-ink sm:flex"
            >
              <Mail className="h-3 w-3" aria-hidden="true" />
              {SITE.email}
            </a>
          </div>
          {/* The offer while there is one. Otherwise the strap, which matches
              `SITE.description`, so the header and the structured data describe
              the same business (master rules 5, 17 and 39: consulting first,
              India-wide). */}
          {locale === "en" && offer ? (
            <Until ends={offer.ends} after={strap}>
              <Link
                href="/offers/"
                onClick={() => track("service_card_click", { label: "header_llp_offer" })}
                className="inline-flex min-h-[1.75rem] items-center gap-2 whitespace-nowrap rounded-full bg-th-accent px-3 font-semibold text-th-ink transition-colors hover:bg-white sm:px-4 sm:text-[0.8125rem]"
              >
                <span className="lg:hidden">First LLP: our fee {offer.now}</span>
                <span className="hidden lg:inline">
                  First LLP registration: our fee {offer.now}, until {offer.endsLabel}. Code {offer.code}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Until>
          ) : (
            strap
          )}
        </div>
      </div>

      <div className="container-wide flex items-center justify-between gap-4 py-3">
        <Link href={chrome.homeHref} className="flex shrink-0 items-center" aria-label={`${SITE.name} home`}>
          {/*
            `priority`, which also emits a <link rel=preload> for the mark.

            Swapping it for `loading="eager"` was tried here and reverted, on
            the theory that the preload competes with the hero photograph for
            the high-priority queue. Measured on a clean production build of
            Next 15.5.28: an eager image is preloaded too, so the attribute
            changed and the preload did not. Only dropping both gets rid of
            it, and that makes the logo `loading="lazy"` -- discovered after
            layout, on every page, for a mark that is above the fold.

            It would not have been worth it either way: the logo is 4.9 kB of
            WebP at 256w. The hero photograph is the LCP element and carries
            its own `priority` (app/page.tsx).
          */}
          <Image
            src={logo}
            alt={`${SITE.name} logo`}
            priority
            className="h-9 w-auto sm:h-11"
            sizes="180px"
          />
        </Link>

        {/* Desktop mega menu */}
        <nav aria-label="Main" className="hidden lg:block" ref={navRef}>
          <ul
            className="flex items-center xl:gap-1"
            onMouseLeave={() => setOpenGroup(null)}
          >
            {chrome.nav.map((group) => (
              <MegaMenuItem
                key={group.name}
                group={group}
                open={openGroup === group.name}
                active={isActive(group.href)}
                onOpen={() => setOpenGroup(group.name)}
                onClose={() => setOpenGroup(null)}
              />
            ))}
            <li>
              <Link
                href={chrome.contactHref}
                className={cn(
                  "relative block whitespace-nowrap px-2 py-2 text-sm xl:px-3.5 xl:text-[0.9375rem] font-medium transition-colors after:absolute after:inset-x-2 xl:after:inset-x-3.5 after:bottom-0 after:h-[2px] after:transition-colors",
                  isActive(chrome.contactHref)
                    ? "text-white after:bg-th-accent"
                    : "text-white/90 after:bg-transparent hover:text-white hover:after:bg-white/30",
                )}
              >
                {chrome.contact}
              </Link>
            </li>
          </ul>
        </nav>

        {/*
          The CTA and the menu button are one group so they stay together at
          the right edge. They used to be siblings of the logo under
          `justify-between`, which was fine while only one of them was ever
          visible, but not once both are.

          The CTA appears from `md`, not `lg`. The nav collapses to the menu
          button at 1024px because six items plus the logo and the button stop
          fitting below that -- but the CTA on its own fits from 768px, and
          leaving it hidden gave the tablet header a logo, a menu button and a
          wide band of nothing in between, with the primary action of the site
          (master rule 22) behind a tap. The nav keeps its own `lg` breakpoint.
        */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <LanguageDropdown locale={locale} label={chrome.language} />
          <Link
            href={chrome.ctaHref}
            onClick={() => track("primary_cta_click", { label: "header" })}
            className="btn-pill hidden h-11 items-center gap-2 bg-white px-5 text-sm font-semibold text-th-link transition-colors hover:bg-th-tint md:inline-flex lg:px-4 xl:px-5"
          >
            {chrome.cta}
            <ArrowRight className="hidden h-4 w-4 xl:block" aria-hidden="true" />
          </Link>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="sr-only">{mobileOpen ? chrome.closeMenu : chrome.openMenu}</span>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? <MobileMenu chrome={chrome} onNavigate={() => setMobileOpen(false)} /> : null}
    </header>
  );
}

function MegaMenuItem({
  group,
  open,
  active,
  onOpen,
  onClose,
}: {
  group: NavGroup;
  open: boolean;
  active: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  // The disclosure pattern wants the trigger to name the region it controls,
  // which `aria-expanded` alone does not do. useId rather than the group's
  // name, which is not Latin on the Hindi and Gujarati pages.
  const panelId = `nav-panel-${useId().replace(/:/g, "")}`;

  // A group with no children is a plain top-level link. Rendering it as a
  // disclosure button with an empty panel would be a dead control, and an
  // aria-expanded button that reveals nothing is worse than no button.
  if (!group.links.length && group.href) {
    return (
      <li>
        <Link
          href={group.href}
          className={cn(
            "block relative whitespace-nowrap px-2 py-2 text-sm xl:px-3.5 xl:text-[0.9375rem] font-medium transition-colors after:absolute after:inset-x-2 xl:after:inset-x-3.5 after:bottom-0 after:h-[2px] after:transition-colors",
            active
              ? "text-white after:bg-th-accent"
              : "text-white/90 after:bg-transparent hover:text-white hover:after:bg-white/30",
          )}
        >
          {group.name}
        </Link>
      </li>
    );
  }

  return (
    <li
      className="relative"
      onMouseEnter={onOpen}
      onFocus={onOpen}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) onClose();
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => (open ? onClose() : onOpen())}
        className={cn(
          "flex items-center gap-1 relative whitespace-nowrap px-2 py-2 text-sm xl:px-3.5 xl:text-[0.9375rem] font-medium transition-colors after:absolute after:inset-x-2 xl:after:inset-x-3.5 after:bottom-0 after:h-[2px] after:transition-colors",
          active || open
            ? "text-white after:bg-th-accent"
            : "text-white/90 after:bg-transparent hover:text-white hover:after:bg-white/30",
        )}
      >
        {group.name}
        <ChevronDown
          className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {/*
        Centred on the trigger rather than left-aligned to it.

        Left-aligned, the 42rem Services panel ran 82px past the right edge of a
        1024px viewport, which is a width the master rules require us to test.
        Centring keeps every panel inside the viewport from 1024 up, and the
        max-width clamp is the backstop if a wider panel is ever added.

        The centring transform sits on the outer element and the open/close
        transform on the inner one, because putting both on the same element
        would mean the enter animation fights the centring.
      */}
      {/*
        The closed panel still occupies its full box in the layout, because
        `invisible` hides it without removing it. That box hangs below the
        header over the top of the page, so while it is hit-testable it both
        swallows clicks meant for the hero and fires mouseenter on this <li>,
        which opened the menu whenever the pointer crossed empty page area.
        `pointer-events-none` while closed is what confines hover to the
        trigger itself; it is not a cosmetic class.
      */}
      <div
        id={panelId}
        className={cn(
          "absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        {/* Named properties, not `transition-all`: the only things that change
            are opacity, the translate and visibility, and `all` also puts the
            panel's colours, shadow and layout on the animated set, which the
            compositor has to check every frame of the open. */}
        <div
          className={cn(
            "transition-[opacity,transform,visibility] duration-150",
            open ? "visible opacity-100" : "invisible -translate-y-1 opacity-0",
          )}
        >
        <div
          className={cn(
            "max-w-[calc(100vw-2rem)] rounded-[1.125rem] border border-border bg-card p-3 shadow-elevated",
            group.feature ? "grid w-[42rem] grid-cols-[1fr_16rem] gap-3" : "w-[22rem]",
          )}
        >
          <ul className="space-y-0.5">
            {group.links.map((link) => (
              <li key={link.name}>
                <MegaMenuLink link={link} onNavigate={onClose} />
              </li>
            ))}
          </ul>

          {/* The card still fills the column, but its content is top-aligned:
              `justify-between` used to push the link to the bottom edge and
              leave a large empty band in the middle of the panel. */}
          {group.feature ? (
            <div className="flex flex-col rounded-xl bg-muted p-5">
              <div>
                <p className="text-sm font-semibold text-secondary">{group.feature.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-secondary/80">
                  {group.feature.body}
                </p>
              </div>
              <Link
                href={group.feature.href}
                className="link-target mt-4 text-xs font-semibold text-primary-ink underline-offset-4 hover:underline"
              >
                {group.feature.cta} &rarr;
              </Link>
            </div>
          ) : null}
        </div>
        </div>
      </div>
    </li>
  );
}

function MobileMenu({ chrome, onNavigate }: { chrome: Chrome; onNavigate: () => void }) {
  return (
    <div
      id="mobile-menu"
      className="max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-border bg-card lg:hidden"
    >
      <nav aria-label="Mobile" className="container-wide py-4">
        <Link
          href={chrome.ctaHref}
          onClick={() => track("primary_cta_click", { label: "mobile_menu" })}
          className="btn-pill mb-4 flex min-h-[3rem] items-center justify-center bg-th-deep px-5 font-semibold text-white transition-colors hover:bg-th-deeper"
        >
          {chrome.cta}
        </Link>

        <ul className="divide-y divide-border">
          {chrome.nav.map((group) =>
            // Same reasoning as the desktop menu: no children means a plain link.
            !group.links.length && group.href ? (
              <li key={group.name}>
                <Link
                  href={group.href}
                  onClick={onNavigate}
                  className="flex min-h-[3.25rem] items-center font-semibold text-secondary"
                >
                  {group.name}
                </Link>
              </li>
            ) : (
            <li key={group.name}>
              <details className="group" name="mobile-nav">
                <summary className="flex min-h-[3.25rem] cursor-pointer list-none items-center justify-between font-semibold text-secondary marker:hidden">
                  {group.name}
                  <ChevronDown
                    className="h-5 w-5 text-muted-foreground transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <ul className="pb-3">
                  {group.links.map((link) => (
                    <li key={link.name}>
                      <MobileMenuLink link={link} onNavigate={onNavigate} />
                    </li>
                  ))}
                </ul>
              </details>
            </li>
            ),
          )}
          <li>
            <Link
              href={chrome.contactHref}
              onClick={onNavigate}
              className="flex min-h-[3.25rem] items-center font-semibold text-secondary"
            >
              {chrome.contact}
            </Link>
          </li>
        </ul>

        <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
          <a href={telHref} className="flex items-center gap-2 text-muted-foreground">
            <Phone className="h-4 w-4 text-primary-ink" aria-hidden="true" />
            {SITE.phone.display}
          </a>
          <a href={mailHref} className="flex items-center gap-2 text-muted-foreground">
            <Mail className="h-4 w-4 text-primary-ink" aria-hidden="true" />
            {SITE.email}
          </a>
        </div>
      </nav>
    </div>
  );
}

/**
 * A nav entry is either a link or a drawer trigger (spec section 23).
 * Both render as real interactive elements: an `<a>` when there is a URL, a
 * `<button>` when the entry opens the location drawer.
 */
function MegaMenuLink({ link, onNavigate }: { link: NavLink; onNavigate: () => void }) {
  const { open } = useLocationDrawer();
  const className = "block w-full rounded-xl px-3 py-2.5 text-left hover:bg-muted";

  const body = (
    <>
      <span className="flex items-center gap-1.5 text-sm font-semibold text-secondary">
        {link.name}
        {link.external ? (
          <ExternalLink className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
        ) : null}
      </span>
      {link.description ? (
        <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
          {link.description}
        </span>
      ) : null}
    </>
  );

  if (link.action === "locations" || !link.href) {
    return (
      <button
        type="button"
        className={className}
        onClick={() => {
          onNavigate();
          open("header_menu");
        }}
      >
        {body}
      </button>
    );
  }

  return (
    <Link
      href={link.href}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noopener noreferrer" : undefined}
      className={className}
    >
      {body}
    </Link>
  );
}

function MobileMenuLink({ link, onNavigate }: { link: NavLink; onNavigate: () => void }) {
  const { open } = useLocationDrawer();
  const className =
    "flex min-h-[2.75rem] w-full items-center rounded-lg px-3 text-left text-sm text-muted-foreground hover:bg-muted hover:text-secondary";

  if (link.action === "locations" || !link.href) {
    return (
      <button
        type="button"
        className={className}
        onClick={() => {
          onNavigate();
          open("mobile_menu");
        }}
      >
        {link.name}
      </button>
    );
  }

  return (
    <Link
      href={link.href}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noopener noreferrer" : undefined}
      className={className}
    >
      {link.name}
    </Link>
  );
}
