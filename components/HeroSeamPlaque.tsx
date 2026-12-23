"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { playHeroSmokeSound } from "@/lib/heroSound";
import { MobileIntroShowcase } from "./MobileIntroShowcase";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const FACTORY_WORDS = ["BYZID", "APPARELS", "PVT", "LTD"];

/**
 * Desktop-only editorial lockup across the Hero horizon:
 * 1) On load (centered stage), "BYZID APPARELS PVT LTD" condenses out of soft slow-motion
 *    atmospheric smoke, followed by the micro-eyebrow strip.
 * 2) Once the factory name settles, sweeping calligraphy "Since 1995" writes
 *    across its lower face, paired with the precision note on the lower right.
 */
export const HeroSeamPlaque: React.FC = () => {
  const anchorRef = useRef<HTMLDivElement>(null);
  const smokeRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const sinceRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const anchor = anchorRef.current;
    const smokeEl = smokeRef.current;
    const eyebrowEl = eyebrowRef.current;
    const titleEl = titleRef.current;
    const sinceEl = sinceRef.current;
    const noteEl = noteRef.current;
    if (
      !anchor ||
      !smokeEl ||
      !eyebrowEl ||
      !titleEl ||
      !sinceEl ||
      !noteEl ||
      typeof window === "undefined"
    ) {
      return;
    }

    const smokeChars = Array.from(
      titleEl.querySelectorAll<HTMLElement>("[data-smoke-char]")
    );
    if (!smokeChars.length) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.set(smokeEl, { autoAlpha: 0, scale: 0.72, y: 18 });
        gsap.set(smokeChars, {
          autoAlpha: 0,
          y: 20,
          scale: 1.18,
          filter: "blur(12px)",
          rotation: (i: number) => (i % 2 === 0 ? -4 : 4),
          transformOrigin: "50% 60%",
        });
        gsap.set(eyebrowEl, { autoAlpha: 0, y: 14 });
        gsap.set(sinceEl, {
          autoAlpha: 0,
          y: 10,
          clipPath: "inset(0 100% 0 0)",
        });
        gsap.set(noteEl, { autoAlpha: 0, y: 14 });

        let stopSmokeAudio: (() => void) | null = null;
        const isReloadedScrolledDown = window.scrollY >= 40;
        const seqTl = gsap.timeline({
          delay: isReloadedScrolledDown ? 0 : 0.2,
          onStart: () => {
            if (window.scrollY < 40) {
              stopSmokeAudio = playHeroSmokeSound();
            }
          },
          onComplete: () => {
            gsap.set(smokeChars, { clearProps: "filter,willChange" });
          },
        });

        seqTl
          .to(
            smokeEl,
            {
              autoAlpha: 0.9,
              scale: 1.08,
              y: -4,
              duration: 1.35,
              ease: "sine.out",
            },
            0
          )
          .to(
            smokeChars,
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              rotation: 0,
              duration: 1.85,
              stagger: { each: 0.045, from: "center" },
              ease: "power3.out",
            },
            0.12
          )
          .to(
            smokeEl,
            {
              autoAlpha: 0,
              scale: 1.32,
              y: -18,
              duration: 1.75,
              ease: "sine.inOut",
            },
            1.1
          )
          .to(
            eyebrowEl,
            {
              autoAlpha: 1,
              y: 0,
              duration: 1.15,
              ease: "expo.out",
            },
            1.35
          )
          .to(
            sinceEl,
            {
              autoAlpha: 1,
              y: 0,
              clipPath: "inset(0 0% 0 0)",
              duration: 1.5,
              ease: "power3.out",
            },
            ">-0.45"
          )
          .to(
            noteEl,
            {
              autoAlpha: 1,
              y: 0,
              duration: 1.25,
              ease: "expo.out",
            },
            ">-0.7"
          );

        if (isReloadedScrolledDown) {
          seqTl.progress(1);
        }

        return () => {
          stopSmokeAudio?.();
          seqTl.kill();
          gsap.set([smokeEl, eyebrowEl, sinceEl, noteEl, ...smokeChars], {
            clearProps: "opacity,visibility,transform,filter,clipPath",
          });
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div
      data-hero-plaque-wrap
      className="no-print absolute inset-x-0 top-0 h-[100svh] md:static md:h-auto flex md:flex-1 items-center justify-center z-30 md:pt-6 lg:pt-8 md:pb-6 lg:pb-8 overflow-visible pointer-events-none select-none will-change-transform [@media(prefers-reduced-motion:reduce)]:hidden md:[@media(prefers-reduced-motion:reduce)]:flex"
    >
      {/* Mobile Finalized Kinetic Opening Screen */}
      <div className="relative flex md:hidden w-full h-full">
        <MobileIntroShowcase />
      </div>

      {/* Desktop Editorial Smoke Lockup (100% Unchanged) */}
      <div
        ref={anchorRef}
        data-hero-plaque-anchor
        className="relative hidden md:inline-flex flex-col items-stretch max-w-[92vw] px-4"
      >
        {/* Atmospheric Smoke Mist Plume Behind Title */}
        <div
          ref={smokeRef}
          aria-hidden="true"
          className="hero-smoke-plume absolute -inset-x-6 md:-inset-x-12 -inset-y-6 md:-inset-y-8 pointer-events-none z-0"
        />

        {/* Top Spaced Micro-Eyebrow Strip (Aligned Left & Right to Title Edges, Zero Dots) */}
        <div
          ref={eyebrowRef}
          className="hero-seam-eyebrow relative z-10 flex items-center justify-between gap-3 md:gap-8 pb-1 md:pb-1.5 lg:pb-2 uppercase font-semibold tracking-[0.1em] md:tracking-[0.22em] whitespace-nowrap"
        >
          <span>Chattogram, Bangladesh</span>
          <span>BSCI &amp; OEKO-TEX® Certified</span>
        </div>

        {/* Heavy Block Uppercase Factory Title Emerging From Slow-Motion Smoke */}
        <div
          ref={titleRef}
          aria-label="Byzid Apparels Pvt Ltd"
          className="hero-seam-title relative z-10 font-extrabold uppercase leading-[0.86] whitespace-nowrap text-center"
        >
          {FACTORY_WORDS.map((word, wordIdx) => (
            <React.Fragment key={word}>
              {wordIdx > 0 && (
                <span
                  data-smoke-char
                  aria-hidden="true"
                  className="inline-block w-[0.24em]"
                >
                  &nbsp;
                </span>
              )}
              <span className="inline-block whitespace-nowrap">
                {word.split("").map((char, charIdx) => (
                  <span
                    key={`${word}-${charIdx}`}
                    data-smoke-char
                    className="hero-seam-title-glyph inline-block will-change-transform"
                  >
                    {char}
                  </span>
                ))}
              </span>
            </React.Fragment>
          ))}
        </div>

        {/* Lower Asymmetric Layer: Overlapping Calligraphy Left + Editorial Copy Right */}
        <div className="relative z-20 flex flex-col md:flex-row items-center md:items-start md:justify-between gap-1.5 md:gap-6 lg:gap-10 -mt-2 md:-mt-[1.15vw] lg:-mt-[1.35vw]">
          <div
            ref={sinceRef}
            className="hero-seam-since -rotate-[4deg] origin-left self-start pl-2 md:pl-3 pr-6 md:pr-8 py-1 md:py-2 whitespace-nowrap shrink-0"
          >
            Since 1995
          </div>

          <div
            ref={noteRef}
            className="hero-seam-note pt-0.5 md:pt-[1.5vw] lg:pt-[1.8vw] max-w-[38ch] md:max-w-[42ch] text-center md:text-left leading-[1.45] font-normal"
          >
            <p className="m-0">
              Three decades of export precision, crafting knit, woven, and denim
              apparel for retail houses in the USA &amp; Europe.
            </p>
            <div data-plaque-logistics className="overflow-hidden">
              <div className="accent-text pt-1.5 text-[0.85em] font-semibold tracking-[0.05em] tabular-nums whitespace-nowrap">
                12 km from Sea Port / 18 km from Airport
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
