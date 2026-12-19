"use client";

import { useEffect, RefObject } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(SplitText, DrawSVGPlugin);

function isHiddenInLayout(el: Element): boolean {
  let node: Element | null = el;
  while (node) {
    if (window.getComputedStyle(node).display === "none") return true;
    node = node.parentElement;
  }
  return false;
}

export function useDesktopAnimations(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    const setupMotion = () => {
      gsap.defaults({ ease: "expo.out", duration: 1.2 });

      let isCancelled = false;
      const splitInstances: SplitText[] = [];
      const splitTargets = new Map<Element, Element[]>();
      const splitTweens = new Map<Element, gsap.core.Tween>();

      const drawTargets = new Map<Element, SVGGeometryElement[]>();
      const drawTweens = new Map<Element, gsap.core.Tween>();

      let textObserver: IntersectionObserver | null = null;
      let drawObserver: IntersectionObserver | null = null;

      // Setup DrawSVG vector path reveals immediately for visible SVGs
      const drawSvgs = Array.from(
        root.querySelectorAll<SVGSVGElement>("[data-desktop-draw]")
      ).filter((svg) => !isHiddenInLayout(svg));

      if (drawSvgs.length > 0) {
        drawObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const shapes = drawTargets.get(entry.target);
              if (!shapes || shapes.length === 0) return;

              if (entry.intersectionRatio >= 0.1) {
                drawTweens.get(entry.target)?.kill();
                const tween = gsap.fromTo(
                  shapes,
                  { drawSVG: 0 },
                  {
                    drawSVG: "100%",
                    duration: 1.0,
                    stagger: (i) => 0.2 + i * 0.3 + Math.random() * 0.2,
                    ease: "expo.out",
                    overwrite: "auto",
                  }
                );
                drawTweens.set(entry.target, tween);
              } else if (entry.intersectionRatio === 0) {
                drawTweens.get(entry.target)?.kill();
                drawTweens.delete(entry.target);
                gsap.set(shapes, { drawSVG: 0 });
              }
            });
          },
          { threshold: [0, 0.1] }
        );

        drawSvgs.forEach((svg) => {
          const shapes = Array.from(
            svg.querySelectorAll<SVGGeometryElement>(
              "path, line, rect, circle, polyline, polygon"
            )
          );
          if (shapes.length === 0) return;
          gsap.set(shapes, { drawSVG: 0 });
          svg.setAttribute("data-draw-ready", "true");
          drawTargets.set(svg, shapes);
          drawObserver?.observe(svg);
        });
      }

      // Setup SplitText once webfonts are ready so character/word boxes match metrics
      const initSplitText = async () => {
        if (typeof document !== "undefined" && document.fonts?.ready) {
          try {
            await document.fonts.ready;
          } catch {
            // Ignore font readiness rejection and split with current metrics
          }
        }
        if (isCancelled) return;

        const textElements = Array.from(
          root.querySelectorAll<HTMLElement>("[data-desktop-split]")
        ).filter((el) => !isHiddenInLayout(el));

        if (textElements.length === 0) return;

        textObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const tokens = splitTargets.get(entry.target);
              if (!tokens || tokens.length === 0) return;

              if (entry.intersectionRatio >= 0.1) {
                splitTweens.get(entry.target)?.kill();
                const tween = gsap.fromTo(
                  tokens,
                  { autoAlpha: 0 },
                  {
                    autoAlpha: 1,
                    duration: 1.0,
                    delay: 0.2 + Math.random() * 0.2,
                    stagger: { each: 0.03, from: "random" },
                    ease: "expo.out",
                    overwrite: "auto",
                  }
                );
                splitTweens.set(entry.target, tween);
              } else if (entry.intersectionRatio === 0) {
                splitTweens.get(entry.target)?.kill();
                splitTweens.delete(entry.target);
                gsap.set(tokens, { autoAlpha: 0 });
              }
            });
          },
          { threshold: [0, 0.1] }
        );

        textElements.forEach((el) => {
          const mode =
            el.getAttribute("data-desktop-split") === "chars" ? "chars" : "words";
          const split = SplitText.create(el, { type: mode });
          const tokens = mode === "chars" ? split.chars : split.words;

          splitInstances.push(split);
          if (tokens.length > 0) {
            gsap.set(tokens, { autoAlpha: 0 });
            splitTargets.set(el, tokens);
            textObserver?.observe(el);
          }
          el.setAttribute("data-split-ready", "true");
        });
      };

      void initSplitText();

      return () => {
        isCancelled = true;
        textObserver?.disconnect();
        drawObserver?.disconnect();

        splitTweens.forEach((tw) => tw.kill());
        splitTweens.clear();

        drawTweens.forEach((tw) => tw.kill());
        drawTweens.clear();

        splitTargets.forEach((tokens) => {
          gsap.set(tokens, { clearProps: "opacity,visibility" });
        });
        splitTargets.clear();

        splitInstances.forEach((inst) => {
          try {
            inst.revert();
          } catch {
            // Safe ignore if node detached
          }
        });

        root
          .querySelectorAll<HTMLElement>("[data-split-ready]")
          .forEach((el) => el.removeAttribute("data-split-ready"));

        drawTargets.forEach((shapes) => {
          gsap.set(shapes, { drawSVG: "100%", clearProps: "strokeDashoffset,strokeDasharray" });
        });
        drawTargets.clear();

        root
          .querySelectorAll<SVGSVGElement>("[data-draw-ready]")
          .forEach((svg) => svg.removeAttribute("data-draw-ready"));
      };
    };

    // Separate breakpoint contexts cleanly re-split visible mobile vs desktop text on resize
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", setupMotion);
    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", setupMotion);

    return () => mm.revert();
  }, [containerRef]);
}
