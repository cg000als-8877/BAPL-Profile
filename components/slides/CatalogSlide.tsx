"use client";

import React, { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import gsap from "gsap";
import { AspectWrapper } from "../AspectWrapper";
import { useMobileReveal } from "@/hooks/useMobileReveal";
import { ImageIcon, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";

interface SlideProps {
  isActive: boolean;
  onNext?: () => void;
}

interface FrameProps {
  id: number;
  label: string;
  aspectClass: string;
  onSelect: (id: number) => void;
  enableMobileReveal?: boolean;
  eager?: boolean;
  batchNew?: boolean;
}

const PinterestFrameItem: React.FC<FrameProps> = ({
  id,
  label,
  aspectClass,
  onSelect,
  enableMobileReveal = true,
  eager = false,
  batchNew = false,
}) => {
  const [imgSrc, setImgSrc] = useState<string>(`/Product Images/${id}.webp`);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (imgSrc.endsWith(".webp")) {
      setImgSrc(`/Product Images/${id}.png`);
    } else {
      setHasError(true);
    }
  };

  return (
    <button
      type="button"
      {...(enableMobileReveal ? { "data-reveal": true } : {})}
      {...(batchNew ? { "data-batch-new": String(id) } : {})}
      onClick={() => onSelect(id)}
      className={`catalog-frame-card group relative block w-full ${aspectClass} rounded-xl md:rounded-2xl overflow-hidden select-none border-0 md:hover:scale-[1.02] active:scale-[0.98] cursor-pointer`}
    >
      {!hasError ? (
        <div className="absolute inset-1.5 md:inset-2.5 rounded-lg overflow-hidden">
          <Image
            src={imgSrc}
            alt={label}
            fill
            unoptimized
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            onError={handleError}
            sizes="(max-width: 768px) 33vw, 15vw"
            className="object-contain object-center"
          />
        </div>
      ) : (
        <div className="absolute inset-1.5 md:inset-2.5 rounded-lg bg-[#eef1f6] flex flex-col items-center justify-center text-center p-1">
          <ImageIcon className="w-4 h-4 text-slate-400 mb-1" strokeWidth={1.5} />
          <span className="text-[10px] font-medium text-slate-500">
            {label}
          </span>
        </div>
      )}
    </button>
  );
};

const LightboxImage: React.FC<{ id: number; label: string }> = ({
  id,
  label,
}) => {
  const [src, setSrc] = useState(`/Product Images/${id}.webp`);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSrc(`/Product Images/${id}.webp`);
    setFailed(false);
  }, [id]);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 gap-2">
        <ImageIcon className="w-8 h-8" strokeWidth={1.5} />
        <span className="text-xs font-medium">{label}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={label}
      fill
      unoptimized
      onError={() => {
        if (src.endsWith(".webp")) {
          setSrc(`/Product Images/${id}.png`);
        } else {
          setFailed(true);
        }
      }}
      sizes="(max-width: 768px) 92vw, 520px"
      className="object-contain object-center p-4"
    />
  );
};

