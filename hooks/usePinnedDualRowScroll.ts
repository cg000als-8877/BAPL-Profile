"use client";

import { useEffect, useRef, useCallback, RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface PinnedDualRowOptions {
  distanceMultiplier?: number;
  minDistance?: number;
  maxDistance?: number;
  stepFraction?: number;
}

/**
 * Pins a desktop (>= 768px) showcase section in place while vertical scrolling
 * drives two horizontal tracks across their full overflow before releasing.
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
  } = options;

  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const vp1 = rowViewportRefs.current[0];
        const vp2 = rowViewportRefs.current[1];
        const track1 = rowTrackRefs.current[0];
        const track2 = rowTrackRefs.current[1];
        if (!vp1 || !vp2 || !track1 || !track2) return;

        const getOverflow1 = () =>
          Math.max(0, track1.scrollWidth - vp1.clientWidth);
        const getOverflow2 = () =>
          Math.max(0, track2.scrollWidth - vp2.clientWidth);
        const getPinDistance = () => {
          const maxOverflow = Math.max(getOverflow1(), getOverflow2());
          const raw = Math.round(maxOverflow * distanceMultiplier);
          return Math.min(maxDistance, Math.max(minDistance, raw));
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "center center",
            end: () => `+=${getPinDistance()}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressFillRef.current) {
                progressFillRef.current.style.transform = `scaleX(${self.progress.toFixed(
                  4
                )})`;
              }
            },
          },
        });

        tl.fromTo(
          track1,
          { x: 0 },
          { x: () => -getOverflow1(), ease: "none", duration: 1 },
          0
        ).fromTo(
          track2,
          { x: () => -getOverflow2() },
          { x: 0, ease: "none", duration: 1 },
          0
        );

        scrollTriggerRef.current = tl.scrollTrigger ?? null;

        const rafId = requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });

        return () => {
          cancelAnimationFrame(rafId);
          scrollTriggerRef.current = null;
          tl.scrollTrigger?.kill();
          tl.kill();
          gsap.set([track1, track2], { clearProps: "transform" });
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
