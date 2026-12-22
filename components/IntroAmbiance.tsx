"use client";

import React from "react";

const LIQUID_BLOBS = [
  // Top-Left cluster (Large Navy anchor + Small Gold counterweight)
  "intro-liquid-pill-navy intro-blob-morph top-[6%] left-[5%] w-[32vw] h-[12.5vh] md:top-[8%] md:left-[7%] md:w-[14.5vw] md:h-[19vh] opacity-90",
  "intro-liquid-pill-gold intro-blob-morph-alt top-[26%] right-[8%] w-[20vw] h-[8.5vh] md:top-[22%] md:left-[24%] md:right-auto md:w-[6.2vw] md:h-[8.5vh] opacity-85",

  // Top-Center & Top-Right cluster (Balances top weight evenly across upper horizon)
  "intro-liquid-pill-slate intro-blob-morph top-[23%] left-[16%] w-[18vw] h-[7.5vh] md:top-[10%] md:left-[49%] md:w-[7vw] md:h-[9.5vh] opacity-80 [animation-delay:-4s]",
  "intro-liquid-pill-cobalt intro-blob-morph-alt top-[5%] right-[5%] w-[25vw] h-[11.5vh] md:top-[9%] md:right-[13%] md:w-[11.5vw] md:h-[15vh] opacity-85",
  "intro-liquid-pill-gold intro-blob-morph top-[13%] left-[46%] w-[15vw] h-[6.5vh] md:top-[23%] md:left-auto md:right-[5%] md:w-[5.5vw] md:h-[7.5vh] opacity-85 [animation-delay:-7s]",

  // Bottom-Left cluster (Balances bottom-right gold weight)
  "intro-liquid-pill-cobalt intro-blob-morph bottom-[9%] left-[6%] w-[27vw] h-[11.5vh] md:bottom-[11%] md:left-[9%] md:w-[12.5vw] md:h-[16.5vh] opacity-85",
  "intro-liquid-pill-gold intro-blob-morph-alt bottom-[29%] left-[13%] w-[15vw] h-[7vh] md:bottom-[26%] md:left-[23%] md:w-[5.2vw] md:h-[7vh] opacity-80 [animation-delay:-5s]",

  // Bottom-Center & Bottom-Right cluster (Large Gold anchor + Small Navy & Slate accents)
  "intro-liquid-pill-slate intro-blob-morph bottom-[16%] left-[44%] w-[17vw] h-[7vh] md:bottom-[17%] md:left-[46%] md:w-[6.5vw] md:h-[8.5vh] opacity-80 [animation-delay:-2s]",
  "intro-liquid-pill-navy intro-blob-morph-alt bottom-[25%] right-[15%] w-[18vw] h-[7.5vh] md:bottom-[24%] md:right-[24%] md:w-[6vw] md:h-[8vh] opacity-85 [animation-delay:-8s]",
  "intro-liquid-pill-gold intro-blob-morph-alt bottom-[10%] right-[5%] w-[31vw] h-[12.5vh] md:bottom-[10%] md:right-[8%] md:w-[14.5vw] md:h-[19vh] opacity-90",
];

/**
 * Opening-screen Aurora Blobs ambiance behind BYZID APPARELS PVT LTD (Mobile & PC).
 * Controlled by [data-intro-ambiance] in HeroIntroStage so it dissolves completely
 * as soon as the visitor scrolls into Iris Bloom. Zero dots, zero borders.
 */
export const IntroAmbiance: React.FC = () => {
  return (
    <div
      data-intro-ambiance
      aria-hidden="true"
      className="no-print absolute inset-0 z-[5] overflow-hidden pointer-events-none select-none will-change-transform"
    >
      {/* 4-Corner Soft Atmospheric Aurora Washes */}
      <div className="intro-aurora-navy intro-blob-morph absolute -top-[10%] -left-[12%] w-[76vw] h-[42vh] md:w-[48vw] md:h-[54vh] blur-3xl" />
      <div className="intro-aurora-cobalt intro-float-slow absolute -top-[8%] -right-[10%] w-[68vw] h-[38vh] md:w-[44vw] md:h-[50vh] rounded-full blur-3xl" />
      <div className="intro-aurora-slate intro-float-reverse absolute -bottom-[10%] -left-[10%] w-[68vw] h-[38vh] md:w-[44vw] md:h-[50vh] rounded-full blur-3xl" />
      <div className="intro-aurora-gold intro-blob-morph-alt absolute -bottom-[10%] -right-[12%] w-[76vw] h-[42vh] md:w-[50vw] md:h-[54vh] blur-3xl" />

      {/* Balanced Multi-Scale Organic Liquid Blobs Across Upper & Lower Quadrants */}
      {LIQUID_BLOBS.map((cls, idx) => (
        <div key={idx} className={`absolute ${cls}`} />
      ))}
    </div>
  );
};
