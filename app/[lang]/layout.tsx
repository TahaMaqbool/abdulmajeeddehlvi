import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { getHomeMetadata, SiteLayout, viewport } from "@/components/site-layout";
import { isLocale, locales } from "@/lib/i18n";

export { viewport };

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ lang: string }>;
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LocaleLayoutProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return getHomeMetadata(lang);
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return <SiteLayout locale={lang}>{children}</SiteLayout>;
}
