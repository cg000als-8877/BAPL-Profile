"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { AspectWrapper } from "../AspectWrapper";
import { useMobileReveal } from "@/hooks/useMobileReveal";

interface SlideProps {
  isActive: boolean;
  onNext?: () => void;
}

export const CertificationsSlide: React.FC<SlideProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useMobileReveal(containerRef);

  return (
    <AspectWrapper>
      <div
        ref={containerRef}
        className="relative w-full px-4 py-10 md:px-12 lg:px-16 xl:px-24 md:py-20 xl:py-24 flex flex-col gap-6 md:gap-10 xl:gap-12"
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
            We are certified by
          </h2>
          <span
            data-desktop-split="words"
            className="text-xs md:text-base type-meta ink-muted"
          >
            Globally audited compliance
          </span>
        </div>

        {/* 2-Column Certification Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-7 xl:gap-10 items-stretch">
          {/* Card 1: amfori BSCI */}
          <div
            data-reveal
            className="tonal-card p-5 md:p-8 xl:p-10 rounded-2xl md:rounded-3xl flex flex-col justify-between gap-4 md:gap-6"
          >
            <div className="space-y-3 md:space-y-5">
              <div className="accent-text text-xs type-meta font-semibold">
                Social &amp; workplace compliance
              </div>

              <div className="flex flex-col gap-3 md:gap-4">
                <div className="bg-[#eef1f6] rounded-xl md:rounded-2xl p-3 md:p-4 relative w-full aspect-[1019/290] flex items-center justify-center overflow-hidden">
                  <Image
                    src="/logos/certifications/bsci.png"
                    alt="BSCI Business Social Compliance Initiative"
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 768px) 90vw, 44vw"
                    className="object-contain object-center p-1.5"
                  />
                </div>

                <div className="bg-[#eef1f6] rounded-xl md:rounded-2xl p-3 md:p-4 relative w-full aspect-[1223/315] flex items-center justify-center overflow-hidden">
                  <Image
                    src="/logos/certifications/amfori.png"
                    alt="amfori BSCI Global Trade Association"
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 768px) 90vw, 44vw"
                    className="object-contain object-center p-1.5"
                  />
                </div>
              </div>

              <div>
                <h3 className="ink-primary text-base type-card-title font-semibold">
                  amfori BSCI Certified
                </h3>
                <div className="ink-muted text-xs type-meta mt-0.5 md:mt-1">Global standard</div>
                <p className="ink-secondary text-xs type-body leading-relaxed mt-2 md:mt-3">
                  Audited for workplace safety, fair worker compensation, ethical labor practices, and transparent supply chain standards.
                </p>
              </div>
            </div>

            <div className="tonal-well px-3.5 py-2.5 md:px-5 md:py-3.5 rounded-xl text-xs type-meta ink-secondary">
              Compliant with international ethical audit benchmarks
            </div>
          </div>

          {/* Card 2: OEKO-TEX Standard 100 */}
          <div
            data-reveal
            className="tonal-card p-5 md:p-8 xl:p-10 rounded-2xl md:rounded-3xl flex flex-col justify-between gap-4 md:gap-6"
          >
            <div className="space-y-3 md:space-y-5">
              <div className="accent-text text-xs type-meta font-semibold">
                Chemical safety &amp; ecology
              </div>

              <div className="bg-[#eef1f6] rounded-xl md:rounded-2xl p-4 md:p-5 relative w-full aspect-[963/606] max-h-[280px] md:max-h-[340px] flex items-center justify-center overflow-hidden">
                <Image
                  src="/logos/certifications/eee.png"
                  alt="OEKO-TEX Standard 100 Confidence in Textiles"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 768px) 90vw, 44vw"
                  className="object-contain object-center p-2"
                />
              </div>

              <div>
                <h3 className="ink-primary text-base type-card-title font-semibold">
                  OEKO-TEX® Standard 100
                </h3>
                <div className="ink-muted text-xs type-meta mt-0.5 md:mt-1">Safe skin test</div>
                <p className="ink-secondary text-xs type-body leading-relaxed mt-2 md:mt-3">
                  Laboratory-tested and verified free from harmful chemical substances and toxic dyes across all textile layers.
                </p>
              </div>
            </div>

            <div className="tonal-well px-3.5 py-2.5 md:px-5 md:py-3.5 rounded-xl text-xs type-meta ink-secondary">
              Safe for infant, children, and adult garments
            </div>
          </div>
        </div>
      </div>
    </AspectWrapper>
  );
};
