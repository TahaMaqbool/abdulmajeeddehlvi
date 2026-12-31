"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

import type { MediaItem } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

type UseArtworkViewerOptions = {
  items: readonly MediaItem[];
  locale: Locale;
};

type ArtworkViewerHistoryState = {
  artworkViewer: string;
  imageId: number;
};

function isArtworkViewerHistoryState(
  value: unknown,
): value is ArtworkViewerHistoryState {
  return (
    typeof value === "object" &&
    value !== null &&
    "artworkViewer" in value &&
    typeof value.artworkViewer === "string" &&
    "imageId" in value &&
    typeof value.imageId === "number"
  );
}

export function useArtworkViewer({ items, locale }: UseArtworkViewerOptions) {
  const viewerId = useId();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const savedScrollPosition = useRef(0);
  const pointerStartX = useRef<number | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const closeButton = useRef<HTMLButtonElement | null>(null);
  const lightbox = useRef<HTMLDivElement | null>(null);
  const isOpen = selectedIndex !== null;
  const activeItem =
    selectedIndex === null ? null : (items.at(selectedIndex) ?? null);

  useEffect(() => {
    const state: unknown = window.history.state;

    if (
      activeItem &&
      isArtworkViewerHistoryState(state) &&
      state.artworkViewer === viewerId &&
      state.imageId !== activeItem.imageId
    ) {
      window.history.replaceState({ ...state, imageId: activeItem.imageId }, "");
    }
  }, [activeItem, viewerId]);

  const moveSelection = useCallback(
    (offset: -1 | 1) => {
      setSelectedIndex((currentIndex) => {
        if (currentIndex === null || items.length === 0) {
          return currentIndex;
        }

        return (currentIndex + offset + items.length) % items.length;
      });
    },
    [items.length],
  );

  const closeViewerImmediately = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const closeViewer = useCallback(() => {
    const state: unknown = window.history.state;
    if (isArtworkViewerHistoryState(state) && state.artworkViewer === viewerId) {
      window.history.back();
      return;
    }

    closeViewerImmediately();
  }, [closeViewerImmediately, viewerId]);

  const openViewer = useCallback(
    (item: MediaItem) => {
      const itemIndex = items.findIndex(
        (candidate) => candidate.imageId === item.imageId,
      );

      if (itemIndex < 0) {
        return;
      }

      lastTrigger.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      savedScrollPosition.current = window.scrollY;

      window.history.pushState(
        { artworkViewer: viewerId, imageId: item.imageId },
        "",
      );
      setSelectedIndex(itemIndex);
    },
    [items, viewerId],
  );

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (!isArtworkViewerHistoryState(event.state) || event.state.artworkViewer !== viewerId) {
        closeViewerImmediately();
        return;
      }

      const restoredIndex = items.findIndex(
        (item) => item.imageId === event.state.imageId,
      );
      setSelectedIndex(restoredIndex >= 0 ? restoredIndex : null);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [closeViewerImmediately, items, viewerId]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const body = document.body;
    const root = document.documentElement;
    const previousStyles = {
      bodyOverflow: body.style.overflow,
      rootOverflow: root.style.overflow,
    };

    body.style.overflow = "hidden";
    root.style.overflow = "hidden";
    closeButton.current?.focus();

    return () => {
      body.style.overflow = previousStyles.bodyOverflow;
      root.style.overflow = previousStyles.rootOverflow;
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          window.scrollTo({
            top: savedScrollPosition.current,
            behavior: "auto",
          });
          lastTrigger.current?.focus();
        });
      });
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        const focusableElements =
          lightbox.current?.querySelectorAll<HTMLElement>("button:not([disabled])");
        const firstElement = focusableElements?.item(0);
        const lastElement = focusableElements?.item(
          Math.max((focusableElements?.length ?? 1) - 1, 0),
        );

        if (
          event.shiftKey &&
          firstElement &&
          lastElement &&
          document.activeElement === firstElement
        ) {
          event.preventDefault();
          lastElement.focus();
        } else if (
          !event.shiftKey &&
          firstElement &&
          lastElement &&
          document.activeElement === lastElement
        ) {
          event.preventDefault();
          firstElement.focus();
        }
      }

      if (event.key === "Escape") {
        closeViewer();
      }

      if (event.key === "ArrowLeft") {
        moveSelection(locale === "ur" ? 1 : -1);
      }

      if (event.key === "ArrowRight") {
        moveSelection(locale === "ur" ? -1 : 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeViewer, isOpen, locale, moveSelection]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointerStartX.current = event.clientX;
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const startX = pointerStartX.current;
    pointerStartX.current = null;

    if (startX === null) {
      return;
    }

    const distance = event.clientX - startX;
    if (Math.abs(distance) < 56) {
      return;
    }

    const physicalDirection = distance < 0 ? 1 : -1;
    const logicalDirection =
      locale === "ur" ? -physicalDirection : physicalDirection;
    moveSelection(logicalDirection === 1 ? 1 : -1);
  };

  const cancelPointerGesture = () => {
    pointerStartX.current = null;
  };

  return {
    activeItem,
    cancelPointerGesture,
    closeButton,
    closeViewer,
    handlePointerDown,
    handlePointerUp,
    lightbox,
    moveSelection,
    openViewer,
    selectedIndex,
  } as const;
}

export type ArtworkViewerController = ReturnType<typeof useArtworkViewer>;
