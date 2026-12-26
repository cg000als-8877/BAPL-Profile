"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { type ProductItem } from "@/lib/productCatalog";

/**
 * Viewport check so mobile never mounts PC gallery images and PC never mounts mobile gallery images.
 */
export function useViewportIsMobile(): boolean | null {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isMobile;
}

/**
 * Lossless original studio JPG renderer with zero re-compression,
 * intrinsic width/height (zero CLS), native lazy loading, and smooth opacity fade-in.
 */
export const StudioImage: React.FC<{
  item: ProductItem;
  className?: string;
  priority?: boolean;
}> = ({ item, className = "", priority = false }) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [item.src]);

  return (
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
      className={`select-none transition-opacity duration-500 ease-out ${
        loaded ? "opacity-100" : "opacity-0"
      } ${className}`}
    />
  );
};

/**
 * Shared full-resolution native <dialog> lightbox with 2.15x pointer-follow texture loupe.
 */
export const ProductLightbox: React.FC<{
  items: ProductItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}> = ({ items, activeIndex, onClose, onNavigate }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [imgLoaded, setImgLoaded] = useState(false);

  const currentItem =
    activeIndex !== null && items[activeIndex] ? items[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (currentItem) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [currentItem]);

  useEffect(() => {
    setIsZoomed(false);
    setZoomOrigin({ x: 50, y: 50 });
    const el = imgRef.current;
    setImgLoaded(Boolean(el && el.complete && el.naturalWidth > 0));

    if (activeIndex === null || typeof window === "undefined") return;
    [items[activeIndex - 1], items[activeIndex + 1]]
      .filter((x): x is ProductItem => Boolean(x))
      .forEach((neighbor) => {
        const pre = new window.Image();
        pre.decoding = "async";
        pre.src = neighbor.src;
      });
  }, [activeIndex, items]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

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

  // Freeze background scrolling completely while modal is open (blocks Lenis, wheel, touch, keys)
  useEffect(() => {
    if (activeIndex === null) return;

    const blockWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
    };

    const blockTouchMove = (e: TouchEvent) => {
      // Still allow touch dragging inside the stage when zoomed
      const target = e.target as Node | null;
      if (isZoomed && stageRef.current && target && stageRef.current.contains(target)) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
    };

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
      } else if (
        e.key === "ArrowUp" ||
        e.key === "ArrowDown" ||
        e.key === "PageUp" ||
        e.key === "PageDown" ||
        e.key === "Home" ||
        e.key === "End" ||
        e.key === " "
      ) {
        e.preventDefault();
      }
    };

    window.addEventListener("wheel", blockWheel, { passive: false, capture: true });
    window.addEventListener("touchmove", blockTouchMove, { passive: false, capture: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", blockWheel, { capture: true });
      window.removeEventListener("touchmove", blockTouchMove, { capture: true });
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, items.length, isZoomed, onNavigate]);

  const updateOrigin = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  const canPrev = activeIndex !== null && activeIndex > 0;
  const canNext = activeIndex !== null && activeIndex < items.length - 1;

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      {...({ closedby: "any" } as Record<string, string>)}
      aria-label={currentItem ? `${currentItem.title} preview` : "Garment preview"}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) dialogRef.current?.close();
      }}
      className="catalog-dialog z-[9990]"
    >
      {currentItem && (
        <div
          ref={contentRef}
          className="relative w-full max-w-3xl px-4 py-6 sm:px-6 flex flex-col items-center gap-4 mobile-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button kept in top-right position */}
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => dialogRef.current?.close()}
            className="absolute top-6 right-4 sm:right-6 z-30 tonal-well w-9 h-9 rounded-full flex items-center justify-center ink-primary border-0 active:scale-95 transition-transform cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.7} />
          </button>

          {/* Centered Header: Category Badge on top, Product Name underneath */}
          <div className="w-full px-12 flex flex-col items-center text-center gap-1.5">
            <span className="accent-tint px-2.5 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap">
              {currentItem.categoryLabel}
            </span>
            <span className="ink-primary text-sm md:text-base font-semibold leading-snug max-w-full truncate">
              {currentItem.title}
            </span>
          </div>

          {/* Single Photo Frame with Simple Left / Right Side Arrows */}
          <div className="relative w-full flex items-center justify-center gap-2 sm:gap-5">
            <button
              type="button"
              aria-label="Previous garment"
              disabled={!canPrev}
              onClick={() => canPrev && onNavigate((activeIndex ?? 0) - 1)}
              className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ink-primary bg-transparent border-0 hover:opacity-70 disabled:opacity-20 active:scale-90 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" strokeWidth={1.7} />
            </button>

            <div className="flex-1 min-w-0 min-h-[38dvh] sm:min-h-[44dvh] max-h-[68dvh] flex items-center justify-center">
              <div
                ref={stageRef}
                onClick={(e) => {
                  if (!isZoomed) {
                    updateOrigin(e.clientX, e.clientY);
                    setIsZoomed(true);
                  } else {
                    setIsZoomed(false);
                  }
                }}
                onPointerMove={(e) => {
                  if (!isZoomed) return;
                  if (e.pointerType === "mouse" || e.buttons > 0) {
                    updateOrigin(e.clientX, e.clientY);
                  }
                }}
                onTouchMove={(e) => {
                  if (!isZoomed || e.touches.length === 0) return;
                  const t = e.touches[0];
                  updateOrigin(t.clientX, t.clientY);
                }}
                style={{
                  aspectRatio: `${currentItem.width} / ${currentItem.height}`,
                  width: `min(74vw, 680px, calc(66dvh * ${(
                    currentItem.width / currentItem.height
                  ).toFixed(4)}))`,
                  maxHeight: "66dvh",
                  touchAction: isZoomed ? "none" : "auto",
                }}
                className={`catalog-studio-card relative rounded-2xl md:rounded-3xl overflow-hidden flex items-center justify-center p-3 sm:p-4 select-none transition-[width,aspect-ratio] duration-300 ease-out ${
                  isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                }`}
              >
                {/* Zoom button inside frame top-right corner */}
                <button
                  type="button"
                  aria-label={isZoomed ? "Zoom out" : "Zoom in to inspect texture"}
                  aria-pressed={isZoomed}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsZoomed((prev) => {
                      if (!prev) setZoomOrigin({ x: 50, y: 50 });
                      return !prev;
                    });
                  }}
                  className="absolute top-3 right-3 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#f5f4f0]/90 text-[#121417] backdrop-blur-sm flex items-center justify-center border-0 active:scale-95 transition-transform cursor-pointer"
                >
                  {isZoomed ? (
                    <ZoomOut className="w-4 h-4" strokeWidth={1.65} />
                  ) : (
                    <ZoomIn className="w-4 h-4" strokeWidth={1.65} />
                  )}
                </button>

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
                    transform: isZoomed ? "scale(2.4)" : "scale(1)",
                  }}
                  className={`w-full h-full object-contain pointer-events-none will-change-transform ${
                    isZoomed
                      ? "transition-none"
                      : "transition-[transform,opacity] duration-300"
                  } ${imgLoaded ? "opacity-100" : "opacity-0"}`}
                />
              </div>
            </div>

            <button
              type="button"
              aria-label="Next garment"
              disabled={!canNext}
              onClick={() => canNext && onNavigate((activeIndex ?? 0) + 1)}
              className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ink-primary bg-transparent border-0 hover:opacity-70 disabled:opacity-20 active:scale-90 transition-all cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" strokeWidth={1.7} />
            </button>
          </div>

          {/* Centered Counter Below Frame */}
          <div className="w-full flex items-center justify-center">
            <span className="ink-muted text-xs font-medium tabular-nums">
              {String((activeIndex ?? 0) + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      )}
    </dialog>
  );
};
