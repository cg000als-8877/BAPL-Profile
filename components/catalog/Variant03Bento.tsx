"use client";

import React, { useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS_BY_CATEGORY,
  type ProductCategoryId,
  type ProductItem,
} from "@/lib/productCatalog";
import { StudioImage, useViewportIsMobile } from "./CatalogShared";

interface VariantProps {
  onInspect: (item: ProductItem, scopeItems: ProductItem[]) => void;
}

type SpecificCatId = Exclude<ProductCategoryId, "all">;

const BENTO_SPANS: Record<SpecificCatId, string> = {
  tops: "col-span-5 row-span-2",
  dresses: "col-span-3 row-span-2",
  shorts: "col-span-4 row-span-1",
  joggers: "col-span-4 row-span-1",
  bottoms: "col-span-4 row-span-1",
  kids: "col-span-4 row-span-1",
  sleepwear: "col-span-2 row-span-1",
  underwear: "col-span-2 row-span-1",
};

export const Variant03Bento: React.FC<VariantProps> = ({ onInspect }) => {
  const isMobile = useViewportIsMobile();
  const [openCat, setOpenCat] = useState<SpecificCatId>("tops");
  const drawerRef = useRef<HTMLDivElement>(null);

  const openItems = useMemo(() => PRODUCTS_BY_CATEGORY[openCat], [openCat]);
  const openMeta = useMemo(
    () => PRODUCT_CATEGORIES.find((c) => c.id === openCat)!,
    [openCat]
  );

  if (isMobile === null) return null;

  /* ──────────────────────────────────────────────────────────
     MOBILE: Expanding Fanned-Preview Editorial Accordions
     ────────────────────────────────────────────────────────── */
  if (isMobile) {
    return (
      <div className="flex flex-col gap-3 w-full">
        {PRODUCT_CATEGORIES.map((cat, idx) => {
          const items = PRODUCTS_BY_CATEGORY[cat.id];
          const isExpanded = openCat === cat.id;
          const fan = items.slice(0, 3);

          return (
            <div
              key={cat.id}
              className="tonal-card rounded-3xl overflow-hidden transition-all"
            >
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => setOpenCat(cat.id)}
                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer border-0 bg-transparent"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`text-lg font-bold tabular-nums tracking-tight shrink-0 ${
                      isExpanded ? "accent-text" : "ink-muted"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <div className="title-text text-base font-semibold leading-tight truncate">
                      {cat.label}
                    </div>
                    <div className="ink-muted text-[11px] font-medium tabular-nums">
                      {items.length} studio styles
                    </div>
                  </div>
                </div>

                {/* Overlapping 3-Piece Fan Preview */}
                <div className="flex items-center gap-2 shrink-0">
                  {!isExpanded && (
                    <div className="relative flex items-center h-12 w-24">
                      {fan.map((it, fIdx) => (
                        <div
                          key={it.id}
                          style={{
                            right: `${(2 - fIdx) * 18}px`,
                            transform: `rotate(${(fIdx - 1) * 8}deg)`,
                            zIndex: fIdx + 1,
                          }}
                          className="absolute w-11 h-12 rounded-lg bg-white shadow-sm flex items-center justify-center p-1"
                        >
                          <StudioImage
                            item={it}
                            className="max-w-full max-h-full w-auto h-auto object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                  <ChevronDown
                    className={`w-4 h-4 ink-secondary transition-transform duration-300 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.8}
                  />
                </div>
              </button>

              {isExpanded && (
                <div className="pb-4 pt-1 flex flex-col gap-3">
                  <div className="px-4 ink-secondary text-xs">
                    {cat.description}
                  </div>
                  <div className="flex gap-3 overflow-x-auto px-4 pb-1 snap-x snap-proximity">
                    {items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onInspect(item, items)}
                        style={{ scrollSnapAlign: "start" }}
                        className="flex-none w-[46vw] max-w-[195px] flex flex-col gap-1.5 text-left cursor-pointer border-0 bg-transparent p-0"
                      >
                        <div
                          className={`catalog-studio-card relative w-full ${cat.cardAspectClass} rounded-2xl overflow-hidden flex items-center justify-center p-3`}
                        >
                          <StudioImage
                            item={item}
                            className="max-w-full max-h-full w-auto h-auto object-contain"
                          />
                        </div>
                        <span className="ink-primary text-[11px] font-medium truncate px-0.5">
                          {item.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  /* ──────────────────────────────────────────────────────────
     DESKTOP: Asymmetric 12-Col Category Bento Mosaic + Spotlight Drawer
     ────────────────────────────────────────────────────────── */
  const handleSelectBento = (id: SpecificCatId) => {
    setOpenCat(id);
    requestAnimationFrame(() => {
      drawerRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  };

  return (
    <div className="flex flex-col gap-10 w-full">
      {/* Asymmetric 12-Column Collage Bento Grid */}
      <div className="grid grid-cols-12 auto-rows-[210px] lg:auto-rows-[230px] gap-4 w-full">
        {PRODUCT_CATEGORIES.map((cat, idx) => {
          const items = PRODUCTS_BY_CATEGORY[cat.id];
          const isSelected = openCat === cat.id;
          const isCompact = cat.id === "sleepwear" || cat.id === "underwear";
          const mosaic = items.slice(0, isCompact ? 1 : 3);

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleSelectBento(cat.id)}
              className={`${BENTO_SPANS[cat.id]} group relative rounded-3xl overflow-hidden cursor-pointer border-0 p-4 lg:p-5 flex flex-col justify-between text-left transition-all duration-300 ${
                isSelected
                  ? "accent-bg shadow-2xl scale-[1.01]"
                  : "tonal-card hover:-translate-y-0.5"
              }`}
            >
              {/* Mini Studio Collage */}
              <div
                className={`relative flex-1 min-h-0 grid gap-2 w-full mb-3 ${
                  mosaic.length === 1
                    ? "grid-cols-1"
                    : mosaic.length === 3 && cat.id === "tops"
                    ? "grid-cols-2 grid-rows-2"
                    : "grid-cols-3"
                }`}
              >
                {mosaic.map((it, mIdx) => (
                  <div
                    key={it.id}
                    className={`rounded-2xl bg-white flex items-center justify-center p-2.5 lg:p-3 overflow-hidden ${
                      cat.id === "tops" && mIdx === 0 ? "row-span-2" : ""
                    }`}
                  >
                    <StudioImage
                      item={it}
                      className="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-[1.06] transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>

              {/* Panel Caption */}
              <div className="flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <div
                    className={`text-[10px] font-semibold uppercase tracking-[0.12em] tabular-nums ${
                      isSelected ? "opacity-75" : "ink-muted"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")} / {items.length} styles
                  </div>
                  <div
                    className={`text-base lg:text-lg font-semibold tracking-tight truncate ${
                      isSelected ? "" : "title-text"
                    }`}
                  >
                    {cat.label}
                  </div>
                </div>

                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isSelected ? "bg-white/20" : "tonal-well ink-primary"
                  }`}
                >
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.8} />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Expanding Full-Width Spotlight Drawer */}
      <div
        ref={drawerRef}
        className="tonal-card rounded-3xl p-6 lg:p-8 flex flex-col gap-6"
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="eyebrow-text text-[11px] font-semibold uppercase tracking-[0.14em]">
              Open collection
            </div>
            <h3 className="title-text text-2xl lg:text-3xl font-semibold tracking-tight mt-0.5">
              {openMeta.label}
            </h3>
            <p className="ink-secondary text-sm mt-1">{openMeta.description}</p>
          </div>
          <span className="accent-tint px-3.5 py-1.5 rounded-full text-xs font-semibold tabular-nums">
            {openItems.length} pieces
          </span>
        </div>

        <div className="grid grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
          {openItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onInspect(item, openItems)}
              className="group flex flex-col gap-2 text-left cursor-pointer border-0 bg-transparent p-0"
            >
              <div
                className={`catalog-studio-card relative w-full ${openMeta.cardAspectClass} rounded-2xl overflow-hidden flex items-center justify-center p-4 group-hover:-translate-y-1 transition-transform duration-300`}
              >
                <StudioImage
                  item={item}
                  className="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-[1.04] transition-transform duration-500"
                />
              </div>
              <div className="flex items-baseline justify-between gap-2 px-0.5">
                <span className="ink-primary text-xs font-medium truncate">
                  {item.title}
                </span>
                <span className="ink-muted text-[10px] tabular-nums shrink-0">
                  {String(item.indexInCategory).padStart(2, "0")}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
