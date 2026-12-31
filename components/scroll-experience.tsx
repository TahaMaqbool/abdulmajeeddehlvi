"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const pathwayXPositions = [0.8, 1.9, 1.05, 2.2, 0.9, 1.75] as const;
const pathwaySegmentCount = 32;
const journeyEndOffset = 56;
const mobilePathInset = 12;
const mobilePathBreakpoint = 560;
const fallbackXPosition = pathwayXPositions[0];

function getPathwayX(index: number) {
  return (
    pathwayXPositions[index % pathwayXPositions.length] ?? fallbackXPosition
  );
}

const journeyPath = Array.from(
  { length: pathwaySegmentCount + 1 },
  (_, index) => {
    const x = getPathwayX(index);
    const y = (index / pathwaySegmentCount) * 100;
    const command = index === 0 ? "M" : "L";

    return `${command} ${x} ${y}`;
  },
).join(" ");

function getPathwayHead(
  progress: number,
  pageWidth: number,
  pageHeight: number,
) {
  const boundedProgress = Math.min(Math.max(progress, 0), 1);
  const segmentPosition = boundedProgress * pathwaySegmentCount;
  const segmentIndex = Math.min(
    Math.floor(segmentPosition),
    pathwaySegmentCount - 1,
  );
  const segmentProgress =
    boundedProgress === 1 ? 1 : segmentPosition - segmentIndex;
  const startX = getPathwayX(segmentIndex);
  const endX = getPathwayX(segmentIndex + 1);
  const xPercentage = startX + (endX - startX) * segmentProgress;
  const deltaX = ((endX - startX) / 100) * pageWidth;
  const deltaY = pageHeight / pathwaySegmentCount;
  const angle = (Math.atan2(deltaY, deltaX) * 180) / Math.PI - 90;

  return {
    angle,
    x: (xPercentage / 100) * pageWidth,
    y: boundedProgress * pageHeight,
  };
}

export function ScrollExperience() {
  const pathname = usePathname();
  const layer = useRef<HTMLDivElement | null>(null);
  const pathway = useRef<SVGSVGElement | null>(null);
  const qalam = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const qalamElement = qalam.current;
    const revealElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      revealElements.forEach((element) => element.classList.add("is-revealed"));
      return;
    }

    root.classList.add("scroll-effects-ready");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.12,
      },
    );

    revealElements.forEach((element) => revealObserver.observe(element));

    let animationFrame: number | null = null;

    const updateScrollLine = () => {
      const layerElement = layer.current;
      const pageHeight = Math.max(
        layerElement?.clientHeight ?? document.documentElement.scrollHeight,
        1,
      );
      const journeyHeight = Math.max(pageHeight - journeyEndOffset, 1);
      const isAtPageEnd =
        window.scrollY >= pageHeight - window.innerHeight - 2;
      const revealBottom = isAtPageEnd
        ? pageHeight
        : Math.min(window.scrollY + window.innerHeight * 0.88, pageHeight);
      const progress = revealBottom / pageHeight;
      const hiddenPercentage = Math.max(
        0,
        100 - progress * 100,
      );

      pathway.current?.style.setProperty(
        "clip-path",
        `inset(0 0 ${hiddenPercentage.toFixed(3)}% 0)`,
      );

      if (qalamElement) {
        const pageWidth =
          layerElement?.clientWidth ?? document.documentElement.clientWidth;
        const pathInset =
          pageWidth <= mobilePathBreakpoint ? mobilePathInset : 0;
        const pathWidth = Math.max(pageWidth - pathInset * 2, 1);
        const head = getPathwayHead(progress, pathWidth, journeyHeight);
        const isRtl = document.documentElement.dir === "rtl";
        const x = isRtl
          ? pageWidth - pathInset - head.x
          : pathInset + head.x;
        const angle = isRtl ? -head.angle : head.angle;

        qalamElement.style.setProperty(
          "transform",
          `translate3d(${x.toFixed(1)}px, ${head.y.toFixed(1)}px, 0) translate(-50%, -100%) rotate(${angle.toFixed(2)}deg)`,
        );
        qalamElement.style.setProperty("opacity", "1");
      }

      animationFrame = null;
    };

    const requestScrollUpdate = () => {
      if (animationFrame !== null) {
        return;
      }

      animationFrame = window.requestAnimationFrame(updateScrollLine);
    };

    updateScrollLine();
    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate);

    return () => {
      revealObserver.disconnect();
      root.classList.remove("scroll-effects-ready");
      qalamElement?.style.setProperty("opacity", "0");
      window.removeEventListener("scroll", requestScrollUpdate);
      window.removeEventListener("resize", requestScrollUpdate);

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, [pathname]);

  return (
    <div ref={layer} className="scroll-art-layer" aria-hidden="true">
      <svg
        ref={pathway}
        className="scroll-art"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="scroll-art-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#00c995" />
            <stop offset="0.5" stopColor="#d5a847" />
            <stop offset="1" stopColor="#00a278" />
          </linearGradient>
        </defs>
        <path
          className="scroll-art__glow"
          d={journeyPath}
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="scroll-art__line"
          d={journeyPath}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div ref={qalam} className="scroll-art__qalam">
        <span className="scroll-art__qalam-aura" />
        <span className="scroll-art__spark scroll-art__spark--one" />
        <span className="scroll-art__spark scroll-art__spark--two" />
        <span className="scroll-art__spark scroll-art__spark--three" />
        <svg
          className="scroll-art__qalam-icon"
          viewBox="0 0 30 56"
          focusable="false"
        >
          <defs>
            <linearGradient id="qalam-reed-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f0cf83" />
              <stop offset="0.48" stopColor="#b7833c" />
              <stop offset="1" stopColor="#5c3b17" />
            </linearGradient>
          </defs>
          <path
            className="scroll-art__qalam-reed"
            d="M8 2h14l-2 35-2 9-3 8-4-8-2-9Z"
          />
          <path
            className="scroll-art__qalam-cut"
            d="M9 37h11l-2 9-3 8-4-8Z"
          />
          <path className="scroll-art__qalam-slit" d="M15 42v10" />
        </svg>
      </div>
    </div>
  );
}
