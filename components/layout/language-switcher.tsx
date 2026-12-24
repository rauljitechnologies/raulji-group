"use client";

import { usePathname } from "next/navigation";
import { LOCALES, LOCALE_META, isLocalised, localePath, splitLocale, type Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

/**
 * English | हिन्दी | ગુજરાતી.
 *
 * Three plain links rather than a menu: every language is visible in its own
 * script before anything is tapped, which is the only label someone looking
 * for it can be relied on to read. Each goes to the same page in that
 * language, or to that language's homepage where the page has no translation.
 *
 * `<a>`, not next/link: each language has its own root layout, so changing
 * language is a new document whichever is used, and prefetching two more
 * versions of every page would be wasted.
 */
export function LanguageSwitcher({
  locale,
  label,
  className,
}: {
  locale: Locale;
  label: string;
  className?: string;
}) {
  const { path } = splitLocale(usePathname() ?? "/");

  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center">
        {LOCALES.map((code) => {
          const meta = LOCALE_META[code];
          const current = code === locale;
          return (
            <li key={code} className="border-l border-secondary-foreground/25 first:border-l-0">
              <a
                href={isLocalised(path) ? localePath(path, code) : code === "en" ? path : `/${code}/`}
                hrefLang={meta.htmlLang}
                lang={meta.htmlLang}
                aria-current={current ? "true" : undefined}
                className={cn(
                  "inline-flex min-h-[1.75rem] items-center whitespace-nowrap px-2.5 text-[0.8125rem] leading-none",
                  current
                    ? "font-bold text-secondary-foreground"
                    : "text-secondary-foreground/75 underline-offset-4 hover:text-secondary-foreground hover:underline",
                )}
              >
                {meta.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
