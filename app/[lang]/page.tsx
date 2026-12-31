import { notFound } from "next/navigation";

import { HomePage } from "@/components/home-page";
import { isLocale } from "@/lib/i18n";

export const dynamicParams = false;

export default async function LocalizedHomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return <HomePage locale={lang} />;
}
