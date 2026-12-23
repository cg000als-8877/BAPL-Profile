"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { playHeroSmokeSound } from "@/lib/heroSound";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const WORD_BYZID = "BYZID".split("");
const WORD_APPARELS = "APPARELS".split("");

/**
 * Finalized mobile opening front page (< 768px):
 * Kinetic opposite-scrolling ribbons + glowing ghosted "95" numeral,
 * paired with slow-motion smoke condensation for BYZID APPARELS
 * and brush-stroke calligraphy reveal for Since 1995.
 */
export const MobileIntroShowcase: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const smokeRef = useRef<HTMLDivElement>(null);
  const numeralRef = useRef<HTMLDivElement>(null);
  const pvtRef = useRef<HTMLSpanElement>(null);
  const sinceRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLParagraphElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const stageEl = stageRef.current;
    const smokeEl = smokeRef.current;
    const numeralEl = numeralRef.current;
    const pvtEl = pvtRef.current;
    const sinceEl = sinceRef.current;
    const noteEl = noteRef.current;
    const bottomEl = bottomBarRef.current;
    if (
      !stageEl ||
      !smokeEl ||
      !numeralEl ||
      !pvtEl ||
      !sinceEl ||
      !noteEl ||
      !bottomEl ||
      typeof window === "undefined"
    ) {
      return;
    }

    const smokeChars = Array.from(
      stageEl.querySelectorAll<HTMLElement>("[data-m-smoke-char]")
    );
    if (!smokeChars.length) return;

    const mm = gsap.matchMedia();

    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(smokeEl, { autoAlpha: 0, scale: 0.72, y: 18 });
      gsap.set(smokeChars, {
        autoAlpha: 0,
        y: 22,
        scale: 1.2,
        filter: "blur(8px)",
        rotation: (i: number) => (i % 2 === 0 ? -4 : 4),
        transformOrigin: "50% 60%",
      });
      gsap.set([numeralEl, pvtEl], { autoAlpha: 0, y: 12 });
      gsap.set(sinceEl, {
        autoAlpha: 0,
        y: 10,
        clipPath: "inset(0 100% 0 0)",
      });
      gsap.set([noteEl, bottomEl], { autoAlpha: 0, y: 14 });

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
          gsap.set(sinceEl, { clearProps: "clipPath" });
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
          numeralEl,
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.2,
            ease: "expo.out",
          },
          0.55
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
          pvtEl,
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            ease: "expo.out",
          },
          1.25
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
          [noteEl, bottomEl],
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.15,
            stagger: 0.1,
            ease: "expo.out",
          },
          ">-0.75"
        );

      if (isReloadedScrolledDown) {
        seqTl.progress(1);
      }

      return () => {
        stopSmokeAudio?.();
        seqTl.kill();
        gsap.set(
          [
            smokeEl,
            numeralEl,
            pvtEl,
            sinceEl,
            noteEl,
            bottomEl,
            ...smokeChars,
          ],
          {
            clearProps: "opacity,visibility,transform,filter,clipPath,willChange",
          }
        );
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={stageRef}
      className="relative w-full h-full flex flex-col justify-between px-4 pt-12 pb-20 overflow-hidden"
    >
      {/* Opposite-Drifting Typographic Watermark Ribbons */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[20%] overflow-hidden pointer-events-none select-none opacity-[0.065]"
      >
        <div className="marquee-track-left flex w-max gap-10 whitespace-nowrap font-black uppercase text-[14vw] tracking-[-0.04em] ink-primary will-change-transform">
          <span>DENIM</span>
          <span>WOVEN</span>
          <span>KNIT</span>
          <span>EXPORT</span>
          <span>DENIM</span>
          <span>WOVEN</span>
          <span>KNIT</span>
          <span>EXPORT</span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[22%] overflow-hidden pointer-events-none select-none opacity-[0.065]"
      >
        <div className="marquee-track-right flex w-max gap-10 whitespace-nowrap font-black uppercase text-[14vw] tracking-[-0.04em] ink-primary will-change-transform">
          <span>CHATTOGRAM</span>
          <span>USA</span>
          <span>EUROPE</span>
          <span>SINCE 1995</span>
          <span>CHATTOGRAM</span>
          <span>USA</span>
          <span>EUROPE</span>
          <span>SINCE 1995</span>
        </div>
      </div>

      {/* Glowing Centerpiece With Giant Ghosted "95" & Smoke-Reveal BYZID APPARELS */}
      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        {/* Atmospheric Smoke Mist Plume Behind Title */}
        <div
          ref={smokeRef}
          aria-hidden="true"
          className="hero-smoke-plume absolute -inset-x-8 -inset-y-8 pointer-events-none z-0"
        />

        <div
          ref={numeralRef}
          aria-hidden="true"
          className="hero-kinetic-numeral pointer-events-none select-none font-black leading-[0.75] tracking-[-0.07em]"
        >
          95
        </div>

        <div className="relative z-10 -mt-[19vw] flex flex-col items-center">
          <h1
            aria-label="Byzid Apparels"
            className="text-[13vw] font-black uppercase leading-[0.86] tracking-[-0.045em] flex flex-col items-center"
          >
            <span className="inline-block whitespace-nowrap">
              {WORD_BYZID.map((char, idx) => (
                <span
                  key={`b-${idx}`}
                  data-m-smoke-char
                  className="hero-seam-title-glyph inline-block will-change-transform"
                >
                  {char}
                </span>
              ))}
            </span>
            <span className="inline-block whitespace-nowrap">
              {WORD_APPARELS.map((char, idx) => (
                <span
                  key={`a-${idx}`}
                  data-m-smoke-char
                  className="hero-seam-title-glyph inline-block will-change-transform"
                >
                  {char}
                </span>
              ))}
            </span>
          </h1>

          <span
            ref={pvtRef}
            className="mt-1.5 text-xs font-bold uppercase tracking-[0.38em] ink-primary"
          >
            Pvt. Ltd.
          </span>

          <div
            ref={sinceRef}
            className="hero-seam-since -mt-1 -rotate-[4deg] px-6 py-1.5 whitespace-nowrap"
            style={{ fontSize: "clamp(2.3rem, 12vw, 3.6rem)" }}
          >
            Since 1995
          </div>
        </div>

        <p
          ref={noteRef}
          className="ink-secondary text-xs leading-relaxed max-w-[32ch] mt-2"
        >
          Three decades of export precision for global retail houses in North America &amp; Europe.
        </p>
      </div>

      {/* Bottom Sea / Air Capsule Bar */}
      <div
        ref={bottomBarRef}
        className="relative z-10 flex items-center justify-center gap-2.5"
      >
        <span className="tonal-card px-3.5 py-2 rounded-full text-[11px] font-semibold accent-text tabular-nums">
          12 km Sea Port
        </span>
        <span className="tonal-card px-3.5 py-2 rounded-full text-[11px] font-semibold accent-text tabular-nums">
          18 km Airport
        </span>
      </div>
    </div>
  );
};
