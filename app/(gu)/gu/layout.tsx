import { SiteShell, rootMetadata, rootViewport } from "@/components/layout/site-shell";
import { indic } from "@/lib/fonts/gu";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function GujaratiLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell locale="gu" fontClass={indic.variable}>
      {children}
    </SiteShell>
  );
}
