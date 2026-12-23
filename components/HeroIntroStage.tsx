"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { playHeroUnfoldSound } from "@/lib/heroSound";
import { ArrowDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface HeroIntroStageProps {
  children: React.ReactNode;
}

/**
 * Choreographed opening stage over the drafting grid (Desktop & Mobile):
 * - At scroll = 0: centered "BYZID APPARELS PVT LTD / Since 1995" smoke-reveal
 *   lockup + quiet scroll prompt over the clean grid.
 * - On first scroll down: lockup glides smoothly down below the Hero image
 *   while the Hero blooms open via Iris Bloom centered from the rooftop sign.
 */
export const HeroIntroStage: React.FC<HeroIntroStageProps> = ({ children }) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cueOuterRef = useRef<HTMLDivElement>(null);
  const cueInnerRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const outerEl = outerRef.current;
    const stageEl = stageRef.current;
    const cueOuterEl = cueOuterRef.current;
    const cueInnerEl = cueInnerRef.current;
    if (
      !outerEl ||
      !stageEl ||
      !cueOuterEl ||
      !cueInnerEl ||
      typeof window === "undefined"
    ) {
      return;
    }

    const mm = gsap.matchMedia();

    const setupIrisIntro = (isDesktop: boolean) => {
      const heroStageEl = stageEl.querySelector<HTMLElement>(
        isDesktop ? "[data-hero-desktop-stage]" : "[data-hero-mobile-stage]"
      );
      const heroMediaEl = stageEl.querySelector<HTMLElement>(
        isDesktop ? "[data-hero-desktop-media]" : "[data-hero-mobile-media]"
      );
      const heroRevealEls = Array.from(
        stageEl.querySelectorAll<HTMLElement>(
          isDesktop ? "[data-hero-reveal]" : "[data-hero-mobile-reveal]"
        )
      );
      const plaqueEl = stageEl.querySelector<HTMLElement>(
        "[data-hero-plaque-wrap]"
      );
      const plaqueAnchorEl = stageEl.querySelector<HTMLElement>(
        "[data-hero-plaque-anchor]"
      );
      const plaqueLogisticsEl = stageEl.querySelector<HTMLElement>(
        "[data-plaque-logistics]"
      );
      const ambianceEl = stageEl.querySelector<HTMLElement>(
        "[data-intro-ambiance]"
      );

      if (!heroStageEl || !heroMediaEl || !plaqueEl) return;

      const cueIntro = gsap.fromTo(
        cueInnerEl,
        { autoAlpha: 0, y: 12 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          delay: window.scrollY < 40 ? 2.15 : 0,
          ease: "expo.out",
        }
      );

      const computeCenterOffset = () => {
        const naturalCenter = plaqueEl.offsetTop + plaqueEl.offsetHeight / 2;
        return window.innerHeight / 2 - naturalCenter;
      };

      const computeIntroScale = () => {
        if (!plaqueAnchorEl || plaqueAnchorEl.offsetWidth === 0) {
          return isDesktop ? 1.52 : 1.04;
        }
        const maxScale = isDesktop ? 1.62 : 1.06;
        const targetFill = isDesktop ? 0.86 : 0.94;
        return Math.min(
          maxScale,
          (window.innerWidth * targetFill) / plaqueAnchorEl.offsetWidth
        );
      };

      let hasPlayedUnfoldAudio = false;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageEl,
          start: "top top",
          end: () => {
            if (isDesktop) {
              return `+=${Math.round(window.innerHeight * 0.85)}`;
            }
            const dist = Math.max(
              window.innerHeight * 0.68,
              window.innerHeight - stageEl.offsetHeight + 48
            );
            return `+=${Math.round(dist)}`;
          },
          pin: true,
          scrub: isDesktop ? 0.32 : 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (
              self.direction > 0 &&
              self.progress >= 0.08 &&
              !hasPlayedUnfoldAudio
            ) {
              hasPlayedUnfoldAudio = true;
              playHeroUnfoldSound();
            } else if (self.progress <= 0.02) {
              hasPlayedUnfoldAudio = false;
            }
          },
          snap: {
            snapTo: [0, 1],
            duration: { min: 0.2, max: isDesktop ? 0.55 : 0.45 },
            delay: 0.04,
            ease: "power3.inOut",
          },
        },
      });

      tl.fromTo(
        cueOuterEl,
        { autoAlpha: 1, y: 0 },
        {
          autoAlpha: 0,
          y: 14,
          duration: 0.18,
          ease: "power2.out",
        },
        0
      );

      // Smoothly dissolve & clear opening blobs/ambiance on first scroll
      if (ambianceEl) {
        tl.fromTo(
          ambianceEl,
          { autoAlpha: 1, scale: 1 },
          {
            autoAlpha: 0,
            scale: 1.08,
            duration: 0.26,
            ease: "power2.out",
          },
          0
        );
      }

      if (isDesktop) {
        tl.fromTo(
          plaqueEl,
          {
            autoAlpha: 1,
            y: computeCenterOffset,
            scale: computeIntroScale,
            transformOrigin: "50% 50%",
          },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            transformOrigin: "50% 50%",
            duration: 0.8,
            ease: "power2.inOut",
          },
          0
        );

        if (plaqueLogisticsEl) {
          tl.fromTo(
            plaqueLogisticsEl,
            {
              autoAlpha: 1,
              y: 0,
            },
            {
              autoAlpha: 0,
              y: -6,
              duration: 0.24,
              ease: "power2.out",
            },
            0.18
          );
        }
      } else {
        // Mobile: plaque shows on front screen only and dissolves cleanly as Hero blooms
        tl.fromTo(
          plaqueEl,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            transformOrigin: "50% 50%",
          },
          {
            autoAlpha: 0,
            y: -22,
            scale: 0.94,
            duration: 0.34,
            ease: "power2.out",
          },
          0
        );
      }

      // Iris Bloom opening smoothly from the factory building rooftop sign
      tl.fromTo(
        heroStageEl,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.08, ease: "none" },
        0.06
      )
        .fromTo(
          heroMediaEl,
          {
            clipPath: isDesktop
              ? "circle(0% at 30% 24%)"
              : "circle(0% at 38% 24%)",
            scale: 1.14,
          },
          {
            clipPath: isDesktop
              ? "circle(130% at 46% 48%)"
              : "circle(140% at 50% 48%)",
            scale: 1,
            duration: 0.72,
            ease: "power2.inOut",
          },
          0.08
        )
        .fromTo(
          heroRevealEls,
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.36,
            stagger: 0.055,
            ease: "power3.out",
          },
          0.54
        );

      outerEl.setAttribute("data-intro-pinned", "true");
      ScrollTrigger.refresh();

      return () => {
        outerEl.removeAttribute("data-intro-pinned");
        cueIntro.kill();
        tl.scrollTrigger?.kill();
        tl.kill();
        gsap.set(
          [
            cueOuterEl,
            cueInnerEl,
            plaqueEl,
            ...(plaqueLogisticsEl ? [plaqueLogisticsEl] : []),
            ...(ambianceEl ? [ambianceEl] : []),
            heroStageEl,
            heroMediaEl,
            ...heroRevealEls,
          ],
          {
            clearProps:
              "opacity,visibility,transform,transformOrigin,clipPath,height",
          }
        );
      };
    };

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => setupIrisIntro(true)
    );

    mm.add(
      "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      () => setupIrisIntro(false)
    );

    return () => mm.revert();
  }, []);

  return (
    <div ref={outerRef} data-intro-outer className="relative w-full">
      <div
        ref={stageRef}
        className="relative min-h-0 md:min-h-screen flex flex-col w-full"
      >
        {children}
      </div>

      {/* Quiet Centered Scroll Prompt on Initial Load (PC & Mobile) */}
      <div
        ref={cueOuterRef}
        aria-hidden="true"
        className="no-print block fixed bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-40 pointer-events-none select-none"
      >
        <div
          ref={cueInnerRef}
          className="flex flex-col items-center gap-1 md:gap-1.5 opacity-0"
        >
          <span className="eyebrow-text text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.2em] md:tracking-[0.22em]">
            Scroll to explore
          </span>
          <ArrowDown
            className="w-3.5 h-3.5 md:w-4 md:h-4 accent-text animate-bounce"
            strokeWidth={1.6}
          />
        </div>
      </div>
    </div>
  );
};
