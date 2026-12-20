"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { AspectWrapper } from "../AspectWrapper";
import { TiltSurface } from "../TiltSurface";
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

        {/* Desktop Asymmetric Editorial Compliance Showcase (PC View Only) */}
        <div className="hidden md:flex flex-col gap-6 lg:gap-8 w-full">
          {/* Band 1: amfori BSCI — Marks Left, Compliance Spec Right */}
          <div className="tonal-card rounded-3xl p-7 lg:p-9 xl:p-10 grid grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="col-span-5 bg-white rounded-2xl p-6 lg:p-7 flex flex-col items-center justify-center gap-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <div className="relative w-full aspect-[1223/315]">
                <Image
                  src="/logos/certifications/amfori.png"
                  alt="amfori BSCI Global Trade Association"
                  fill
                  priority
                  unoptimized
                  sizes="30vw"
                  className="object-contain object-center"
                />
              </div>
              <div className="relative w-[86%] aspect-[1019/290]">
                <Image
                  src="/logos/certifications/bsci.png"
                  alt="BSCI Business Social Compliance Initiative"
                  fill
                  priority
                  unoptimized
                  sizes="26vw"
                  className="object-contain object-center"
                />
              </div>
            </div>

            <div className="col-span-7 flex flex-col gap-4 lg:gap-5">
              <div>
                <div className="accent-text type-meta font-semibold">
                  Social &amp; workplace compliance
                </div>
                <h3 className="ink-primary type-h3 font-semibold tracking-tight mt-1">
                  amfori BSCI Certified
                </h3>
                <p className="ink-secondary type-body leading-relaxed mt-2.5 max-w-[54ch]">
                  Audited for workplace safety, fair worker compensation, ethical labor practices, and transparent supply chain standards across all production floors.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3.5 pt-1">
                <div className="tonal-well p-4 rounded-2xl">
                  <div className="ink-muted type-meta">Audit benchmark</div>
                  <div className="ink-primary type-body font-medium mt-0.5">
                    International ethical trade
                  </div>
                </div>
                <div className="tonal-well p-4 rounded-2xl">
                  <div className="ink-muted type-meta">Verification scope</div>
                  <div className="ink-primary type-body font-medium mt-0.5">
                    Worker safety &amp; fair wages
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Band 2: OEKO-TEX Standard 100 — Compliance Spec Left, Seal Right */}
          <div className="tonal-card rounded-3xl p-7 lg:p-9 xl:p-10 grid grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="col-span-7 flex flex-col gap-4 lg:gap-5">
              <div>
                <div className="accent-text type-meta font-semibold">
                  Chemical safety &amp; ecology
                </div>
                <h3 className="ink-primary type-h3 font-semibold tracking-tight mt-1">
                  OEKO-TEX® Standard 100
                </h3>
                <p className="ink-secondary type-body leading-relaxed mt-2.5 max-w-[54ch]">
                  Laboratory-tested and verified free from harmful chemical substances and toxic dyes across every fabric, trim, and textile layer.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3.5 pt-1">
                <div className="tonal-well p-4 rounded-2xl">
                  <div className="ink-muted type-meta">Laboratory testing</div>
                  <div className="ink-primary type-body font-medium mt-0.5">
                    Harmful substance screening
                  </div>
                </div>
                <div className="tonal-well p-4 rounded-2xl">
                  <div className="ink-muted type-meta">Garment class</div>
                  <div className="ink-primary type-body font-medium mt-0.5">
                    Infant, children &amp; adult wear
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-5 bg-white rounded-2xl p-6 lg:p-7 flex items-center justify-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <div className="relative w-[88%] aspect-[963/606]">
                <Image
                  src="/logos/certifications/eee.png"
                  alt="OEKO-TEX Standard 100 Confidence in Textiles"
                  fill
                  priority
                  unoptimized
                  sizes="28vw"
                  className="object-contain object-center"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile 1-Column Certification Stack with 3D Fingertip Tilt (Mobile < 768px) */}
        <div className="grid md:hidden grid-cols-1 gap-4 items-stretch">
          {/* Card 1: amfori BSCI */}
          <div data-reveal>
            <TiltSurface
              perspective={720}
              maxRotateX={14}
              maxRotateY={20}
              activeScale={1.02}
              className="tonal-card p-5 rounded-2xl flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="accent-text text-xs font-semibold">
                  Social &amp; workplace compliance
                </div>

                <div className="flex flex-col gap-3">
                  <div className="bg-[#eef1f6] rounded-xl p-3 relative w-full aspect-[1019/290] flex items-center justify-center overflow-hidden">
                    <Image
                      src="/logos/certifications/bsci.png"
                      alt="BSCI Business Social Compliance Initiative"
                      fill
                      priority
                      unoptimized
                      sizes="90vw"
                      className="object-contain object-center p-1.5 pointer-events-none"
                    />
                  </div>

                  <div className="bg-[#eef1f6] rounded-xl p-3 relative w-full aspect-[1223/315] flex items-center justify-center overflow-hidden">
                    <Image
                      src="/logos/certifications/amfori.png"
                      alt="amfori BSCI Global Trade Association"
                      fill
                      priority
                      unoptimized
                      sizes="90vw"
                      className="object-contain object-center p-1.5 pointer-events-none"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="ink-primary text-base font-semibold">
                    amfori BSCI Certified
                  </h3>
                  <div className="ink-muted text-xs mt-0.5">Global standard</div>
                  <p className="ink-secondary text-xs leading-relaxed mt-2">
                    Audited for workplace safety, fair worker compensation, ethical labor practices, and transparent supply chain standards.
                  </p>
                </div>
              </div>

              <div className="tonal-well px-3.5 py-2.5 rounded-xl text-xs ink-secondary">
                Compliant with international ethical audit benchmarks
              </div>
            </TiltSurface>
          </div>

          {/* Card 2: OEKO-TEX Standard 100 */}
          <div data-reveal>
            <TiltSurface
              perspective={720}
              maxRotateX={14}
              maxRotateY={20}
              activeScale={1.02}
              className="tonal-card p-5 rounded-2xl flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="accent-text text-xs font-semibold">
                  Chemical safety &amp; ecology
                </div>

                <div className="bg-[#eef1f6] rounded-xl p-4 relative w-full aspect-[963/606] max-h-[280px] flex items-center justify-center overflow-hidden">
                  <Image
                    src="/logos/certifications/eee.png"
                    alt="OEKO-TEX Standard 100 Confidence in Textiles"
                    fill
                    priority
                    unoptimized
                    sizes="90vw"
                    className="object-contain object-center p-2 pointer-events-none"
                  />
                </div>

                <div>
                  <h3 className="ink-primary text-base font-semibold">
                    OEKO-TEX® Standard 100
                  </h3>
                  <div className="ink-muted text-xs mt-0.5">Safe skin test</div>
                  <p className="ink-secondary text-xs leading-relaxed mt-2">
                    Laboratory-tested and verified free from harmful chemical substances and toxic dyes across all textile layers.
                  </p>
                </div>
              </div>

              <div className="tonal-well px-3.5 py-2.5 rounded-xl text-xs ink-secondary">
                Safe for infant, children, and adult garments
              </div>
            </TiltSurface>
          </div>
        </div>
      </div>
    </AspectWrapper>
  );
};
