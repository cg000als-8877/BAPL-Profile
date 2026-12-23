"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { playHeroSmokeSound } from "@/lib/heroSound";

/**
 * Finalized mobile opening front page (< 768px):
 * Opposite-scrolling editorial typographic ribbons, glowing ghosted "95" numeral,
 * towering centered BYZID APPARELS PVT LTD / Since 1995 lockup, and sea/air badges.
 */
export const MobileIntroShowcase: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof window === "undefined") return;
    if (!window.matchMedia("(max-width: 767px)").matches) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const animItems = Array.from(el.querySelectorAll<HTMLElement>("[data-mi]"));
    const stopAudio = window.scrollY < 40 ? playHeroSmokeSound() : null;

    const tween = gsap.fromTo(
      animItems,
      { autoAlpha: 0, y: 22, scale: 0.96 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.85,
        stagger: 0.065,
        ease: "expo.out",
        clearProps: "transform,willChange",
        overwrite: "auto",
      }
    );

    return () => {
      stopAudio?.();
      tween.kill();
    };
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

      {/* Top Credential Row */}
      <div
        data-mi
        className="relative z-10 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] accent-text"
      >
        <span>Chattogram, BD</span>
        <span>BSCI / OEKO-TEX®</span>
      </div>

      {/* Glowing Centerpiece With Giant Ghosted "95" */}
      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        <div
          aria-hidden="true"
          className="hero-kinetic-numeral pointer-events-none select-none font-black leading-[0.75] tracking-[-0.07em]"
        >
          95
        </div>

        <div data-mi className="relative -mt-[19vw] flex flex-col items-center">
          <h1 className="hero-seam-title-glyph text-[13vw] font-black uppercase leading-[0.86] tracking-[-0.045em]">
            BYZID
            <br />
            APPARELS
          </h1>
          <span className="mt-1.5 text-xs font-bold uppercase tracking-[0.38em] ink-primary">
            Pvt. Ltd.
          </span>
          <div
            className="hero-seam-since -mt-1 -rotate-[4deg]"
            style={{ fontSize: "clamp(2.3rem, 12vw, 3.6rem)" }}
          >
            Since 1995
          </div>
        </div>

        <p
          data-mi
          className="ink-secondary text-xs leading-relaxed max-w-[32ch] mt-3"
        >
          Three decades of export precision for global retail houses in North America &amp; Europe.
        </p>
      </div>

      {/* Bottom Sea / Air Capsule Bar */}
      <div data-mi className="relative z-10 flex items-center justify-center gap-2.5">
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
