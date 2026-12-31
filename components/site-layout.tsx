import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import "@fontsource-variable/manrope";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/noto-nastaliq-urdu";
import "@/app/globals.css";
import { getCopy } from "@/lib/content";
import { languageAlternates, localeConfig, localizePath, type Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#080b0a",
};

export function getHomeMetadata(lang: Locale): Metadata {
  const copy = getCopy(lang);

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: copy.metadata.homeTitle,
      template: `%s | ${copy.shortName}`,
    },
    description: copy.metadata.homeDescription,
    alternates: {
      canonical: localizePath(lang, "/"),
      languages: languageAlternates("/"),
    },
    authors: [{ name: "Family of Abdul Majeed Dehlvi" }],
    creator: "Family of Abdul Majeed Dehlvi",
    category: "Art and culture",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "profile",
      locale: lang === "ur" ? "ur_PK" : "en_PK",
      alternateLocale: lang === "ur" ? ["en_PK"] : ["ur_PK"],
      siteName: copy.archiveName,
      title: copy.metadata.homeTitle,
      description: copy.metadata.homeDescription,
      url: localizePath(lang, "/"),
      images: [
        {
          url: "/images/abdul-majeed-dehlvi-portrait.jpg",
          width: 1229,
          height: 1536,
          alt: copy.hero.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.metadata.homeTitle,
      description: copy.metadata.homeDescription,
      images: ["/images/abdul-majeed-dehlvi-portrait.jpg"],
    },
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
  };
}

export function SiteLayout({ children, locale }: { children: ReactNode; locale: Locale }) {
  const config = localeConfig[locale];

  return (
    <html lang={config.htmlLang} dir={config.direction} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
