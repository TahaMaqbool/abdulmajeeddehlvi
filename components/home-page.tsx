import Link from "next/link";

import { ArrowIcon } from "@/components/arrow-icon";
import { ScrollExperience } from "@/components/scroll-experience";
import { SelectedArtworkGallery } from "@/components/selected-artwork-gallery";
import { SiteImage } from "@/components/site-image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ZoomableSiteImage } from "@/components/zoomable-site-image";
import {
  getCopy,
  mediaItems,
  selectedItems,
} from "@/lib/content";
import {
  formatIndex,
  localizePath,
  type Locale,
} from "@/lib/i18n";
import { absoluteSiteUrl, biographySourceUrl } from "@/lib/site";

export function HomePage({ locale: lang }: { locale: Locale }) {
  const copy = getCopy(lang);
  const homepageUrl = absoluteSiteUrl("/");
  const pageUrl = absoluteSiteUrl(localizePath(lang, "/"));
  const personId = `${homepageUrl}#abdul-majeed-dehlvi`;
  const websiteId = `${homepageUrl}#website`;
  const personSchema = {
    "@type": "Person",
    "@id": personId,
    name: copy.siteName,
    alternateName: ["Abdul Majeed Dehlvi", "عبدالمجید دہلوی"],
    url: homepageUrl,
    image: absoluteSiteUrl("/images/abdul-majeed-dehlvi-portrait.jpg"),
    description: copy.metadata.homeDescription,
    jobTitle: copy.role,
    deathDate: "1994-02-17",
    deathPlace: {
      "@type": "City",
      name: "Karachi",
    },
    nationality: {
      "@type": "Country",
      name: "Pakistan",
    },
    award: [
      "Pride of Performance — Government of Pakistan",
      "Ibn-e-Muqla Award",
      "National Exhibition First Prize",
    ],
    knowsAbout: [
      "Urdu calligraphy",
      "Nastaliq calligraphy",
      "Pakistani currency design",
      "Newspaper masthead calligraphy",
    ],
    sameAs: [biographySourceUrl],
  };

  const archiveSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: getCopy("en").archiveName,
        alternateName: getCopy("ur").archiveName,
        url: homepageUrl,
        inLanguage: ["en", "ur"],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: copy.metadata.homeTitle,
        inLanguage: lang,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
      personSchema,
    ],
  };

  return (
    <>
      <SiteHeader activePage="home" locale={lang} />
      <ScrollExperience />
      <main id="main-content">
        <section className="hero" id="about">
          <div className="hero__texture" aria-hidden="true">
            <SiteImage
              alt=""
              fill
              priority
              sizes="100vw"
              src="/images/artworks/11.jpg"
            />
          </div>
          <div className="hero__content">
            <p className="eyebrow">{copy.hero.eyebrow}</p>
            <h1>{copy.hero.title}</h1>
            <p className="hero__description">{copy.hero.description}</p>
            <div className="hero__actions">
              <Link
                className="button button--primary"
                href={localizePath(lang, "/work")}
              >
                <span>{copy.hero.primaryAction}</span>
                <ArrowIcon />
              </Link>
              <Link className="button button--secondary" href="#legacy">
                <span>{copy.hero.secondaryAction}</span>
                <ArrowIcon />
              </Link>
            </div>
          </div>

          <div className="hero__portrait">
            <ZoomableSiteImage
              alt={copy.hero.imageAlt}
              className="hero__portrait-frame"
              imageId={-1}
              locale={lang}
              priority
              sizes="(max-width: 800px) 92vw, 48vw"
              src="/images/abdul-majeed-dehlvi-portrait.jpg"
            />
            <p>{copy.hero.signature}</p>
          </div>

        </section>

        <section className="selected-work" id="calligraphy" aria-labelledby="selected-work-title">
          <div className="section-intro section-intro--split" data-reveal>
            <div>
              <p className="eyebrow">{copy.selectedWork.eyebrow}</p>
              <h2 id="selected-work-title">{copy.selectedWork.title}</h2>
            </div>
            <div className="section-intro__aside" id="portfolio">
              <p>{copy.selectedWork.description}</p>
              <Link className="text-link" href={localizePath(lang, "/work")}>
                <span>{copy.selectedWork.action}</span>
                <ArrowIcon />
              </Link>
            </div>
          </div>

          <SelectedArtworkGallery
            items={selectedItems}
            locale={lang}
            viewerItems={mediaItems}
          />
        </section>

        <section className="contributions" id="experience" aria-labelledby="contributions-title">
          <div className="section-intro section-intro--split" data-reveal>
            <div>
              <p className="eyebrow eyebrow--green">{copy.contributions.eyebrow}</p>
              <h2 id="contributions-title">{copy.contributions.title}</h2>
            </div>
            <p className="section-intro__aside">
              {copy.contributions.introduction}
            </p>
          </div>

          <div className="contributions__grid">
            {copy.contributions.items.map((item) => (
              <article className="contribution" data-reveal key={item.label}>
                <span className="contribution__number" aria-hidden="true">
                  {item.label}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="legacy" id="legacy" aria-labelledby="legacy-title">
          <div className="legacy__art" data-reveal>
            <ZoomableSiteImage
              alt={copy.legacy.artworkAlt}
              className="legacy__art-button"
              imageId={8}
              locale={lang}
              sizes="(max-width: 900px) 100vw, 40vw"
              src="/images/artworks/8.jpg"
            />
          </div>
          <div className="legacy__content" data-reveal>
            <p className="eyebrow">{copy.legacy.eyebrow}</p>
            <h2 id="legacy-title">{copy.legacy.title}</h2>
            <div className="legacy__body">
              {copy.legacy.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p><a href={biographySourceUrl}>{copy.legacy.sourceLabel}</a></p>
            </div>
            <blockquote>{copy.legacy.quote}</blockquote>
          </div>
        </section>

        <section
          className="recognition"
          id="recognition"
          aria-labelledby="recognition-title"
        >
          <div className="section-intro section-intro--split" data-reveal>
            <div>
              <p className="eyebrow">{copy.recognition.eyebrow}</p>
              <h2 id="recognition-title">{copy.recognition.title}</h2>
            </div>
            <p className="section-intro__aside">
              {copy.recognition.introduction}
            </p>
          </div>

          <ol className="timeline">
            {copy.recognition.milestones.map((milestone, index) => (
              <li
                className="timeline__item"
                data-reveal
                key={`${milestone.year}-${milestone.title}`}
              >
                <span className="timeline__index" aria-hidden="true">
                  {formatIndex(lang, index + 1)}
                </span>
                <p className="timeline__year">{milestone.year}</p>
                <div>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="street" aria-labelledby="street-title">
          <div className="street__copy" data-reveal>
            <p className="eyebrow eyebrow--green">{copy.street.eyebrow}</p>
            <h2 id="street-title">{copy.street.title}</h2>
            <p>{copy.street.description}</p>
          </div>
          <figure className="street__figure" data-reveal>
            <ZoomableSiteImage
              alt={copy.street.imageAlt}
              className="street__image"
              imageId={-2}
              lightboxPresentation="trim-horizontal-matte"
              locale={lang}
              sizes="(max-width: 900px) 100vw, 58vw"
              src="/images/evidence/abdul-majeed-dehlvi-street.jpeg"
            />
            <figcaption>{copy.street.caption}</figcaption>
          </figure>
        </section>
      </main>
      <SiteFooter locale={lang} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(archiveSchema).replaceAll("<", "\\u003c"),
        }}
      />
    </>
  );
}
