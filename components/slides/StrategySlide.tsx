"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { AspectWrapper } from "../AspectWrapper";
import { TiltSurface } from "../TiltSurface";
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
  const desktopGridRef = useRef<HTMLDivElement>(null);

  useMobileReveal(containerRef);

  // Desktop GSAP alternating upward/downward float entrance for Open pillars
  useEffect(() => {
    const grid = desktopGridRef.current;
    if (!grid || typeof window === "undefined") return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const items = Array.from(
          grid.querySelectorAll<HTMLElement>("[data-strat-open]")
        );
        if (items.length === 0) return;

        let tween: gsap.core.Tween | null = null;

        const observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              tween?.kill();
              tween = gsap.fromTo(
                items,
                {
                  autoAlpha: 0,
                  y: (i: number) => (i % 2 === 0 ? 22 : -18),
                },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.9,
                  stagger: 0.07,
                  ease: "expo.out",
                  clearProps: "transform",
                  overwrite: "auto",
                }
              );
              observer.disconnect();
            }
          },
          { threshold: 0.18 }
        );

        observer.observe(grid);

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
            Our strategy
          </h2>
          <span
            data-desktop-split="words"
            className="text-xs md:text-base type-meta ink-muted tabular-nums"
          >
            6 core pillars
          </span>
        </div>

        {/* Mobile View (< 768px): Single-Column Stacked 3D Fingertip-Tilt Cards */}
        <div className="flex md:hidden flex-col gap-3 w-full">
          {STRATEGY_PILLARS.map((pillar) => (
            <div key={pillar.id} data-reveal>
              <TiltSurface className="tonal-card p-5 rounded-2xl flex flex-col justify-between gap-2.5">
                <div className="relative z-10">
                  <span className="accent-text text-xs font-semibold">
                    {pillar.tag}
                  </span>
                </div>
                <div className="relative z-10">
                  <h3 className="ink-primary text-base font-semibold leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="ink-secondary text-xs leading-relaxed mt-1.5">
                    {pillar.desc}
                  </p>
                </div>
              </TiltSurface>
            </div>
          ))}
        </div>

        {/* PC View (>= 768px): Cardless Open Grid Pillars */}
        <div
          ref={desktopGridRef}
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14 w-full"
        >
          {STRATEGY_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              data-strat-open
              className="flex flex-col items-start gap-2.5 transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="accent-text type-meta font-semibold">
                {pillar.tag}
              </span>
              <h3 className="ink-primary type-h3 font-semibold leading-snug">
                {pillar.title}
              </h3>
              <p className="ink-secondary type-body leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </AspectWrapper>
  );
};
