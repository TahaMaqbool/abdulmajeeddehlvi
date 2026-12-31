import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArtworkGallery } from "@/components/artwork-gallery";
import { ScrollExperience } from "@/components/scroll-experience";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getCopy, mediaItems } from "@/lib/content";
import { isLocale, languageAlternates, localizePath } from "@/lib/i18n";

type WorkPageProps = {
  params: Promise<{ lang: string }>;
};

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const copy = getCopy(lang);
  const path = localizePath(lang, "/work");
  const image = "/images/artworks/1.jpg";

  return {
    title: copy.metadata.workTitle,
    description: copy.metadata.workDescription,
    alternates: {
      canonical: path,
      languages: languageAlternates("/work"),
    },
    openGraph: {
      type: "website",
      siteName: copy.archiveName,
      locale: lang === "ur" ? "ur_PK" : "en_PK",
      alternateLocale: lang === "ur" ? ["en_PK"] : ["ur_PK"],
      title: copy.metadata.workTitle,
      description: copy.metadata.workDescription,
      url: path,
      images: [
        {
          url: image,
          width: 1674,
          height: 1091,
          alt: copy.gallery.calligraphyHeading,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.metadata.workTitle,
      description: copy.metadata.workDescription,
      images: [image],
    },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const copy = getCopy(lang);

  return (
    <>
      <SiteHeader activePage="work" locale={lang} />
      <ScrollExperience />
      <main id="main-content" className="work-page">
        <header className="work-page__header" data-reveal>
          <div>
            <p className="eyebrow">{copy.gallery.eyebrow}</p>
            <h1>{copy.gallery.title}</h1>
          </div>
          <div className="work-page__summary">
            <p>{copy.gallery.introduction}</p>
          </div>
        </header>

        <ArtworkGallery items={mediaItems} locale={lang} />
      </main>
      <SiteFooter locale={lang} />
    </>
  );
}
