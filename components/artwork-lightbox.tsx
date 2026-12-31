"use client";

import { createPortal } from "react-dom";

import { ArrowIcon } from "@/components/arrow-icon";
import { SiteImage } from "@/components/site-image";
import type { ArtworkViewerController } from "@/components/artwork-viewer";
import { getCopy, getMediaAlt, type MediaItem } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export type LightboxPresentation = "contain" | "trim-horizontal-matte";

type ArtworkLightboxProps = {
  activeItem: ArtworkViewerController["activeItem"];
  altOverride?: string;
  cancelPointerGesture: ArtworkViewerController["cancelPointerGesture"];
  closeButton: ArtworkViewerController["closeButton"];
  closeViewer: ArtworkViewerController["closeViewer"];
  handlePointerDown: ArtworkViewerController["handlePointerDown"];
  handlePointerUp: ArtworkViewerController["handlePointerUp"];
  items: readonly MediaItem[];
  lightbox: ArtworkViewerController["lightbox"];
  locale: Locale;
  moveSelection: ArtworkViewerController["moveSelection"];
  presentation?: LightboxPresentation;
  selectedIndex: ArtworkViewerController["selectedIndex"];
};

export function ArtworkLightbox({
  activeItem,
  altOverride,
  cancelPointerGesture,
  closeButton,
  closeViewer,
  handlePointerDown,
  handlePointerUp,
  items,
  lightbox,
  locale,
  moveSelection,
  presentation = "contain",
  selectedIndex,
}: ArtworkLightboxProps) {
  const copy = getCopy(locale).gallery;
  const hasMultipleItems = items.length > 1;

  if (!activeItem || selectedIndex === null) {
    return null;
  }

  return createPortal(
    <div
      ref={lightbox}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={copy.openImage}
      onClick={(event) => {
        if (event.currentTarget === event.target) {
          closeViewer();
        }
      }}
    >
      <button
        ref={closeButton}
        type="button"
        className="lightbox__close"
        aria-label={copy.closeImage}
        onClick={closeViewer}
      >
        <span aria-hidden="true" />
      </button>

      {hasMultipleItems && (
        <button
          type="button"
          className="lightbox__arrow lightbox__arrow--previous"
          aria-label={copy.previousImage}
          onClick={() => moveSelection(-1)}
        >
          <ArrowIcon direction={locale === "ur" ? "forward" : "back"} />
        </button>
      )}

      <div
        className={`lightbox__stage${
          presentation === "trim-horizontal-matte"
            ? " lightbox__stage--trim-horizontal-matte"
            : ""
        }`}
        onPointerCancel={cancelPointerGesture}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <SiteImage
          alt={altOverride ?? getMediaAlt(locale, activeItem, selectedIndex + 1)}
          fill
          priority
          sizes="100vw"
          src={activeItem.src}
        />
      </div>

      {hasMultipleItems && (
        <button
          type="button"
          className="lightbox__arrow lightbox__arrow--next"
          aria-label={copy.nextImage}
          onClick={() => moveSelection(1)}
        >
          <ArrowIcon direction={locale === "ur" ? "back" : "forward"} />
        </button>
      )}
    </div>,
    document.body,
  );
}
