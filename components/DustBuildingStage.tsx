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
  driftAmp: Float32Array;
  driftFreq: Float32Array;
  phase: Float32Array;
  baseSize: Float32Array;
  spriteIdx: Uint8Array;
  kind: Uint8Array; // 0 = velvety mist puff, 1 = fine luminous dust mote
}

const IMG_W = 1080;
const IMG_H = 757;
const SAMPLE_W = 96;
const SAMPLE_H = 68;
const TOTAL_MS = 2850;
const SPRITE_SIZE = 96;
const SPRITE_BUCKETS = 5;

function easeInOutQuint(t: number): number {
  return t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

/**
 * Generates soft radial Gaussian-like sprite canvases once per theme so every frame
 * composites via GPU-accelerated drawImage() with zero arc()/fillStyle allocations.
 */
function createSoftSprite(
  r: number,
  g: number,
  b: number,
  sharpCore: boolean
): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = SPRITE_SIZE;
  c.height = SPRITE_SIZE;
  const ctx = c.getContext("2d");
  if (!ctx) return c;

  const half = SPRITE_SIZE / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);

  if (sharpCore) {
    grad.addColorStop(0, `rgba(${Math.min(255, r + 40)},${Math.min(255, g + 35)},${Math.min(255, b + 28)},1)`);
    grad.addColorStop(0.28, `rgba(${r},${g},${b},0.72)`);
    grad.addColorStop(0.62, `rgba(${r},${g},${b},0.16)`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  } else {
    grad.addColorStop(0, `rgba(${r},${g},${b},0.55)`);
    grad.addColorStop(0.32, `rgba(${r},${g},${b},0.34)`);
    grad.addColorStop(0.68, `rgba(${r},${g},${b},0.1)`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  }

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
  return c;
}

interface ThemeAsset {
  bank: ParticleBank;
  mistSprites: HTMLCanvasElement[];
  moteSprites: HTMLCanvasElement[];
}

function buildThemeAsset(
  img: HTMLImageElement,
  isNight: boolean
): ThemeAsset | null {
  const off = document.createElement("canvas");
  off.width = SAMPLE_W;
  off.height = SAMPLE_H;
  const ctx = off.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  ctx.clearRect(0, 0, SAMPLE_W, SAMPLE_H);
  ctx.drawImage(img, 0, 0, SAMPLE_W, SAMPLE_H);
  const { data } = ctx.getImageData(0, 0, SAMPLE_W, SAMPLE_H);

  // Collect opaque building coordinates + colors
  const candidates: {
    nx: number;
    ny: number;
    r: number;
    g: number;
    b: number;
    luma: number;
  }[] = [];

  for (let y = 0; y < SAMPLE_H; y += 2) {
    for (let x = 0; x < SAMPLE_W; x += 2) {
      const i = (y * SAMPLE_W + x) * 4;
      if (data[i + 3] < 80) continue;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      candidates.push({
        nx: (x + 0.5) / SAMPLE_W,
        ny: (y + 0.5) / SAMPLE_H,
        r,
        g,
        b,
        luma,
      });
    }
  }

  if (candidates.length === 0) return null;

  // Deterministic pseudo-random helper for balanced organic spread
  const hash = (n: number) => {
    const s = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
    return s - Math.floor(s);
  };

  // Curate ~110 velvety mist clouds + ~190 fine luminous dust motes (~300 total → locked 60-120fps)
  const targetMist = 110;
  const targetMotes = 190;
  const total = targetMist + targetMotes;

  const mistBuckets: { r: number; g: number; b: number; n: number }[] = Array.from(
    { length: SPRITE_BUCKETS },
    () => ({ r: 0, g: 0, b: 0, n: 0 })
  );
  const moteBuckets: { r: number; g: number; b: number; n: number }[] = Array.from(
    { length: SPRITE_BUCKETS },
    () => ({ r: 0, g: 0, b: 0, n: 0 })
  );

  const nxArr = new Float32Array(total);
  const nyArr = new Float32Array(total);
  const vxArr = new Float32Array(total);
  const vyArr = new Float32Array(total);
  const driftAmp = new Float32Array(total);
  const driftFreq = new Float32Array(total);
  const phase = new Float32Array(total);
  const baseSize = new Float32Array(total);
  const spriteIdx = new Uint8Array(total);
  const kind = new Uint8Array(total);

  for (let i = 0; i < total; i++) {
    const isMote = i >= targetMist;
    const pick = Math.floor(hash(i * 1.37 + 0.5) * candidates.length);
    const c = candidates[pick];

    // Bucket by luminance so warm illuminated windows become golden embers in Night Mode
    const bucket = Math.min(
      SPRITE_BUCKETS - 1,
      Math.floor((c.luma / 255) * SPRITE_BUCKETS)
    );
    const store = isMote ? moteBuckets[bucket] : mistBuckets[bucket];
    store.r += c.r;
    store.g += c.g;
    store.b += c.b;
    store.n += 1;

    nxArr[i] = c.nx;
    nyArr[i] = c.ny;
    spriteIdx[i] = bucket;
    kind[i] = isMote ? 1 : 0;

    const r1 = hash(i * 3.17);
    const r2 = hash(i * 5.41);
    const r3 = hash(i * 7.83);
    const r4 = hash(i * 9.29);

    phase[i] = r1 * Math.PI * 2;
    driftAmp[i] = isMote ? 12 + r2 * 22 : 16 + r2 * 28;
    driftFreq[i] = isMote ? 1.4 + r3 * 1.6 : 0.8 + r3 * 0.9;

    if (isMote) {
      vxArr[i] = (r4 - 0.48) * 1.0;
      vyArr[i] = -0.2 - r2 * 0.72;
      baseSize[i] = 4.5 + r3 * 8.5;
    } else {
      vxArr[i] = (r4 - 0.48) * 0.78;
      vyArr[i] = -0.14 - r2 * 0.52;
      baseSize[i] = 62 + r3 * 84;
    }
  }

  const mistSprites = mistBuckets.map((b, idx) => {
    const t = idx / (SPRITE_BUCKETS - 1);
    const avgR = b.n ? b.r / b.n : isNight ? 58 + t * 140 : 196 + t * 44;
    const avgG = b.n ? b.g / b.n : isNight ? 52 + t * 112 : 186 + t * 48;
    const avgB = b.n ? b.b / b.n : isNight ? 48 + t * 72 : 172 + t * 52;
    // Softly blend toward atmospheric silk mist for lush cohesive look
    const mr = Math.round(isNight ? avgR * 0.65 + 48 * 0.35 : avgR * 0.58 + 236 * 0.42);
    const mg = Math.round(isNight ? avgG * 0.65 + 44 * 0.35 : avgG * 0.58 + 232 * 0.42);
    const mb = Math.round(isNight ? avgB * 0.65 + 46 * 0.35 : avgB * 0.58 + 224 * 0.42);
    return createSoftSprite(mr, mg, mb, false);
  });

  const moteSprites = moteBuckets.map((b, idx) => {
    const t = idx / (SPRITE_BUCKETS - 1);
    const avgR = b.n ? b.r / b.n : isNight ? 185 + t * 65 : 188 + t * 50;
    const avgG = b.n ? b.g / b.n : isNight ? 140 + t * 75 : 162 + t * 58;
    const avgB = b.n ? b.b / b.n : isNight ? 78 + t * 70 : 128 + t * 55;
    return createSoftSprite(Math.round(avgR), Math.round(avgG), Math.round(avgB), true);
  });

  return {
    bank: {
      count: total,
      nx: nxArr,
      ny: nyArr,
      vx: vxArr,
      vy: vyArr,
      driftAmp,
      driftFreq,
      phase,
      baseSize,
      spriteIdx,
      kind,
    },
    mistSprites,
    moteSprites,
  };
}

export const DustBuildingStage = forwardRef<
  DustBuildingHandle,
  DustBuildingStageProps
>(function DustBuildingStage({ shadowRef }, ref) {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dayAssetRef = useRef<ThemeAsset | null>(null);
  const nightAssetRef = useRef<ThemeAsset | null>(null);
  const rafRef = useRef<number>(0);
  const isPlayingRef = useRef(false);

  // Build soft radial sprite textures & particle banks once per theme
  useEffect(() => {
    if (typeof window === "undefined") return;
    let cancelled = false;

    const loadAsset = (
      src: string,
      isNight: boolean,
      target: React.MutableRefObject<ThemeAsset | null>
    ) => {
      const img = new window.Image();
      img.src = src;
      img.onload = () => {
        if (cancelled) return;
        target.current = buildThemeAsset(img, isNight);
      };
    };

    loadAsset("/018877.webp", false, dayAssetRef);
    loadAsset("/018877%20night%20mode.webp", true, nightAssetRef);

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
        if (!imgWrap || !canvas) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          return;
        }
        if (isPlayingRef.current) return;

        const isNight =
          document.documentElement.getAttribute("data-theme") !== "day";
        const asset = isNight
          ? nightAssetRef.current ?? dayAssetRef.current
          : dayAssetRef.current ?? nightAssetRef.current;
        if (!asset) return;

        const wrapRect = imgWrap.getBoundingClientRect();
        const localW = imgWrap.offsetWidth || wrapRect.width;
        const localH = imgWrap.offsetHeight || wrapRect.height;
        if (localW === 0 || localH === 0) return;

        // Match exact object-contain draw box of the building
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

        // Generous frameless canvas expansion so smoke & embers never touch a rectangular boundary
        const padX = Math.round(localW * 0.45);
        const padY = Math.round(localH * 0.55);
        const totalW = Math.round(localW + padX * 2);
        const totalH = Math.round(localH + padY * 2);
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

        canvas.width = Math.round(totalW * dpr);
        canvas.height = Math.round(totalH * dpr);
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const tapNx = clamp01((clientX - wrapRect.left - offsetX) / drawW);
        const tapNy = clamp01((clientY - wrapRect.top - offsetY) / drawH);
        const tapPctX = ((offsetX + tapNx * drawW) / localW) * 100;
        const tapPctY = ((offsetY + tapNy * drawH) / localH) * 100;

        const { bank, mistSprites, moteSprites } = asset;
        const count = bank.count;

        // Normalized radial distance from click origin for ripple wave
        const dists = new Float32Array(count);
        for (let i = 0; i < count; i++) {
          dists[i] = Math.min(1, Math.hypot(bank.nx[i] - tapNx, bank.ny[i] - tapNy) / 1.15);
        }

        const spreadX = drawW * 0.26;
        const spreadY = drawH * 0.28;
        const sizeScale = Math.max(0.68, Math.min(1.22, drawW / 540));

        isPlayingRef.current = true;
        canvas.style.opacity = "1";
        imgWrap.style.willChange = "opacity, transform, filter";

        const startTime = performance.now();

        const renderFrame = (now: number) => {
          const t = clamp01((now - startTime) / TOTAL_MS);

          if (t >= 1) {
            ctx.clearRect(0, 0, totalW, totalH);
            canvas.style.opacity = "0";
            imgWrap.style.opacity = "1";
            imgWrap.style.transform = "";
            imgWrap.style.filter = "";
            imgWrap.style.maskImage = "";
            imgWrap.style.webkitMaskImage = "";
            imgWrap.style.willChange = "";
            if (shadowRef?.current) {
              shadowRef.current.style.opacity = "0.35";
            }
            isPlayingRef.current = false;
            rafRef.current = 0;
            return;
          }

          // Smooth single continuous breath envelope (0 → 1 → 0) with zero harsh stops
          // Outward dissolve: 0..0.46 | Soft atmospheric hover: 0.46..0.56 | Reverse restore: 0.56..1
          let env = 0;
          if (t < 0.46) {
            env = easeOutQuart(t / 0.46);
          } else if (t < 0.56) {
            env = 1;
          } else {
            env = 1 - easeInOutQuint((t - 0.56) / 0.44);
          }

          // 1) Crisp real building image breathes & dissolves smoothly via soft radial feathered mask
          const holePct = env * 138;
          const feather = 26 + env * 16;
          const innerStop = Math.max(0, holePct - feather);
          const maskStr =
            env <= 0.01
              ? "none"
              : `radial-gradient(circle at ${tapPctX.toFixed(1)}% ${tapPctY.toFixed(
                  1
                )}%, transparent ${innerStop.toFixed(1)}%, rgba(0,0,0,${(
                  1 - env * 0.94
                ).toFixed(3)}) ${(holePct * 0.65).toFixed(1)}%, black ${holePct.toFixed(1)}%)`;

          imgWrap.style.maskImage = maskStr;
          imgWrap.style.webkitMaskImage = maskStr;
          imgWrap.style.opacity = (1 - env * 0.86).toFixed(3);
          imgWrap.style.transform = `scale(${(1 + env * 0.032).toFixed(4)})`;
          imgWrap.style.filter =
            env > 0.02 ? `blur(${(env * 2.8).toFixed(2)}px)` : "none";

          if (shadowRef?.current) {
            shadowRef.current.style.opacity = (0.35 - env * 0.24).toFixed(3);
          }

          // 2) GPU-fast volumetric silk mist clouds + glowing dust motes (drawImage only!)
          ctx.clearRect(0, 0, totalW, totalH);

          for (let i = 0; i < count; i++) {
            const isMote = bank.kind[i] === 1;
            const dNorm = dists[i];
            const lag = dNorm * 0.22;
            const localEnv = clamp01((env - lag * 0.45) / (1 - lag * 0.45));
            if (localEnv <= 0.006) continue;

            const homeX = padX + offsetX + bank.nx[i] * drawW;
            const homeY = padY + offsetY + bank.ny[i] * drawH;

            // Gentle organic silk curl drift
            const wave =
              Math.sin(t * Math.PI * 2 * bank.driftFreq[i] + bank.phase[i]) *
              bank.driftAmp[i] *
              localEnv;
            const radialX = (bank.nx[i] - tapNx) * spreadX * 0.55;
            const radialY = (bank.ny[i] - tapNy) * spreadY * 0.35;

            const px =
              homeX + (radialX + bank.vx[i] * spreadX) * localEnv + wave;
            const py =
              homeY +
              (radialY + bank.vy[i] * spreadY) * localEnv +
              Math.cos(t * Math.PI * 1.8 + bank.phase[i]) * 8 * localEnv;

            const sprite = isMote
              ? moteSprites[bank.spriteIdx[i]]
              : mistSprites[bank.spriteIdx[i]];

            if (isMote) {
              // Subtle sparkle twinkle on dust motes & night-mode lantern embers
              const twinkle =
                0.78 + 0.22 * Math.sin(t * 14 + bank.phase[i] * 2.1);
              const alpha = Math.pow(localEnv, 0.72) * (1 - localEnv * 0.14) * twinkle * 0.92;
              const s = bank.baseSize[i] * sizeScale * (0.75 + localEnv * 0.72);
              ctx.globalAlpha = alpha;
              ctx.drawImage(sprite, px - s * 0.5, py - s * 0.5, s, s);
            } else {
              // Velvety translucent mist cloud swelling gracefully & receding smoothly
              const alpha = Math.sin(localEnv * Math.PI * 0.5) * 0.34;
              const s = bank.baseSize[i] * sizeScale * (0.55 + localEnv * 1.15);
              ctx.globalAlpha = alpha;
              ctx.drawImage(sprite, px - s * 0.5, py - s * 0.5, s, s);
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
      <div ref={imageWrapRef} className="relative w-full h-full">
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
        style={{
          maskImage:
            "radial-gradient(ellipse 46% 45% at 50% 50%, #000 50%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 46% 45% at 50% 50%, #000 50%, transparent 100%)",
        }}
        className="pointer-events-none absolute -inset-x-[45%] -inset-y-[55%] w-[190%] h-[210%] opacity-0"
      />
    </div>
  );
});
