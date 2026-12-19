"use client";

import { useEffect, RefObject } from "react";
import gsap from "gsap";

function isHiddenInLayout(el: HTMLElement): boolean {
  let node: HTMLElement | null = el;
  while (node) {
    if (window.getComputedStyle(node).display === "none") return true;
    node = node.parentElement;
  }
  return false;
}

/**
 * Attaches slow, silky GSAP expo.out scroll-triggered reveal animations
 * on mobile viewports (< 768px), matching the desktop motion feel.
 */
export function useMobileReveal(
  containerRef: RefObject<HTMLElement | null>,
  deps: unknown[] = []
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === "undefined") return;

    const mm = gsap.matchMedia();

    mm.add(
      "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      () => {
        const targets = Array.from(
          container.querySelectorAll<HTMLElement>("[data-reveal]")
        ).filter((el) => !isHiddenInLayout(el));

        if (targets.length === 0) return;

        const activeTweens = new Map<Element, gsap.core.Tween>();
        let batchIndex = 0;
        let batchTimer: number | null = null;

        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const el = entry.target as HTMLElement;

              if (entry.intersectionRatio >= 0.08) {
                activeTweens.get(el)?.kill();
                const staggerDelay = Math.min(batchIndex * 0.09, 0.45);
                batchIndex += 1;
                if (batchTimer) window.clearTimeout(batchTimer);
                batchTimer = window.setTimeout(() => {
                  batchIndex = 0;
                }, 160);

                el.setAttribute("data-reveal-done", "true");
                const tween = gsap.fromTo(
                  el,
                  { autoAlpha: 0, y: 28, scale: 0.985 },
                  {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    duration: 1.15,
                    delay: 0.08 + staggerDelay,
                    ease: "expo.out",
                    overwrite: "auto",
                  }
                );
                activeTweens.set(el, tween);
              } else if (entry.intersectionRatio === 0) {
                activeTweens.get(el)?.kill();
                activeTweens.delete(el);
                el.removeAttribute("data-reveal-done");
                gsap.set(el, { autoAlpha: 0, y: 28, scale: 0.985 });
              }
            });
          },
          {
            root: null,
            threshold: [0, 0.08],
          }
        );

        targets.forEach((el) => {
          el.setAttribute("data-reveal-ready", "true");
          if (el.getAttribute("data-reveal-done") !== "true") {
            gsap.set(el, { autoAlpha: 0, y: 28, scale: 0.985 });
          }
          observer.observe(el);
        });

        return () => {
          observer.disconnect();
          if (batchTimer) window.clearTimeout(batchTimer);
          activeTweens.forEach((tw) => tw.kill());
          activeTweens.clear();
          targets.forEach((el) => {
            el.removeAttribute("data-reveal-ready");
            el.removeAttribute("data-reveal-done");
            gsap.set(el, { clearProps: "opacity,visibility,transform" });
          });
        };
      }
    );

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
