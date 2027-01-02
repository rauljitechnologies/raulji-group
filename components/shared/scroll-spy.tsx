"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** A side menu that stays in view and marks the group being read. */
export function ScrollSpy({ label, items }: { label: string; items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    // The group crossing a line a third of the way down the screen is current.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-33% 0px -66% 0px" },
    );
    for (const { id } of items) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="hidden lg:block">
      <ol className="sticky top-36 flex flex-col gap-1.5">
        {items.map(({ id, title }, i) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === active ? "true" : undefined}
              className={cn(
                "flex min-h-[3.5rem] items-center gap-3.5 rounded-xl px-3.5 py-2 text-base font-semibold leading-tight transition-colors duration-300",
                id === active ? "bg-th-deep text-white" : "text-th-body hover:bg-white hover:text-th-ink",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm transition-colors duration-300",
                  id === active ? "bg-white text-th-link" : "bg-th-tint2 text-th-link",
                )}
              >
                0{i + 1}
              </span>
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
