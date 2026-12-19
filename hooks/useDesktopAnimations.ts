"use client";

import { useEffect, RefObject } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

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

      let textObserver: IntersectionObserver | null = null;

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
          const split = SplitText.create(el, {
            type: mode === "chars" ? "words,chars" : "words",
          });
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

        splitTweens.forEach((tw) => tw.kill());
        splitTweens.clear();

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
      };
    };

    // Separate breakpoint contexts cleanly re-split visible mobile vs desktop text on resize
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", setupMotion);
    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", setupMotion);

    return () => mm.revert();
  }, [containerRef]);
}
