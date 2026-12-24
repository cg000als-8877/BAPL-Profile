"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AspectWrapper } from "../AspectWrapper";
import { TiltSurface } from "../TiltSurface";
import { useMobileReveal } from "@/hooks/useMobileReveal";
import { ArrowUpRight } from "lucide-react";

interface SlideProps {
  isActive: boolean;
}

const PRODUCT_CATEGORIES = [
  {
    id: "01",
    title: "Denim wear",
    fabric: "10–14 oz Ring-Spun & Stretch Twill",
    summary:
      "Enzyme, stone, and laser-washed denim bottoms built for USA and European retail programs.",
    items: ["Basic 5-pocket jeans", "Denim shorts", "Cargo & joggers"],
  },
  {
    id: "02",
    title: "T-shirts & polos",
    fabric: "160–240 GSM Combed Jersey & Pique",
    summary:
      "High-volume knit tops with reactive dyeing, pigment prints, and crisp flat-knit collars.",
    items: ["Polo shirts", "Single jersey tops", "Printed t-shirts"],
  },
  {
    id: "03",
    title: "Hoodies & sweats",
    fabric: "280–360 GSM Brushed & French Terry",
    summary:
      "Heavyweight seasonal fleece essentials finished with flat-lock seams and custom embroidery.",
    items: ["Fleece hoodies", "Sweatshirts", "Track & jogger pants"],
  },
  {
    id: "04",
    title: "Pants & trousers",
    fabric: "Cotton Twill, Ripstop & Peached Canvas",
    summary:
      "Tailored casual bottoms engineered with bar-tack reinforcement and multi-stage AQL finishing.",
    items: ["Chino pants", "Cargo trousers", "Casual bottoms"],
  },
  {
    id: "05",
    title: "Active & swimwear",
    fabric: "Quick-Dry Poly-Elastane & Micro-Twill",
    summary:
      "Lightweight performance and water-repellent shorts tailored for active movement.",
    items: ["Board shorts", "Performance shorts", "Athletic gear"],
  },
  {
    id: "06",
    title: "Knit & woven tops",
    fabric: "Poplin, Viscose, Rib & Slub Jersey",
    summary:
      "Versatile casual tops spanning fine rib tanks to lightweight woven seasonal blouses.",
    items: ["Tank tops", "Fashion tops", "Woven casuals"],
  },
];

