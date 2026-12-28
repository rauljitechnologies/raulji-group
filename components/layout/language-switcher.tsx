"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Globe } from "lucide-react";
import { LOCALES, LOCALE_META, isLocalised, localePath, splitLocale, type Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

/**
 * Where each language's version of the current page is: the same page where it
 * is translated, that language's homepage where it is not.
 */
function useLanguageLinks(locale: Locale) {
  const { path } = splitLocale(usePathname() ?? "/");
  return LOCALES.map((code) => ({
    code,
    ...LOCALE_META[code],
    current: code === locale,
    href: isLocalised(path) ? localePath(path, code) : code === "en" ? path : `/${code}/`,
  }));
}

/*
 * Both use `<a>`, not next/link: each language has its own root layout, so
 * changing language is a new document whichever is used, and prefetching two
 * more versions of every page would be wasted.
 */

/** The header's language dropdown (client instruction, 2026-12-25). */
export function LanguageDropdown({ locale, label }: { locale: Locale; label: string }) {
  const links = useLanguageLinks(locale);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-11 items-center gap-1.5 btn-pill border border-border bg-white px-3 text-sm font-semibold text-secondary transition-colors hover:border-primary-ink group-data-[scrolled=true]/header:border-white/30 group-data-[scrolled=true]/header:bg-white/10 group-data-[scrolled=true]/header:text-white"
      >
        <Globe className="h-4 w-4 shrink-0 text-primary-ink group-data-[scrolled=true]/header:text-white" aria-hidden="true" />
        <span className="sr-only">{label}: </span>
        <span className="hidden min-[380px]:inline lg:hidden xl:inline">{LOCALE_META[locale].label}</span>
        <span className="min-[380px]:hidden lg:inline xl:hidden" aria-hidden="true">
          {LOCALE_META[locale].short}
        </span>
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>
      {/* Always in the HTML, so crawlers find the other languages. */}
      <ul
        id={id}
        hidden={!open}
        className="absolute right-0 top-full z-50 mt-2 w-44 rounded-xl border border-border bg-card p-1.5 shadow-elevated"
      >
        {links.map((link) => (
          <li key={link.code}>
            <a
              href={link.href}
              hrefLang={link.htmlLang}
              lang={link.htmlLang}
              aria-current={link.current ? "true" : undefined}
              className={cn(
                "flex min-h-[2.75rem] items-center justify-between rounded-[4px] px-3 text-base hover:bg-muted",
                link.current ? "font-bold text-primary-ink" : "font-medium text-secondary",
              )}
            >
              {link.label}
              {link.current ? <Check className="h-4 w-4" aria-hidden="true" /> : null}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The same three links in a row, for the footer. */
export function LanguageSwitcher({
  locale,
  label,
  className,
}: {
  locale: Locale;
  label: string;
  className?: string;
}) {
  const links = useLanguageLinks(locale);
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center">
        {links.map((link) => (
          <li key={link.code} className="border-l border-secondary-foreground/25 first:border-l-0">
            <a
              href={link.href}
              hrefLang={link.htmlLang}
              lang={link.htmlLang}
              aria-current={link.current ? "true" : undefined}
              className={cn(
                "inline-flex min-h-[1.75rem] items-center whitespace-nowrap px-2.5 text-[0.8125rem] leading-none",
                link.current
                  ? "font-bold text-secondary-foreground"
                  : "text-secondary-foreground/75 underline-offset-4 hover:text-secondary-foreground hover:underline",
              )}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
