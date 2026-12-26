"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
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

/**
 * Scrolltide-inspired centered spotlight carousel for mobile Bento accordions:
 * - Active hero card crisp in center (scale 1, opacity 1)
 * - Adjacent previous/next cards peeking symmetrically at smaller scale & softer opacity
 * - Swipe left/right, tap left/right chevron, or tap a peeking side card to advance
 * - Tap the centered card to open the full-resolution texture loupe lightbox
 * - Zero product names under images, zero dots, zero borders
 */
const MobileSpotlightGallery: React.FC<{
  items: ProductItem[];
  aspectClass: string;
  stageHeightClass: string;
  isExpanded: boolean;
  onInspect: (item: ProductItem, scopeItems: ProductItem[]) => void;
}> = ({ items, aspectClass, stageHeightClass, isExpanded, onInspect }) => {
  // Monotonic step index guarantees true forward/backward infinite looping with zero rewind glitch
  const [step, setStep] = useState(0);
  const [dragPx, setDragPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef<number | null>(null);
  const movedRef = useRef(false);

  const count = items.length;
  const mod = (n: number) => ((n % count) + count) % count;
  const activeIdx = mod(step);

  // Auto-advance every 2s while this mobile accordion is open and user isn't dragging
  useEffect(() => {
    if (!isExpanded || count <= 1 || isDragging) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setStep((prev) => prev + 1);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [isExpanded, count, isDragging, step]);

  const jumpToItem = (targetIdx: number) => {
    let diff = mod(targetIdx - activeIdx);
    if (diff > count / 2) diff -= count;
    setStep((prev) => prev + diff);
    setDragPx(0);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startXRef.current = e.clientX;
    movedRef.current = false;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startXRef.current === null) return;
    const dx = e.clientX - startXRef.current;
    if (Math.abs(dx) > 6) movedRef.current = true;
    setDragPx(dx);
  };

  const handlePointerEnd = () => {
    if (startXRef.current === null) return;
    if (dragPx < -44) {
      setStep((prev) => prev + 1);
    } else if (dragPx > 44) {
      setStep((prev) => prev - 1);
    }
    setDragPx(0);
    setIsDragging(false);
    startXRef.current = null;
  };

  const visibleSlots = [-2, -1, 0, 1, 2].map((offset) => ({
    slotKey: step + offset,
    offset,
    item: items[mod(step + offset)],
  }));

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Infinite-Loop Carousel Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className={`relative w-full ${stageHeightClass} overflow-hidden select-none touch-pan-y flex items-center justify-center`}
      >
        {visibleSlots.map(({ slotKey, offset, item }) => {
          const isCenter = offset === 0;
          const isAdjacent = Math.abs(offset) === 1;

          // Symmetrical peek positioning matching Scrolltide gallery rhythm
          const basePercent =
            offset === 0 ? 0 : offset === -1 ? -80 : offset === 1 ? 80 : offset * 145;
          const scale = isCenter ? 1 : isAdjacent ? 0.68 : 0.56;
          const opacity = isCenter ? 1 : isAdjacent ? 0.52 : 0;

          return (
            <button
              key={slotKey}
              type="button"
              aria-label={isCenter ? `Inspect ${item.title}` : `Show ${item.title}`}
              onClick={() => {
                if (movedRef.current) return;
                if (isCenter) onInspect(item, items);
                else setStep((prev) => prev + offset);
              }}
              style={{
                left: "50%",
                transform: `translate3d(calc(-50% + ${basePercent}% + ${dragPx * (isCenter ? 0.9 : 0.55)}px), -50%, 0) scale(${scale})`,
                opacity,
                zIndex: isCenter ? 20 : isAdjacent ? 10 : 1,
                pointerEvents: Math.abs(offset) <= 1 ? "auto" : "none",
                transition: isDragging
                  ? "none"
                  : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease",
              }}
              className={`absolute top-1/2 w-[66%] max-w-[270px] ${aspectClass} max-h-full catalog-studio-card rounded-2xl overflow-hidden flex items-center justify-center p-4 border-0 cursor-pointer will-change-transform`}
            >
              <StudioImage
                item={item}
                priority={Math.abs(offset) <= 1}
                className="max-w-full max-h-full w-auto h-auto object-contain pointer-events-none"
              />
            </button>
          );
        })}

        {/* Inner Edge Left / Right Chevrons (Always Active for Infinite Loop) */}
        <button
          type="button"
          aria-label="Previous garment"
          onClick={(e) => {
            e.stopPropagation();
            setStep((prev) => prev - 1);
          }}
          className="absolute left-2.5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full tonal-card tonal-floating-hud flex items-center justify-center ink-primary border-0 active:scale-90 transition-transform cursor-pointer opacity-90"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.9} />
        </button>

        <button
          type="button"
          aria-label="Next garment"
          onClick={(e) => {
            e.stopPropagation();
            setStep((prev) => prev + 1);
          }}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full tonal-card tonal-floating-hud flex items-center justify-center ink-primary border-0 active:scale-90 transition-transform cursor-pointer opacity-90"
        >
          <ChevronRight className="w-4 h-4" strokeWidth={1.9} />
        </button>
      </div>

      {/* Interactive Dash / Dot Pagination (Explicitly Requested) */}
      <div className="flex items-center justify-center gap-1.5 px-4 pt-0.5">
        {items.map((item, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              aria-label={`Go to garment ${idx + 1} of ${count}`}
              aria-current={isActive ? "true" : undefined}
              onClick={() => jumpToItem(idx)}
              className={`h-1.5 rounded-full border-0 cursor-pointer transition-all duration-300 ease-out p-0 ${
                isActive
                  ? "w-5 accent-bg"
                  : "w-1.5 progress-track-clear opacity-75 hover:opacity-100"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};

export const Variant03Bento: React.FC<VariantProps> = ({ onInspect }) => {
  const isMobile = useViewportIsMobile();
  const [openCat, setOpenCat] = useState<SpecificCatId>("tops");
  // Independent mobile expand state so opening a lower category NEVER collapses one above it and jumps upward
  const [mobileExpanded, setMobileExpanded] = useState<SpecificCatId[]>(["tops"]);
  const drawerRef = useRef<HTMLDivElement>(null);

  const toggleMobileCat = (id: SpecificCatId) => {
    setMobileExpanded((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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
      <div
        style={{ overflowAnchor: "none" }}
        className="flex flex-col gap-3 w-full"
      >
        {PRODUCT_CATEGORIES.map((cat) => {
          const items = PRODUCTS_BY_CATEGORY[cat.id];
          const isExpanded = mobileExpanded.includes(cat.id);
          const fan = items.slice(0, 3);

          return (
            <div
              key={cat.id}
              className="tonal-card rounded-3xl overflow-hidden transition-all duration-500"
            >
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => toggleMobileCat(cat.id)}
                className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer border-0 bg-transparent"
              >
                <div className="min-w-0">
                  <div className="title-text text-[1.05rem] font-semibold leading-tight truncate">
                    {cat.label}
                  </div>
                  <div className="ink-muted text-[11px] font-medium tabular-nums mt-0.5">
                    {items.length} studio styles
                  </div>
                </div>

                {/* Overlapping 3-Piece Fan Preview */}
                <div className="flex items-center gap-2 shrink-0">
                  <div
                    className={`relative flex items-center h-12 w-24 transition-opacity duration-500 ${
                      isExpanded ? "opacity-0 pointer-events-none" : "opacity-100"
                    }`}
                  >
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
                  <ChevronDown
                    className={`w-4 h-4 ink-secondary transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.8}
                  />
                </div>
              </button>

              {/* Smooth Slow Downward Reveal using CSS grid-template-rows */}
              <div
                style={{
                  gridTemplateRows: isExpanded ? "1fr" : "0fr",
                  transition: "grid-template-rows 680ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="grid rounded-b-3xl overflow-hidden"
              >
                <div className="overflow-hidden min-h-0">
                  <div
                    style={{
                      opacity: isExpanded ? 1 : 0,
                      transform: isExpanded ? "translateY(0px)" : "translateY(-10px)",
                      transition:
                        "opacity 520ms ease, transform 620ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                    className="pb-4 pt-1 flex flex-col gap-3"
                  >
                    <div className="px-4 ink-secondary text-xs text-center">
                      {cat.description}
                    </div>
                    <MobileSpotlightGallery
                      key={cat.id}
                      items={items}
                      isExpanded={isExpanded}
                      aspectClass={cat.cardAspectClass}
                      stageHeightClass={
                        cat.id === "shorts"
                          ? "h-[52vw] min-h-[195px] max-h-[240px]"
                          : cat.id === "dresses" || cat.id === "joggers"
                          ? "h-[76vw] min-h-[285px] max-h-[345px]"
                          : "h-[64vw] min-h-[245px] max-h-[300px]"
                      }
                      onInspect={onInspect}
                    />
                  </div>
                </div>
              </div>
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
