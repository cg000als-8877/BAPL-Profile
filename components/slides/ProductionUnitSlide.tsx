"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { AspectWrapper } from "../AspectWrapper";
import { TiltSurface } from "../TiltSurface";
import {
  DustBuildingHandle,
  DustBuildingStage,
} from "../DustBuildingStage";
import { useMobileReveal } from "@/hooks/useMobileReveal";
import { MobileCounter } from "../MobileCounter";
import { Phone } from "lucide-react";

interface SlideProps {
  isActive: boolean;
  onNext?: () => void;
}

interface SpecItem {
  label: string;
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  unit: string;
}

const FACILITY_SPECS: SpecItem[] = [
  { label: "Monthly output capacity", target: 300000, unit: "pcs / mo" },
  { label: "Floor space", target: 38000, unit: "sq. ft." },
  {
    label: "Annual turnover",
    target: 10,
    prefix: "$",
    suffix: "M",
    decimals: 2,
    unit: "export USD",
  },
  { label: "Manpower", target: 700, suffix: "+", unit: "workforce + 35 staff" },
];

export const ProductionUnitSlide: React.FC<SlideProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const tiltStageRef = useRef<HTMLDivElement>(null);
  const buildingTiltRef = useRef<HTMLDivElement>(null);
  const buildingShadowRef = useRef<HTMLDivElement>(null);
  const dustBuildingRef = useRef<DustBuildingHandle>(null);
  const badgesColumnRef = useRef<HTMLDivElement>(null);

  useMobileReveal(containerRef);

  // Desktop GSAP entrance for the 3D building & staggered badges
  useEffect(() => {
    const stage = tiltStageRef.current;
    const badgesCol = badgesColumnRef.current;
    if (!stage || !badgesCol || typeof window === "undefined") return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const items = Array.from(
          badgesCol.querySelectorAll<HTMLElement>("[data-unit-item]")
        );
        let tl: gsap.core.Timeline | null = null;

        const playEntrance = () => {
          tl?.kill();
          tl = gsap.timeline();

          tl.fromTo(
            stage,
            { autoAlpha: 0, y: 28, scale: 0.96 },
            { autoAlpha: 1, y: 0, scale: 1, duration: 1.15, ease: "expo.out" },
            0
          );

          if (items.length > 0) {
            tl.fromTo(
              items,
              { autoAlpha: 0, y: 20 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.95,
                stagger: 0.1,
                ease: "expo.out",
              },
              0.12
            );
          }
        };

        const observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              playEntrance();
              observer.disconnect();
            }
          },
          { threshold: 0.18 }
        );

        observer.observe(stage);

        return () => {
          observer.disconnect();
          tl?.kill();
        };
      }
    );

    return () => mm.revert();
  }, []);

  // Unified Damped 3D Tilt (Works with Mouse on PC & Finger Touch/Drag on Mobile)
  useEffect(() => {
    const stage = tiltStageRef.current;
    const tiltEl = buildingTiltRef.current;
    const shadowEl = buildingShadowRef.current;
    if (!stage || !tiltEl || typeof window === "undefined") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let targetRx = 0;
    let targetRy = 0;
    let curRx = 0;
    let curRy = 0;
    let isTickerActive = false;
    let cachedRect: DOMRect | null = null;
    let pressStart: { x: number; y: number; time: number } | null = null;

    const refreshRect = () => {
      cachedRect = stage.getBoundingClientRect();
    };

    const startTicker = () => {
      if (!isTickerActive) {
        isTickerActive = true;
        gsap.ticker.add(tick);
      }
    };

    const stopTicker = () => {
      if (isTickerActive) {
        isTickerActive = false;
        gsap.ticker.remove(tick);
      }
    };

    const updateTargetFromPoint = (
      clientX: number,
      clientY: number,
      isTouchInput: boolean
    ) => {
      const rect = cachedRect ?? stage.getBoundingClientRect();
      cachedRect = rect;
      if (rect.width === 0 || rect.height === 0) return;

      const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height - 0.5) * 2));

      const maxY = isTouchInput ? 10 : 6.5;
      const maxX = isTouchInput ? 7.5 : 5;
      targetRy = nx * maxY;
      targetRx = -ny * maxX;
      startTicker();
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      refreshRect();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      refreshRect();
      pressStart = { x: e.clientX, y: e.clientY, time: performance.now() };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      updateTargetFromPoint(e.clientX, e.clientY, false);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !pressStart) return;
      const moved = Math.hypot(e.clientX - pressStart.x, e.clientY - pressStart.y);
      const elapsed = performance.now() - pressStart.time;
      pressStart = null;
      if (moved < 10 && elapsed < 380) {
        dustBuildingRef.current?.trigger(e.clientX, e.clientY);
      }
    };

    const resetTilt = () => {
      cachedRect = null;
      pressStart = null;
      targetRx = 0;
      targetRy = 0;
      if (curRx !== 0 || curRy !== 0) {
        startTicker();
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        refreshRect();
        const t = e.touches[0];
        pressStart = { x: t.clientX, y: t.clientY, time: performance.now() };
        updateTargetFromPoint(t.clientX, t.clientY, true);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updateTargetFromPoint(e.touches[0].clientX, e.touches[0].clientY, true);
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (pressStart && e.changedTouches.length > 0) {
        const t = e.changedTouches[0];
        const moved = Math.hypot(t.clientX - pressStart.x, t.clientY - pressStart.y);
        const elapsed = performance.now() - pressStart.time;
        if (moved < 14 && elapsed < 380) {
          dustBuildingRef.current?.trigger(t.clientX, t.clientY);
        }
      }
      resetTilt();
    };

    const tick = (_t: number, dtMs: number) => {
      const dt = Math.min(Math.max(dtMs * 0.001, 0.001), 0.05);
      const factor = 1 - Math.exp(-9 * dt);
      curRx += (targetRx - curRx) * factor;
      curRy += (targetRy - curRy) * factor;

      if (
        Math.abs(targetRx - curRx) < 0.01 &&
        Math.abs(targetRy - curRy) < 0.01 &&
        Math.abs(curRx) < 0.01 &&
        Math.abs(curRy) < 0.01
      ) {
        curRx = 0;
        curRy = 0;
        tiltEl.style.transform =
          "perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0)";
        if (shadowEl) {
          shadowEl.style.transform = "translate3d(0px, 0px, 0)";
        }
        stopTicker();
        return;
      }

      tiltEl.style.transform = `perspective(1200px) rotateX(${curRx.toFixed(
        2
      )}deg) rotateY(${curRy.toFixed(2)}deg) translateZ(0)`;

      if (shadowEl) {
        shadowEl.style.transform = `translate3d(${(-curRy * 2.1).toFixed(
          1
        )}px, ${(curRx * 1.35).toFixed(1)}px, 0)`;
      }
    };

    stage.addEventListener("pointerenter", onPointerEnter, { passive: true });
    stage.addEventListener("pointerdown", onPointerDown, { passive: true });
    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerup", onPointerUp, { passive: true });
    stage.addEventListener("pointerleave", resetTilt);
    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchmove", onTouchMove, { passive: true });
    stage.addEventListener("touchend", onTouchEnd, { passive: true });
    stage.addEventListener("touchcancel", resetTilt, { passive: true });

    return () => {
      stage.removeEventListener("pointerenter", onPointerEnter);
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", onPointerUp);
      stage.removeEventListener("pointerleave", resetTilt);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchmove", onTouchMove);
      stage.removeEventListener("touchend", onTouchEnd);
      stage.removeEventListener("touchcancel", resetTilt);
      stopTicker();
      tiltEl.style.transform = "";
      if (shadowEl) shadowEl.style.transform = "";
    };
  }, []);

  return (
    <AspectWrapper>
      <div
        ref={containerRef}
        className="relative w-full px-4 py-10 md:px-10 lg:px-16 xl:px-24 md:py-20 flex flex-col gap-6 md:gap-10 overflow-visible"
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
            Production unit
          </h2>
          <span
            data-desktop-split="words"
            className="text-xs md:text-base type-meta ink-muted"
          >
            Chattogram facility blueprint
          </span>
        </div>

        {/* Unified Responsive 3D Tilt Building Stage + Staggered Floating Spec Badges */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 lg:gap-12 items-center w-full">
          {/* Left / Top: Interactive 3D Building Stage (Mouse on PC + Finger Touch/Drag on Mobile) */}
          <div className="md:col-span-7 flex flex-col items-center gap-4 md:gap-6">
            <div
              ref={tiltStageRef}
              data-reveal
              className="relative w-full aspect-[1080/757] max-h-[290px] sm:max-h-[340px] md:max-h-[450px] touch-pan-y select-none cursor-grab active:cursor-grabbing"
            >
              {/* Dynamic Shifting Ground Shadow */}
              <div
                ref={buildingShadowRef}
                aria-hidden="true"
                className="absolute inset-x-[12%] bottom-[4%] h-10 md:h-12 rounded-full opacity-35 pointer-events-none will-change-transform"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(15, 23, 42, 0.52) 0%, rgba(15, 23, 42, 0.16) 45%, transparent 74%)",
                }}
              />
              <div
                ref={buildingTiltRef}
                className="relative w-full h-full will-change-transform"
              >
                <DustBuildingStage
                  ref={dustBuildingRef}
                  shadowRef={buildingShadowRef}
                />
              </div>
            </div>

            {/* Clean Centered Address & Direct Phone CTA */}
            <div
              data-reveal
              className="flex flex-col items-center justify-center gap-2 md:gap-2.5 text-center select-text w-full pt-1"
            >
              <div className="flex flex-col items-center gap-0.5">
                <span className="ink-primary text-sm type-card-title font-semibold">
                  Byzid Apparels (Pvt.) Ltd.
                </span>
                <span className="ink-secondary text-xs type-body">
                  ABM Tower, 671/1, Sholakbahar, Bahaddarhat, Chattogram, Bangladesh
                </span>
              </div>

              <a
                href="tel:008802334451856"
                className="accent-bg mt-1 inline-flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-2.5 rounded-full text-xs md:text-sm type-meta font-semibold active:scale-[0.98] transition-all tabular-nums whitespace-nowrap shadow-sm"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} />
                <span>+880-02334451856</span>
              </a>
            </div>
          </div>

          {/* Right / Bottom: Staggered Frosted-Glass Metric Badges with 3D Hover & Fingertip Tilt */}
          <div
            ref={badgesColumnRef}
            className="md:col-span-5 flex flex-col gap-3 md:gap-4"
          >
            {FACILITY_SPECS.map((spec, idx) => (
              <div
                key={spec.label}
                data-reveal
                data-unit-item
                className={
                  idx % 2 === 1
                    ? "ml-4 md:ml-0 lg:ml-6"
                    : "mr-4 md:mr-0 lg:mr-6"
                }
              >
                <TiltSurface
                  perspective={560}
                  maxRotateX={16}
                  maxRotateY={22}
                  activeScale={1.03}
                  className="tonal-card px-5 py-4 md:px-6 md:py-4.5 rounded-2xl flex items-center justify-between gap-4"
                >
                  <div className="relative z-10 min-w-0">
                    <div className="accent-text text-xs sm:text-sm type-body font-medium leading-snug">
                      {spec.label}
                    </div>
                    <div className="ink-muted text-[11px] sm:text-xs type-meta mt-0.5">
                      {spec.unit}
                    </div>
                  </div>

                  <div className="relative z-10 ink-primary text-xl sm:text-2xl type-kpi font-semibold tabular-nums whitespace-nowrap shrink-0">
                    <MobileCounter
                      target={spec.target}
                      prefix={spec.prefix}
                      suffix={spec.suffix}
                      decimals={spec.decimals}
                      desktopAnimate
                    />
                  </div>
                </TiltSurface>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AspectWrapper>
  );
};
