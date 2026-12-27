"use client";

import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import Image from "next/image";

export interface DustBuildingHandle {
  trigger: (clientX: number, clientY: number) => void;
}

interface DustBuildingStageProps {
  shadowRef?: React.RefObject<HTMLDivElement | null>;
}

interface ParticleBank {
  count: number;
  nx: Float32Array;
  ny: Float32Array;
  vx: Float32Array;
  vy: Float32Array;
  spin: Float32Array;
  size: Float32Array;
  phase: Float32Array;
  isSmoke: Uint8Array;
  colors: string[];
}

const IMG_W = 1080;
const IMG_H = 757;
const SAMPLE_W = 240;
const SAMPLE_H = 168;
const DISPERSE_MS = 1220;
const HOVER_MS = 260;
const REBUILD_MS = 1350;
const TOTAL_MS = DISPERSE_MS + HOVER_MS + REBUILD_MS;

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function buildParticleBank(img: HTMLImageElement): ParticleBank | null {
  const off = document.createElement("canvas");
  off.width = SAMPLE_W;
  off.height = SAMPLE_H;
  const ctx = off.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  ctx.clearRect(0, 0, SAMPLE_W, SAMPLE_H);
  ctx.drawImage(img, 0, 0, SAMPLE_W, SAMPLE_H);
  const { data } = ctx.getImageData(0, 0, SAMPLE_W, SAMPLE_H);

  const step = 3;
  const raw: {
    nx: number;
    ny: number;
    r: number;
    g: number;
    b: number;
    smoke: number;
  }[] = [];

  for (let y = 0; y < SAMPLE_H; y += step) {
    for (let x = 0; x < SAMPLE_W; x += step) {
      const i = (y * SAMPLE_W + x) * 4;
      const a = data[i + 3];
      if (a < 45) continue;

      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const nx = (x + 0.5) / SAMPLE_W;
      const ny = (y + 0.5) / SAMPLE_H;

      raw.push({ nx, ny, r, g, b, smoke: 0 });

      if (((x * 7 + y * 13) & 3) === 0) {
        const sr = Math.min(255, Math.round(r * 0.72 + 56));
        const sg = Math.min(255, Math.round(g * 0.72 + 58));
        const sb = Math.min(255, Math.round(b * 0.72 + 64));
        raw.push({ nx, ny, r: sr, g: sg, b: sb, smoke: 1 });
      }
    }
  }

  const count = raw.length;
  const nxArr = new Float32Array(count);
  const nyArr = new Float32Array(count);
  const vxArr = new Float32Array(count);
  const vyArr = new Float32Array(count);
  const spinArr = new Float32Array(count);
  const sizeArr = new Float32Array(count);
  const phaseArr = new Float32Array(count);
  const smokeArr = new Uint8Array(count);
  const colors: string[] = new Array(count);

  for (let idx = 0; idx < count; idx++) {
    const p = raw[idx];
    nxArr[idx] = p.nx;
    nyArr[idx] = p.ny;
    smokeArr[idx] = p.smoke;
    phaseArr[idx] = ((idx * 1.6180339) % 1) * Math.PI * 2;
    spinArr[idx] = (((idx * 29) % 100) / 100 - 0.5) * 2;

    if (p.smoke) {
      vxArr[idx] = (((idx * 17) % 100) / 100 - 0.45) * 1.35;
      vyArr[idx] = -0.35 - (((idx * 31) % 100) / 100) * 1.15;
      sizeArr[idx] = 5.5 + ((idx * 13) % 7);
      colors[idx] = `rgb(${p.r},${p.g},${p.b})`;
    } else {
      vxArr[idx] = (((idx * 23) % 100) / 100 - 0.5) * 1.2;
      vyArr[idx] = -0.18 - (((idx * 41) % 100) / 100) * 0.95;
      sizeArr[idx] = 1.9 + (((idx * 19) % 10) / 10) * 1.25;
      colors[idx] = `rgb(${p.r},${p.g},${p.b})`;
    }
  }

  return {
    count,
    nx: nxArr,
    ny: nyArr,
    vx: vxArr,
    vy: vyArr,
    spin: spinArr,
    size: sizeArr,
    phase: phaseArr,
    isSmoke: smokeArr,
    colors,
  };
}

