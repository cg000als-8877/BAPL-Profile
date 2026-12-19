"use client";

import React, { useRef } from "react";
import { AspectWrapper } from "../AspectWrapper";
import { useMobileReveal } from "@/hooks/useMobileReveal";

interface SlideProps {
  isActive: boolean;
}

const PRODUCT_CATEGORIES = [
  {
    id: "01",
    title: "Denim wear",
    items: ["Basic 5-pocket jeans", "Denim shorts", "Cargo & joggers"],
  },
  {
    id: "02",
    title: "T-shirts & polos",
    items: ["Polo shirts", "Single jersey tops", "Printed t-shirts"],
  },
  {
    id: "03",
    title: "Hoodies & sweats",
    items: ["Fleece hoodies", "Sweatshirts", "Track & jogger pants"],
  },
  {
    id: "04",
    title: "Pants & trousers",
    items: ["Chino pants", "Cargo trousers", "Casual bottoms"],
  },
  {
    id: "05",
    title: "Active & swimwear",
    items: ["Board shorts", "Performance shorts", "Athletic gear"],
  },
  {
    id: "06",
    title: "Knit & woven tops",
    items: ["Tank tops", "Fashion tops", "Woven casuals"],
  },
];

export const ProductsSlide: React.FC<SlideProps> = () => {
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
            Our products
          </h2>
          <span
            data-desktop-split="words"
            className="text-xs md:text-base type-meta ink-muted"
          >
            Knit &amp; woven apparel
          </span>
        </div>

        {/* Clean Borderless Specimen Grid (2 cols mobile, 3 cols desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6 xl:gap-8">
          {PRODUCT_CATEGORIES.map((category) => (
            <div
              key={category.id}
              data-reveal
              className="tonal-card p-4 md:p-8 xl:p-10 rounded-2xl md:rounded-3xl flex flex-col justify-start gap-3 md:gap-6 hover:-translate-y-0.5"
            >
              <h3 className="ink-primary text-sm type-card-title font-semibold leading-snug">
                {category.title}
              </h3>

              <ul className="space-y-1.5 md:space-y-3 text-xs type-body ink-secondary font-normal leading-snug">
                {category.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </AspectWrapper>
  );
};