export const CatalogSlide: React.FC<SlideProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const desktopMarqueeRef = useRef<HTMLDivElement>(null);
  const mobileGridRef = useRef<HTMLDivElement>(null);
  const batchStartIdRef = useRef<number>(Number.POSITIVE_INFINITY);

  const [visibleCount, setVisibleCount] = useState(27);
  const [initialRevealCap, setInitialRevealCap] = useState(27);
  const [animatedCutoffId, setAnimatedCutoffId] = useState(27);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedLookId, setSelectedLookId] = useState<number | null>(null);
  const [isDesktopMarqueePaused, setIsDesktopMarqueePaused] = useState(true);
  const [preloadLookbook, setPreloadLookbook] = useState(false);

  useMobileReveal(containerRef);

  // Pause desktop 3-row lookbook marquee when offscreen & defer 160-image decode until near viewport
  useEffect(() => {
    const slideEl = containerRef.current;
    const marqueeEl = desktopMarqueeRef.current;
    if (!slideEl || typeof IntersectionObserver === "undefined") {
      setIsDesktopMarqueePaused(false);
      setPreloadLookbook(true);
      return;
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPreloadLookbook(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "900px 0px" }
    );
    preloadObserver.observe(slideEl);

    let pauseObserver: IntersectionObserver | null = null;
    if (marqueeEl) {
      pauseObserver = new IntersectionObserver(
        (entries) => {
          setIsDesktopMarqueePaused(!entries.some((e) => e.isIntersecting));
        },
        { rootMargin: "250px 0px" }
      );
      pauseObserver.observe(marqueeEl);
    }

    return () => {
      preloadObserver.disconnect();
      pauseObserver?.disconnect();
    };
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    if (window.innerWidth < 768) {
      setVisibleCount(12);
      setInitialRevealCap(12);
      setAnimatedCutoffId(12);
    }

    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Animate ONLY newly appended Load More cards on mobile without touching already-loaded ones
  useEffect(() => {
    const grid = mobileGridRef.current;
    if (!grid || typeof window === "undefined") return;
    if (visibleCount <= batchStartIdRef.current) return;

    const newCards = Array.from(
      grid.querySelectorAll<HTMLElement>("[data-batch-new]")
    ).sort((a, b) => {
      const idA = Number(a.getAttribute("data-batch-new") ?? 0);
      const idB = Number(b.getAttribute("data-batch-new") ?? 0);
      return idA - idB;
    });

    if (newCards.length === 0) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      newCards.forEach((el) => el.removeAttribute("data-batch-new"));
      return;
    }

    const tween = gsap.fromTo(
      newCards,
      { autoAlpha: 0, y: 26, scale: 0.94 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.72,
        stagger: 0.04,
        ease: "expo.out",
        clearProps: "transform",
        overwrite: "auto",
        onComplete: () => {
          newCards.forEach((el) => el.removeAttribute("data-batch-new"));
        },
      }
    );

    return () => {
      tween.kill();
    };
  }, [visibleCount]);

  const totalFrames = Array.from({ length: 80 }, (_, i) => ({
    id: i + 1,
    label: `Look ${String(i + 1).padStart(2, "0")}`,
  }));

  const desktopFrameRows = [
    totalFrames.slice(0, 27),
    totalFrames.slice(27, 54),
    totalFrames.slice(54, 80),
  ];

  const visibleFrames = totalFrames.slice(0, visibleCount);
  const lightboxTotalCount = isMobile ? visibleFrames.length : totalFrames.length;

  useEffect(() => {
    if (selectedLookId === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedLookId(null);
      if (e.key === "ArrowLeft") {
        setSelectedLookId((prev) => (prev && prev > 1 ? prev - 1 : prev));
      }
      if (e.key === "ArrowRight") {
        setSelectedLookId((prev) =>
          prev && prev < lightboxTotalCount ? prev + 1 : prev
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedLookId, lightboxTotalCount]);

  const aspectPatterns = [
    ["aspect-[3/4.2]", "aspect-[3/4]", "aspect-[2/3]", "aspect-[4/5]"],
    ["aspect-[2/3]", "aspect-[4/5]", "aspect-[3/4.2]", "aspect-[3/4]"],
    ["aspect-[3/4]", "aspect-[2/3]", "aspect-[4/5]", "aspect-[3/4.2]"],
    ["aspect-[4/5]", "aspect-[3/4.2]", "aspect-[3/4]", "aspect-[2/3]"],
    ["aspect-[3/4.2]", "aspect-[2/3]", "aspect-[3/4]", "aspect-[4/5]"],
    ["aspect-[2/3]", "aspect-[3/4.2]", "aspect-[4/5]", "aspect-[3/4]"],
    ["aspect-[3/4]", "aspect-[4/5]", "aspect-[2/3]", "aspect-[3/4.2]"],
    ["aspect-[4/5]", "aspect-[3/4]", "aspect-[3/4.2]", "aspect-[2/3]"],
    ["aspect-[3/4.2]", "aspect-[4/5]", "aspect-[2/3]", "aspect-[3/4]"],
  ];

  const handleLoadMore = () => {
    const increment = isMobile ? 12 : 27;
    batchStartIdRef.current = visibleCount;
    setAnimatedCutoffId(visibleCount);
    setVisibleCount((prev) => Math.min(prev + increment, 80));
  };

  return (
    <AspectWrapper>
      <div
        ref={containerRef}
        className="relative w-full px-4 py-10 md:px-0 md:py-16 xl:py-20 flex flex-col gap-6 md:gap-8 xl:gap-10 overflow-visible"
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
            Garment lookbook
          </h2>
          <span className="hidden md:block type-meta ink-muted tabular-nums">
            80 signature garments, hover to pause or click to inspect
          </span>
          <span className="block md:hidden text-xs ink-muted tabular-nums">
            Showing {visibleFrames.length} of 80 looks, tap any image to preview
          </span>
        </div>

        {/* Desktop 3-Row Infinite Loop Marquee (Rows 1 & 3 from Right, Row 2 from Left) */}
        <div
          ref={desktopMarqueeRef}
          data-marquee-paused={isDesktopMarqueePaused ? "true" : "false"}
          className="hidden md:flex flex-col gap-3 w-full"
        >
          {desktopFrameRows.map((rowFrames, rowIdx) => {
            const fromLeft = rowIdx === 1;
            return (
              <div
                key={rowIdx}
                className="catalog-marquee-row w-full overflow-hidden py-0.5 select-none"
              >
                <div
                  className={`flex w-max will-change-transform [backface-visibility:hidden] ${
                    fromLeft ? "catalog-marquee-right" : "catalog-marquee-left"
                  }`}
                >
                  {[...rowFrames, ...rowFrames].map((frame, dupIdx) => (
                    <div
                      key={`${rowIdx}-${frame.id}-${dupIdx}`}
                      className="catalog-frame-slot px-2 select-none"
                    >
                      <PinterestFrameItem
                        id={frame.id}
                        label={frame.label}
                        aspectClass="catalog-frame-ratio"
                        enableMobileReveal={false}
                        eager={preloadLookbook}
                        onSelect={setSelectedLookId}
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile 3-Column Masonry Lookbook */}
        <div
          ref={mobileGridRef}
          className="grid md:hidden grid-cols-3 gap-2.5 w-full items-start"
        >
          {Array.from({ length: 3 }, (_, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-2.5 w-full">
              {visibleFrames
                .filter((_, idx) => idx % 3 === colIdx)
                .map((frame, itemIdx) => {
                  const patterns = aspectPatterns[colIdx];
                  const aspect = patterns[itemIdx % patterns.length];
                  const isNewlyLoaded = frame.id > animatedCutoffId;
                  return (
                    <PinterestFrameItem
                      key={frame.id}
                      id={frame.id}
                      label={frame.label}
                      aspectClass={aspect}
                      enableMobileReveal={frame.id <= initialRevealCap}
                      batchNew={isNewlyLoaded}
                      eager={preloadLookbook}
                      onSelect={setSelectedLookId}
                    />
                  );
                })}
            </div>
          ))}
        </div>

        {/* Load More Button (Mobile Only) */}
        {visibleCount < 80 && (
          <div data-reveal className="pt-1 flex md:hidden justify-center">
            <button
              type="button"
              onClick={handleLoadMore}
              className="accent-bg inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-xs sm:text-sm border-0 active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Load more</span>
              <ChevronDown className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>

      {/* Full-Screen Borderless Lookbook Lightbox (Desktop & Mobile) */}
      {selectedLookId !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="lightbox-backdrop fixed inset-0 z-[9990] backdrop-blur-md flex flex-col items-center justify-center p-4 mobile-scale-in"
            onClick={() => setSelectedLookId(null)}
          >
            <div
              className="relative w-full max-w-sm md:max-w-md flex flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex items-center justify-between px-1">
                <span className="ink-primary text-xs md:text-sm font-semibold tabular-nums">
                  Look {String(selectedLookId).padStart(2, "0")} / {selectedLookId} of{" "}
                  {lightboxTotalCount}
                </span>
                <button
                  type="button"
                  aria-label="Close preview"
                  onClick={() => setSelectedLookId(null)}
                  className="tonal-well w-9 h-9 rounded-full flex items-center justify-center border-0 active:scale-95 transition-transform cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="tonal-card relative w-full aspect-[3/4] max-h-[68dvh] rounded-2xl overflow-hidden shadow-xl">
                <LightboxImage
                  id={selectedLookId}
                  label={`Look ${String(selectedLookId).padStart(2, "0")}`}
                />
              </div>

              <div className="flex flex-col items-center gap-2 pt-1">
                <div className="flex items-center justify-center gap-4">
                  <button
                    type="button"
                    aria-label="Previous look"
                    disabled={selectedLookId <= 1}
                    onClick={() =>
                      setSelectedLookId((prev) =>
                        prev && prev > 1 ? prev - 1 : prev
                      )
                    }
                    className="tonal-well w-10 h-10 rounded-full disabled:opacity-30 flex items-center justify-center border-0 active:scale-95 transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next look"
                    disabled={selectedLookId >= lightboxTotalCount}
                    onClick={() =>
                      setSelectedLookId((prev) =>
                        prev && prev < lightboxTotalCount ? prev + 1 : prev
                      )
                    }
                    className="tonal-well w-10 h-10 rounded-full disabled:opacity-30 flex items-center justify-center border-0 active:scale-95 transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </div>
                <span className="hidden md:block text-[11px] type-meta ink-muted">
                  Esc to close / Arrow keys to browse
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </AspectWrapper>
  );
};