export const DustBuildingStage = forwardRef<
  DustBuildingHandle,
  DustBuildingStageProps
>(function DustBuildingStage({ shadowRef }, ref) {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dayBankRef = useRef<ParticleBank | null>(null);
  const nightBankRef = useRef<ParticleBank | null>(null);
  const rafRef = useRef<number>(0);
  const isPlayingRef = useRef(false);

  // Sample both day & night building pixel colors once (offscreen, background alpha ignored)
  useEffect(() => {
    if (typeof window === "undefined") return;
    let cancelled = false;

    const loadBank = (
      src: string,
      target: React.MutableRefObject<ParticleBank | null>
    ) => {
      const img = new window.Image();
      img.src = src;
      img.onload = () => {
        if (cancelled) return;
        target.current = buildParticleBank(img);
      };
    };

    loadBank("/018877.webp", dayBankRef);
    loadBank("/018877%20night%20mode.webp", nightBankRef);

    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      trigger: (clientX: number, clientY: number) => {
        const imgWrap = imageWrapRef.current;
        const canvas = canvasRef.current;
        const isNight =
          document.documentElement.getAttribute("data-theme") !== "day";
        const bank = isNight
          ? nightBankRef.current ?? dayBankRef.current
          : dayBankRef.current ?? nightBankRef.current;
        if (!imgWrap || !canvas || !bank) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          return;
        }
        if (isPlayingRef.current) return;

        const wrapRect = imgWrap.getBoundingClientRect();
        const localW = imgWrap.offsetWidth || wrapRect.width;
        const localH = imgWrap.offsetHeight || wrapRect.height;
        if (localW === 0 || localH === 0) return;

        // Compute exact object-contain box matching /018877.webp in local space
        const imgAspect = IMG_W / IMG_H;
        const boxAspect = localW / localH;
        let drawW = localW;
        let drawH = localH;
        let offsetX = 0;
        let offsetY = 0;
        if (boxAspect > imgAspect) {
          drawW = localH * imgAspect;
          offsetX = (localW - drawW) * 0.5;
        } else {
          drawH = localW / imgAspect;
          offsetY = (localH - drawH) * 0.5;
        }

        // Expanded canvas (-18% X, -24% Y) lets smoke & dust travel freely outside box edges
        const padX = Math.round(localW * 0.18);
        const padY = Math.round(localH * 0.24);
        const totalW = Math.round(localW + padX * 2);
        const totalH = Math.round(localH + padY * 2);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.round(totalW * dpr);
        canvas.height = Math.round(totalH * dpr);
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const tapNx = Math.max(
          0,
          Math.min(1, (clientX - wrapRect.left - offsetX) / drawW)
        );
        const tapNy = Math.max(
          0,
          Math.min(1, (clientY - wrapRect.top - offsetY) / drawH)
        );

        const count = bank.count;
        const distances = new Float32Array(count);
        let maxDist = 0.01;
        for (let i = 0; i < count; i++) {
          const dx = bank.nx[i] - tapNx;
          const dy = bank.ny[i] - tapNy;
          const d = Math.hypot(dx, dy);
          distances[i] = d;
          if (d > maxDist) maxDist = d;
        }
        for (let i = 0; i < count; i++) {
          distances[i] /= maxDist;
        }

        const scaleUnit = Math.max(drawW / SAMPLE_W, 1.4);
        const spreadX = drawW * 0.34;
        const spreadY = drawH * 0.42;

        isPlayingRef.current = true;
        imgWrap.style.opacity = "0";
        canvas.style.opacity = "1";

        const startTime = performance.now();

        const renderFrame = (now: number) => {
          const elapsed = now - startTime;
          if (elapsed >= TOTAL_MS) {
            ctx.clearRect(0, 0, totalW, totalH);
            canvas.style.opacity = "0";
            imgWrap.style.opacity = "1";
            if (shadowRef?.current) {
              shadowRef.current.style.opacity = "0.35";
            }
            isPlayingRef.current = false;
            rafRef.current = 0;
            return;
          }

          ctx.clearRect(0, 0, totalW, totalH);

          let phaseRatio = 0;
          let isReverse = false;
          if (elapsed < DISPERSE_MS) {
            phaseRatio = elapsed / DISPERSE_MS;
          } else if (elapsed < DISPERSE_MS + HOVER_MS) {
            phaseRatio = 1;
          } else {
            isReverse = true;
            phaseRatio = 1 - (elapsed - DISPERSE_MS - HOVER_MS) / REBUILD_MS;
          }

          if (shadowRef?.current) {
            const shadowAlpha = 0.35 - 0.27 * easeInOutCubic(Math.min(1, phaseRatio));
            shadowRef.current.style.opacity = shadowAlpha.toFixed(3);
          }

          for (let i = 0; i < count; i++) {
            const dNorm = distances[i];
            const delay = (isReverse ? 1 - dNorm : dNorm) * 0.38;
            const localRaw = Math.max(
              0,
              Math.min(1, (phaseRatio - delay * 0.62) / (1 - delay * 0.62))
            );
            const prog = isReverse
              ? easeInOutCubic(localRaw)
              : easeOutCubic(localRaw);

            const homeX = padX + offsetX + bank.nx[i] * drawW;
            const homeY = padY + offsetY + bank.ny[i] * drawH;

            if (prog <= 0.001) {
              if (!bank.isSmoke[i]) {
                ctx.globalAlpha = 1;
                ctx.fillStyle = bank.colors[i];
                const s = bank.size[i] * (scaleUnit * 0.62);
                ctx.fillRect(homeX - s * 0.5, homeY - s * 0.5, s, s);
              }
              continue;
            }

            const swirl = Math.sin(prog * Math.PI * 1.6 + bank.phase[i]) * 18 * prog;
            const dirX = bank.nx[i] - tapNx;
            const dirY = bank.ny[i] - tapNy;
            const px =
              homeX +
              (dirX * spreadX * 0.45 + bank.vx[i] * spreadX + swirl) * prog;
            const py =
              homeY +
              (dirY * spreadY * 0.25 + bank.vy[i] * spreadY) * prog;

            if (bank.isSmoke[i]) {
              const smokeAlpha = Math.sin(prog * Math.PI) * 0.22;
              if (smokeAlpha <= 0.01) continue;
              const radius = bank.size[i] * (0.65 + prog * 1.45);
              ctx.globalAlpha = smokeAlpha;
              ctx.fillStyle = bank.colors[i];
              ctx.beginPath();
              ctx.arc(px, py, radius, 0, Math.PI * 2);
              ctx.fill();
            } else {
              const alpha = Math.max(0.06, 1 - prog * 0.88);
              const grainSize =
                bank.size[i] * (scaleUnit * 0.62) * (1 + prog * 0.22);
              ctx.globalAlpha = alpha;
              ctx.fillStyle = bank.colors[i];
              ctx.fillRect(
                px - grainSize * 0.5,
                py - grainSize * 0.5,
                grainSize,
                grainSize
              );
            }
          }

          ctx.globalAlpha = 1;
          rafRef.current = requestAnimationFrame(renderFrame);
        };

        rafRef.current = requestAnimationFrame(renderFrame);
      },
    }),
    [shadowRef]
  );

  return (
    <div className="relative w-full h-full">
      <div
        ref={imageWrapRef}
        className="relative w-full h-full transition-opacity duration-100"
      >
        <Image
          src="/018877.webp"
          alt="Byzid Apparels multi-story manufacturing facility in daylight"
          fill
          priority
          unoptimized
          sizes="(max-width: 768px) 94vw, 58vw"
          className="hero-desktop-img-day object-contain object-center pointer-events-none select-none"
        />
        <Image
          src="/018877%20night%20mode.webp"
          alt="Byzid Apparels multi-story manufacturing facility illuminated at night"
          fill
          priority
          unoptimized
          sizes="(max-width: 768px) 94vw, 58vw"
          className="hero-desktop-img-night object-contain object-center pointer-events-none select-none"
        />
      </div>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-[18%] -inset-y-[24%] w-[136%] h-[148%] opacity-0"
      />
    </div>
  );
});
