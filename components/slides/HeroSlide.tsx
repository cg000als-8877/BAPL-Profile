"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { AspectWrapper } from "../AspectWrapper";
import { ArrowDownRight } from "lucide-react";

const WEAVE_BANDS = Array.from({ length: 10 }, (_, idx) => idx);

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
        <div className="absolute top-0 left-0 right-0 h-[18%] bg-gradient-to-b from-[#0b1120]/55 via-[#0b1120]/18 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-[39%] hero-mobile-gradient pointer-events-none" />
      </div>

      {/* Desktop Full-Bleed Architectural Photograph with Clean Horizontal Horizon */}
      <div
        data-hero-desktop-stage
        className="hidden md:block relative z-10 w-full aspect-[1915/821]"
      >
        <div className="hero-desktop-edge-clean relative w-full h-full overflow-hidden pointer-events-none">
          {/* Unified Seamless Photo Base (Locks Crisp on Final Frame — Zero Seam Hairlines) */}
          <div
            data-hero-desktop-media
            className="absolute inset-0 pointer-events-none will-change-transform"
          >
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

            {/* Localized Right Atmospheric Cinema Vignette (Preserves Clean Sky, Building & Truck Clarity) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 56% 85% at 83% 52%, rgba(11, 17, 32, 0.78) 0%, rgba(11, 17, 32, 0.44) 55%, transparent 100%)",
              }}
            />
          </div>

          {/* Finalized Loom Weave — 10 Alternating Interlocking Textile Ribbons */}
          <div
            data-hero-kinetic-wrap
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-0"
          >
            {WEAVE_BANDS.map((idx) => {
              const topPct = idx * 10;
              const bottomPct = 100 - (idx + 1) * 10;
              return (
                <div
                  key={idx}
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  style={{
                    clipPath: `inset(${topPct}% 0% ${bottomPct}% 0%)`,
                  }}
                >
                  <div
                    data-weave-band={idx}
                    className="relative w-full h-full will-change-transform"
                  >
                    <Image
                      src="/baplprofile.webp"
                      alt=""
                      width={1915}
                      height={821}
                      priority
                      unoptimized
                      sizes="100vw"
                      className="w-full h-full object-cover object-center select-none pointer-events-none block"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "radial-gradient(ellipse 56% 85% at 83% 52%, rgba(11, 17, 32, 0.78) 0%, rgba(11, 17, 32, 0.44) 55%, transparent 100%)",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Overlay Foreground Layer (Vertically Centered Over Open Horizon) */}
        <div
          data-hero-desktop-overlay
          className="absolute inset-0 z-10 flex flex-col justify-center px-[3.2vw] py-[2vw]"
        >
          {/* Right-Anchored Editorial Typography Centered Vertically */}
          <div className="w-full flex justify-end items-center">
            <div className="w-full max-w-[46%] lg:max-w-[43%] xl:max-w-[39%] flex flex-col gap-[0.8vw]">
              <div
                data-hero-reveal
                className="type-meta font-medium"
                style={{ color: "var(--accent-night-soft)" }}
              >
                Export apparel manufacturer
              </div>

              <h1
                data-hero-reveal
                className="text-white type-display"
              >
                <span className="whitespace-nowrap">Exporting quality.</span>
                <br />
                <span
                  className="whitespace-nowrap"
                  style={{ color: "var(--accent-night-soft)" }}
                >
                  Delivering trust.
                </span>
              </h1>

              <p
                data-hero-reveal
                className="text-white/85 type-body max-w-[42ch]"
              >
                BSCI and OEKO-TEX® certified knit, woven, and denim apparel from our 38,000 sq. ft. facility in Chattogram.
              </p>

              <div
                data-hero-reveal
                className="flex flex-wrap items-center gap-[0.75vw] pt-[0.25vw]"
              >
                <a
                  href="#slide-5"
                  className="accent-bg inline-flex items-center gap-2 px-[1.3vw] py-[0.65vw] rounded-xl lg:rounded-2xl type-body font-medium active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  <span>Explore lookbook</span>
                  <ArrowDownRight className="w-4 h-4" strokeWidth={1.5} />
                </a>

                <a
                  href="#slide-10"
                  className="bg-white/15 hover:bg-white/25 backdrop-blur-md text-white inline-flex items-center px-[1.3vw] py-[0.65vw] rounded-xl lg:rounded-2xl type-body font-medium active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  Contact leadership
                </a>
              </div>

              <div
                data-hero-reveal
                className="grid grid-cols-3 gap-x-[1.1vw] gap-y-[0.95vw] pt-[0.6vw] tabular-nums"
              >
                <div>
                  <div className="text-white type-card-title leading-none whitespace-nowrap">
                    300,000
                  </div>
                  <div className="text-white/70 type-meta mt-1 whitespace-nowrap">Pcs / month</div>
                </div>
                <div>
                  <div className="text-white type-card-title leading-none whitespace-nowrap">
                    38,000 sq. ft.
                  </div>
                  <div className="text-white/70 type-meta mt-1 whitespace-nowrap">Plant area</div>
                </div>
                <div>
                  <div className="text-white type-card-title leading-none whitespace-nowrap">
                    USA &amp; EU
                  </div>
                  <div className="text-white/70 type-meta mt-1 whitespace-nowrap">Exports</div>
                </div>
                <div>
                  <div className="text-white type-card-title leading-none whitespace-nowrap">
                    12 km
                  </div>
                  <div className="text-white/70 type-meta mt-1 whitespace-nowrap">To sea port</div>
                </div>
                <div>
                  <div className="text-white type-card-title leading-none whitespace-nowrap">
                    18 km
                  </div>
                  <div className="text-white/70 type-meta mt-1 whitespace-nowrap">To airport</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Unslopped Editorial Layout (Compact Header Top + Centered Headline & Ground Specs/CTAs Bottom) */}
      <div
        ref={containerRef}
        className="relative z-10 w-full h-full px-4 pt-5 pb-4 flex md:hidden flex-col justify-between"
      >
        {/* Top Sky Zone: Compact Brand Bar */}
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

        {/* Bottom Ground Zone: Centered Headline, Logistics Baseline & CTAs */}
        <div className="flex flex-col gap-3.5 w-full">
          <div className="flex flex-col items-center text-center mx-auto w-full">
            <h1
              data-desktop-split="chars"
              className="title-text text-[1.6rem] sm:text-[1.75rem] font-medium tracking-[-0.03em] leading-[1.08]"
            >
              Exporting quality.
              <br />
              <span className="accent-text">Delivering trust.</span>
            </h1>

            <p
              data-desktop-split="words"
              className="ink-secondary text-xs font-normal leading-relaxed mt-2.5"
            >
              BSCI &amp; OEKO-TEX® certified knit, woven &amp;
              <br />
              denim apparel in Chattogram.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 tabular-nums text-center pt-0.5">
            <div>
              <div className="ink-primary text-sm font-medium leading-none">
                300,000
              </div>
              <div className="ink-muted text-[11px] mt-1">Pcs / month</div>
            </div>
            <div>
              <div className="ink-primary text-sm font-medium leading-none">
                38,000 sq. ft.
              </div>
              <div className="ink-muted text-[11px] mt-1">Floor area</div>
            </div>
            <div>
              <div className="ink-primary text-sm font-medium leading-none">
                12 km
              </div>
              <div className="ink-muted text-[11px] mt-1">To sea port</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-0.5">
            <a
              href="#slide-5"
              className="accent-bg flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <span>Explore lookbook</span>
              <ArrowDownRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </a>

            <a
              href="#slide-10"
              className="tonal-card inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs font-medium ink-primary active:scale-[0.98] transition-all whitespace-nowrap"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </AspectWrapper>
  );
};
