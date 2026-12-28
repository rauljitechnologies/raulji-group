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
import { SITE, telHref, mailHref } from "@/lib/site";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import logo from "@/public/raulji-group-logo.png";
import logoWhite from "@/public/raulji-group-logo-white.png";

/** A top-level nav item: pill hover, and white once the header is the navy pill. */
const NAV_ITEM =
  "whitespace-nowrap rounded-full px-1.5 py-2 text-sm font-medium transition-colors xl:px-3.5 group-data-[scrolled=true]/header:text-white";
const navTone = (on: boolean) =>
  on
    ? "bg-white text-primary-ink shadow-[0_1px_3px_rgba(18,38,64,0.12)] group-data-[scrolled=true]/header:bg-white/20"
    : "text-secondary hover:text-primary-ink group-data-[scrolled=true]/header:hover:bg-white/15";

export function Header({ locale, chrome }: { locale: Locale; chrome: Chrome }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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

  // The pill appears once the contact band has scrolled away. An observer on a
  // marker at the top of the page, not a scroll listener: it fires twice per
  // visit to the top rather than on every frame (master rule 27).
  useEffect(() => {
    const marker = document.getElementById("header-marker");
    if (!marker) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry?.isIntersecting));
    observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  const isActive = (href?: string) =>
    !!href && (href === "/" || href === "/hi/" || href === "/gu/" ? pathname === href : pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <>
    <span id="header-marker" aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-16 w-px" />
    {/*
     * A floating pill in both states: white with the colour logo at the top of
     * a page, brand navy with the white logo once the page scrolls. Only the
     * colours change, so nothing moves. The hairline ring keeps the navy pill
     * visible over the navy sections and the footer. The strip around the pill
     * lets clicks through to the page.
     *
     * The pill is a solid colour, not a blurred translucent one: a blurred
     * fixed layer is re-filtered on every scroll frame, and master rules 1 and
     * 24 rule the look out anyway.
     */}
    <header
      data-scrolled={scrolled}
      className={cn(
        "group/header fixed inset-x-0 top-0 z-50",
        "pointer-events-none",
      )}
    >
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
      <div className="header-band pointer-events-auto overflow-hidden bg-secondary text-secondary-foreground">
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
          {/* The strap matches `SITE.description`, so the header and the
              structured data describe the same business (master rules 5, 17
              and 39: consulting first, India-wide). */}
          <span className="hidden whitespace-nowrap text-secondary-foreground/75 lg:block">
            {chrome.strap}
          </span>
        </div>
      </div>

      <div className="px-2 pt-2 min-[360px]:px-3 sm:px-4 sm:pt-2.5">
      <div
        className={cn(
          "pointer-events-auto mx-auto flex max-w-[86rem] items-center justify-between gap-2 rounded-full py-2 pl-4 pr-2 min-[360px]:pl-5 sm:gap-4 ring-1 transition-[background-color,box-shadow] duration-300 sm:pl-6",
          scrolled
            ? "bg-[#122640] shadow-[0_18px_44px_-18px_rgba(12,26,45,0.75)] ring-white/15"
            : "bg-white shadow-[0_14px_36px_-20px_rgba(18,38,64,0.45)] ring-[#122640]/[0.06]",
        )}
      >
        <Link href={chrome.homeHref} className="relative flex shrink-0 items-center" aria-label={`${SITE.name} home`}>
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
            className={cn("h-8 w-auto min-[360px]:h-9 sm:h-11", scrolled && "opacity-0")}
            sizes="180px"
          />
          {/* The white mark for the navy pill, laid over the colour one so the
              swap moves nothing. Always in the page, so it is ready. */}
          <Image
            src={logoWhite}
            alt=""
            loading="eager"
            fetchPriority="low"
            className={cn("absolute inset-0 h-8 w-auto min-[360px]:h-9 sm:h-11", !scrolled && "opacity-0")}
            sizes="180px"
          />
        </Link>

        {/* Desktop mega menu */}
        <nav aria-label="Main" className="hidden lg:block" ref={navRef}>
          <ul
            className="flex items-center rounded-full bg-[#eef4f8] p-1 transition-colors group-data-[scrolled=true]/header:bg-white/10"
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
                  "block",
                  NAV_ITEM,
                  navTone(isActive(chrome.contactHref)),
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
            className="hidden h-11 items-center btn-pill gap-2 bg-[#1872a3] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#122640] md:inline-flex xl:px-5 group-data-[scrolled=true]/header:bg-[#329fd2] group-data-[scrolled=true]/header:text-[#122640] group-data-[scrolled=true]/header:hover:bg-white"
          >
            {chrome.cta}
            <ArrowRight className="hidden h-4 w-4 xl:block" aria-hidden="true" />
          </Link>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-secondary lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="sr-only">{mobileOpen ? chrome.closeMenu : chrome.openMenu}</span>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      </div>

      {mobileOpen ? <MobileMenu chrome={chrome} onNavigate={() => setMobileOpen(false)} /> : null}
    </header>
    </>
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
            "block",
            NAV_ITEM,
            navTone(active),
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
          "flex items-center gap-0.5 xl:gap-1",
          NAV_ITEM,
          navTone(active || open),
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
      className="pointer-events-auto mx-3 mt-2 max-h-[calc(100dvh-8.5rem)] overflow-y-auto rounded-[1.125rem] border border-border bg-card shadow-elevated sm:mx-6 lg:hidden"
    >
      <nav aria-label="Mobile" className="container-wide py-4">
        <Link
          href={chrome.ctaHref}
          onClick={() => track("primary_cta_click", { label: "mobile_menu" })}
          className="mb-4 flex min-h-[3rem] items-center justify-center btn-pill bg-secondary px-5 font-semibold text-secondary-foreground transition-colors hover:bg-[#0c1a2d]"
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
  const className = "block w-full rounded-[10px] px-3 py-2.5 text-left hover:bg-muted";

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
    "flex min-h-[2.75rem] w-full items-center rounded-xl px-3 text-left text-sm text-muted-foreground hover:bg-muted hover:text-secondary";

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
