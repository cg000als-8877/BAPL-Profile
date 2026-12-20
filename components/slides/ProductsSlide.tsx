"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AspectWrapper } from "../AspectWrapper";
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
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [activeCatIdx, setActiveCatIdx] = useState(0);

  useMobileReveal(containerRef);

  // Smooth GSAP cross-fade on desktop Spotlight category change
  useEffect(() => {
    const panel = spotlightRef.current;
    if (!panel || typeof window === "undefined") return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const tween = gsap.fromTo(
          panel,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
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
            Our products
          </h2>
          <span
            data-desktop-split="words"
            className="text-xs md:text-base type-meta ink-muted"
          >
            Knit &amp; woven apparel
          </span>
        </div>

        {/* Mobile View: Cardless Float Specimen Pillars */}
        <div className="grid md:hidden grid-cols-2 gap-x-5 gap-y-7 w-full">
          {PRODUCT_CATEGORIES.map((category) => (
            <div
              key={category.id}
              data-reveal
              className="flex flex-col items-start gap-2.5"
            >
              <div>
                <div className="accent-text text-[11px] font-medium">
                  {category.fabric}
                </div>
                <h3 className="ink-primary text-base font-semibold mt-0.5 leading-snug">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="tonal-card px-3 py-1.5 rounded-xl text-xs ink-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* PC View: Interactive Spotlight Master-Detail Showcase */}
        <div className="hidden md:grid md:grid-cols-12 gap-10 items-start w-full">
          {/* Desktop Category Selector Rail */}
          <div className="md:col-span-5 flex flex-col gap-2">
            {PRODUCT_CATEGORIES.map((category, idx) => {
              const isActive = activeCatIdx === idx;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCatIdx(idx)}
                  className={`px-6 py-4 rounded-2xl text-left flex items-center justify-between gap-3 transition-all cursor-pointer active:scale-[0.98] ${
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
          <div
            ref={spotlightRef}
            key={activeCategory.id}
            className="md:col-span-7 tonal-card p-10 xl:p-12 rounded-3xl flex flex-col justify-between gap-8"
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

            <div className="grid grid-cols-3 gap-4">
              {activeCategory.items.map((item) => (
                <div
                  key={item}
                  className="tonal-well px-4 py-4 rounded-2xl ink-primary type-body font-medium"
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
    </AspectWrapper>
  );
};
