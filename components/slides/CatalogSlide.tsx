"use client";

import React, {
  useRef,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import gsap from "gsap";
import { AspectWrapper } from "../AspectWrapper";
import { useMobileReveal } from "@/hooks/useMobileReveal";
import {
  PRODUCT_CATEGORIES,
  PRODUCT_ITEMS,
  PRODUCTS_BY_CATEGORY,
  type ProductCategory,
  type ProductCategoryId,
  type ProductItem,
} from "@/lib/productCatalog";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

interface SlideProps {
  isActive: boolean;
  onNext?: () => void;
}

const PREVIEW_COUNT_PER_CATEGORY = 4;

const TAB_ITEMS: Array<{ id: ProductCategoryId; label: string; count: number }> = [
  { id: "all", label: "All", count: PRODUCT_ITEMS.length },
  ...PRODUCT_CATEGORIES.map((cat) => ({
    id: cat.id,
    label: cat.label,
    count: PRODUCTS_BY_CATEGORY[cat.id].length,
  })),
];

/**
 * Lossless studio garment tile.
 * Serves the exact original high-resolution JPG (zero re-compression) with native
 * lazy loading, async decoding, explicit width/height (zero CLS), and smooth fade-in.
 */
const ProductCard: React.FC<{
  item: ProductItem;
  aspectClass: string;
  onSelect: (item: ProductItem) => void;
  priority?: boolean;
}> = ({ item, aspectClass, onSelect, priority = false }) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [item.src]);

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`Inspect ${item.title} (${item.categoryLabel})`}
      className="group flex flex-col w-full text-left cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-none active:scale-[0.985] transition-transform"
    >
      <div
        className={`catalog-studio-card relative w-full ${aspectClass} rounded-2xl overflow-hidden md:group-hover:-translate-y-1`}
      >
        {/* Subtle neutral loading shimmer underneath image until decoded */}
        {!loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#f6f5f2] transition-opacity duration-300"
          />
        )}

        <div className="absolute inset-2.5 sm:inset-3 md:inset-4 flex items-center justify-center">
          <img
            ref={imgRef}
            src={item.src}
            alt={item.title}
            width={item.width}
            height={item.height}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            onLoad={() => setLoaded(true)}
            className={`max-w-full max-h-full w-auto h-auto object-contain select-none transition-all duration-500 ease-out md:group-hover:scale-[1.035] ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      </div>

      {/* Minimal Borderless Caption */}
      <div className="pt-2.5 px-1 flex items-baseline justify-between gap-2">
        <span className="ink-primary text-xs sm:text-[13px] md:text-sm font-medium leading-snug truncate">
          {item.title}
        </span>
        <span className="ink-muted text-[10px] sm:text-[11px] font-medium tabular-nums shrink-0">
          {String(item.indexInCategory).padStart(2, "0")}
        </span>
      </div>
    </button>
  );
};

/**
 * Full-resolution interactive inspector dialog using native <dialog>,
 * light-dismiss (closedby="any" + Safari fallback), scroll containment,
 * and click-to-zoom 1x/2x fabric texture loupe.
 */
const ProductLightbox: React.FC<{
  items: ProductItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}> = ({ items, activeIndex, onClose, onNavigate }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [imgLoaded, setImgLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  const currentItem =
    activeIndex !== null && items[activeIndex] ? items[activeIndex] : null;

  // Open / close native top-layer modal dialog
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (currentItem) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [currentItem]);

  // Reset zoom & fade state when switching items, prefetch adjacent originals only
  useEffect(() => {
    setIsZoomed(false);
    setZoomOrigin({ x: 50, y: 50 });
    const el = imgRef.current;
    setImgLoaded(Boolean(el && el.complete && el.naturalWidth > 0));

    if (activeIndex === null || typeof window === "undefined") return;
    const neighbors = [items[activeIndex - 1], items[activeIndex + 1]].filter(
      Boolean
    ) as ProductItem[];
    neighbors.forEach((n) => {
      const pre = new window.Image();
      pre.decoding = "async";
      pre.src = n.src;
    });
  }, [activeIndex, items]);

  // Safari fallback for closedby="any" light dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const onClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = contentRef.current?.getBoundingClientRect();
      if (
        rect &&
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom
      ) {
        return;
      }
      dialog.close();
    };

    dialog.addEventListener("click", onClick);
    return () => dialog.removeEventListener("click", onClick);
  }, []);

  // Arrow-key browsing while modal is open (Esc is handled natively by <dialog>)
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && activeIndex > 0) {
        e.preventDefault();
        onNavigate(activeIndex - 1);
      } else if (e.key === "ArrowRight" && activeIndex < items.length - 1) {
        e.preventDefault();
        onNavigate(activeIndex + 1);
      } else if (e.key === "+" || e.key === "=") {
        setIsZoomed(true);
      } else if (e.key === "-") {
        setIsZoomed(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length, onNavigate]);

  const updateOriginFromPointer = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) {
      updateOriginFromPointer(e.clientX, e.clientY);
      setIsZoomed(true);
    } else {
      setIsZoomed(false);
    }
  };

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    updateOriginFromPointer(e.clientX, e.clientY);
  };

  const canPrev = activeIndex !== null && activeIndex > 0;
  const canNext = activeIndex !== null && activeIndex < items.length - 1;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-label={currentItem ? `${currentItem.title} preview` : "Garment preview"}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          dialogRef.current?.close();
        }
      }}
      className="catalog-dialog z-[9990]"
    >
      {currentItem && (
        <div
          ref={contentRef}
          className="relative w-full max-w-2xl px-4 py-6 sm:px-6 flex flex-col items-center gap-3.5 mobile-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar */}
          <div className="w-full flex items-center justify-between gap-3 px-0.5">
            <div className="min-w-0 flex items-center gap-2.5">
              <span className="accent-tint px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0">
                {currentItem.categoryLabel}
              </span>
              <span className="ink-primary text-sm md:text-base font-semibold truncate">
                {currentItem.title}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label={isZoomed ? "Zoom out" : "Zoom in to inspect texture"}
                aria-pressed={isZoomed}
                onClick={() => setIsZoomed((prev) => !prev)}
                className="tonal-well w-9 h-9 rounded-full flex items-center justify-center ink-primary border-0 active:scale-95 transition-transform cursor-pointer"
              >
                {isZoomed ? (
                  <ZoomOut className="w-4 h-4" strokeWidth={1.6} />
                ) : (
                  <ZoomIn className="w-4 h-4" strokeWidth={1.6} />
                )}
              </button>

              <button
                type="button"
                aria-label="Close preview"
                onClick={() => dialogRef.current?.close()}
                className="tonal-well w-9 h-9 rounded-full flex items-center justify-center ink-primary border-0 active:scale-95 transition-transform cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.7} />
              </button>
            </div>
          </div>

          {/* Pure White Studio Stage with Click-to-Zoom Loupe */}
          <div
            ref={stageRef}
            onClick={handleStageClick}
            onMouseMove={handleStageMove}
            className={`catalog-studio-card relative w-full h-[62dvh] max-h-[640px] rounded-2xl md:rounded-3xl overflow-hidden flex items-center justify-center p-4 sm:p-6 select-none ${
              isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
            }`}
          >
            <img
              ref={imgRef}
              src={currentItem.src}
              alt={currentItem.title}
              width={currentItem.width}
              height={currentItem.height}
              decoding="async"
              draggable={false}
              onLoad={() => setImgLoaded(true)}
              style={{
                transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                transform: isZoomed ? "scale(2.15)" : "scale(1)",
              }}
              className={`max-w-full max-h-full w-auto h-auto object-contain will-change-transform ${
                isZoomed ? "transition-none" : "transition-[transform,opacity] duration-300"
              } ${imgLoaded ? "opacity-100" : "opacity-0"}`}
            />
          </div>

          {/* Bottom Controls */}
          <div className="w-full flex items-center justify-between gap-4 px-0.5">
            <span className="ink-muted text-xs font-medium tabular-nums">
              {String((activeIndex ?? 0) + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Previous garment"
                disabled={!canPrev}
                onClick={() => canPrev && onNavigate((activeIndex ?? 0) - 1)}
                className="tonal-well w-10 h-10 rounded-full disabled:opacity-30 flex items-center justify-center ink-primary border-0 active:scale-95 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                aria-label="Next garment"
                disabled={!canNext}
                onClick={() => canNext && onNavigate((activeIndex ?? 0) + 1)}
                className="tonal-well w-10 h-10 rounded-full disabled:opacity-30 flex items-center justify-center ink-primary border-0 active:scale-95 transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            <span className="hidden sm:inline ink-muted text-[11px] font-medium whitespace-nowrap">
              {isZoomed ? "Move to inspect texture" : "Click image to zoom"}
            </span>
          </div>
        </div>
      )}
    </dialog>
  );
};

export const CatalogSlide: React.FC<SlideProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);
  const tabScrollerRef = useRef<HTMLDivElement>(null);
  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [activeCategory, setActiveCategory] = useState<ProductCategoryId>("all");
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(
    null
  );

  useMobileReveal(containerRef);

  // Fallback scroll-edge fade detection for browsers without scroll-driven animations
  useEffect(() => {
    const scroller = tabScrollerRef.current;
    if (!scroller || typeof window === "undefined") return;
    if (CSS.supports("animation-timeline", "scroll()")) return;

    const first = scroller.firstElementChild;
    const last = scroller.lastElementChild;
    if (!first || !last) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          scroller.classList.toggle(
            target === first ? "more-start" : "more-end",
            intersectionRatio < 1
          );
        }
      },
      { root: scroller, threshold: 1, rootMargin: "1px" }
    );

    observer.observe(first);
    observer.observe(last);
    return () => observer.disconnect();
  }, []);

  // Gentle fade-in transition when switching categories (respects reduced motion)
  useEffect(() => {
    const el = gridContainerRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.fromTo(
      el,
      { autoAlpha: 0, y: 12 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.42,
        ease: "expo.out",
        clearProps: "transform",
        overwrite: "auto",
      }
    );

    return () => {
      tween.kill();
    };
  }, [activeCategory]);

  const activeCategoryMeta: ProductCategory | null = useMemo(() => {
    if (activeCategory === "all") return null;
    return PRODUCT_CATEGORIES.find((c) => c.id === activeCategory) ?? null;
  }, [activeCategory]);

  const activeGridItems: ProductItem[] = useMemo(() => {
    if (activeCategory === "all") return PRODUCT_ITEMS;
    return PRODUCTS_BY_CATEGORY[activeCategory];
  }, [activeCategory]);

  const handleSelectCategory = useCallback(
    (categoryId: ProductCategoryId, scrollToTop = false) => {
      setActiveCategory(categoryId);
      setActiveLightboxIndex(null);

      const idx = TAB_ITEMS.findIndex((t) => t.id === categoryId);
      const tabBtn = tabButtonRefs.current[idx];
      if (tabBtn) {
        tabBtn.scrollIntoView({
          block: "nearest",
          inline: "nearest",
          behavior: "smooth",
        });
      }

      if (scrollToTop && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        if (rect.top < 0) {
          containerRef.current.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    },
    []
  );

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % TAB_ITEMS.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + TAB_ITEMS.length) % TAB_ITEMS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = TAB_ITEMS.length - 1;

    if (nextIdx === null) return;
    e.preventDefault();
    const nextTab = TAB_ITEMS[nextIdx];
    handleSelectCategory(nextTab.id);
    tabButtonRefs.current[nextIdx]?.focus();
  };

  const handleOpenLightbox = useCallback(
    (item: ProductItem) => {
      const idx = activeGridItems.findIndex((p) => p.id === item.id);
      if (idx !== -1) {
        setActiveLightboxIndex(idx);
      }
    },
    [activeGridItems]
  );

  return (
    <AspectWrapper>
      <div
        ref={containerRef}
        className="relative w-full px-4 py-12 sm:px-6 md:px-10 lg:px-16 xl:px-24 md:py-24 flex flex-col gap-7 md:gap-11 overflow-visible"
      >
        {/* Header */}
        <div
          data-reveal
          className="flex flex-col items-center text-center gap-2 md:gap-2.5 max-w-2xl mx-auto"
        >
          <span className="eyebrow-text text-[11px] md:text-xs font-semibold uppercase tracking-[0.14em]">
            Product archive
          </span>
          <h2
            data-desktop-split="words"
            className="title-text text-2xl sm:text-3xl type-h2 font-bold tracking-tight"
          >
            Garment lookbook
          </h2>
          <p className="ink-secondary text-xs sm:text-sm type-body max-w-xl">
            82 high-resolution studio garments organized across 8 categories. Select
            a type to browse or click any piece to inspect fabric texture.
          </p>
        </div>

        {/* Single-Row Accessible Category Tab Strip (Zero Borders, Zero Dots) */}
        <div data-reveal className="w-full flex justify-center">
          <div
            ref={tabScrollerRef}
            role="tablist"
            aria-label="Filter garment categories"
            className="catalog-tablist-scroller flex items-center gap-1.5 sm:gap-2 max-w-full px-1 py-1"
          >
            {TAB_ITEMS.map((tab, idx) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabButtonRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleSelectCategory(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  style={{ scrollSnapAlign: "start" }}
                  className={`flex-none inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap cursor-pointer border-0 transition-all duration-200 active:scale-[0.96] ${
                    isSelected
                      ? "accent-bg shadow-md"
                      : "tonal-well ink-secondary hover:opacity-85"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] sm:text-[11px] tabular-nums ${
                      isSelected ? "opacity-80" : "opacity-60"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Categorized Display Area */}
        <div
          ref={gridContainerRef}
          role="tabpanel"
          aria-label={
            activeCategoryMeta
              ? `${activeCategoryMeta.label} garments`
              : "All garment categories"
          }
          className="w-full"
        >
          {activeCategory === "all" ? (
            /* ALL VIEW: 8 Art-Directed Category Shelves (4 Balanced Pieces Each) */
            <div className="flex flex-col gap-12 md:gap-16">
              {PRODUCT_CATEGORIES.map((category, catIdx) => {
                const allItems = PRODUCTS_BY_CATEGORY[category.id];
                const previewItems = allItems.slice(0, PREVIEW_COUNT_PER_CATEGORY);
                const isDeferred = catIdx > 0;

                return (
                  <div
                    key={category.id}
                    style={
                      isDeferred
                        ? ({
                            "--shelf-intrinsic-h": category.intrinsicHeightHint,
                          } as React.CSSProperties)
                        : undefined
                    }
                    className={`flex flex-col gap-4 md:gap-5 ${
                      isDeferred ? "catalog-shelf-deferred" : ""
                    }`}
                  >
                    {/* Shelf Header */}
                    <div className="flex items-end justify-between gap-4 px-0.5">
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <div className="flex items-baseline gap-2.5">
                          <h3 className="title-text text-lg sm:text-xl md:text-2xl font-semibold tracking-tight">
                            {category.label}
                          </h3>
                          <span className="ink-muted text-xs font-medium tabular-nums">
                            {allItems.length} styles
                          </span>
                        </div>
                        <p className="ink-secondary text-xs sm:text-[13px] truncate">
                          {category.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectCategory(category.id, true)}
                        className="tonal-card inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold accent-text whitespace-nowrap shrink-0 cursor-pointer hover:opacity-85 active:scale-[0.97] transition-all"
                      >
                        <span>View all {allItems.length}</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
                      </button>
                    </div>

                    {/* Balanced 2x2 Mobile / 4x1 Desktop Studio Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
                      {previewItems.map((item) => (
                        <ProductCard
                          key={item.id}
                          item={item}
                          aspectClass={category.cardAspectClass}
                          onSelect={handleOpenLightbox}
                          priority={false}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* CATEGORY VIEW: Complete Studio Grid for Selected Type */
            activeCategoryMeta && (
              <div className="flex flex-col gap-5 md:gap-7">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-0.5">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="title-text text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight">
                      {activeCategoryMeta.label}
                    </h3>
                    <p className="ink-secondary text-xs sm:text-sm">
                      {activeCategoryMeta.description}
                    </p>
                  </div>
                  <span className="ink-muted text-xs font-medium tabular-nums">
                    Showing all {activeGridItems.length} studio pieces
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
                  {activeGridItems.map((item, idx) => (
                    <ProductCard
                      key={item.id}
                      item={item}
                      aspectClass={activeCategoryMeta.cardAspectClass}
                      onSelect={handleOpenLightbox}
                      priority={idx < 4}
                    />
                  ))}
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* Native Modal Lightbox with Texture Loupe Zoom */}
      <ProductLightbox
        items={activeGridItems}
        activeIndex={activeLightboxIndex}
        onClose={() => setActiveLightboxIndex(null)}
        onNavigate={setActiveLightboxIndex}
      />
    </AspectWrapper>
  );
};
