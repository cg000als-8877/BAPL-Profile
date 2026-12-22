"use client";

import React, { useEffect, useRef } from "react";

interface TiltSurfaceProps {
  children: React.ReactNode;
  className?: string;
  perspective?: number;
  maxRotateX?: number;
  maxRotateY?: number;
  activeScale?: number;
  sheenOpacity?: number;
}

/**
 * Hardware-composited 3D fingertip & pointer tilt card surface.
 * Caches card geometry on interaction start, batches transforms via rAF,
 * and translates a static radial sheen layer with GPU translate3d (zero repaint).
 */
export const TiltSurface: React.FC<TiltSurfaceProps> = ({
  children,
  className = "",
  perspective = 560,
  maxRotateX = 18,
  maxRotateY = 24,
  activeScale = 1.03,
  sheenOpacity = 0.34,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number>(0);
  const pendingPointRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const refreshRect = () => {
    if (cardRef.current) {
      rectRef.current = cardRef.current.getBoundingClientRect();
    }
  };

  const flushTilt = () => {
    rafRef.current = 0;
    const pt = pendingPointRef.current;
    const card = cardRef.current;
    if (!pt || !card) return;

    const rect = rectRef.current ?? card.getBoundingClientRect();
    rectRef.current = rect;
    if (rect.width === 0 || rect.height === 0) return;

    const nx = Math.max(-1, Math.min(1, ((pt.x - rect.left) / rect.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, ((pt.y - rect.top) / rect.height - 0.5) * 2));
    const rx = -ny * maxRotateX;
    const ry = nx * maxRotateY;

    card.style.transition = "transform 55ms linear";
    card.style.transform = `perspective(${perspective}px) rotateX(${rx.toFixed(
      1
    )}deg) rotateY(${ry.toFixed(1)}deg) scale(${activeScale})`;

    if (sheenRef.current) {
      sheenRef.current.style.opacity = "1";
      sheenRef.current.style.transform = `translate3d(${(nx * 35).toFixed(
        1
      )}%, ${(ny * 35).toFixed(1)}%, 0)`;
    }
  };

  const scheduleTilt = (clientX: number, clientY: number) => {
    pendingPointRef.current = { x: clientX, y: clientY };
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(flushTilt);
    }
  };

  const resetTilt = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    pendingPointRef.current = null;
    rectRef.current = null;

    const card = cardRef.current;
    if (card) {
      card.style.transition = "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";
      card.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale(1)`;
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onTouchStart={(e) => {
        if (!e.touches[0]) return;
        refreshRect();
        scheduleTilt(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onTouchMove={(e) => {
        if (!e.touches[0]) return;
        scheduleTilt(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onTouchEnd={resetTilt}
      onTouchCancel={resetTilt}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        refreshRect();
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") return;
        refreshRect();
        scheduleTilt(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        scheduleTilt(e.clientX, e.clientY);
      }}
      onPointerUp={(e) => {
        if (e.pointerType === "mouse") resetTilt();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") resetTilt();
      }}
      className={`relative overflow-hidden touch-pan-y select-none will-change-transform ${className}`}
    >
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="absolute -inset-[45%] z-20 pointer-events-none opacity-0 transition-opacity duration-200 will-change-transform"
        style={{
          background: `radial-gradient(circle at center, rgba(255,255,255,${sheenOpacity}) 0%, transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
};
