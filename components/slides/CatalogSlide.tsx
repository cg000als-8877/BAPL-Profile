"use client";

import React, { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AspectWrapper } from "../AspectWrapper";
import { useMobileReveal } from "@/hooks/useMobileReveal";
import { usePinnedDualRowScroll } from "@/hooks/usePinnedDualRowScroll";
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
}

const PinterestFrameItem: React.FC<FrameProps> = ({
  id,
  label,
  aspectClass,
  onSelect,
  enableMobileReveal = true,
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
      onClick={() => onSelect(id)}
      style={{
        background:
          "radial-gradient(circle at 50% 50%, #ffffff 0%, #f4f4f6 45%, #e6e8ee 100%)",
      }}
      className={`group relative w-full ${aspectClass} rounded-xl md:rounded-2xl p-1 md:p-2 flex flex-col items-center justify-center overflow-hidden select-none border-0 transition-transform duration-200 md:hover:scale-[1.02] active:scale-[0.98] cursor-pointer`}
    >
      {!hasError ? (
        <div className="relative w-full h-full rounded-lg overflow-hidden flex items-center justify-center">
          <Image
            src={imgSrc}
            alt={label}
            fill
            unoptimized
            onError={handleError}
            sizes="(max-width: 768px) 33vw, 12vw"
            className="object-contain object-center p-1"
          />
        </div>
      ) : (
        <div className="w-full h-full rounded-lg bg-[#eef1f6] flex flex-col items-center justify-center text-center p-1">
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
  const rowViewportRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rowTrackRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressFillRef = useRef<HTMLDivElement>(null);

  const [visibleCount, setVisibleCount] = useState(27);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedLookId, setSelectedLookId] = useState<number | null>(null);

  useMobileReveal(containerRef, [visibleCount]);
  const { stepPinnedScroll } = usePinnedDualRowScroll(
    containerRef,
    rowViewportRefs,
    rowTrackRefs,
    progressFillRef,
    {
      distanceMultiplier: 0.75,
      minDistance: 1800,
      maxDistance: 3600,
      stepFraction: 0.2,
    }
  );

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    if (window.innerWidth < 768) {
      setVisibleCount(12);
    }

    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const totalFrames = Array.from({ length: 80 }, (_, i) => ({
    id: i + 1,
    label: `Look ${String(i + 1).padStart(2, "0")}`,
  }));

  const desktopFrameRows = [
    totalFrames.slice(0, 40),
    totalFrames.slice(40, 80),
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
    setVisibleCount((prev) => Math.min(prev + increment, 80));
  };

  return (
    <AspectWrapper>
      <div
        ref={containerRef}
        className="relative w-full px-4 py-10 md:px-0 md:py-20 xl:py-24 flex flex-col gap-6 md:gap-10 xl:gap-12 overflow-visible"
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
            Product images
          </h2>
          <span className="hidden md:block type-meta ink-muted tabular-nums">
            80 garment looks / Scroll to glide or click to preview
          </span>
          <span className="block md:hidden text-xs ink-muted tabular-nums">
            Showing {visibleFrames.length} of 80 looks, tap any image to preview
          </span>
        </div>

        {/* Desktop 2-Row Compact Scroll-Pinned Lookbook Showcase */}
        <div className="hidden md:flex flex-col gap-4 w-full">
          <div className="flex flex-col gap-3.5 w-full">
            {desktopFrameRows.map((rowFrames, rowIdx) => (
              <div
                key={rowIdx}
                ref={(el) => {
                  rowViewportRefs.current[rowIdx] = el;
                }}
                className="w-full overflow-hidden py-1"
              >
                <div
                  ref={(el) => {
                    rowTrackRefs.current[rowIdx] = el;
                  }}
                  className="flex w-full will-change-transform"
                >
                  {rowFrames.map((frame) => (
                    <div
                      key={frame.id}
                      className="shrink-0 w-1/6 lg:w-[12.5%] xl:w-[10%] px-2 select-none"
                    >
                      <PinterestFrameItem
                        id={frame.id}
                        label={frame.label}
                        aspectClass="aspect-[3/4]"
                        enableMobileReveal={false}
                        onSelect={setSelectedLookId}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-6 pt-1 md:px-12 lg:px-16 xl:px-24">
            <div className="flex items-center gap-4">
              <div className="tonal-well h-1.5 w-44 lg:w-56 shrink-0 rounded-full overflow-hidden">
                <div
                  ref={progressFillRef}
                  className="accent-bg h-full w-full origin-left"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
              <span className="type-meta ink-muted whitespace-nowrap">
                Scroll through all 80 looks / Click any frame for lightbox
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => stepPinnedScroll(-1)}
                aria-label="Scroll looks backward"
                className="tonal-well w-11 h-11 rounded-full flex items-center justify-center ink-primary active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => stepPinnedScroll(1)}
                aria-label="Scroll looks forward"
                className="tonal-well w-11 h-11 rounded-full flex items-center justify-center ink-primary active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile 3-Column Masonry Lookbook */}
        <div className="grid md:hidden grid-cols-3 gap-2.5 w-full items-start">
          {Array.from({ length: 3 }, (_, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-2.5 w-full">
              {visibleFrames
                .filter((_, idx) => idx % 3 === colIdx)
                .map((frame, itemIdx) => {
                  const patterns = aspectPatterns[colIdx];
                  const aspect = patterns[itemIdx % patterns.length];
                  return (
                    <PinterestFrameItem
                      key={frame.id}
                      id={frame.id}
                      label={frame.label}
                      aspectClass={aspect}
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
                  Look {String(selectedLookId).padStart(2, "0")} · {selectedLookId} /{" "}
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

              <div
                className="relative w-full aspect-[3/4] max-h-[68dvh] rounded-2xl overflow-hidden shadow-xl"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, #ffffff 0%, #f4f4f6 45%, #e6e8ee 100%)",
                }}
              >
                <LightboxImage
                  id={selectedLookId}
                  label={`Look ${String(selectedLookId).padStart(2, "0")}`}
                />
              </div>

              <div className="flex items-center justify-center gap-4 pt-1">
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
            </div>
          </div>,
          document.body
        )}
    </AspectWrapper>
  );
};
