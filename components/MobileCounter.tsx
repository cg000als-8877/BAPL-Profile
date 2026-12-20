"use client";

import React, { useEffect, useRef, useState } from "react";

interface MobileCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  useCommas?: boolean;
  durationMs?: number;
  desktopAnimate?: boolean;
}

/**
 * Smoothly animates KPI numbers on mobile (< 768px) when scrolled into view.
 * Desktop (>= 768px) renders static unless desktopAnimate is enabled.
 */
export const MobileCounter: React.FC<MobileCounterProps> = ({
  target,
  prefix = "",
  suffix = "",
  decimals = 0,
  useCommas = true,
  durationMs = 1450,
  desktopAnimate = false,
}) => {
  const formatValue = (val: number) => {
    const fixed = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
    if (!useCommas) return `${prefix}${fixed}${suffix}`;
    const [intPart, decPart] = fixed.split(".");
    const withCommas = Number(intPart).toLocaleString("en-US");
    return `${prefix}${decPart ? `${withCommas}.${decPart}` : withCommas}${suffix}`;
  };

  const [display, setDisplay] = useState(() => formatValue(target));
  const spanRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || typeof window === "undefined") return;

    const isMobile = window.innerWidth < 768;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if ((!isMobile && !desktopAnimate) || prefersReduced) {
      setDisplay(formatValue(target));
      return;
    }

    let rafId = 0;

    const runCount = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        // Smooth easeOutQuart curve
        const eased = 1 - Math.pow(1 - progress, 4);
        setDisplay(formatValue(target * eased));

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplay(formatValue(target));
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          runCount();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, prefix, suffix, decimals, useCommas, durationMs, desktopAnimate]);

  return (
    <span ref={spanRef} className="tabular-nums">
      {display}
    </span>
  );
};
