"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { AspectWrapper } from "../AspectWrapper";
import { ArrowDownRight, FileDown } from "lucide-react";

interface SlideProps {
  isActive: boolean;
  onNext?: () => void;
}

export const HeroSlide: React.FC<SlideProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <AspectWrapper className="relative overflow-hidden w-full aspect-[9/16] md:aspect-[1915/821] hero-slide-wrapper">
      {/* Mobile Background Photograph & Calm Edge Scrims */}
      <div className="block md:hidden absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 w-full h-full overflow-hidden mobile-hero-img-anim">
          <Image
            src="/mobile-view.webp"
            alt="Byzid Apparels multi-story garment manufacturing facility"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover select-none pointer-events-none"
            style={{ objectPosition: "center top" }}
          />
        </div>
        <div className="absolute top-0 left-0 right-0 h-[36%] bg-gradient-to-b from-[#0b1120]/72 via-[#0b1120]/32 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-[28%] hero-mobile-gradient pointer-events-none" />
      </div>

      {/* Desktop Full-Bleed Architectural Photograph with Overlaid Editorial Typography */}
      <div className="hidden md:block relative z-10 w-full aspect-[1915/821]">
        <Image
          src="/baplprofile.webp"
          alt="Byzid Apparels factory building and export container logistics"
          width={1915}
          height={821}
          priority
          unoptimized
          sizes="100vw"
          className="w-full h-full object-cover object-center select-none pointer-events-none block"
        />

        {/* Localized Top & Right Atmospheric Cinema Vignette (Preserves 100% of Building & Truck Clarity) */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0b1120]/65 via-[#0b1120]/25 to-transparent pointer-events-none" />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 56% 85% at 83% 62%, rgba(11, 17, 32, 0.78) 0%, rgba(11, 17, 32, 0.44) 55%, transparent 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b1120]/45 to-transparent pointer-events-none" />

        {/* Overlay Foreground Layer */}
        <div className="absolute inset-0 z-10 flex flex-col justify-between px-10 lg:px-16 xl:px-20 pt-6 lg:pt-8 pb-8 lg:pb-12">
          {/* Quiet Top Navigation Bar Over Sky */}
          <header className="w-full flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="hero-logo-day w-10 h-10 lg:w-11 lg:h-11 rounded-xl p-1.5 items-center justify-center shrink-0">
                <Image
                  src="/DAY MODE.png"
                  alt="Byzid Apparels logo"
                  width={36}
                  height={36}
                  priority
                  unoptimized
                  className="w-full h-full object-contain select-none pointer-events-none"
                />
              </div>
              <div className="hero-logo-night w-10 h-10 lg:w-11 lg:h-11 rounded-xl p-1.5 items-center justify-center shrink-0">
                <Image
                  src="/NIGHT MODE.png"
                  alt="Byzid Apparels logo"
                  width={36}
                  height={36}
                  priority
                  unoptimized
                  className="w-full h-full object-contain select-none pointer-events-none"
                />
              </div>

              <div className="text-white text-lg lg:text-xl xl:text-[1.35rem] font-medium tracking-tight whitespace-nowrap">
                Byzid Apparels{" "}
                <span className="text-white/70 font-normal">(Pvt.) Ltd.</span>
              </div>
            </div>

            <nav
              aria-label="Primary sections"
              className="flex items-center gap-6 lg:gap-8 xl:gap-10 bg-white/[0.06] border border-white/25 backdrop-blur-md px-6 lg:px-7 py-2 rounded-full type-meta text-white/90"
            >
              <a
                href="#slide-3"
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                Buyers
              </a>
              <a
                href="#slide-5"
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                Lookbook
              </a>
              <a
                href="#slide-6"
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                Facility
              </a>
              <a
                href="#slide-2"
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                Certifications
              </a>
              <a
                href="#slide-10"
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                Contact
              </a>
            </nav>

            <div className="bg-white/15 backdrop-blur-md text-white px-4 py-1.5 rounded-full type-meta tabular-nums whitespace-nowrap">
              Chattogram / Est. 1995
            </div>
          </header>

          {/* Right-Anchored Editorial Typography Over Open Horizon */}
          <div className="w-full flex justify-end items-end">
            <div className="w-full max-w-[42%] lg:max-w-[39%] xl:max-w-[37%] flex flex-col gap-3.5 lg:gap-4">
              <div
                data-desktop-split="words"
                className="type-meta font-medium"
                style={{ color: "var(--accent-night-soft)" }}
              >
                Export apparel manufacturer
              </div>

              <h1
                data-desktop-split="chars"
                className="text-white font-medium tracking-[-0.03em] leading-[1.02] text-3xl lg:text-5xl xl:text-[3.5rem]"
              >
                Exporting quality.
                <br />
                <span style={{ color: "var(--accent-night-soft)" }}>
                  Delivering trust.
                </span>
              </h1>

              <p
                data-desktop-split="words"
                className="text-white/85 type-body max-w-[40ch]"
              >
                BSCI and OEKO-TEX® certified knit, woven, and denim apparel from our 38,000 sq. ft. facility in Chattogram.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#slide-5"
                  className="accent-bg inline-flex items-center gap-2 px-5 py-3 rounded-2xl type-body font-medium active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  <span>Explore lookbook</span>
                  <ArrowDownRight className="w-4 h-4" strokeWidth={1.5} />
                </a>

                <a
                  href="#slide-10"
                  className="bg-white/15 hover:bg-white/25 backdrop-blur-md text-white inline-flex items-center px-5 py-3 rounded-2xl type-body font-medium active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  Contact leadership
                </a>

                <a
                  href="/Byzid%20Profile.pdf"
                  download="Byzid Profile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/12 hover:bg-white/22 backdrop-blur-md text-white inline-flex items-center gap-2 px-4 py-3 rounded-2xl type-body font-medium active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                >
                  <FileDown className="w-4 h-4" strokeWidth={1.5} />
                  <span>Profile PDF</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 lg:gap-6 pt-3 tabular-nums">
                <div>
                  <div className="text-white type-card-title leading-none">
                    300,000
                  </div>
                  <div className="text-white/70 type-meta mt-1">Pcs / month</div>
                </div>
                <div>
                  <div className="text-white type-card-title leading-none">
                    38,000 sq. ft.
                  </div>
                  <div className="text-white/70 type-meta mt-1">Plant area</div>
                </div>
                <div>
                  <div className="text-white type-card-title leading-none">
                    USA &amp; EU
                  </div>
                  <div className="text-white/70 type-meta mt-1">Exports</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Unslopped Editorial Layout (Sky Headline Top + Ground Specs/CTAs Bottom) */}
      <div
        ref={containerRef}
        className="relative z-10 w-full h-full px-4 pt-5 pb-4 flex md:hidden flex-col justify-between"
      >
        {/* Top Sky Zone: Compact Brand Bar + Left-Aligned Headline */}
        <div className="flex flex-col gap-5 w-full">
          <header className="w-full flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="hero-logo-day w-8 h-8 rounded-lg p-1 items-center justify-center shrink-0">
                <Image
                  src="/DAY MODE.png"
                  alt="Byzid Apparels logo"
                  width={28}
                  height={28}
                  priority
                  unoptimized
                  className="w-full h-full object-contain select-none pointer-events-none"
                />
              </div>
              <div className="hero-logo-night w-8 h-8 rounded-lg p-1 items-center justify-center shrink-0">
                <Image
                  src="/NIGHT MODE.png"
                  alt="Byzid Apparels logo"
                  width={28}
                  height={28}
                  priority
                  unoptimized
                  className="w-full h-full object-contain select-none pointer-events-none"
                />
              </div>
              <span className="text-white text-xs font-medium tracking-tight truncate">
                Byzid Apparels (Pvt.) Ltd.
              </span>
            </div>

            <span className="bg-white/15 backdrop-blur-md text-white px-2.5 py-1 rounded-full text-[11px] font-medium tabular-nums shrink-0">
              Est. 1995
            </span>
          </header>

          <div className="flex flex-col items-start text-left max-w-[32ch]">
            <h1
              data-desktop-split="chars"
              className="text-white text-[1.9rem] font-medium tracking-[-0.03em] leading-[1.03]"
            >
              Exporting quality.
              <br />
              <span style={{ color: "var(--accent-night-soft)" }}>
                Delivering trust.
              </span>
            </h1>

            <p
              data-desktop-split="words"
              className="text-white/80 text-xs font-normal leading-snug mt-1.5"
            >
              BSCI &amp; OEKO-TEX® certified knit, woven &amp; denim apparel in Chattogram.
            </p>
          </div>
        </div>

        {/* Bottom Ground Zone: Clean CTAs & Logistics Baseline Below Truck Tires */}
        <div className="flex flex-col gap-2.5 w-full">
          <div className="grid grid-cols-3 gap-2 tabular-nums">
            <div>
              <div className="ink-primary text-sm font-medium leading-none">
                300,000
              </div>
              <div className="ink-muted text-[11px] mt-0.5">Pcs / month</div>
            </div>
            <div>
              <div className="ink-primary text-sm font-medium leading-none">
                38,000 sq. ft.
              </div>
              <div className="ink-muted text-[11px] mt-0.5">Floor area</div>
            </div>
            <div>
              <div className="ink-primary text-sm font-medium leading-none">
                12 km
              </div>
              <div className="ink-muted text-[11px] mt-0.5">To sea port</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="#slide-5"
              className="accent-bg flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-medium active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <span>Explore lookbook</span>
              <ArrowDownRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </a>

            <a
              href="#slide-10"
              className="tonal-card inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-medium ink-primary active:scale-[0.98] transition-all whitespace-nowrap"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </AspectWrapper>
  );
};
