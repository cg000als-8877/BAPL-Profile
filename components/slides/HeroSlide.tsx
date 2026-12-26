"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { AspectWrapper } from "../AspectWrapper";
import { ArrowDownRight } from "lucide-react";

interface SlideProps {
  isActive: boolean;
  onNext?: () => void;
}

export const HeroSlide: React.FC<SlideProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <AspectWrapper className="relative overflow-hidden w-full aspect-[1088/1952] md:aspect-[2352/1008] hero-slide-wrapper">
      {/* Mobile Background Photograph & Calm Edge Scrims */}
      <div
        data-hero-mobile-stage
        className="block md:hidden absolute inset-0 z-0 overflow-hidden pointer-events-none"
      >
        <div
          data-hero-mobile-media
          className="absolute inset-0 w-full h-full overflow-hidden will-change-transform"
        >
          <Image
            src="/mobile%20view%20day%20mode.webp"
            alt="Byzid Apparels multi-story garment manufacturing facility in daylight"
            width={1088}
            height={1952}
            priority
            unoptimized
            sizes="100vw"
            className="hero-desktop-img-day absolute inset-0 w-full h-full object-fill select-none pointer-events-none block"
          />
          <Image
            src="/mobile%20view%20night%20mode.webp"
            alt="Byzid Apparels multi-story garment manufacturing facility at night"
            width={1088}
            height={1952}
            priority
            unoptimized
            sizes="100vw"
            className="hero-desktop-img-night absolute inset-0 w-full h-full object-fill select-none pointer-events-none block"
          />
          <div className="absolute top-0 left-0 right-0 h-[18%] bg-gradient-to-b from-[#0b1120]/55 via-[#0b1120]/18 to-transparent pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-[39%] hero-mobile-gradient pointer-events-none" />
        </div>
      </div>

      {/* Desktop Full-Bleed Architectural Photograph with Clean Horizontal Horizon */}
      <div
        data-hero-desktop-stage
        className="hidden md:block relative z-10 w-full aspect-[2352/1008] overflow-hidden"
      >
        <div className="hero-desktop-edge-clean relative w-full h-full overflow-hidden pointer-events-none">
          <div
            data-hero-desktop-media
            className="absolute inset-0 pointer-events-none will-change-transform"
          >
            <Image
              src="/pc%20view%20day%20mode%20hero.webp"
              alt="Byzid Apparels factory building and export container logistics in daylight"
              width={2352}
              height={1008}
              priority
              unoptimized
              sizes="100vw"
              className="hero-desktop-img-day absolute inset-0 w-full h-full object-fill select-none pointer-events-none block"
            />
            <Image
              src="/pc%20view%20night%20mode%20hero.webp"
              alt="Byzid Apparels factory building and export container logistics at night"
              width={2352}
              height={992}
              priority
              unoptimized
              sizes="100vw"
              className="hero-desktop-img-night absolute inset-0 w-full h-full object-fill select-none pointer-events-none block"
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
        </div>

        {/* Overlay Foreground Layer (Vertically Centered Over Open Horizon) */}
        <div
          data-hero-desktop-overlay
          className="absolute inset-0 z-10 flex flex-col justify-center px-[3.2vw] py-[2vw]"
        >
          {/* Right-Anchored Editorial Typography Centered Vertically */}
          <div className="w-full flex justify-end items-center">
            <div className="w-full max-w-[54%] lg:max-w-[45%] xl:max-w-[39%] flex flex-col gap-[0.8vw]">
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
        className="relative z-10 w-full flex-1 px-4 pt-5 pb-4 flex md:hidden flex-col justify-between"
      >
        {/* Top Sky Zone: Compact Brand Bar */}
        <header
          data-hero-mobile-reveal
          className="w-full flex items-center justify-between gap-2"
        >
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
        <div data-hero-mobile-reveal className="flex flex-col gap-3.5 w-full">
          <div className="flex flex-col items-center text-center mx-auto w-full">
            <h1 className="title-text text-[1.6rem] sm:text-[1.75rem] font-medium tracking-[-0.03em] leading-[1.08]">
              Exporting quality.
              <br />
              <span className="accent-text">Delivering trust.</span>
            </h1>

            <p className="ink-secondary text-xs font-normal leading-relaxed mt-2.5">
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
