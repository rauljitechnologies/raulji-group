import { SiteShell, rootMetadata, rootViewport } from "@/components/layout/site-shell";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
