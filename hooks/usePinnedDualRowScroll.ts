"use client";

import { useEffect, useRef, useCallback, RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ScrollDirection = "left" | "right";

interface PinnedDualRowOptions {
  distanceMultiplier?: number;
  minDistance?: number;
  maxDistance?: number;
  stepFraction?: number;
  rowDirections?: ScrollDirection[];
}

/**
 * Pins a desktop (>= 768px) showcase section in place while vertical scrolling
 * drives multiple horizontal tracks across their full overflow before releasing.
 */
export function usePinnedDualRowScroll(
  containerRef: RefObject<HTMLElement | null>,
  rowViewportRefs: RefObject<(HTMLDivElement | null)[]>,
  rowTrackRefs: RefObject<(HTMLDivElement | null)[]>,
  progressFillRef: RefObject<HTMLDivElement | null>,
  options: PinnedDualRowOptions = {}
) {
  const {
    distanceMultiplier = 1.9,
    minDistance = 960,
    maxDistance = Number.POSITIVE_INFINITY,
    stepFraction = 0.34,
    rowDirections,
  } = options;

  const directionsKey = rowDirections ? rowDirections.join(",") : "";
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const parsedDirections: ScrollDirection[] = directionsKey
      ? (directionsKey.split(",") as ScrollDirection[])
      : [];

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const rows = rowViewportRefs.current
          .map((viewport, idx) => ({
            viewport,
            track: rowTrackRefs.current[idx] ?? null,
            direction:
              parsedDirections[idx] ?? (idx % 2 === 0 ? "left" : "right"),
          }))
          .filter(
            (
              row
            ): row is {
              viewport: HTMLDivElement;
              track: HTMLDivElement;
              direction: ScrollDirection;
            } => Boolean(row.viewport && row.track)
          );

        if (rows.length === 0) return;

        const getOverflow = (row: {
          viewport: HTMLDivElement;
          track: HTMLDivElement;
        }) => Math.max(0, row.track.scrollWidth - row.viewport.clientWidth);

        const getPinDistance = () => {
          const maxOverflow = Math.max(0, ...rows.map(getOverflow));
          const raw = Math.round(maxOverflow * distanceMultiplier);
          return Math.min(maxDistance, Math.max(minDistance, raw));
        };

        let scrollIdleTimer: number | null = null;
        let lastProgress = -1;

        const markScrolling = () => {
          container.setAttribute("data-pinned-scrolling", "true");
          if (scrollIdleTimer !== null) {
            window.clearTimeout(scrollIdleTimer);
          }
          scrollIdleTimer = window.setTimeout(() => {
            container.removeAttribute("data-pinned-scrolling");
            scrollIdleTimer = null;
          }, 140);
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "center center",
            end: () => `+=${getPinDistance()}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.08,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              markScrolling();
              if (progressFillRef.current && self.progress !== lastProgress) {
                lastProgress = self.progress;
                progressFillRef.current.style.transform = `scaleX(${self.progress.toFixed(
                  4
                )}) translateZ(0)`;
              }
            },
          },
        });

        rows.forEach((row) => {
          if (row.direction === "right") {
            tl.fromTo(
              row.track,
              { x: () => -getOverflow(row), force3D: true },
              { x: 0, ease: "none", duration: 1, force3D: true },
              0
            );
          } else {
            tl.fromTo(
              row.track,
              { x: 0, force3D: true },
              { x: () => -getOverflow(row), ease: "none", duration: 1, force3D: true },
              0
            );
          }
        });

        scrollTriggerRef.current = tl.scrollTrigger ?? null;

        const rafId = requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });

        return () => {
          cancelAnimationFrame(rafId);
          if (scrollIdleTimer !== null) {
            window.clearTimeout(scrollIdleTimer);
          }
          container.removeAttribute("data-pinned-scrolling");
          scrollTriggerRef.current = null;
          tl.scrollTrigger?.kill();
          tl.kill();
          gsap.set(
            rows.map((r) => r.track),
            { clearProps: "transform" }
          );
        };
      }
    );

    return () => mm.revert();
  }, [
    containerRef,
    rowViewportRefs,
    rowTrackRefs,
    progressFillRef,
    distanceMultiplier,
    minDistance,
    maxDistance,
    directionsKey,
  ]);

  const stepPinnedScroll = useCallback(
    (direction: -1 | 1) => {
      const st = scrollTriggerRef.current;
      if (!st) return;
      const span = st.end - st.start;
      const nextProgress = Math.max(
        0,
        Math.min(1, st.progress + direction * stepFraction)
      );
      const targetY = st.start + nextProgress * span;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    },
    [stepFraction]
  );

  return { stepPinnedScroll };
}
