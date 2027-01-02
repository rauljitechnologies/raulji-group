import Image from "next/image";
import { cn } from "@/lib/utils";

export interface BandPhoto {
  /** Path inside public/photos/. */
  file: string;
  alt: string;
  caption?: string;
}

/**
 * Three photographs in a row, the first one wide, each with a short caption.
 * Breaks up the text on the pages that had few pictures (client instruction,
 * 2027-01-02). Captions name the subject. None says that anyone shown works
 * for, or is a client of, Raulji Group (master rule 13).
 */
export function PhotoBand({ photos, className }: { photos: BandPhoto[]; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-[2fr_1fr_1fr]", className)}>
      {photos.map(({ file, alt, caption }, i) => (
        <li
          key={file}
          className={cn(
            "group relative isolate h-52 overflow-hidden rounded-[1.125rem] bg-th-mid2 sm:h-72 lg:h-[24rem]",
            i === 0 && "col-span-2 h-60 lg:col-span-1",
          )}
        >
          <Image
            src={`/photos/${file}`}
            alt={alt}
            fill
            sizes={i === 0 ? "(min-width: 1024px) 40rem, 100vw" : "(min-width: 1024px) 20rem, 50vw"}
            className="photo-zoom object-cover"
          />
          {caption ? (
            <p className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgb(var(--th-deeper)/0.92),rgb(var(--th-deeper)/0))] px-4 pb-4 pt-14 text-[0.9375rem] font-semibold leading-snug text-white sm:px-6 sm:pb-5 sm:text-lg">
              {caption}
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
