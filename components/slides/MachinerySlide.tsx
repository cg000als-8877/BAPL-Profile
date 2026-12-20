"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { AspectWrapper } from "../AspectWrapper";
import { useMobileReveal } from "@/hooks/useMobileReveal";
import { MobileCounter } from "../MobileCounter";

interface SlideProps {
  isActive: boolean;
  onNext?: () => void;
}

const MACHINERY_GROUPS = [
  {
    id: "primary",
    title: "Primary sewing",
    items: [
      "Plain machine",
      "Overlock",
      "Interlock",
      "Interlock machine",
      "Flat lock",
      "Bartag machine",
    ],
  },
  {
    id: "specialty",
    title: "Specialty stitching",
    items: [
      "Two needle",
      "2-needle chain stitch",
      "Feed of the arm",
      "Cylinder bed",
      "PMD Kansai",
      "Smocking machine",
      "Picoting & zigzag",
    ],
  },
  {
    id: "finishing",
    title: "Finishing & assembly",
    items: [
      "Button hole",
      "Button attach",
      "Snap button machine",
      "Fusing machine",
      "Heat seal machine",
      "Pull test machine",
      "Needle detector",
    ],
  },
];

export const MachinerySlide: React.FC<SlideProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const ledgerRef = useRef<HTMLDivElement>(null);

  useMobileReveal(containerRef);

  // Desktop GSAP staggered slide-in for Ledger layout (Mobile handled by useMobileReveal)
  useEffect(() => {
    const ledger = ledgerRef.current;
    if (!ledger || typeof window === "undefined") return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const items = Array.from(
          ledger.querySelectorAll<HTMLElement>("[data-mach-anim]")
        );
        if (items.length === 0) return;

        let tween: gsap.core.Tween | null = null;

        const observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              tween?.kill();
              tween = gsap.fromTo(
                items,
                { autoAlpha: 0, x: 24 },
                {
                  autoAlpha: 1,
                  x: 0,
                  duration: 0.95,
                  stagger: 0.1,
                  ease: "expo.out",
                  overwrite: "auto",
                }
              );
              observer.disconnect();
            }
          },
          { threshold: 0.15 }
        );

        observer.observe(ledger);

        return () => {
          observer.disconnect();
          tween?.kill();
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <AspectWrapper>
      <div
        ref={containerRef}
        className="relative w-full px-4 py-10 md:px-12 lg:px-16 xl:px-24 md:py-20 xl:py-24 flex flex-col gap-6 md:gap-10 xl:gap-12 overflow-visible"
      >
        {/* Header */}
        <div
          data-reveal
          className="flex flex-col items-center text-center gap-1 md:gap-1.5"
        >
          <h2
            data-desktop-split="words"
            className="title-text text-2xl sm:text-3xl type-h2 font-bold tracking-tight"
          >
            Machinery summary
          </h2>
          <span
            data-desktop-split="words"
            className="text-xs md:text-base type-meta ink-muted tabular-nums"
          >
            20 specialized machinery lines
          </span>
        </div>

        {/* Ledger Layout (Mobile & PC View) */}
        <div
          ref={ledgerRef}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 xl:gap-14 items-start w-full"
        >
          <div
            data-reveal
            data-mach-anim
            className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left gap-2 md:sticky md:top-28"
          >
            <div className="accent-text text-xs type-meta font-semibold">
              Installed plant fleet
            </div>
            <div className="ink-primary text-5xl sm:text-6xl type-display font-semibold leading-none tabular-nums">
              <MobileCounter target={380} desktopAnimate />
            </div>
            <div className="ink-primary text-base sm:text-lg type-card-title font-semibold">
              Knit &amp; woven machine sets
            </div>
            <p className="ink-secondary text-xs sm:text-sm type-body leading-relaxed max-w-[30ch]">
              Production sewing, specialty stitching, and quality finishing fleet.
            </p>
          </div>

          <div className="md:col-span-8 flex flex-col gap-3 md:gap-4 w-full">
            {MACHINERY_GROUPS.map((group) => (
              <div
                key={group.title}
                data-reveal
                data-mach-anim
                className="tonal-row p-5 md:p-7 rounded-2xl md:rounded-3xl flex flex-col gap-3.5 md:gap-4"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="ink-primary text-base sm:text-lg type-card-title font-semibold">
                    {group.title}
                  </h3>
                  <span className="accent-text text-xs type-meta font-semibold tabular-nums">
                    {group.items.length} models
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item, idx) => (
                    <span
                      key={idx}
                      className="tonal-card px-3.5 py-2 md:px-4 md:py-2 rounded-xl text-xs type-body font-medium ink-primary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AspectWrapper>
  );
};
