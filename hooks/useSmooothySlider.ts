"use client";

import { useEffect, useRef, useCallback, RefObject } from "react";
import gsap from "gsap";
import SmooothyCore, { damp } from "smooothy";

export function useSmooothySlider(
  wrapperRef: RefObject<HTMLDivElement | null>,
  itemInnerRefs: RefObject<(HTMLElement | null)[]>,
  deps: unknown[] = []
) {
  const sliderRef = useRef<SmooothyCore | null>(null);
  const dragDistanceRef = useRef(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        let lerpedSpeed = 0;
        let lastDragState = false;
        let pointerDownX = 0;
        let isPointerTracking = false;

        const onPointerDown = (e: PointerEvent) => {
          pointerDownX = e.clientX;
          dragDistanceRef.current = 0;
          isPointerTracking = true;
        };

        const onPointerMove = (e: PointerEvent) => {
          if (!isPointerTracking) return;
          dragDistanceRef.current = Math.max(
            dragDistanceRef.current,
            Math.abs(e.clientX - pointerDownX)
          );
        };

        const onPointerEnd = () => {
          isPointerTracking = false;
        };

        wrapper.addEventListener("pointerdown", onPointerDown, { passive: true });
        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("pointerup", onPointerEnd, { passive: true });
        window.addEventListener("pointercancel", onPointerEnd, { passive: true });

        const slider = new SmooothyCore(wrapper, {
          infinite: true,
          snap: true,
          lerpFactor: 0.27,
          snapStrength: 0.1,
          speedDecay: 0.85,
          dragSensitivity: 0.005,
          onUpdate: (instance) => {
            const dt = Math.min(Math.max(instance.deltaTime || 0.016, 0.001), 0.05);
            lerpedSpeed = damp(lerpedSpeed, instance.speed, 8, dt);

            if (instance.isDragging !== lastDragState) {
              lastDragState = instance.isDragging;
              wrapper.setAttribute(
                "data-dragging",
                instance.isDragging ? "true" : "false"
              );
              document.body.setAttribute(
                "data-smooothy-dragging",
                instance.isDragging ? "true" : "false"
              );
              window.dispatchEvent(new Event("smooothy:drag"));
            }

            const speedMagnitude = Math.abs(lerpedSpeed);
            const scale = Math.max(0.955, 1 - speedMagnitude * 0.015);

            itemInnerRefs.current.forEach((innerEl, idx) => {
              if (!innerEl) return;
              const pVal = instance.parallaxValues?.[idx] ?? 0;
              const shiftX = Math.max(-18, Math.min(18, pVal * lerpedSpeed * 4.5));
              innerEl.style.transform = `translate3d(${shiftX.toFixed(
                2
              )}px, 0, 0) scale(${scale.toFixed(4)})`;
            });
          },
        });

        slider.init();
        sliderRef.current = slider;

        const tick = () => {
          slider.update();
        };

        gsap.ticker.add(tick);

        return () => {
          gsap.ticker.remove(tick);
          wrapper.removeEventListener("pointerdown", onPointerDown);
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("pointerup", onPointerEnd);
          window.removeEventListener("pointercancel", onPointerEnd);

          wrapper.setAttribute("data-dragging", "false");
          document.body.setAttribute("data-smooothy-dragging", "false");
          window.dispatchEvent(new Event("smooothy:drag"));

          itemInnerRefs.current.forEach((innerEl) => {
            if (innerEl) {
              innerEl.style.transform = "";
            }
          });

          slider.paused = true;
          slider.destroy();
          sliderRef.current = null;
        };
      }
    );

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wrapperRef, itemInnerRefs, ...deps]);

  const goPrev = useCallback(() => {
    sliderRef.current?.goToPrev();
  }, []);

  const goNext = useCallback(() => {
    sliderRef.current?.goToNext();
  }, []);

  const shouldSuppressClick = useCallback(() => {
    return dragDistanceRef.current > 6;
  }, []);

  return { goPrev, goNext, shouldSuppressClick };
}
