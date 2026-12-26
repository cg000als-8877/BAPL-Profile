"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { Sun, Moon } from "lucide-react";

function getRegionalAutoTheme(): "night" | "day" {
  const hour = new Date().getHours();
  return hour >= 18 || hour < 5 ? "night" : "day";
}

function resolveInitialTheme(): "night" | "day" {
  const auto = getRegionalAutoTheme();
  try {
    const saved = localStorage.getItem("bapl-theme");
    const savedPeriod = localStorage.getItem("bapl-theme-period");
    if ((saved === "day" || saved === "night") && savedPeriod === auto) {
      return saved;
    }
    if (savedPeriod && savedPeriod !== auto) {
      localStorage.removeItem("bapl-theme");
      localStorage.removeItem("bapl-theme-period");
    }
  } catch {
    // ignore storage errors
  }
  return auto;
}

export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<"night" | "day">("day");
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const livePosRef = useRef<{ x: number; y: number } | null>(null);
  const isDraggingRef = useRef(false);
  const startPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const startTouchRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const startTimeRef = useRef<number>(0);
  const hasDraggedRef = useRef(false);
  const lastToggleTimeRef = useRef<number>(0);

  const applyTheme = useCallback((mode: "night" | "day") => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    const body = document.body;

    root.setAttribute("data-theme", mode);
    if (body) body.setAttribute("data-theme", mode);

    root.classList.remove("light", "dark", "day-mode", "night-mode");
    if (mode === "day") {
      root.classList.add("light", "day-mode");
      if (body) {
        body.classList.remove("dark", "night-mode");
        body.classList.add("light", "day-mode");
      }
    } else {
      root.classList.add("dark", "night-mode");
      if (body) {
        body.classList.remove("light", "day-mode");
        body.classList.add("dark", "night-mode");
      }
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const now = Date.now();
    // Debounce to prevent ghost click / double-firing on mobile touch devices
    if (now - lastToggleTimeRef.current < 400) {
      return;
    }
    lastToggleTimeRef.current = now;

    setTheme((prevTheme) => {
      const nextTheme = prevTheme === "night" ? "day" : "night";
      try {
        localStorage.setItem("bapl-theme", nextTheme);
        localStorage.setItem("bapl-theme-period", getRegionalAutoTheme());
      } catch {
        // ignore
      }
      applyTheme(nextTheme);
      return nextTheme;
    });
  }, [applyTheme]);

  useEffect(() => {
    setMounted(true);
    const initialTheme = resolveInitialTheme();
    setTheme(initialTheme);
    applyTheme(initialTheme);

    // Re-check every minute so open tabs auto-switch right at 6:00 PM / 5:00 AM local time
    const clockInterval = window.setInterval(() => {
      const auto = getRegionalAutoTheme();
      try {
        const savedPeriod = localStorage.getItem("bapl-theme-period");
        if (savedPeriod === auto) return;
        if (savedPeriod) {
          localStorage.removeItem("bapl-theme");
          localStorage.removeItem("bapl-theme-period");
        }
      } catch {
        // ignore
      }
      setTheme((prev) => {
        if (prev === auto) return prev;
        applyTheme(auto);
        return auto;
      });
    }, 60_000);

    // Initial position: Bottom-right corner (16-20px from screen edges)
    const initPos = {
      x: Math.max(16, window.innerWidth - 64),
      y: Math.max(16, window.innerHeight - 76),
    };
    livePosRef.current = initPos;
    setPosition(initPos);

    const handleResize = () => {
      setPosition((prev) => {
        const next = !hasDraggedRef.current || !prev
          ? {
              x: Math.max(16, window.innerWidth - 64),
              y: Math.max(16, window.innerHeight - 76),
            }
          : {
              x: Math.min(Math.max(12, prev.x), window.innerWidth - 60),
              y: Math.min(Math.max(12, prev.y), window.innerHeight - 72),
            };
        livePosRef.current = next;
        return next;
      });
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.clearInterval(clockInterval);
      window.removeEventListener("resize", handleResize);
    };
  }, [applyTheme]);

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    startTimeRef.current = Date.now();
    startTouchRef.current = { x: touch.clientX, y: touch.clientY };
    startPosRef.current = position || { x: window.innerWidth - 60, y: window.innerHeight - 90 };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current) return;
    const touch = e.touches[0];
    const dx = touch.clientX - startTouchRef.current.x;
    const dy = touch.clientY - startTouchRef.current.y;

    // Generous threshold to distinguish between a tap vs intentional drag
    if (Math.hypot(dx, dy) > 12) {
      hasDraggedRef.current = true;
    }

    const newX = Math.min(Math.max(8, startPosRef.current.x + dx), window.innerWidth - 56);
    const newY = Math.min(Math.max(8, startPosRef.current.y + dy), window.innerHeight - 56);

    livePosRef.current = { x: newX, y: newY };
    if (wrapperRef.current) {
      wrapperRef.current.style.transform = `translate3d(${newX}px, ${newY}px, 0)`;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (livePosRef.current) setPosition(livePosRef.current);

    const duration = Date.now() - startTimeRef.current;
    if (!hasDraggedRef.current || duration < 250) {
      e.preventDefault();
      toggleTheme();
    }
  };

  // Mouse handlers (for desktop testing / dragging)
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    startTimeRef.current = Date.now();
    startTouchRef.current = { x: e.clientX, y: e.clientY };
    startPosRef.current = position || { x: window.innerWidth - 60, y: window.innerHeight - 90 };

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const dx = moveEvent.clientX - startTouchRef.current.x;
      const dy = moveEvent.clientY - startTouchRef.current.y;

      if (Math.hypot(dx, dy) > 8) {
        hasDraggedRef.current = true;
      }

      const newX = Math.min(Math.max(8, startPosRef.current.x + dx), window.innerWidth - 56);
      const newY = Math.min(Math.max(8, startPosRef.current.y + dy), window.innerHeight - 56);

      livePosRef.current = { x: newX, y: newY };
      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `translate3d(${newX}px, ${newY}px, 0)`;
      }
    };

    const handleMouseUp = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        if (livePosRef.current) setPosition(livePosRef.current);
        const duration = Date.now() - startTimeRef.current;
        if (!hasDraggedRef.current || duration < 250) {
          toggleTheme();
        }
      }
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  if (!mounted || !position) return null;

  return (
    <div
      ref={wrapperRef}
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        zIndex: 9999,
        touchAction: "none",
      }}
      className="no-print select-none cursor-grab active:cursor-grabbing"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      title={`Tap or drag to switch to ${theme === "night" ? "Day" : "Night"} Mode`}
    >
      <button
        type="button"
        aria-label={`Switch to ${theme === "night" ? "Day" : "Night"} Mode`}
        onClick={(e) => {
          // If click was triggered without drag, ensure toggle
          if (!hasDraggedRef.current) {
            e.stopPropagation();
            toggleTheme();
          }
        }}
        className={`w-11 h-11 rounded-full flex items-center justify-center border-0 backdrop-blur-md transition-transform duration-150 active:scale-95 pointer-events-auto ${
          theme === "day"
            ? "bg-white/80 text-[#0f172a] shadow-[0_2px_8px_rgba(15,23,42,0.08),_0_8px_20px_-4px_rgba(15,23,42,0.14)]"
            : "bg-[#202631]/80 text-[#eef1f6] shadow-[0_8px_20px_-4px_rgba(0,0,0,0.6)]"
        }`}
      >
        {theme === "day" ? (
          <Sun className="w-5 h-5 pointer-events-none" strokeWidth={1.5} />
        ) : (
          <Moon className="w-5 h-5 pointer-events-none" strokeWidth={1.5} />
        )}
      </button>
    </div>
  );
};
