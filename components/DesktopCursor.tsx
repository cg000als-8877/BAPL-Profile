"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

function damp(a: number, b: number, lambda: number, dt: number): number {
  return a + (b - a) * (1 - Math.exp(-lambda * dt));
}

export const DesktopCursor: React.FC = () => {
  const primaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const primaryEl = primaryRef.current;
        if (!primaryEl) return;

        let targetX = window.innerWidth * 0.5;
        let targetY = window.innerHeight * 0.5;
        let primaryX = targetX;
        let primaryY = targetY;
        let rotation = 0;
        let isVisible = false;
        let isTicking = false;
        let idleTimer: number | null = null;
        let lastTarget: EventTarget | null = null;
        let lastHoverMode = "default";
        let lastDragging = "false";

        const startTicker = () => {
          if (!isTicking) {
            isTicking = true;
            gsap.ticker.add(tick);
          }
        };

        const stopTicker = () => {
          if (isTicking) {
            isTicking = false;
            gsap.ticker.remove(tick);
          }
        };

        const setOpacity = (visible: boolean) => {
          primaryEl.style.opacity = visible ? "1" : "0";
          if (!visible) stopTicker();
        };

        const resetIdleTimer = () => {
          if (idleTimer !== null) {
            window.clearTimeout(idleTimer);
          }
          idleTimer = window.setTimeout(() => {
            isVisible = false;
            setOpacity(false);
          }, 1600);
        };

        const syncHoverState = (target: EventTarget | null) => {
          if (target === lastTarget) return;
          lastTarget = target;
          const el = target instanceof Element ? target : null;
          if (!el) return;

          const slider = el.closest("[data-smooothy-slider]");
          const isDraggingSlider =
            slider?.getAttribute("data-dragging") === "true" ||
            document.body.getAttribute("data-smooothy-dragging") === "true";

          const imageTarget = el.closest('[data-cursor="image"], .slide-catalog button');
          const interactive = el.closest(
            'a, button, [role="button"], input, select, textarea, [data-cursor="interactive"]'
          );

          const hoverMode =
            isDraggingSlider || slider
              ? "slider"
              : imageTarget
              ? "image"
              : interactive
              ? "interactive"
              : "default";

          if (hoverMode !== lastHoverMode) {
            lastHoverMode = hoverMode;
            primaryEl.setAttribute("data-hover", hoverMode);
          }
          const draggingStr = isDraggingSlider ? "true" : "false";
          if (draggingStr !== lastDragging) {
            lastDragging = draggingStr;
            primaryEl.setAttribute("data-dragging", draggingStr);
          }
        };

        const onPointerMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          targetX = e.clientX;
          targetY = e.clientY;
          if (!isVisible) {
            primaryX = targetX;
            primaryY = targetY;
            isVisible = true;
            setOpacity(true);
          }
          startTicker();
          syncHoverState(e.target);
          resetIdleTimer();
        };

        const onPointerDown = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          primaryEl.setAttribute("data-pressed", "true");
          lastTarget = null;
          syncHoverState(e.target);
          resetIdleTimer();
        };

        const onPointerUp = () => {
          primaryEl.setAttribute("data-pressed", "false");
          const isDraggingSlider =
            document.body.getAttribute("data-smooothy-dragging") === "true";
          const draggingStr = isDraggingSlider ? "true" : "false";
          if (draggingStr !== lastDragging) {
            lastDragging = draggingStr;
            primaryEl.setAttribute("data-dragging", draggingStr);
          }
        };

        const onMouseLeave = () => {
          isVisible = false;
          setOpacity(false);
        };

        const onSliderDragChange = () => {
          const isDragging =
            document.body.getAttribute("data-smooothy-dragging") === "true";
          const draggingStr = isDragging ? "true" : "false";
          if (draggingStr !== lastDragging) {
            lastDragging = draggingStr;
            primaryEl.setAttribute("data-dragging", draggingStr);
          }
        };

        const tick = (_time: number, deltaTime: number) => {
          if (!isVisible) return;
          const dt = Math.min(Math.max(deltaTime * 0.001, 0.001), 0.05);

          primaryX = damp(primaryX, targetX, 11, dt);
          primaryY = damp(primaryY, targetY, 11, dt);

          const dx = targetX - primaryX;
          const targetRotation = Math.max(-14, Math.min(14, dx * 0.16));
          rotation = damp(rotation, targetRotation, 7, dt);

          primaryEl.style.transform = `translate3d(${primaryX.toFixed(2)}px, ${primaryY.toFixed(2)}px, 0) rotate(${rotation.toFixed(2)}deg)`;
        };

        setOpacity(false);
        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("pointerdown", onPointerDown, { passive: true });
        window.addEventListener("pointerup", onPointerUp, { passive: true });
        document.addEventListener("mouseleave", onMouseLeave);
        window.addEventListener("smooothy:drag", onSliderDragChange);

        return () => {
          if (idleTimer !== null) {
            window.clearTimeout(idleTimer);
          }
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("pointerdown", onPointerDown);
          window.removeEventListener("pointerup", onPointerUp);
          document.removeEventListener("mouseleave", onMouseLeave);
          window.removeEventListener("smooothy:drag", onSliderDragChange);
          stopTicker();
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div aria-hidden="true" className="desktop-cursor-layer">
      {/* Slim Precision Sewing Needle & Looped Thread Emblem */}
      <div
        ref={primaryRef}
        className="desktop-cursor-node"
        data-hover="default"
        data-pressed="false"
        data-dragging="false"
        style={{ opacity: 0 }}
      >
        <div className="desktop-cursor-primary-shape">
          <svg
            viewBox="0 0 40 40"
            className="w-[36px] h-[36px] overflow-visible"
            fill="none"
          >
            {/* Thread passing behind narrow needle eye */}
            <path
              d="M 10.8 30.8 C 9.2 29.6 11.4 26.8 15.4 26.7"
              className="needle-thread-stroke"
              strokeWidth="1.9"
              strokeLinecap="round"
            />

            {/* Symmetric Narrow Precision Sewing Needle */}
            <g transform="rotate(-24 12 18)">
              <path
                d="M 12 2.2 C 12.6 8.5 14.0 21.0 14.1 27.5 C 14.1 31.2 13.2 33.4 12 33.4 C 10.8 33.4 9.9 31.2 9.9 27.5 C 10.0 21.0 11.4 8.5 12 2.2 Z"
                className="needle-body-fill needle-body-edge"
                strokeWidth="1.05"
                strokeLinejoin="round"
              />
              <path
                d="M 11.3 8.5 L 10.8 22.0"
                className="needle-sheen-stroke"
                strokeWidth="0.85"
                strokeLinecap="round"
              />
              <ellipse
                cx="12"
                cy="27.5"
                rx="0.95"
                ry="3.4"
                className="needle-eye-cutout"
                strokeWidth="0.9"
              />
            </g>

            {/* Thread Looping Through Eye */}
            <path
              d="M 15.4 26.8 C 20.5 27.6 24.4 25.0 26.8 21.2 C 29.0 17.8 32.8 19.6 32.0 22.8 C 31.3 25.2 28.8 26.2 27.2 27.0 C 29.8 28.2 33.2 28.8 34.8 26.4"
              className="needle-thread-stroke"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
