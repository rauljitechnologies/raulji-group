import { LocalisedPage, localisedMetadata } from "@/components/i18n/localised-page";
import { LocalisedThankYou, thankYouMetadata } from "@/components/i18n/localised-thank-you";
import { localisedParams } from "@/lib/i18n/pages";

/** Every Hindi page. The list of paths is LOCALISED_PATHS in lib/i18n/config.ts. */
export const dynamicParams = false;

export function generateStaticParams() {
  return localisedParams();
}

type Props = { params: Promise<{ path?: string[] }> };

const toPath = (path: string[] = []) => (path.length ? `/${path.join("/")}/` : "/");

export async function generateMetadata({ params }: Props) {
  const path = toPath((await params).path);
  return path === "/thank-you/" ? thankYouMetadata("hi") : localisedMetadata("hi", path);
}

export default async function Page({ params }: Props) {
  const path = toPath((await params).path);
  if (path === "/thank-you/") return <LocalisedThankYou locale="hi" />;
  return <LocalisedPage locale="hi" path={path} />;
}
