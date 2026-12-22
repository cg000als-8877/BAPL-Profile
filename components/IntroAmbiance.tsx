"use client";

import React from "react";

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
      <div className="intro-aurora-navy intro-blob-morph absolute -top-[10%] -left-[12%] w-[78vw] h-[44vh] md:w-[50vw] md:h-[56vh] blur-3xl" />
      <div className="intro-aurora-gold intro-blob-morph-alt absolute -bottom-[10%] -right-[12%] w-[78vw] h-[44vh] md:w-[52vw] md:h-[56vh] blur-3xl" />
      <div className="intro-aurora-cobalt intro-float-slow absolute top-[6%] right-[4%] w-[52vw] h-[30vh] md:w-[34vw] md:h-[40vh] rounded-full blur-3xl" />
      <div className="intro-aurora-slate intro-float-reverse absolute bottom-[8%] left-[4%] w-[50vw] h-[28vh] md:w-[34vw] md:h-[38vh] rounded-full blur-3xl" />

      {/* Crisp Tactile Floating Organic Liquid Forms Over Blur */}
      <div className="intro-liquid-pill-navy intro-blob-morph absolute top-[11%] left-[10%] w-[24vw] h-[14vh] md:w-[14vw] md:h-[18vh] opacity-90" />
      <div className="intro-liquid-pill-gold intro-blob-morph-alt absolute bottom-[13%] right-[9%] w-[26vw] h-[14vh] md:w-[15vw] md:h-[19vh] opacity-90" />
    </div>
  );
};
