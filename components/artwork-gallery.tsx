"use client";

import { useMemo } from "react";

import { ArtworkLightbox } from "@/components/artwork-lightbox";
import { useArtworkViewer } from "@/components/artwork-viewer";
import { SiteImage } from "@/components/site-image";
import { getCopy, getMediaAlt, type MediaItem } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

type ArtworkGalleryProps = {
  items: readonly MediaItem[];
  locale: Locale;
};

export function ArtworkGallery({ items, locale }: ArtworkGalleryProps) {
  const copy = getCopy(locale).gallery;
  const viewer = useArtworkViewer({ items, locale });
  const calligraphy = useMemo(
    () => items.filter((item) => item.kind === "calligraphy"),
    [items],
  );
  const photographs = useMemo(
    () => items.filter((item) => item.kind === "photograph"),
    [items],
  );

  const renderGrid = (groupItems: readonly MediaItem[]) => (
    <div className="artwork-grid">
      {groupItems.map((item) => {
        const absoluteIndex = items.findIndex(
          (candidate) => candidate.imageId === item.imageId,
        );
        const position = absoluteIndex + 1;
        const alt = getMediaAlt(locale, item, position);

        return (
          <figure
            className="artwork-card"
            data-reveal
            key={`${item.kind}-${item.imageId}`}
          >
            <button
              type="button"
              className="artwork-card__button"
              aria-label={`${copy.openImage}: ${alt}`}
              onClick={() => viewer.openViewer(item)}
            >
              <span className="artwork-card__image">
                <SiteImage
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw"
                  src={item.src}
                />
              </span>
            </button>
            <figcaption className="sr-only">{alt}</figcaption>
          </figure>
        );
      })}
    </div>
  );

  return (
    <>
      <section className="collection-section" aria-labelledby="calligraphy-title">
        <div className="collection-section__heading" data-reveal>
          <h2 id="calligraphy-title">{copy.calligraphyHeading}</h2>
          <p>{copy.calligraphyDescription}</p>
        </div>
        {renderGrid(calligraphy)}
      </section>

      <section className="collection-section" aria-labelledby="photographs-title">
        <div className="collection-section__heading" data-reveal>
          <h2 id="photographs-title">{copy.photographsHeading}</h2>
          <p>{copy.photographsDescription}</p>
        </div>
        {renderGrid(photographs)}
      </section>

      <ArtworkLightbox
        activeItem={viewer.activeItem}
        cancelPointerGesture={viewer.cancelPointerGesture}
        closeButton={viewer.closeButton}
        closeViewer={viewer.closeViewer}
        handlePointerDown={viewer.handlePointerDown}
        handlePointerUp={viewer.handlePointerUp}
        items={items}
        lightbox={viewer.lightbox}
        locale={locale}
        moveSelection={viewer.moveSelection}
        selectedIndex={viewer.selectedIndex}
      />
    </>
  );
}
