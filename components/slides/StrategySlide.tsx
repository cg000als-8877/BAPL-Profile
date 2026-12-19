"use client";

import React, { useRef } from "react";
import { AspectWrapper } from "../AspectWrapper";
import { useMobileReveal } from "@/hooks/useMobileReveal";

interface SlideProps {
  isActive: boolean;
  onNext?: () => void;
}

const STRATEGY_PILLARS = [
  {
    id: "01",
    title: "Customer satisfaction",
    tag: "Buyer partnership",
    desc: "Direct account management and transparent production reporting for international retail teams.",
  },
  {
    id: "02",
    title: "Quality product",
    tag: "Multi-stage QA",
    desc: "Inline and final AQL garment inspections across incoming fabric, cutting, sewing, and finishing.",
  },
  {
    id: "03",
    title: "Competitive price",
    tag: "Cost engineering",
    desc: "Direct-from-source fabric procurement and line optimization to protect buyer retail margins.",
  },
  {
    id: "04",
    title: "Timely delivery",
    tag: "Scheduled dispatch",
    desc: "Synchronized production planning and port logistics supporting reliable container lead times.",
  },
  {
    id: "05",
    title: "Compliance standard",
    tag: "Ethical audit",
    desc: "Verified adherence to amfori BSCI, OEKO-TEX® Standard 100, and structural fire safety codes.",
  },
  {
    id: "06",
    title: "Continuous improvement",
    tag: "Line modernization",
    desc: "Ongoing investment in automated machinery, operator training, and workflow efficiency.",
  },
];

export const StrategySlide: React.FC<SlideProps> = () => {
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
            Our strategy
          </h2>
          <span
            data-desktop-split="words"
            className="text-xs md:text-base type-meta ink-muted tabular-nums"
          >
            6 core pillars
          </span>
        </div>

        {/* 6 Pillar Grid (1 col mobile, 2/3 cols desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 xl:gap-8">
          {STRATEGY_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              data-reveal
              className="tonal-card p-4 md:p-8 xl:p-9 rounded-2xl md:rounded-3xl flex flex-col justify-start gap-3 md:gap-5 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center">
                  <span className="tonal-well text-[11px] type-meta font-medium px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-md md:rounded-lg ink-secondary shrink-0">
                    {pillar.tag}
                  </span>
                </div>

                <h3 className="ink-primary text-base type-card-title font-semibold leading-snug mt-3 md:mt-4">
                  {pillar.title}
                </h3>
                <p className="ink-secondary text-xs type-body leading-relaxed mt-1.5 md:mt-2.5">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AspectWrapper>
  );
};
