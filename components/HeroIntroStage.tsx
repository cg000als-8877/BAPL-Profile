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
 * Desktop-only (>= 768px) choreographed opening stage over the drafting grid:
 * - At scroll = 0: enlarged centered "BYZID APPARELS PVT LTD / Since 1995"
 *   smoke-reveal lockup and quiet scroll prompt.
 * - On first scroll down: the lockup scales smoothly down into place below the
 *   diagonal Hero horizon while the Hero photograph weaves shut from 10
 *   alternating horizontal ribbons (Loom Weave) and right-side copy sweeps in.
 * - Mobile (< 768px): transparent passthrough with zero pinning.
 */
export const HeroIntroStage: React.FC<HeroIntroStageProps> = ({ children }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const cueOuterRef = useRef<HTMLDivElement>(null);
  const cueInnerRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const stageEl = stageRef.current;
    const cueOuterEl = cueOuterRef.current;
    const cueInnerEl = cueInnerRef.current;
    if (!stageEl || !cueOuterEl || !cueInnerEl || typeof window === "undefined") {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const heroStageEl = stageEl.querySelector<HTMLElement>(
          "[data-hero-desktop-stage]"
        );
        const heroMediaEl = stageEl.querySelector<HTMLElement>(
          "[data-hero-desktop-media]"
        );
        const kineticWrapEl = stageEl.querySelector<HTMLElement>(
          "[data-hero-kinetic-wrap]"
        );
        const weaveBands = Array.from(
          stageEl.querySelectorAll<HTMLElement>("[data-weave-band]")
        );
        const heroRevealEls = Array.from(
          stageEl.querySelectorAll<HTMLElement>("[data-hero-reveal]")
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

        if (!heroStageEl || !heroMediaEl || !kineticWrapEl || !plaqueEl) return;

        // Cue gentle arrival after initial smoke title clears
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
          if (!plaqueAnchorEl || plaqueAnchorEl.offsetWidth === 0) return 1.52;
          return Math.min(
            1.62,
            (window.innerWidth * 0.86) / plaqueAnchorEl.offsetWidth
          );
        };

        let hasPlayedUnfoldAudio = false;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stageEl,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 0.86)}`,
            pin: true,
            scrub: 0.72,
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
              duration: { min: 0.35, max: 0.85 },
              delay: 0.05,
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
        )
          .fromTo(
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
              duration: 0.82,
              ease: "power2.inOut",
            },
            0
          );

        // Hide port/airport subline cleanly as the Hero reveals its own 12 km / 18 km stats
        if (plaqueLogisticsEl) {
          tl.fromTo(
            plaqueLogisticsEl,
            {
              autoAlpha: 1,
              height: () => plaqueLogisticsEl.scrollHeight,
            },
            {
              autoAlpha: 0,
              height: 0,
              duration: 0.28,
              ease: "power2.inOut",
            },
            0.2
          );
        }

        tl
          // Keep unified base layer off until kinetic weave finishes interlocking
          .set(heroMediaEl, { autoAlpha: 0 }, 0)
          .fromTo(
            heroStageEl,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.05, ease: "none" },
            0.05
          )
          .fromTo(
            kineticWrapEl,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.05, ease: "none" },
            0.05
          )
          .fromTo(
            weaveBands,
            {
              xPercent: (i: number) => (i % 2 === 0 ? -104 : 104),
              scale: 1.07,
            },
            {
              xPercent: 0,
              scale: 1,
              duration: 0.56,
              stagger: { each: 0.025, from: "center" },
              ease: "power3.out",
            },
            0.08
          )
          // Cross-lock into the single seamless Hero base layer once ribbons meet
          .to(
            heroMediaEl,
            { autoAlpha: 1, duration: 0.05, ease: "none" },
            0.74
          )
          .to(
            kineticWrapEl,
            { autoAlpha: 0, duration: 0.06, ease: "none" },
            0.76
          )
          // Right-hand hero copy & CTAs sweep into place cleanly
          .fromTo(
            heroRevealEls,
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.34,
              stagger: 0.05,
              ease: "power3.out",
            },
            0.56
          );

        ScrollTrigger.refresh();

        return () => {
          cueIntro.kill();
          tl.scrollTrigger?.kill();
          tl.kill();
          gsap.set(
            [
              cueOuterEl,
              cueInnerEl,
              plaqueEl,
              ...(plaqueLogisticsEl ? [plaqueLogisticsEl] : []),
              heroStageEl,
              heroMediaEl,
              kineticWrapEl,
              ...weaveBands,
              ...heroRevealEls,
            ],
            {
              clearProps: "opacity,visibility,transform,transformOrigin,height",
            }
          );
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div className="relative w-full">
      <div
        ref={stageRef}
        className="relative md:min-h-screen md:flex md:flex-col w-full"
      >
        {children}
      </div>

      {/* Quiet Centered Scroll Prompt on Initial Load (PC View Only) */}
      <div
        ref={cueOuterRef}
        aria-hidden="true"
        className="no-print hidden md:block fixed bottom-8 left-1/2 -translate-x-1/2 z-40 pointer-events-none select-none"
      >
        <div
          ref={cueInnerRef}
          className="flex flex-col items-center gap-1.5 opacity-0"
        >
          <span className="eyebrow-text text-[11px] font-semibold uppercase tracking-[0.22em]">
            Scroll to explore
          </span>
          <ArrowDown
            className="w-4 h-4 accent-text animate-bounce"
            strokeWidth={1.6}
          />
        </div>
      </div>
    </div>
  );
};
