"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AspectWrapper } from "../AspectWrapper";
import { useMobileReveal } from "@/hooks/useMobileReveal";
import { usePinnedDualRowScroll } from "@/hooks/usePinnedDualRowScroll";
import { ChevronLeft, ChevronRight } from "lucide-react";

type FlagCode = "us" | "uk" | "fr" | "ca" | "eu";

const FlagBadge: React.FC<{ code: FlagCode }> = ({ code }) => {
  if (code === "us") {
    return (
      <svg viewBox="0 0 24 16" className="w-6 h-4 rounded-[3px] shrink-0 overflow-hidden" aria-hidden="true">
        <rect width="24" height="16" fill="#ffffff" />
        <rect y="0" width="24" height="2.3" fill="#dc2626" />
        <rect y="4.6" width="24" height="2.3" fill="#dc2626" />
        <rect y="9.2" width="24" height="2.3" fill="#dc2626" />
        <rect y="13.7" width="24" height="2.3" fill="#dc2626" />
        <rect width="10.5" height="8.8" fill="#1e3a8a" />
      </svg>
    );
  }
  if (code === "uk") {
    return (
      <svg viewBox="0 0 24 16" className="w-6 h-4 rounded-[3px] shrink-0 overflow-hidden" aria-hidden="true">
        <rect width="24" height="16" fill="#1e3a8a" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#ffffff" strokeWidth="3" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#dc2626" strokeWidth="1.4" />
        <path d="M12 0 V16 M0 8 H24" stroke="#ffffff" strokeWidth="4.6" />
        <path d="M12 0 V16 M0 8 H24" stroke="#dc2626" strokeWidth="2.6" />
      </svg>
    );
  }
  if (code === "fr") {
    return (
      <svg viewBox="0 0 24 16" className="w-6 h-4 rounded-[3px] shrink-0 overflow-hidden" aria-hidden="true">
        <rect width="8" height="16" x="0" fill="#1d4ed8" />
        <rect width="8" height="16" x="8" fill="#ffffff" />
        <rect width="8" height="16" x="16" fill="#dc2626" />
      </svg>
    );
  }
  if (code === "ca") {
    return (
      <svg viewBox="0 0 24 16" className="w-6 h-4 rounded-[3px] shrink-0 overflow-hidden" aria-hidden="true">
        <rect width="24" height="16" fill="#ffffff" />
        <rect width="5.5" height="16" x="0" fill="#dc2626" />
        <rect width="5.5" height="16" x="18.5" fill="#dc2626" />
        <path d="M12 3.2 L13.4 6.2 L16 5.6 L14.5 8.5 L16.2 9.8 L12.6 10.2 L12.6 12.8 H11.4 V10.2 L7.8 9.8 L9.5 8.5 L8 5.6 L10.6 6.2 Z" fill="#dc2626" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 16" className="w-6 h-4 rounded-[3px] shrink-0 overflow-hidden" aria-hidden="true">
      <rect width="24" height="16" fill="#1d4ed8" />
      <polygon
        points="12,3.4 13,6.2 16,6.2 13.6,7.9 14.5,10.7 12,9 9.5,10.7 10.4,7.9 8,6.2 11,6.2"
        fill="#facc15"
      />
    </svg>
  );
};

interface SlideProps {
  isActive: boolean;
  onNext?: () => void;
}

const BUYER_LOGOS: {
  id: number;
  name: string;
  country: string;
  flags: FlagCode[];
  src: string;
}[] = [
  { id: 1, name: "DKNY", country: "United States", flags: ["us"], src: "/logos/buyers/dkny.png" },
  { id: 2, name: "True Religion", country: "United States", flags: ["us"], src: "/logos/buyers/true-religion.png" },
  { id: 3, name: "Kenneth Cole", country: "United States", flags: ["us"], src: "/logos/buyers/kenneth-cole.png" },
  { id: 4, name: "BCBG", country: "USA & France", flags: ["us", "fr"], src: "/logos/buyers/bcbg.png" },
  { id: 5, name: "Umbro", country: "United Kingdom", flags: ["uk"], src: "/logos/buyers/umbro.png" },
  { id: 6, name: "Bench", country: "United Kingdom", flags: ["uk"], src: "/logos/buyers/bench.png" },
  { id: 7, name: "Airwalk", country: "United States", flags: ["us"], src: "/logos/buyers/airwalk.png" },
  { id: 8, name: "Buffalo", country: "Canada & USA", flags: ["ca", "us"], src: "/logos/buyers/buffalo.png" },
  { id: 9, name: "Body Glove", country: "United States", flags: ["us"], src: "/logos/buyers/body-glove.png" },
  { id: 10, name: "Brave Soul", country: "United Kingdom", flags: ["uk"], src: "/logos/buyers/brave-soul.png" },
  { id: 11, name: "Joe's Jeans", country: "United States", flags: ["us"], src: "/logos/buyers/joes.png" },
  { id: 12, name: "Weatherproof", country: "United States", flags: ["us"], src: "/logos/buyers/weatherproof.png" },
  { id: 13, name: "Soulstar", country: "United Kingdom", flags: ["uk"], src: "/logos/buyers/soulstar.png" },
  { id: 14, name: "Stok Omani", country: "France", flags: ["fr"], src: "/logos/buyers/stok-omani.png" },
  { id: 15, name: "Torkard", country: "United Kingdom", flags: ["uk"], src: "/logos/buyers/torkard.png" },
  { id: 16, name: "Steve Jeans", country: "USA & Europe", flags: ["us", "eu"], src: "/logos/buyers/stevejeans.png" },
];

const BUYER_ROWS = [
  BUYER_LOGOS.slice(0, 8),
  BUYER_LOGOS.slice(8, 16),
];

export const BuyersSlide: React.FC<SlideProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileGridRef = useRef<HTMLDivElement>(null);
  const rowViewportRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rowTrackRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const [activeBuyerId, setActiveBuyerId] = useState<number | null>(null);
  const [autoFlippedId, setAutoFlippedId] = useState<number | null>(null);
  const lastManualTapRef = useRef<number>(0);
  const lastAutoIdRef = useRef<number | null>(null);

  useMobileReveal(containerRef);
  const { stepPinnedScroll } = usePinnedDualRowScroll(
    containerRef,
    rowViewportRefs,
    rowTrackRefs,
    progressFillRef,
    { distanceMultiplier: 1.9, minDistance: 960, stepFraction: 0.34 }
  );

  // Calm mobile-only random 3D brand card auto-flip while section is in view
  useEffect(() => {
    const gridEl = mobileGridRef.current;
    if (!gridEl || typeof window === "undefined") return;

    const isMobileViewport = () => window.innerWidth < 768;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let isInView = false;
    let cycleTimer: number | null = null;
    let flipBackTimer: number | null = null;

    const clearTimers = () => {
      if (cycleTimer !== null) window.clearInterval(cycleTimer);
      if (flipBackTimer !== null) window.clearTimeout(flipBackTimer);
      cycleTimer = null;
      flipBackTimer = null;
    };

    const triggerRandomFlip = () => {
      if (!isInView || !isMobileViewport()) return;
      if (Date.now() - lastManualTapRef.current < 4800) return;

      const candidates = BUYER_LOGOS.filter((b) => b.id !== lastAutoIdRef.current);
      const picked = candidates[Math.floor(Math.random() * candidates.length)];
      if (!picked) return;

      lastAutoIdRef.current = picked.id;
      setAutoFlippedId(picked.id);

      if (flipBackTimer !== null) window.clearTimeout(flipBackTimer);
      flipBackTimer = window.setTimeout(() => {
        setAutoFlippedId((prev) => (prev === picked.id ? null : prev));
      }, 1750);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isInView = entries.some((e) => e.isIntersecting);
        if (isInView && isMobileViewport()) {
          if (cycleTimer === null) {
            triggerRandomFlip();
            cycleTimer = window.setInterval(triggerRandomFlip, 2600);
          }
        } else {
          clearTimers();
          setAutoFlippedId(null);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(gridEl);

    return () => {
      observer.disconnect();
      clearTimers();
    };
  }, []);

  return (
    <AspectWrapper>
      <div
        ref={containerRef}
        className="relative w-full px-4 py-10 md:px-0 md:py-20 xl:py-24 flex flex-col gap-6 md:gap-10 xl:gap-12"
      >
        {/* Header */}
        <div
          data-reveal
          className="flex flex-col items-center text-center gap-1 md:gap-1.5 md:px-12 lg:px-16 xl:px-24"
        >
          <h2
            data-desktop-split="words"
            className="title-text text-2xl sm:text-3xl type-h2 font-bold tracking-tight"
          >
            Buyers we handled
          </h2>
          <span
            data-desktop-split="words"
            className="text-xs md:text-base type-meta ink-muted tabular-nums"
          >
            16 global retail brands
          </span>
        </div>

        {/* Mobile Buyer Marks Grid (2 Balanced Columns, Tight Gap, Larger Logos, Auto 3D Flag Flip) */}
        <div ref={mobileGridRef} className="grid md:hidden grid-cols-2 gap-2">
          {BUYER_LOGOS.map((buyer) => {
            const isFlipped = activeBuyerId === buyer.id || autoFlippedId === buyer.id;
            return (
              <button
                key={buyer.id}
                type="button"
                data-reveal
                onClick={() => {
                  lastManualTapRef.current = Date.now();
                  setAutoFlippedId(null);
                  setActiveBuyerId(activeBuyerId === buyer.id ? null : buyer.id);
                }}
                style={{ perspective: "900px" }}
                className="relative aspect-[2.1/1] w-full cursor-pointer border-0 bg-transparent p-0 select-none active:scale-[0.98] transition-transform duration-150"
              >
                <div
                  className="relative w-full h-full rounded-xl"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                    transition: "transform 680ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {/* Front Face: Larger Full-Width Crisp Brand Mark */}
                  <div
                    className="absolute inset-0 bg-white rounded-xl p-1.5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex items-center justify-center overflow-hidden"
                    style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                  >
                    <div className="relative w-full h-full flex items-center justify-center">
                      <Image
                        src={buyer.src}
                        alt={buyer.name}
                        fill
                        unoptimized
                        sizes="46vw"
                        className="object-contain object-center p-1"
                      />
                    </div>
                  </div>

                  {/* Back Face: Country Flag SVG + Market Origin */}
                  <div
                    className="buyer-tap-overlay absolute inset-0 rounded-xl backdrop-blur-md flex flex-col items-center justify-center gap-1 p-2.5 text-center overflow-hidden"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <div className="flex items-center justify-center gap-1.5">
                      {buyer.flags.map((flagCode) => (
                        <FlagBadge key={flagCode} code={flagCode} />
                      ))}
                    </div>
                    <span className="ink-primary text-xs font-semibold leading-tight truncate max-w-full">
                      {buyer.name}
                    </span>
                    <span className="accent-text text-[11px] font-medium leading-none truncate max-w-full">
                      {buyer.country}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Desktop 2-Row Scroll-Pinned Horizontal Showcase */}
        <div className="hidden md:flex flex-col gap-5 w-full">
          <div className="flex flex-col gap-4 w-full">
            {BUYER_ROWS.map((rowItems, rowIdx) => (
              <div
                key={rowIdx}
                ref={(el) => {
                  rowViewportRefs.current[rowIdx] = el;
                }}
                className="w-full overflow-hidden py-2"
              >
                <div
                  ref={(el) => {
                    rowTrackRefs.current[rowIdx] = el;
                  }}
                  className="flex w-full will-change-transform"
                >
                  {rowItems.map((buyer) => {
                    const isSelected = activeBuyerId === buyer.id;
                    return (
                      <div
                        key={buyer.id}
                        className="shrink-0 w-1/4 lg:w-1/5 px-2.5 lg:px-3 select-none"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setActiveBuyerId(isSelected ? null : buyer.id)
                          }
                          className="group relative bg-white rounded-3xl p-5 lg:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex items-center justify-center aspect-[2.2/1] w-full overflow-hidden cursor-pointer border-0 transition-transform duration-200 hover:-translate-y-0.5"
                        >
                          <div
                            className={`relative w-full h-full flex items-center justify-center transition-all duration-200 ${
                              isSelected
                                ? "opacity-10 scale-95"
                                : "opacity-100 group-hover:opacity-10 group-hover:scale-95"
                            }`}
                          >
                            <Image
                              src={buyer.src}
                              alt={buyer.name}
                              fill
                              unoptimized
                              sizes="22vw"
                              className="object-contain object-center p-1 pointer-events-none select-none"
                            />
                          </div>

                          <div
                            className={`buyer-tap-overlay absolute inset-0 backdrop-blur-sm transition-all duration-200 flex flex-col items-center justify-center p-4 text-center rounded-3xl ${
                              isSelected
                                ? "opacity-100 scale-100 pointer-events-auto"
                                : "opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto"
                            }`}
                          >
                            <span className="ink-primary type-body font-medium leading-tight truncate max-w-full">
                              {buyer.name}
                            </span>
                            <span className="accent-text type-meta mt-1 truncate max-w-full">
                              {buyer.country}
                            </span>
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-6 md:px-12 lg:px-16 xl:px-24">
            <div className="flex items-center gap-4">
              <div className="tonal-well h-1.5 w-44 lg:w-56 shrink-0 rounded-full overflow-hidden">
                <div
                  ref={progressFillRef}
                  className="accent-bg h-full w-full origin-left"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
              <span className="type-meta ink-muted whitespace-nowrap">
                Scroll to glide through all 16 partners
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => stepPinnedScroll(-1)}
                aria-label="Scroll buyers backward"
                className="tonal-well w-11 h-11 rounded-full flex items-center justify-center ink-primary active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => stepPinnedScroll(1)}
                aria-label="Scroll buyers forward"
                className="tonal-well w-11 h-11 rounded-full flex items-center justify-center ink-primary active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Quiet Export Summary Line (100% Untouched) */}
        <p
          data-reveal
          className="block md:hidden text-xs ink-secondary leading-relaxed text-center max-w-4xl"
        >
          <span className="ink-primary font-semibold">30+ years of export manufacturing:</span>{" "}
          Supplying retail houses across North America and Europe with fabric sourcing, BSCI &amp; OEKO-TEX® compliance, and scheduled container shipments.
        </p>

        {/* Desktop Structured Export Capability Strip */}
        <div className="hidden md:block w-full md:px-12 lg:px-16 xl:px-24">
          <div className="tonal-card rounded-3xl p-7 lg:p-8 grid grid-cols-12 gap-6 items-center">
            <div className="col-span-4 flex flex-col gap-1.5">
              <div className="accent-text type-meta">Export legacy</div>
              <div className="ink-primary type-card-title">
                30+ years of export manufacturing
              </div>
            </div>

            <div className="col-span-8 grid grid-cols-3 gap-4">
              <div className="tonal-well p-4 lg:p-5 rounded-2xl">
                <div className="ink-primary type-body font-medium">
                  North America &amp; Europe
                </div>
                <div className="ink-muted type-meta mt-1">
                  Global retail distribution
                </div>
              </div>

              <div className="tonal-well p-4 lg:p-5 rounded-2xl">
                <div className="ink-primary type-body font-medium">
                  Fabric &amp; compliance
                </div>
                <div className="ink-muted type-meta mt-1">
                  Sourcing, BSCI &amp; OEKO-TEX®
                </div>
              </div>

              <div className="tonal-well p-4 lg:p-5 rounded-2xl">
                <div className="ink-primary type-body font-medium">
                  Container logistics
                </div>
                <div className="ink-muted type-meta mt-1">
                  Scheduled on-time shipments
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AspectWrapper>
  );
};
