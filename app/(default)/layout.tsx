import type { ReactNode } from "react";

import { getHomeMetadata, SiteLayout, viewport } from "@/components/site-layout";
import { defaultLocale } from "@/lib/i18n";

export { viewport };
export const metadata = getHomeMetadata(defaultLocale);

export default function DefaultLayout({ children }: { children: ReactNode }) {
  return <SiteLayout locale={defaultLocale}>{children}</SiteLayout>;
}
