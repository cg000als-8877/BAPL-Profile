"use client";

import React from "react";

const LIQUID_BLOBS = [
  // Top-Left cluster (Large Navy anchor + Small Gold counterweight)
  "intro-liquid-pill-navy intro-blob-morph top-[2%] left-[0%] w-[48vw] h-[20vh] md:top-[3%] md:left-[3%] md:w-[23vw] md:h-[30vh] opacity-95",
  "intro-liquid-pill-gold intro-blob-morph-alt top-[22%] right-[3%] w-[30vw] h-[14vh] md:top-[18%] md:left-[21%] md:right-auto md:w-[11vw] md:h-[15vh] opacity-90",

  // Top-Center & Top-Right cluster (Balances top weight evenly across upper horizon)
  "intro-liquid-pill-slate intro-blob-morph top-[19%] left-[10%] w-[28vw] h-[13vh] md:top-[6%] md:left-[46%] md:w-[12vw] md:h-[16vh] opacity-85 [animation-delay:-4s]",
  "intro-liquid-pill-cobalt intro-blob-morph-alt top-[1%] right-[0%] w-[40vw] h-[19vh] md:top-[4%] md:right-[8%] md:w-[19vw] md:h-[25vh] opacity-90",
  "intro-liquid-pill-gold intro-blob-morph top-[9%] left-[40%] w-[24vw] h-[11vh] md:top-[18%] md:left-auto md:right-[1%] md:w-[10vw] md:h-[13vh] opacity-90 [animation-delay:-7s]",

  // Bottom-Left cluster (Balances bottom-right gold weight)
  "intro-liquid-pill-cobalt intro-blob-morph bottom-[4%] left-[0%] w-[42vw] h-[19vh] md:bottom-[6%] md:left-[4%] md:w-[20vw] md:h-[26vh] opacity-90",
  "intro-liquid-pill-gold intro-blob-morph-alt bottom-[24%] left-[7%] w-[25vw] h-[12vh] md:bottom-[21%] md:left-[20%] md:w-[9.5vw] md:h-[13vh] opacity-85 [animation-delay:-5s]",

  // Bottom-Center & Bottom-Right cluster (Large Gold anchor + Small Navy & Slate accents)
  "intro-liquid-pill-slate intro-blob-morph bottom-[12%] left-[38%] w-[27vw] h-[12vh] md:bottom-[13%] md:left-[42%] md:w-[11vw] md:h-[14vh] opacity-85 [animation-delay:-2s]",
  "intro-liquid-pill-navy intro-blob-morph-alt bottom-[21%] right-[9%] w-[28vw] h-[13vh] md:bottom-[19%] md:right-[20%] md:w-[10.5vw] md:h-[14vh] opacity-90 [animation-delay:-8s]",
  "intro-liquid-pill-gold intro-blob-morph-alt bottom-[5%] right-[0%] w-[47vw] h-[20vh] md:bottom-[4%] md:right-[3%] md:w-[23vw] md:h-[30vh] opacity-95",
];

/**
 * Opening-screen Aurora Blobs ambiance behind BYZID APPARELS PVT LTD (Mobile & PC).
 * Controlled by [data-intro-ambiance] in HeroIntroStage so it dissolves completely
 * as soon as the visitor scrolls into Iris Bloom. Zero dots, zero borders, 100% edgeless.
 */
export const IntroAmbiance: React.FC = () => {
  return (
    <div
      data-intro-ambiance
      aria-hidden="true"
      className="no-print absolute inset-x-0 top-0 h-[100svh] md:inset-0 md:h-auto z-[5] overflow-hidden pointer-events-none select-none [contain:layout_style_paint] will-change-transform"
    >
      {/* 4-Corner Soft Atmospheric Aurora Washes (closest-side gradients, 100% edgeless) */}
      <div className="intro-aurora-navy intro-float-slow absolute -top-[12%] -left-[14%] w-[84vw] h-[48vh] md:w-[54vw] md:h-[60vh] will-change-transform" />
      <div className="intro-aurora-cobalt intro-float-reverse absolute -top-[10%] -right-[12%] w-[76vw] h-[44vh] md:w-[50vw] md:h-[56vh] will-change-transform" />
      <div className="intro-aurora-slate intro-float-reverse absolute -bottom-[12%] -left-[12%] w-[76vw] h-[44vh] md:w-[50vw] md:h-[56vh] will-change-transform" />
      <div className="intro-aurora-gold intro-float-slow absolute -bottom-[12%] -right-[14%] w-[84vw] h-[48vh] md:w-[56vw] md:h-[60vh] will-change-transform" />

      {/* Balanced Multi-Scale Edgeless Cloud Blobs Across Upper & Lower Quadrants */}
      {LIQUID_BLOBS.map((cls, idx) => (
        <div key={idx} className={`absolute will-change-transform ${cls}`} />
      ))}
    </div>
  );
};
