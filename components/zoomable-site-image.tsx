"use client";

import { useMemo } from "react";

import {
  ArtworkLightbox,
  type LightboxPresentation,
} from "@/components/artwork-lightbox";
import { useArtworkViewer } from "@/components/artwork-viewer";
import { SiteImage } from "@/components/site-image";
import { getCopy, type MediaItem } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

type ZoomableSiteImageProps = {
  alt: string;
  className: string;
  imageId: number;
  lightboxPresentation?: LightboxPresentation;
  locale: Locale;
  priority?: boolean;
  sizes: string;
  src: string;
};

export function ZoomableSiteImage({
  alt,
  className,
  imageId,
  lightboxPresentation,
  locale,
  priority = false,
  sizes,
  src,
}: ZoomableSiteImageProps) {
  const item = useMemo<MediaItem>(
    () => ({ imageId, kind: "photograph", src }),
    [imageId, src],
  );
  const items = useMemo<readonly MediaItem[]>(() => [item], [item]);
  const viewer = useArtworkViewer({ items, locale });
  const copy = getCopy(locale).gallery;

  return (
    <>
      <button
        type="button"
        className={`zoomable-site-image ${className}`}
        aria-label={`${copy.openImage}: ${alt}`}
        onClick={() => viewer.openViewer(item)}
      >
        <SiteImage
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          src={src}
        />
      </button>

      <ArtworkLightbox
        activeItem={viewer.activeItem}
        altOverride={alt}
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
        {...(lightboxPresentation
          ? { presentation: lightboxPresentation }
          : {})}
      />
    </>
  );
}
