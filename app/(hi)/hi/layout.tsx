import { SiteShell, rootMetadata, rootViewport } from "@/components/layout/site-shell";
import { indic } from "@/lib/fonts/hi";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function HindiLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell locale="hi" fontClass={indic.variable}>
      {children}
    </SiteShell>
  );
}
