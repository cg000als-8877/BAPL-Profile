"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

function damp(a: number, b: number, lambda: number, dt: number): number {
  return a + (b - a) * (1 - Math.exp(-lambda * dt));
}

export const DesktopCursor: React.FC = () => {
  const primaryRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const trailPathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const primaryEl = primaryRef.current;
        const followerEl = followerRef.current;
        const trailEl = trailPathRef.current;
        if (!primaryEl || !followerEl || !trailEl) return;

        let targetX = window.innerWidth * 0.5;
        let targetY = window.innerHeight * 0.5;
        let primaryX = targetX;
        let primaryY = targetY;
        let midX = targetX;
        let midY = targetY;
        let followerX = targetX;
        let followerY = targetY;
        let rotation = 0;
        let isVisible = false;
        let idleTimer: number | null = null;

        const setOpacity = (visible: boolean) => {
          const val = visible ? "1" : "0";
          primaryEl.style.opacity = val;
          followerEl.style.opacity = val;
          trailEl.style.opacity = visible ? "0.72" : "0";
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

          primaryEl.setAttribute("data-hover", hoverMode);
          followerEl.setAttribute("data-hover", hoverMode);
          primaryEl.setAttribute("data-dragging", isDraggingSlider ? "true" : "false");
          followerEl.setAttribute("data-dragging", isDraggingSlider ? "true" : "false");
        };

        const onPointerMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          targetX = e.clientX;
          targetY = e.clientY;
          if (!isVisible) {
            primaryX = targetX;
            primaryY = targetY;
            midX = targetX;
            midY = targetY;
            followerX = targetX;
            followerY = targetY;
            isVisible = true;
            setOpacity(true);
          }
          syncHoverState(e.target);
          resetIdleTimer();
        };

        const onPointerDown = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          primaryEl.setAttribute("data-pressed", "true");
          followerEl.setAttribute("data-pressed", "true");
          syncHoverState(e.target);
          resetIdleTimer();
        };

        const onPointerUp = () => {
          primaryEl.setAttribute("data-pressed", "false");
          followerEl.setAttribute("data-pressed", "false");
          const isDraggingSlider =
            document.body.getAttribute("data-smooothy-dragging") === "true";
          primaryEl.setAttribute("data-dragging", isDraggingSlider ? "true" : "false");
          followerEl.setAttribute("data-dragging", isDraggingSlider ? "true" : "false");
        };

        const onMouseLeave = () => {
          isVisible = false;
          setOpacity(false);
        };

        const onSliderDragChange = () => {
          const isDragging =
            document.body.getAttribute("data-smooothy-dragging") === "true";
          primaryEl.setAttribute("data-dragging", isDragging ? "true" : "false");
          followerEl.setAttribute("data-dragging", isDragging ? "true" : "false");
        };

        const tick = (_time: number, deltaTime: number) => {
          if (!isVisible) return;
          const dt = Math.min(Math.max(deltaTime * 0.001, 0.001), 0.05);

          primaryX = damp(primaryX, targetX, 11, dt);
          primaryY = damp(primaryY, targetY, 11, dt);
          midX = damp(midX, primaryX, 7.2, dt);
          midY = damp(midY, primaryY, 7.2, dt);
          followerX = damp(followerX, targetX, 4.6, dt);
          followerY = damp(followerY, targetY, 4.6, dt);

          const dx = targetX - primaryX;
          const targetRotation = Math.max(-14, Math.min(14, dx * 0.16));
          rotation = damp(rotation, targetRotation, 7, dt);

          primaryEl.style.transform = `translate3d(${primaryX.toFixed(2)}px, ${primaryY.toFixed(2)}px, 0) rotate(${rotation.toFixed(2)}deg)`;
          followerEl.style.transform = `translate3d(${followerX.toFixed(2)}px, ${followerY.toFixed(2)}px, 0)`;

          // Silk trailing thread flowing out from the eye of the needle
          const rad = (rotation * Math.PI) / 180;
          const eyeOffsetX = 14 + 11 * Math.cos(rad) - 24 * Math.sin(rad);
          const eyeOffsetY = 11 + 11 * Math.sin(rad) + 24 * Math.cos(rad);
          const startX = primaryX + eyeOffsetX;
          const startY = primaryY + eyeOffsetY;
          const endX = followerX + 24;
          const endY = followerY + 34;
          const ctrlX = midX + 30;
          const ctrlY = midY + 42;

          trailEl.setAttribute(
            "d",
            `M ${startX.toFixed(1)} ${startY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`
          );
        };

        setOpacity(false);
        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("pointerdown", onPointerDown, { passive: true });
        window.addEventListener("pointerup", onPointerUp, { passive: true });
        document.addEventListener("mouseleave", onMouseLeave);
        window.addEventListener("smooothy:drag", onSliderDragChange);
        gsap.ticker.add(tick);

        return () => {
          if (idleTimer !== null) {
            window.clearTimeout(idleTimer);
          }
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("pointerdown", onPointerDown);
          window.removeEventListener("pointerup", onPointerUp);
          document.removeEventListener("mouseleave", onMouseLeave);
          window.removeEventListener("smooothy:drag", onSliderDragChange);
          gsap.ticker.remove(tick);
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div aria-hidden="true" className="desktop-cursor-layer">
      {/* Live Trailing Silk Thread */}
      <svg className="desktop-cursor-trail-svg" width="100%" height="100%">
        <path
          ref={trailPathRef}
          className="desktop-cursor-thread-trail"
          fill="none"
          strokeWidth="1.8"
          strokeLinecap="round"
          style={{ opacity: 0 }}
        />
      </svg>

      {/* Soft Damped Swatch Halo */}
      <div
        ref={followerRef}
        className="desktop-cursor-node"
        data-hover="default"
        data-pressed="false"
        data-dragging="false"
        style={{ opacity: 0 }}
      >
        <div className="desktop-cursor-follower-shape" />
      </div>

      {/* Precision Sewing Needle & Looped Thread Emblem */}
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
            viewBox="0 0 42 42"
            className="w-[38px] h-[38px] overflow-visible"
            fill="none"
          >
            {/* Thread passing behind needle eye */}
            <path
              d="M 8.5 34.2 C 6.2 33.4 7.4 29.8 11.8 29.4"
              className="needle-thread-stroke"
              strokeWidth="2.1"
              strokeLinecap="round"
            />

            {/* Metallic Tapered Sewing Needle Shaft */}
            <path
              d="M 4.5 3.6 C 4.1 2.5 5.4 2.1 6.3 3.3 L 18.2 25.0 C 20.0 28.5 18.8 32.4 15.8 33.6 C 12.9 34.6 9.8 32.5 8.8 28.8 Z"
              className="needle-body-fill needle-body-edge"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />

            {/* Needle Inner Specular Sheen */}
            <path
              d="M 6.2 6.8 L 12.8 21.8"
              className="needle-sheen-stroke"
              strokeWidth="1.1"
              strokeLinecap="round"
            />

            {/* Elongated Eye Cutout */}
            <ellipse
              cx="13.7"
              cy="28.1"
              rx="1.65"
              ry="3.9"
              transform="rotate(-22 13.7 28.1)"
              className="needle-eye-cutout"
              strokeWidth="1"
            />

            {/* Thread Looping Through Eye into Graceful Heart-Loop Silhouette */}
            <path
              d="M 12.4 28.4 C 17.5 29.8 21.8 27.6 25.2 23.0 C 27.8 19.6 31.8 21.2 31.2 24.4 C 30.8 26.8 28.4 28.0 26.4 28.8 C 29.2 30.0 32.6 31.0 34.4 28.4"
              className="needle-thread-stroke"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
