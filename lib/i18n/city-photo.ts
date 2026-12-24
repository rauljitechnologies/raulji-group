import { CITY_CARD_PHOTOS } from "@/lib/city-photos";

/**
 * A photograph of the city itself, or none. Entries with an empty alt are
 * decorative stand-ins on the Gujarat grid, not verified as the place, so a
 * page that would caption one with the city's name must not use it.
 */
export function cityHeroPhoto(slug: string) {
  const photo = CITY_CARD_PHOTOS[slug];
  return photo?.alt ? photo.src : undefined;
}
