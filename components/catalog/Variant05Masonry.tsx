"use client";

import React, { useMemo, useRef, useState } from "react";
import { LayoutGrid, X } from "lucide-react";
import {
  PRODUCT_CATEGORIES,
  PRODUCT_ITEMS,
  PRODUCTS_BY_CATEGORY,
  type ProductCategoryId,
  type ProductItem,
} from "@/lib/productCatalog";
import { StudioImage, useViewportIsMobile } from "./CatalogShared";

interface VariantProps {
  onInspect: (item: ProductItem, scopeItems: ProductItem[]) => void;
}

export const Variant05Masonry: React.FC<VariantProps> = ({ onInspect }) => {
  const isMobile = useViewportIsMobile();
  const desktopGridRef = useRef<HTMLDivElement>(null);
  const [selectedCat, setSelectedCat] = useState<ProductCategoryId>("tops");
  const [density, setDensity] = useState<"airy" | "dense">("dense");
  const [sheetOpen, setSheetOpen] = useState(false);

  const handleDesktopSelectCat = (catId: ProductCategoryId) => {
    const el = desktopGridRef.current;
    const wasScrolledDown = el ? el.getBoundingClientRect().top < 40 : false;
    setSelectedCat(catId);

    if (wasScrolledDown && el) {
      // Wait one frame for the shorter filtered grid to commit, then pin cleanly
      // at the top of the lookbook grid so browser/Lenis never jumps into the next section.
      requestAnimationFrame(() => {
        const targetY =
          window.scrollY + el.getBoundingClientRect().top - 96;
        window.scrollTo({
          top: Math.max(0, targetY),
          behavior: "instant" as ScrollBehavior,
        });
      });
    }
  };

  const items = useMemo(() => {
    if (selectedCat === "all") return PRODUCT_ITEMS;
    return PRODUCTS_BY_CATEGORY[selectedCat];
  }, [selectedCat]);

  const activeLabel = useMemo(() => {
    if (selectedCat === "all") return "All garments";
    return PRODUCT_CATEGORIES.find((c) => c.id === selectedCat)?.label ?? "Tops";
  }, [selectedCat]);

  if (isMobile === null) return null;

  /* ──────────────────────────────────────────────────────────
     MOBILE: Alternating 1 → 2 → 1 Editorial Feed + Visual Bottom Sheet Picker
     ────────────────────────────────────────────────────────── */
  if (isMobile) {
    // Group into alternating blocks: [1 hero], [2 pair], [1 hero], [2 pair]...
    const blocks: ProductItem[][] = [];
    let cursor = 0;
    let takeOne = true;
    while (cursor < items.length) {
      const size = takeOne ? 1 : 2;
      blocks.push(items.slice(cursor, cursor + size));
      cursor += size;
      takeOne = !takeOne;
    }

    return (
      <div className="flex flex-col gap-5 w-full">
        {/* Clean Single Control Bar */}
        <div className="tonal-card rounded-2xl px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="title-text text-base font-semibold leading-tight truncate">
              {activeLabel}
            </div>
            <div className="ink-muted text-[11px] font-medium tabular-nums">
              {items.length} studio pieces
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="accent-bg inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border-0 shrink-0 active:scale-95 transition-transform cursor-pointer"
          >
            <LayoutGrid className="w-3.5 h-3.5" strokeWidth={1.8} />
            <span>Browse types</span>
          </button>
        </div>

        {/* 1 → 2 → 1 Editorial Rhythm Feed */}
        <div className="flex flex-col gap-4">
          {blocks.map((block, bIdx) => {
            if (block.length === 1) {
              const item = block[0];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onInspect(item, items)}
                  className="flex flex-col gap-2 text-left cursor-pointer border-0 bg-transparent p-0 active:scale-[0.99] transition-transform"
                >
                  <div className="catalog-studio-card relative w-full rounded-3xl overflow-hidden flex items-center justify-center p-6">
                    <StudioImage
                      item={item}
                      priority={bIdx === 0}
                      className="w-full h-auto max-h-[380px] object-contain"
                    />
                    <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-[#f5f4f0] text-[#121417] text-[10px] font-semibold uppercase tracking-[0.08em]">
                      {item.categoryLabel}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 px-1">
                    <span className="ink-primary text-sm font-semibold truncate">
                      {item.title}
                    </span>
                    <span className="ink-muted text-[11px] font-medium tabular-nums shrink-0">
                      {String(item.indexInCategory).padStart(2, "0")}
                    </span>
                  </div>
                </button>
              );
            }

            return (
              <div key={`pair-${bIdx}`} className="grid grid-cols-2 gap-3 items-start">
                {block.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onInspect(item, items)}
                    className={`flex flex-col gap-1.5 text-left cursor-pointer border-0 bg-transparent p-0 active:scale-[0.985] transition-transform ${
                      idx === 1 ? "mt-5" : ""
                    }`}
                  >
                    <div className="catalog-studio-card w-full aspect-[4/5] rounded-2xl overflow-hidden flex items-center justify-center p-3.5">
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
            );
          })}
        </div>

        {/* Visual Category Bottom Sheet */}
        {sheetOpen && (
          <div
            onClick={() => setSheetOpen(false)}
            className="fixed inset-0 z-[9985] bg-black/45 backdrop-blur-sm flex items-end justify-center p-3"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="tonal-card w-full max-w-md rounded-3xl p-5 flex flex-col gap-4 max-h-[82dvh] overflow-y-auto mobile-scale-in"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="eyebrow-text text-[10px] font-semibold uppercase tracking-[0.14em]">
                    Select category
                  </div>
                  <div className="title-text text-lg font-semibold">
                    8 Garment Types
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label="Close category picker"
                  className="tonal-well w-9 h-9 rounded-full flex items-center justify-center ink-primary border-0 cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.7} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCat("all");
                    setSheetOpen(false);
                  }}
                  className={`col-span-2 rounded-2xl px-4 py-3 flex items-center justify-between cursor-pointer border-0 ${
                    selectedCat === "all" ? "accent-bg" : "tonal-well ink-primary"
                  }`}
                >
                  <span className="text-sm font-semibold">All categories</span>
                  <span className="text-xs opacity-75 tabular-nums">
                    {PRODUCT_ITEMS.length}
                  </span>
                </button>

                {PRODUCT_CATEGORIES.map((cat) => {
                  const cover = PRODUCTS_BY_CATEGORY[cat.id][0];
                  const active = selectedCat === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCat(cat.id);
                        setSheetOpen(false);
                      }}
                      className={`rounded-2xl p-2.5 flex items-center gap-2.5 text-left cursor-pointer border-0 ${
                        active ? "accent-bg shadow-md" : "tonal-well ink-primary"
                      }`}
                    >
                      <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center p-1 shrink-0">
                        <StudioImage
                          item={cover}
                          className="max-w-full max-h-full w-auto h-auto object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold truncate">
                          {cat.label}
                        </div>
                        <div className="text-[10px] opacity-70 tabular-nums">
                          {PRODUCTS_BY_CATEGORY[cat.id].length} styles
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ──────────────────────────────────────────────────────────
     DESKTOP: Sticky Minimalist Sidebar + True Intrinsic-Ratio Masonry Wall
     ────────────────────────────────────────────────────────── */
  const colsClass =
    density === "airy"
      ? "columns-2 lg:columns-3 gap-5 lg:gap-6"
      : "columns-3 lg:columns-4 gap-4";

  return (
    <div
      ref={desktopGridRef}
      style={{ overflowAnchor: "none" }}
      className="grid grid-cols-12 gap-8 lg:gap-10 items-start w-full scroll-mt-24"
    >
      {/* Left Sticky Category Rail — pinned until the Lookbook section ends */}
      <aside className="col-span-3 xl:col-span-2 sticky top-24 self-start z-20 flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => handleDesktopSelectCat("all")}
            className={`w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between text-xs font-semibold cursor-pointer border-0 transition-all ${
              selectedCat === "all"
                ? "accent-bg shadow-md"
                : "bg-transparent ink-secondary hover:opacity-80"
            }`}
          >
            <span>All archive</span>
            <span className="tabular-nums opacity-75">{PRODUCT_ITEMS.length}</span>
          </button>

          {PRODUCT_CATEGORIES.map((cat) => {
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleDesktopSelectCat(cat.id)}
                className={`w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between text-xs font-medium cursor-pointer border-0 transition-all ${
                  active
                    ? "accent-bg shadow-md"
                    : "bg-transparent ink-secondary hover:opacity-80"
                }`}
              >
                <span>{cat.label}</span>
                <span className="tabular-nums opacity-70">
                  {PRODUCTS_BY_CATEGORY[cat.id].length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Density Toggle */}
        <div className="tonal-well rounded-full p-1 flex items-center gap-1">
          {(["airy", "dense"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setDensity(mode)}
              className={`flex-1 py-1.5 rounded-full text-[11px] font-semibold capitalize cursor-pointer border-0 transition-all ${
                density === mode ? "tonal-card ink-primary shadow-sm" : "bg-transparent ink-muted"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </aside>

      {/* Right True Natural-Aspect Masonry Wall */}
      <div className={`col-span-9 xl:col-span-10 ${colsClass}`}>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-label={`Inspect ${item.title}`}
            onClick={() => onInspect(item, items)}
            className={`group break-inside-avoid w-full block cursor-pointer border-0 bg-transparent p-0 ${
              density === "airy" ? "mb-6" : "mb-4"
            }`}
          >
            <div className="catalog-studio-card relative w-full rounded-2xl overflow-hidden flex items-center justify-center p-4 lg:p-5 group-hover:-translate-y-1 transition-transform duration-300">
              <StudioImage
                item={item}
                className="w-full h-auto object-contain group-hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
