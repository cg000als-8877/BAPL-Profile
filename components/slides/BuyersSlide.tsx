"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { AspectWrapper } from "../AspectWrapper";
import { useMobileReveal } from "@/hooks/useMobileReveal";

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

const BUYER_ROWS = [BUYER_LOGOS.slice(0, 8), BUYER_LOGOS.slice(8, 16)];

export const BuyersSlide: React.FC<SlideProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileMarqueeRef = useRef<HTMLDivElement>(null);
  const desktopWallRef = useRef<HTMLDivElement>(null);
  const spotlightBodyRef = useRef<HTMLDivElement>(null);

  const [activeMobileId, setActiveMobileId] = useState<number | null>(null);
  const [spotlightBuyerId, setSpotlightBuyerId] = useState<number>(1);
  const [isMobileMarqueePaused, setIsMobileMarqueePaused] = useState(true);

  useMobileReveal(containerRef);

  // Pause mobile buyer marquee tracks when offscreen to free mobile GPU
  useEffect(() => {
    const el = mobileMarqueeRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsMobileMarqueePaused(false);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setIsMobileMarqueePaused(!entries.some((e) => e.isIntersecting));
      },
      { rootMargin: "250px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Desktop GSAP staggered brand wall entrance
  useEffect(() => {
    const wall = desktopWallRef.current;
    if (!wall || typeof window === "undefined") return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const items = Array.from(
          wall.querySelectorAll<HTMLElement>("[data-buyer-tile]")
        );
        if (items.length === 0) return;

        let tween: gsap.core.Tween | null = null;

        const observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              tween?.kill();
              tween = gsap.fromTo(
                items,
                { autoAlpha: 0, y: 16, scale: 0.96 },
                {
                  autoAlpha: 1,
                  y: 0,
                  scale: 1,
                  duration: 0.75,
                  stagger: 0.025,
                  ease: "expo.out",
                  clearProps: "transform",
                  overwrite: "auto",
                }
              );
              observer.disconnect();
            }
          },
          { threshold: 0.15 }
        );

        observer.observe(wall);

        return () => {
          observer.disconnect();
          tween?.kill();
        };
      }
    );

    return () => mm.revert();
  }, []);

  // Desktop GSAP gentle refresh when switching Spotlight brand
  useEffect(() => {
    const el = spotlightBodyRef.current;
    if (!el || typeof window === "undefined") return;

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const tween = gsap.fromTo(
          el,
          { autoAlpha: 0.4, scale: 0.98 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.45,
            ease: "expo.out",
            overwrite: "auto",
          }
        );
        return () => {
          tween.kill();
        };
      }
    );

    return () => mm.revert();
  }, [spotlightBuyerId]);

  const spotlightBuyer =
    BUYER_LOGOS.find((b) => b.id === spotlightBuyerId) ?? BUYER_LOGOS[0];

  const renderMobileMarqueeTile = (
    buyer: (typeof BUYER_LOGOS)[number],
    key: string
  ) => {
    const isSelected = activeMobileId === buyer.id;
    return (
      <div
        key={key}
        className="w-[175px] sm:w-[205px] px-1.5 shrink-0"
      >
        <div className="relative w-full aspect-[2.15/1] bg-white rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.05)] overflow-hidden">
          <button
            type="button"
            onClick={() => setActiveMobileId(isSelected ? null : buyer.id)}
            className="absolute inset-0 w-full h-full cursor-pointer border-0 bg-transparent p-0"
          >
            <div
              className={`absolute inset-3.5 transition-all duration-200 ${
                isSelected ? "opacity-10 scale-95" : "opacity-100"
              }`}
            >
              <Image
                src={buyer.src}
                alt={buyer.name}
                fill
                unoptimized
                loading="eager"
                decoding="async"
                sizes="45vw"
                className="object-contain object-center pointer-events-none select-none"
              />
            </div>

            <div
              className={`buyer-tap-overlay absolute inset-0 transition-[opacity,transform] duration-200 flex flex-col items-center justify-center p-2.5 text-center rounded-2xl ${
                isSelected
                  ? "opacity-100 scale-100 pointer-events-auto"
                  : "opacity-0 scale-95 pointer-events-none"
              }`}
            >
              <div className="flex items-center justify-center gap-1.5 mb-1">
                {buyer.flags.map((flagCode) => (
                  <FlagBadge key={flagCode} code={flagCode} />
                ))}
              </div>
              <span className="ink-primary text-xs font-medium leading-tight truncate max-w-full">
                {buyer.name}
              </span>
              <span className="accent-text text-[11px] mt-0.5 truncate max-w-full">
                {buyer.country}
              </span>
            </div>
          </button>
        </div>
      </div>
    );
  };

  return (
    <AspectWrapper>
      <div
        ref={containerRef}
        className="relative w-full px-4 pt-16 pb-10 md:px-0 md:pt-12 md:pb-20 flex flex-col gap-6 md:gap-10"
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

        {/* Mobile View (< 768px): Dual-Row Full-Bleed Marquee + Vanilla Centered Export Summary */}
        <div className="flex md:hidden flex-col gap-6 w-full">
          <div
            ref={mobileMarqueeRef}
            data-reveal
            data-marquee-paused={isMobileMarqueePaused ? "true" : "false"}
            className="marquee-viewport -mx-4 flex flex-col gap-3 overflow-hidden py-1 select-none"
          >
            <div className="flex w-max marquee-track-left will-change-transform">
              {[...BUYER_ROWS[0], ...BUYER_ROWS[0]].map((buyer, idx) =>
                renderMobileMarqueeTile(buyer, `m1-${buyer.id}-${idx}`)
              )}
            </div>

            <div className="flex w-max marquee-track-right will-change-transform">
              {[...BUYER_ROWS[1], ...BUYER_ROWS[1]].map((buyer, idx) =>
                renderMobileMarqueeTile(buyer, `m2-${buyer.id}-${idx}`)
              )}
            </div>
          </div>

          <div
            data-reveal
            className="flex flex-col items-center text-center gap-1.5 max-w-sm mx-auto"
          >
            <h3 className="ink-primary text-sm font-semibold tracking-tight">
              30+ years of export manufacturing
            </h3>
            <p className="text-xs ink-secondary leading-relaxed">
              Supplying retail houses across North America and Europe with fabric sourcing, BSCI &amp; OEKO-TEX® compliance, and scheduled container shipments.
            </p>
          </div>
        </div>

        {/* PC View (>= 768px): Original 4x4 Monochrome-to-Color Brand Wall + Live Origin Spotlight Panel */}
        <div
          ref={desktopWallRef}
          className="hidden md:grid md:grid-cols-12 gap-4 lg:gap-7 xl:gap-8 items-stretch w-full md:px-8 lg:px-16 xl:px-24"
        >
          {/* Left 4x4 Brand Grid (Preserves 4x4 layout across Tablet, Small Laptop & Desktop) */}
          <div className="md:col-span-8 grid grid-cols-4 gap-2 lg:gap-3.5">
            {BUYER_LOGOS.map((buyer) => {
              const selected = spotlightBuyerId === buyer.id;
              return (
                <button
                  key={buyer.id}
                  type="button"
                  data-buyer-tile
                  onMouseEnter={() => setSpotlightBuyerId(buyer.id)}
                  onClick={() => setSpotlightBuyerId(buyer.id)}
                  className={`relative block w-full bg-white rounded-xl lg:rounded-2xl aspect-[2.1/1] cursor-pointer border-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    selected
                      ? "-translate-y-1.5 lg:-translate-y-2 scale-[1.03] shadow-[0_14px_28px_-8px_rgba(15,23,42,0.18)] z-10"
                      : "opacity-75 grayscale hover:grayscale-0 hover:opacity-100 hover:-translate-y-1.5 lg:hover:-translate-y-2 hover:shadow-[0_12px_24px_-8px_rgba(15,23,42,0.14)]"
                  }`}
                >
                  <div className="absolute inset-2 lg:inset-3.5 xl:inset-4">
                    <Image
                      src={buyer.src}
                      alt={buyer.name}
                      fill
                      unoptimized
                      loading="eager"
                      decoding="async"
                      sizes="18vw"
                      className="object-contain object-center p-1 pointer-events-none select-none"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Live Spotlight + Export Legacy Panel */}
          <div className="md:col-span-4 tonal-card p-4 lg:p-6 xl:p-8 rounded-2xl lg:rounded-3xl flex flex-col justify-between gap-4 lg:gap-6">
            <div ref={spotlightBodyRef} key={spotlightBuyer.id} className="flex flex-col gap-3 lg:gap-4">
              <div className="flex items-center justify-between gap-2">
                <span className="accent-text type-meta font-semibold">
                  Selected retail partner
                </span>
                <div className="flex items-center gap-1.5">
                  {spotlightBuyer.flags.map((f) => (
                    <FlagBadge key={f} code={f} />
                  ))}
                </div>
              </div>

              <div className="relative block w-full bg-white rounded-xl lg:rounded-2xl aspect-[2.4/1] shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                <div className="absolute inset-2.5 lg:inset-4">
                  <Image
                    src={spotlightBuyer.src}
                    alt={spotlightBuyer.name}
                    fill
                    unoptimized
                    sizes="28vw"
                    className="object-contain object-center"
                  />
                </div>
              </div>

              <div>
                <h3 className="ink-primary type-h3 font-semibold">
                  {spotlightBuyer.name}
                </h3>
                <div className="accent-text type-body font-medium mt-0.5">
                  {spotlightBuyer.country}
                </div>
              </div>
            </div>

            <div className="tonal-well p-3 lg:p-4 rounded-xl lg:rounded-2xl flex flex-col gap-1 lg:gap-1.5">
              <span className="ink-primary type-body font-semibold">
                30+ years of export manufacturing
              </span>
              <span className="ink-muted type-meta leading-relaxed">
                BSCI &amp; OEKO-TEX® compliant knit, woven &amp; denim container shipments across North America &amp; Europe.
              </span>
            </div>
          </div>
        </div>
      </div>
    </AspectWrapper>
  );
};
