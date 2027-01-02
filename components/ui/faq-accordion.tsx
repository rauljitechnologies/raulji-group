import { ChevronDown } from "lucide-react";

import type { FAQ } from "@/lib/services";
import { cn } from "@/lib/utils";

/**
 * Native details/summary accordion.
 *
 * Chosen over a JS accordion deliberately: it is keyboard accessible and
 * screen-reader correct with no client bundle, and the answer text stays in the
 * DOM so the visible content matches the FAQPage schema (spec section 30).
 *
 * The control used to be a bare "+" character in the body font, sitting a long
 * way right of the question and nudged with a margin to look level. It read as
 * punctuation rather than something to press, and rotating it produced a small
 * "x" that reads as dismiss rather than collapse. It is now a round chevron
 * that fills with navy when its row is open.
 *
 * The rows sit in a tinted tray and the open one is a white card, so a question
 * and its answer read as one block without needing the chip to say so.
 *
 * Animation is limited to the chip. Native details cannot animate their own
 * height without script, and the brand rules ask for minimal motion rather than
 * for motion to be added (master rule 24).
 */
export function FaqAccordion({
  faqs,
  idPrefix = "faq",
  className,
  headed = false,
}: {
  faqs: FAQ[];
  idPrefix?: string;
  /** For placements that are already inside a column, e.g. `max-w-none`. */
  className?: string;
  /**
   * Render each question as an <h3> rather than a <span>.
   *
   * Off by default so existing placements keep the outline they were built
   * with. Worth turning on where the accordion is the only structure on a
   * page: without it the questions sit outside the heading outline entirely,
   * which is what left /team/ with five H2s and no H3 at all.
   */
  headed?: boolean;
}) {
  const Question = headed ? "h3" : "span";
  return (
    <div
      className={cn(
        "mx-auto max-w-3xl rounded-[1.25rem] border border-[#d9e8cc] bg-[#f1f6ea] p-2",
        className,
      )}
    >
      {faqs.map((faq, i) => (
        <details
          key={faq.q}
          // The tint goes on the row, not the header, so an open question and
          // its answer read as one block rather than a grey strip above white.
          className="group rounded-xl border-t border-[#d9e8cc] first:border-t-0 open:border-transparent open:bg-white"
          id={`${idPrefix}-${i + 1}`}
          name={idPrefix}
        >
          <summary
            className={cn(
              "flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-4 text-left",
              "font-semibold text-secondary transition-colors hover:text-primary-ink sm:px-6 sm:py-5",
              // Safari draws its own disclosure triangle and ignores list-none.
              "marker:hidden [&::-webkit-details-marker]:hidden",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
            )}
          >
            <Question className="leading-snug">{faq.q}</Question>
            <span
              aria-hidden="true"
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white",
                "text-primary-ink transition-[transform,background-color,color] duration-200",
                "group-open:rotate-180 group-open:bg-secondary group-open:text-white",
              )}
            >
              <ChevronDown className="h-4 w-4" strokeWidth={2.5} />
            </span>
          </summary>
          <div className="px-5 pb-6 sm:px-6">
            <p className="max-w-[44rem] leading-relaxed text-muted-foreground">
              {faq.a}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
