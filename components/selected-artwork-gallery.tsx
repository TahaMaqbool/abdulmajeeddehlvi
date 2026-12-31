"use client";

import { ArtworkLightbox } from "@/components/artwork-lightbox";
import { useArtworkViewer } from "@/components/artwork-viewer";
import { SiteImage } from "@/components/site-image";
import { getCopy, getMediaAlt, type MediaItem } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

type SelectedArtworkGalleryProps = {
  items: readonly MediaItem[];
  locale: Locale;
  viewerItems: readonly MediaItem[];
};

export function SelectedArtworkGallery({
  items,
  locale,
  viewerItems,
}: SelectedArtworkGalleryProps) {
  const copy = getCopy(locale).gallery;
  const viewer = useArtworkViewer({ items: viewerItems, locale });

  return (
    <>
      <div className="selected-work__grid">
        {items.map((item) => {
          const viewerIndex = viewerItems.findIndex(
            (candidate) => candidate.imageId === item.imageId,
          );
          const position = viewerIndex >= 0 ? viewerIndex + 1 : 1;
          const alt = getMediaAlt(locale, item, position);

          return (
            <button
              type="button"
              className="selected-work__item"
              data-reveal
              aria-label={`${copy.openImage}: ${alt}`}
              key={item.imageId}
              onClick={() => viewer.openViewer(item)}
            >
              <SiteImage
                alt={alt}
                fill
                sizes="(max-width: 680px) 50vw, (max-width: 1100px) 33vw, 20vw"
                src={item.src}
              />
            </button>
          );
        })}
      </div>

      <ArtworkLightbox
        activeItem={viewer.activeItem}
        cancelPointerGesture={viewer.cancelPointerGesture}
        closeButton={viewer.closeButton}
        closeViewer={viewer.closeViewer}
        handlePointerDown={viewer.handlePointerDown}
        handlePointerUp={viewer.handlePointerUp}
        items={viewerItems}
        lightbox={viewer.lightbox}
        locale={locale}
        moveSelection={viewer.moveSelection}
        selectedIndex={viewer.selectedIndex}
      />
    </>
  );
}
