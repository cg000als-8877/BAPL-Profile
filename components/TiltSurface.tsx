"use client";

import React, { useRef } from "react";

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
 * Interactive 3D fingertip & pointer tilt card surface with a live radial sheen
 * and smooth spring-back on release. Preserves vertical touch scrolling (pan-y).
 */
export const TiltSurface: React.FC<TiltSurfaceProps> = ({
  children,
  className = "",
  perspective = 560,
  maxRotateX = 18,
  maxRotateY = 24,
  activeScale = 1.03,
  sheenOpacity = 0.38,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  const applyTilt = (clientX: number, clientY: number) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nx = Math.max(
      -1,
      Math.min(1, ((clientX - rect.left) / rect.width - 0.5) * 2)
    );
    const ny = Math.max(
      -1,
      Math.min(1, ((clientY - rect.top) / rect.height - 0.5) * 2)
    );
    const rx = -ny * maxRotateX;
    const ry = nx * maxRotateY;

    card.style.transition = "transform 65ms linear";
    card.style.transform = `perspective(${perspective}px) rotateX(${rx.toFixed(
      1
    )}deg) rotateY(${ry.toFixed(1)}deg) scale(${activeScale})`;

    if (sheenRef.current) {
      const px = ((nx + 1) * 50).toFixed(0);
      const py = ((ny + 1) * 50).toFixed(0);
      sheenRef.current.style.opacity = "1";
      sheenRef.current.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(255,255,255,${sheenOpacity}) 0%, transparent 65%)`;
    }
  };

  const resetTilt = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transition = "transform 460ms cubic-bezier(0.22, 1, 0.36, 1)";
      card.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale(1)`;
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onTouchStart={(e) =>
        e.touches[0] && applyTilt(e.touches[0].clientX, e.touches[0].clientY)
      }
      onTouchMove={(e) =>
        e.touches[0] && applyTilt(e.touches[0].clientX, e.touches[0].clientY)
      }
      onTouchEnd={resetTilt}
      onTouchCancel={resetTilt}
      onPointerDown={(e) => applyTilt(e.clientX, e.clientY)}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse" || e.buttons > 0) {
          applyTilt(e.clientX, e.clientY);
        }
      }}
      onPointerUp={resetTilt}
      onPointerCancel={resetTilt}
      onPointerLeave={resetTilt}
      className={`relative overflow-hidden touch-pan-y select-none will-change-transform ${className}`}
    >
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="absolute inset-0 z-20 pointer-events-none opacity-0 transition-opacity duration-200"
      />
      {children}
    </div>
  );
};
