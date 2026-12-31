"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";

import type { SiteCopy } from "@/lib/content";
import { localizePath, type Locale } from "@/lib/i18n";

type PrimaryNavigationProps = {
  activePage: "home" | "work";
  labels: SiteCopy["navigation"];
  locale: Locale;
};

type HomeSection = "home" | "legacy" | "recognition";

const trackedSections = ["legacy", "recognition"] as const satisfies readonly HomeSection[];

function getActiveHomeSection(): HomeSection {
  const headerBottom =
    document.querySelector<HTMLElement>(".site-header")?.getBoundingClientRect()
      .bottom ?? 0;
  const activationLine = headerBottom + 32;
  let activeSection: HomeSection = "home";

  for (const sectionId of trackedSections) {
    const section = document.getElementById(sectionId);

    if (section && section.getBoundingClientRect().top <= activationLine) {
      activeSection = sectionId;
    }
  }

  return activeSection;
}

export function PrimaryNavigation({
  activePage,
  labels,
  locale,
}: PrimaryNavigationProps) {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<HomeSection>("home");
  const homePath = localizePath(locale, "/");
  const workPath = localizePath(locale, "/work");

  useEffect(() => {
    if (activePage === "home") {
      router.prefetch(workPath);
    } else {
      router.prefetch(homePath);
    }
  }, [activePage, homePath, router, workPath]);

  useEffect(() => {
    document.documentElement.classList.remove("page-navigation-pending");

    return () => {
      document.documentElement.classList.remove("page-navigation-pending");
    };
  }, [activePage]);

  useEffect(() => {
    if (activePage !== "home") {
      return;
    }

    let animationFrame: number | null = null;

    const syncActiveSection = () => {
      animationFrame = null;
      setActiveSection(getActiveHomeSection());
    };

    const scheduleSync = () => {
      if (animationFrame === null) {
        animationFrame = window.requestAnimationFrame(syncActiveSection);
      }
    };

    syncActiveSection();
    window.addEventListener("hashchange", scheduleSync);
    window.addEventListener("resize", scheduleSync);
    window.addEventListener("scroll", scheduleSync, { passive: true });

    return () => {
      window.removeEventListener("hashchange", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      window.removeEventListener("scroll", scheduleSync);

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, [activePage]);

  const isActive = (section: HomeSection | "work") =>
    activePage === "work"
      ? section === "work"
      : section !== "work" && section === activeSection;

  const markNavigationPending = (
    event: MouseEvent<HTMLAnchorElement>,
    targetPage: "home" | "work",
  ) => {
    const isModifiedClick =
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey;

    if (
      event.defaultPrevented ||
      isModifiedClick ||
      targetPage === activePage
    ) {
      return;
    }

    document.documentElement.classList.add("page-navigation-pending");
  };

  return (
    <nav className="site-nav" aria-label="Primary navigation">
      <Link
        aria-current={isActive("home") ? "page" : undefined}
        href={homePath}
        prefetch
        onClick={(event) => markNavigationPending(event, "home")}
      >
        {labels.home}
      </Link>
      <Link
        aria-current={isActive("work") ? "page" : undefined}
        href={workPath}
        prefetch
        onClick={(event) => markNavigationPending(event, "work")}
      >
        {labels.work}
      </Link>
      <Link
        aria-current={isActive("legacy") ? "location" : undefined}
        href={`${homePath}#legacy`}
      >
        {labels.legacy}
      </Link>
      <Link
        aria-current={isActive("recognition") ? "location" : undefined}
        href={`${homePath}#recognition`}
      >
        {labels.recognition}
      </Link>
    </nav>
  );
}
