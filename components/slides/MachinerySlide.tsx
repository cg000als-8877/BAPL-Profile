"use client";

import React, { useRef } from "react";
import { AspectWrapper } from "../AspectWrapper";
import { useMobileReveal } from "@/hooks/useMobileReveal";
import { MobileCounter } from "../MobileCounter";

interface SlideProps {
  isActive: boolean;
  onNext?: () => void;
}

const MACHINERY_GROUPS = [
  {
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

  useMobileReveal(containerRef);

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

        {/* Fleet Summary Banner */}
        <div
          data-reveal
          className="tonal-card p-4 md:p-8 xl:p-9 rounded-2xl md:rounded-3xl flex items-center justify-between gap-4 md:gap-8"
        >
          <div className="flex items-center gap-4 md:gap-6">
            <div className="accent-bg px-4 py-2.5 md:px-7 md:py-4 rounded-xl md:rounded-2xl flex items-baseline gap-1.5 md:gap-2 shrink-0 tabular-nums">
              <span className="text-xl sm:text-2xl type-kpi font-bold leading-none">
                <MobileCounter target={380} />
              </span>
              <span className="text-xs type-meta opacity-90">sets</span>
            </div>

            <div>
              <h3 className="ink-primary text-sm sm:text-lg type-card-title font-semibold leading-tight">
                Knit &amp; woven machinery
              </h3>
              <p className="ink-secondary text-xs type-body mt-0.5 md:mt-1.5">
                Production sewing, specialty stitching, and finishing fleet
              </p>
            </div>
          </div>
        </div>

        {/* 3 Equipment Groups (Zero Borders, Clean Tonal Chips) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 xl:gap-8">
          {MACHINERY_GROUPS.map((group) => (
            <div
              key={group.title}
              data-reveal
              className="tonal-card p-4 md:p-7 xl:p-8 rounded-2xl md:rounded-3xl flex flex-col gap-3 md:gap-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="accent-text text-xs type-card-title font-semibold">
                  {group.title}
                </h4>
                <span className="ink-muted text-xs type-meta tabular-nums">
                  {group.items.length} models
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-1 gap-2 md:gap-3">
                {group.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="tonal-well px-3 py-2 md:px-4 md:py-3.5 rounded-lg md:rounded-xl text-xs type-body font-medium ink-primary leading-snug"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AspectWrapper>
  );
};
