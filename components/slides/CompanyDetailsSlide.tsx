"use client";

import React, { useRef } from "react";
import { AspectWrapper } from "../AspectWrapper";
import { useMobileReveal } from "@/hooks/useMobileReveal";
import { FileDown } from "lucide-react";

interface SlideProps {
  isActive: boolean;
  onNext?: () => void;
}

export const CompanyDetailsSlide: React.FC<SlideProps> = () => {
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
            Company details
          </h2>
          <span
            data-desktop-split="words"
            className="text-xs md:text-base type-meta ink-muted tabular-nums"
          >
            Incorporated 1995
          </span>
        </div>

        {/* Structured Grid (2 Cards Top, Desktop Factory Address Bottom) */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-7 xl:gap-8 items-stretch">
          {/* Card 1: Corporate Entity */}
          <div
            data-reveal
            className="tonal-card p-5 md:p-8 xl:p-9 rounded-2xl md:rounded-3xl flex flex-col justify-start gap-4 md:gap-6"
          >
            <div>
              <span className="accent-text text-xs type-card-title font-semibold">
                Byzid Apparels (Pvt.) Ltd.
              </span>
            </div>

            <div className="space-y-1 md:space-y-2 text-xs type-body select-text">
              <div className="tonal-row flex items-center justify-between gap-3 px-3 py-2.5 md:px-4 md:py-3.5 rounded-lg md:rounded-xl">
                <span className="ink-muted">Year of incorporation</span>
                <span className="ink-primary font-semibold md:font-medium tabular-nums">1995</span>
              </div>
              <div className="tonal-row flex items-center justify-between gap-3 px-3 py-2.5 md:px-4 md:py-3.5 rounded-lg md:rounded-xl">
                <span className="ink-muted">Company type</span>
                <span className="ink-primary font-semibold md:font-medium text-right">
                  Private limited company
                </span>
              </div>
              <div className="tonal-row flex items-center justify-between gap-3 px-3 py-2.5 md:px-4 md:py-3.5 rounded-lg md:rounded-xl">
                <span className="ink-muted">Managing director</span>
                <span className="accent-text font-semibold md:font-medium text-right">
                  Abdur Rahaman
                </span>
              </div>
              <div className="tonal-row flex items-center justify-between gap-3 px-3 py-2.5 md:px-4 md:py-3.5 rounded-lg md:rounded-xl">
                <span className="ink-muted">Business operation</span>
                <span className="ink-secondary font-medium md:font-normal text-right">
                  Woven &amp; knit manufacturing
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Regulatory & Capacity */}
          <div
            data-reveal
            className="tonal-card p-5 md:p-8 xl:p-9 rounded-2xl md:rounded-3xl flex flex-col justify-start gap-4 md:gap-6"
          >
            <div>
              <span className="accent-text text-xs type-card-title font-semibold">
                Regulatory &amp; capacity
              </span>
            </div>

            <div className="space-y-1 md:space-y-2 text-xs type-body select-text">
              <div className="tonal-row flex items-center justify-between gap-3 px-3 py-2 md:px-4 md:py-3 rounded-lg md:rounded-xl">
                <span className="ink-muted">BIN</span>
                <span className="ink-primary font-semibold md:font-medium tabular-nums">
                  001287924-0505
                </span>
              </div>
              <div className="tonal-row flex items-center justify-between gap-3 px-3 py-2 md:px-4 md:py-3 rounded-lg md:rounded-xl">
                <span className="ink-muted shrink-0">IRC / ERC</span>
                <span className="ink-primary font-semibold md:font-medium text-[11px] type-body text-right tabular-nums">
                  260315120087920 | 260315210089519
                </span>
              </div>
              <div className="tonal-row flex items-center justify-between gap-3 px-3 py-2 md:px-4 md:py-3 rounded-lg md:rounded-xl">
                <span className="ink-muted">BGMEA Reg. No.</span>
                <span className="ink-primary font-semibold md:font-medium tabular-nums">2673</span>
              </div>
              <div className="tonal-row flex items-center justify-between gap-3 px-3 py-2 md:px-4 md:py-3 rounded-lg md:rounded-xl">
                <span className="ink-muted">Fire license</span>
                <span className="ink-primary font-semibold md:font-medium tabular-nums">
                  CHATTA-6961/97-98
                </span>
              </div>
              <div className="tonal-row flex items-center justify-between gap-3 px-3 py-2 md:px-4 md:py-3 rounded-lg md:rounded-xl">
                <span className="ink-muted">Total space</span>
                <span className="accent-text font-semibold md:font-medium tabular-nums">
                  38,000 sq. ft.
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Export & Commercial Credentials Sheet (PC View Only — replaces duplicate address) */}
          <div className="hidden md:flex md:col-span-2 tonal-card p-8 xl:p-10 rounded-3xl items-center justify-between gap-8 select-text">
            <div className="space-y-4 flex-1">
              <div>
                <div className="accent-text type-meta">
                  Commercial terms &amp; factory summary
                </div>
                <h3 className="ink-primary type-card-title mt-1">
                  Export readiness &amp; compliance profile
                </h3>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 tabular-nums">
                <div className="tonal-well p-4 rounded-2xl">
                  <div className="ink-muted text-[11px] type-meta font-medium">
                    Payment terms
                  </div>
                  <div className="ink-primary type-body font-semibold mt-1">
                    Export LC / PI
                  </div>
                </div>
                <div className="tonal-well p-4 rounded-2xl">
                  <div className="ink-muted text-[11px] type-meta font-medium">
                    Monthly capacity
                  </div>
                  <div className="ink-primary type-body font-semibold mt-1">
                    300,000 pcs / mo
                  </div>
                </div>
                <div className="tonal-well p-4 rounded-2xl">
                  <div className="ink-muted text-[11px] type-meta font-medium">
                    Machinery fleet
                  </div>
                  <div className="ink-primary type-body font-semibold mt-1">
                    380 machine sets
                  </div>
                </div>
                <div className="tonal-well p-4 rounded-2xl">
                  <div className="ink-muted text-[11px] type-meta font-medium">
                    Certifications
                  </div>
                  <div className="ink-primary type-body font-semibold mt-1">
                    BSCI &amp; OEKO-TEX®
                  </div>
                </div>
              </div>
            </div>

            <a
              href="/Byzid%20Profile.pdf"
              download="Byzid Profile.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="accent-bg px-6 py-3.5 rounded-2xl font-medium type-body inline-flex items-center gap-2.5 shrink-0 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <FileDown className="w-5 h-5" strokeWidth={1.5} />
              <span>Save Profile PDF</span>
            </a>
          </div>
        </div>
      </div>
    </AspectWrapper>
  );
};
