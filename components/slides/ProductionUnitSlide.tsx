"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { AspectWrapper } from "../AspectWrapper";
import { useMobileReveal } from "@/hooks/useMobileReveal";
import { MobileCounter } from "../MobileCounter";
import { Phone } from "lucide-react";

interface SlideProps {
  isActive: boolean;
  onNext?: () => void;
}

export const ProductionUnitSlide: React.FC<SlideProps> = () => {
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
            Production unit
          </h2>
          <span
            data-desktop-split="words"
            className="text-xs md:text-base type-meta ink-muted"
          >
            Chattogram facility blueprint
          </span>
        </div>

        {/* Mobile Building Elevation (100% Untouched) */}
        <div data-reveal className="block md:hidden w-full flex items-center justify-center">
          <div className="relative w-full aspect-[738/352] max-h-[220px]">
            <Image
              src="/mobile-bp.png"
              alt="Byzid Apparels multi-story manufacturing facility elevation"
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-contain object-center"
            />
          </div>
        </div>

        {/* Mobile 4 Key Production Metrics (100% Untouched) */}
        <div className="grid md:hidden grid-cols-2 gap-3 items-stretch">
          <div
            data-reveal
            className="tonal-card p-4 rounded-2xl flex flex-col justify-start gap-2"
          >
            <span className="accent-text text-xs font-semibold">Capacity</span>
            <div className="ink-primary text-2xl sm:text-3xl font-bold tracking-tight leading-none tabular-nums">
              <MobileCounter target={300000} />
            </div>
            <div className="ink-muted text-xs leading-snug">
              Pcs / month
            </div>
          </div>

          <div
            data-reveal
            className="tonal-card p-4 rounded-2xl flex flex-col justify-start gap-2"
          >
            <span className="accent-text text-xs font-semibold">Floor space</span>
            <div className="ink-primary text-2xl sm:text-3xl font-bold tracking-tight leading-none tabular-nums">
              <MobileCounter target={38000} />
            </div>
            <div className="ink-muted text-xs leading-snug">
              Sq. ft. production area
            </div>
          </div>

          <div
            data-reveal
            className="tonal-card p-4 rounded-2xl flex flex-col justify-start gap-2"
          >
            <span className="accent-text text-xs font-semibold">Turnover</span>
            <div className="ink-primary text-2xl sm:text-3xl font-bold tracking-tight leading-none tabular-nums">
              <MobileCounter target={10} prefix="$" suffix="M" decimals={2} />
            </div>
            <div className="ink-muted text-xs leading-snug">
              Annual export USD
            </div>
          </div>

          <div
            data-reveal
            className="tonal-card p-4 rounded-2xl flex flex-col justify-start gap-2"
          >
            <span className="accent-text text-xs font-semibold">Manpower</span>
            <div className="ink-primary text-2xl sm:text-3xl font-bold tracking-tight leading-none tabular-nums">
              <MobileCounter target={700} suffix="+" />
            </div>
            <div className="ink-muted text-xs leading-snug">
              Workforce + 35 staff
            </div>
          </div>
        </div>

        {/* Desktop Full-Width Architectural Spread (Drafting Plate Left + Unified Spec Sheet Right) */}
        <div className="hidden md:grid md:grid-cols-12 md:gap-7 xl:gap-8 md:items-stretch w-full">
          {/* Architectural Elevation Drafting Sheet */}
          <div className="md:col-span-7 xl:col-span-8 tonal-card rounded-3xl p-7 lg:p-9 xl:p-10 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-4">
              <span className="type-meta ink-primary">
                Facility Elevation / Multi-Story Garment Complex
              </span>
              <span className="type-meta ink-muted tabular-nums">
                38,000 sq. ft. / Chattogram
              </span>
            </div>

            <div className="relative w-full aspect-[738/352] my-auto">
              <Image
                src="/mobile-bp.png"
                alt="Byzid Apparels multi-story manufacturing facility elevation"
                fill
                priority
                unoptimized
                sizes="(max-width: 1280px) 60vw, 64vw"
                className="object-contain object-center drop-shadow-[0_18px_28px_rgba(15,23,42,0.16)]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 type-meta ink-muted tabular-nums">
              <span>ABM Tower, 671/1, Sholakbahar, Bahaddarhat</span>
              <span>Knit, Woven &amp; Denim Production</span>
            </div>
          </div>

          {/* Unified Facility Specifications & Direct Line */}
          <div className="md:col-span-5 xl:col-span-4 tonal-card p-7 lg:p-8 xl:p-9 rounded-3xl flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="accent-tint p-5 lg:p-6 rounded-2xl">
                <div className="accent-text type-meta">
                  Monthly output capacity
                </div>
                <div className="mt-2 flex items-baseline gap-2.5 tabular-nums">
                  <span className="ink-primary type-kpi leading-none">
                    <MobileCounter target={300000} />
                  </span>
                  <span className="ink-secondary type-body">
                    pcs / mo
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 tabular-nums">
                <div className="tonal-well px-5 py-4 rounded-2xl flex items-center justify-between gap-4">
                  <div>
                    <div className="ink-primary type-body font-medium">Floor space</div>
                    <div className="ink-muted type-meta mt-0.5">
                      Production area
                    </div>
                  </div>
                  <div className="ink-primary type-card-title text-right">
                    <MobileCounter target={38000} suffix=" sq. ft." />
                  </div>
                </div>

                <div className="tonal-well px-5 py-4 rounded-2xl flex items-center justify-between gap-4">
                  <div>
                    <div className="ink-primary type-body font-medium">Annual turnover</div>
                    <div className="ink-muted type-meta mt-0.5">
                      Export volume USD
                    </div>
                  </div>
                  <div className="ink-primary type-card-title text-right">
                    <MobileCounter target={10} prefix="$" suffix="M" decimals={2} />
                  </div>
                </div>

                <div className="tonal-well px-5 py-4 rounded-2xl flex items-center justify-between gap-4">
                  <div>
                    <div className="ink-primary type-body font-medium">Manpower</div>
                    <div className="ink-muted type-meta mt-0.5">
                      Workforce + 35 staff
                    </div>
                  </div>
                  <div className="ink-primary type-card-title text-right">
                    <MobileCounter target={700} suffix="+" />
                  </div>
                </div>
              </div>
            </div>

            <div className="tonal-well p-5 rounded-2xl flex flex-col gap-3.5 select-text">
              <div>
                <div className="eyebrow-text type-meta">
                  Production unit address
                </div>
                <div className="ink-primary type-card-title mt-1">
                  Byzid Apparels (Pvt.) Ltd.
                </div>
                <p className="ink-secondary type-body mt-0.5">
                  ABM Tower, 671/1, Sholakbahar, Bahaddarhat, Chattogram, Bangladesh.
                </p>
              </div>

              <a
                href="tel:008802334451856"
                className="accent-bg inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl type-body font-medium active:scale-[0.98] transition-all tabular-nums w-full whitespace-nowrap"
              >
                <Phone className="w-4 h-4" strokeWidth={1.5} />
                <span>+880-02334451856</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Plain Address */}
        <div
          data-reveal
          className="block md:hidden text-center pt-1 space-y-1 w-full select-text"
        >
          <div className="eyebrow-text text-[11px] font-semibold">
            Production unit address
          </div>
          <div className="ink-primary text-sm font-semibold">
            Byzid Apparels (Pvt.) Ltd.
          </div>
          <p className="ink-secondary text-xs leading-snug max-w-xs mx-auto">
            ABM Tower, 671/1, Sholakbahar, Bahaddarhat, Chattogram, Bangladesh.
          </p>
        </div>
      </div>
    </AspectWrapper>
  );
};
