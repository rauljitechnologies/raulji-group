import Image, { type StaticImageData } from "next/image";
import { ArrowRight } from "lucide-react";
import { TrackedLink } from "@/components/ui/tracked-link";
import { SERVICES } from "@/lib/services";
import { STRUCTURE_META } from "@/lib/structure-meta";
import { cn } from "@/lib/utils";
import pvtPhoto from "@/public/photos/services/private-limited-company-registration-india.webp";
import llpPhoto from "@/public/photos/services/llp-registration-india.webp";
import partnershipPhoto from "@/public/photos/services/partnership-firm-registration-india.webp";
import proprietorPhoto from "@/public/photos/services/proprietorship-registration-india.webp";

const PHOTO: Record<string, StaticImageData> = {
  "pvt-registration": pvtPhoto,
  "llp-registration": llpPhoto,
  "partnership-registration": partnershipPhoto,
  "proprietorship-registration": proprietorPhoto,
};

/** The photograph card used for a business structure in every language. */
export function StructureCard({
  slug,
  href,
  title,
  body,
  children,
  label,
  tall = false,
}: {
  slug: string;
  href: string;
  title: string;
  body: string;
  /** Facts under the description. */
  children?: React.ReactNode;
  /** Analytics label. */
  label: string;
  tall?: boolean;
}) {
  const photo = PHOTO[slug];
  return (
    <TrackedLink
      href={href}
      event="service_card_click"
      params={{ label, registration_type: slug }}
      className={cn(
        "group relative isolate flex flex-col justify-end gap-2 overflow-hidden rounded-[1.125rem] bg-th-deeper p-6 text-white",
        tall ? "min-h-[26rem] h-full lg:min-h-[30rem]" : "h-full min-h-[20rem] lg:min-h-[28rem]",
      )}
    >
      {photo ? (
        <Image
          src={photo}
          alt=""
          fill
          sizes="(min-width: 1024px) 32rem, (min-width: 640px) 45vw, 100vw"
          className="photo-zoom -z-20 object-cover"
        />
      ) : null}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10",
          tall
            ? "bg-[linear-gradient(0deg,rgb(var(--th-deeper)/.97)_35%,rgb(var(--th-deeper)/.72)_62%,rgb(var(--th-deeper)/.05)_92%)]"
            : "bg-[linear-gradient(0deg,rgb(var(--th-deeper)/.95)_10%,rgb(var(--th-deeper)/.6)_45%,rgb(var(--th-deeper)/0)_80%)]",
        )}
      />
      <span
        aria-hidden="true"
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-th-link transition-transform group-hover:translate-x-1"
      >
        <ArrowRight className="h-4 w-4" />
      </span>
      <h3 className="text-lg/[1.3] font-semibold text-white">{title}</h3>
      <p className="text-[0.9375rem] leading-[1.55] text-th-on2">{body}</p>
      {children}
    </TrackedLink>
  );
}

/** The four structures as photograph cards. `detailed` adds the facts people compare on. */
export function StructurePhotoCards({ label, detailed = false }: { label: string; detailed?: boolean }) {
  return (
    <ul className={cn("grid gap-3 sm:grid-cols-2", detailed ? "lg:grid-cols-4" : "lg:grid-cols-[2fr_1fr_1fr_1fr]")}>
      {SERVICES.map((service) => {
        const meta = STRUCTURE_META[service.slug];
        return (
          <li key={service.slug}>
            <StructureCard
              slug={service.slug}
              href={service.path}
              title={service.name}
              body={meta?.body ?? service.cardBlurb}
              label={label}
              tall={detailed}
            >
              {detailed && meta ? (
                <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 border-t border-white/[0.18] pt-3.5 text-[0.8125rem] text-th-on [&_dd]:text-right [&_dd]:font-semibold [&_dd]:text-white">
                  <dt>Typical time</dt>
                  <dd>{meta.time}</dd>
                  <dt>Liability</dt>
                  <dd>{meta.liability}</dd>
                  <dt>Owners</dt>
                  <dd>{meta.owners}</dd>
                  <dt>Annual compliance</dt>
                  <dd>{meta.load} of 4</dd>
                </dl>
              ) : null}
            </StructureCard>
          </li>
        );
      })}
    </ul>
  );
}

const BAR_NAMES: Record<string, string> = {
  "pvt-registration": "Private Limited Company",
  "llp-registration": "Limited Liability Partnership",
};

/**
 * Typical time as a bar on a 14-day scale. Ranges are read from STRUCTURE_META
 * so a changed estimate moves the bar too. A structure with no published range
 * in working days gets no bar.
 */
export function TimelineBars({ slugs, tone = "mist" }: { slugs: string[]; tone?: "mist" | "white" }) {
  const rows = slugs.flatMap((slug) => {
    const time = STRUCTURE_META[slug]?.time ?? "";
    const range = time.match(/(\d+)–(\d+)/);
    return range && BAR_NAMES[slug]
      ? [{ name: BAR_NAMES[slug], time, from: Number(range[1]), to: Number(range[2]) }]
      : [];
  });
  if (!rows.length) return null;
  return (
    <div className="flex flex-col gap-3">
      {rows.map((row) => (
        <div
          key={row.name}
          className={cn(
            "grid items-center gap-x-6 gap-y-3 rounded-xl px-5 py-4 sm:grid-cols-[15rem_1fr_auto]",
            tone === "mist" ? "bg-th-mist" : "bg-white",
          )}
        >
          <p className="text-[0.9375rem] font-medium text-th-ink">{row.name}</p>
          <span aria-hidden="true" className="relative h-5 rounded-md bg-th-tint">
            <span
              className="absolute inset-y-0 rounded-md bg-[linear-gradient(90deg,rgb(var(--th-panel)),rgb(var(--th-deep)))]"
              style={{ left: `${((row.from - 1) / 14) * 100}%`, right: `${100 - (row.to / 14) * 100}%` }}
            />
          </span>
          <p className="text-base font-semibold text-th-ink sm:min-w-[10.5rem] sm:text-right">{row.time}</p>
        </div>
      ))}
    </div>
  );
}
