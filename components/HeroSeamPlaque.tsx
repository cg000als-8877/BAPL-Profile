"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Desktop-only editorial lockup across the dissolved Hero horizon:
 * 1) Spaced micro-eyebrow strip & bold uppercase BYZID APPARELS PVT LTD appear slowly.
 * 2) Once the factory name completes, sweeping calligraphy "Since 1995" writes
 *    across its lower face, paired with a compact editorial note on the lower right.
 */
export const HeroSeamPlaque: React.FC = () => {
  const anchorRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const sinceRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const anchor = anchorRef.current;
    const eyebrowEl = eyebrowRef.current;
    const titleEl = titleRef.current;
    const sinceEl = sinceRef.current;
    const noteEl = noteRef.current;
    if (
      !anchor ||
      !eyebrowEl ||
      !titleEl ||
      !sinceEl ||
      !noteEl ||
      typeof window === "undefined"
    ) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        let seqTl: gsap.core.Timeline | null = null;

        const resetHidden = () => {
          gsap.set([eyebrowEl, titleEl], { autoAlpha: 0, y: 26, scale: 0.965 });
          gsap.set(sinceEl, {
            autoAlpha: 0,
            y: 10,
            clipPath: "inset(0 100% 0 0)",
          });
          gsap.set(noteEl, { autoAlpha: 0, y: 12 });
        };

        resetHidden();

        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                seqTl?.kill();
                seqTl = gsap.timeline({ delay: 0.16 });
                seqTl
                  .fromTo(
                    [eyebrowEl, titleEl],
                    { autoAlpha: 0, y: 26, scale: 0.965 },
                    {
                      autoAlpha: 1,
                      y: 0,
                      scale: 1,
                      duration: 1.45,
                      stagger: 0.08,
                      ease: "expo.out",
                    }
                  )
                  .fromTo(
                    sinceEl,
                    {
                      autoAlpha: 0,
                      y: 10,
                      clipPath: "inset(0 100% 0 0)",
                    },
                    {
                      autoAlpha: 1,
                      y: 0,
                      clipPath: "inset(0 0% 0 0)",
                      duration: 1.45,
                      ease: "power3.out",
                    },
                    ">"
                  )
                  .fromTo(
                    noteEl,
                    { autoAlpha: 0, y: 12 },
                    {
                      autoAlpha: 1,
                      y: 0,
                      duration: 1.15,
                      ease: "expo.out",
                    },
                    ">-0.55"
                  );
              } else if (entry.intersectionRatio === 0) {
                seqTl?.kill();
                seqTl = null;
                resetHidden();
              }
            });
          },
          { threshold: [0, 0.08] }
        );

        observer.observe(anchor);

        return () => {
          observer.disconnect();
          seqTl?.kill();
          gsap.set([eyebrowEl, titleEl, sinceEl, noteEl], {
            clearProps: "opacity,visibility,transform,clipPath",
          });
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div className="no-print hidden md:flex justify-center relative z-30 -mt-1 pt-2 pb-4 lg:pb-6 overflow-visible pointer-events-none select-none">
      <div
        ref={anchorRef}
        className="inline-flex flex-col items-stretch max-w-[92vw] px-4"
      >
        {/* Top Spaced Micro-Eyebrow Strip (Aligned Left & Right to Title Edges, Zero Dots) */}
        <div
          ref={eyebrowRef}
          className="hero-seam-eyebrow flex items-center justify-between gap-8 pb-1.5 lg:pb-2 uppercase font-semibold tracking-[0.22em]"
        >
          <span>Chattogram, Bangladesh</span>
          <span>BSCI &amp; OEKO-TEX® Certified</span>
        </div>

        {/* Heavy Block Uppercase Factory Title */}
        <div
          ref={titleRef}
          className="hero-seam-title relative z-0 font-extrabold uppercase leading-[0.86] whitespace-nowrap text-center"
        >
          BYZID APPARELS PVT LTD
        </div>

        {/* Lower Asymmetric Layer: Overlapping Calligraphy Left + Editorial Copy Right */}
        <div className="relative z-10 flex items-start justify-between gap-6 lg:gap-10 -mt-[1.15vw] lg:-mt-[1.35vw]">
          <div
            ref={sinceRef}
            className="hero-seam-since -rotate-[4deg] origin-left pl-3 pr-8 py-2 whitespace-nowrap shrink-0"
          >
            Since 1995
          </div>

          <p
            ref={noteRef}
            className="hero-seam-note pt-[1.5vw] lg:pt-[1.8vw] max-w-[42ch] text-left leading-[1.45] font-normal"
          >
            Three decades of export precision, crafting knit, woven, and denim
            apparel for retail houses in the USA &amp; Europe.
          </p>
        </div>
      </div>
    </div>
  );
};