export const ProductsSlide: React.FC<SlideProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const desktopShowcaseRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const mobileSpotlightRef = useRef<HTMLDivElement>(null);
  const [activeCatIdx, setActiveCatIdx] = useState(0);

  const hasTouredRef = useRef(false);
  const tourTimersRef = useRef<number[]>([]);

  const clearTourTimers = () => {
    tourTimersRef.current.forEach((id) => window.clearTimeout(id));
    tourTimersRef.current = [];
  };

  const handleSelectCategory = (idx: number) => {
    hasTouredRef.current = true;
    clearTourTimers();
    setActiveCatIdx(idx);
  };

  useMobileReveal(containerRef);

  // PC view only: auto-step through all category rows once per visit when scrolled into view
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (hasTouredRef.current) return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    const target = desktopShowcaseRef.current;
    if (!target) return;

    const startOneTimeTour = () => {
      if (hasTouredRef.current) return;
      clearTourTimers();

      // Step through rows 1..N-1 then return to 0 and stop for the rest of the visit
      const sequence = [1, 2, 3, 4, 5, 0];
      const initialDelay = 450;
      const stepInterval = 680;

      sequence.forEach((catIdx, stepIndex) => {
        const timerId = window.setTimeout(() => {
          if (hasTouredRef.current) return;
          setActiveCatIdx(catIdx);
          if (stepIndex === sequence.length - 1) {
            hasTouredRef.current = true;
          }
        }, initialDelay + stepIndex * stepInterval);
        tourTimersRef.current.push(timerId);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some(
          (entry) => entry.isIntersecting && entry.intersectionRatio >= 0.35
        );
        if (isVisible) {
          observer.disconnect();
          startOneTimeTour();
        }
      },
      { threshold: [0.35] }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
      clearTourTimers();
    };
  }, []);

  // Smooth GSAP cross-fade on category switch (Desktop & Mobile Spotlight)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const panel = spotlightRef.current;
        if (!panel) return;
        const tween = gsap.fromTo(
          panel,
          { autoAlpha: 0.15, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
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

    mm.add(
      "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      () => {
        const panel = mobileSpotlightRef.current;
        if (!panel) return;
        const tween = gsap.fromTo(
          panel,
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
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
  }, [activeCatIdx]);

  const activeCategory =
    PRODUCT_CATEGORIES[activeCatIdx] ?? PRODUCT_CATEGORIES[0];

  return (
    <AspectWrapper>
      <div
        ref={containerRef}
        className="relative w-full px-4 py-10 md:px-10 lg:px-16 xl:px-24 md:py-20 flex flex-col gap-6 md:gap-10"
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
            What we manufacture
          </h2>
          <span
            data-desktop-split="words"
            className="text-xs md:text-base type-meta ink-muted"
          >
            Knit, woven &amp; denim expertise
          </span>
        </div>

        {/* Mobile View (< 768px): Interactive Category Selector + 3D Tilt Spotlight Card */}
        <div className="flex md:hidden flex-col gap-4 w-full">
          <div data-reveal className="grid grid-cols-2 gap-2 w-full">
            {PRODUCT_CATEGORIES.map((category, idx) => {
              const isActive = activeCatIdx === idx;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCatIdx(idx)}
                  className={`px-3.5 py-2.5 rounded-xl text-left text-xs font-semibold transition-all cursor-pointer active:scale-[0.98] ${
                    isActive
                      ? "accent-bg shadow-sm"
                      : "tonal-well ink-primary hover:opacity-85"
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>

          <div data-reveal>
            <TiltSurface
              perspective={640}
              maxRotateX={12}
              maxRotateY={16}
              activeScale={1.02}
              className="tonal-card p-5 rounded-2xl"
            >
              <div
                ref={mobileSpotlightRef}
                key={activeCategory.id}
                className="relative z-10 flex flex-col gap-4"
              >
                <div>
                  <div className="accent-text text-[11px] font-semibold">
                    {activeCategory.fabric}
                  </div>
                  <h3 className="ink-primary text-lg font-semibold mt-1 leading-snug">
                    {activeCategory.title}
                  </h3>
                  <p className="ink-secondary text-xs leading-relaxed mt-1.5">
                    {activeCategory.summary}
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  {activeCategory.items.map((item) => (
                    <div
                      key={item}
                      className="tonal-well px-3.5 py-2.5 rounded-xl ink-primary text-xs font-medium"
                    >
                      {item}
                    </div>
                  ))}
                </div>

                <a
                  href="#slide-5"
                  className="accent-text inline-flex items-center gap-1.5 text-xs font-semibold pt-0.5"
                >
                  <span>Explore 80 lookbook garments</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                </a>
              </div>
            </TiltSurface>
          </div>
        </div>

        {/* PC View (>= 768px): Interactive Spotlight Master-Detail Showcase */}
        <div
          ref={desktopShowcaseRef}
          className="hidden md:grid md:grid-cols-12 gap-10 items-start w-full"
        >
          {/* Desktop Category Selector Rail */}
          <div className="md:col-span-5 flex flex-col gap-2">
            {PRODUCT_CATEGORIES.map((category, idx) => {
              const isActive = activeCatIdx === idx;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleSelectCategory(idx)}
                  className={`px-6 py-4 rounded-2xl text-left flex items-center justify-between gap-3 transition-all duration-300 cursor-pointer active:scale-[0.98] ${
                    isActive
                      ? "accent-bg shadow-md"
                      : "tonal-well ink-primary hover:opacity-85"
                  }`}
                >
                  <span className="type-card-title font-semibold whitespace-nowrap">
                    {category.title}
                  </span>
                  <span
                    className={`type-meta tabular-nums ${
                      isActive ? "opacity-85" : "ink-muted"
                    }`}
                  >
                    {category.items.length} lines
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Editorial Spotlight Stage */}
          <div className="md:col-span-7 tonal-card p-10 xl:p-12 rounded-3xl">
            <div
              ref={spotlightRef}
              className="flex flex-col justify-between gap-8"
            >
              <div>
                <div className="accent-text type-meta font-semibold">
                  {activeCategory.fabric}
                </div>
                <h3 className="ink-primary type-h3 font-semibold mt-1.5">
                  {activeCategory.title}
                </h3>
                <p className="ink-secondary type-body leading-relaxed mt-3 max-w-[50ch]">
                  {activeCategory.summary}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 lg:gap-4">
                {activeCategory.items.map((item) => (
                  <div
                    key={item}
                    className="tonal-well px-3 py-3 lg:px-4 lg:py-4 rounded-xl lg:rounded-2xl ink-primary type-body font-medium"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <a
                  href="#slide-5"
                  className="accent-text inline-flex items-center gap-1.5 type-meta font-semibold hover:opacity-80 transition-opacity"
                >
                  <span>Explore 80 lookbook garments</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.7} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AspectWrapper>
  );
};
