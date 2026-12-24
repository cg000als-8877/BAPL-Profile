"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { HeroSlide } from "./slides/HeroSlide";
import { HeroSeamPlaque } from "./HeroSeamPlaque";
import { HeroIntroStage } from "./HeroIntroStage";
import { IntroAmbiance } from "./IntroAmbiance";
import { CertificationsSlide } from "./slides/CertificationsSlide";
import { BuyersSlide } from "./slides/BuyersSlide";
import { ProductsSlide } from "./slides/ProductsSlide";
import { CatalogSlide } from "./slides/CatalogSlide";
import { ProductionUnitSlide } from "./slides/ProductionUnitSlide";
import { MachinerySlide } from "./slides/MachinerySlide";
import { StrategySlide } from "./slides/StrategySlide";
import { CompanyDetailsSlide } from "./slides/CompanyDetailsSlide";
import { ContactSlide } from "./slides/ContactSlide";
import { ThemeToggle } from "./ThemeToggle";
import { DesktopCursor } from "./DesktopCursor";
import { useDesktopAnimations } from "@/hooks/useDesktopAnimations";
import { useMobileReveal } from "@/hooks/useMobileReveal";
import { ArrowUp, FileDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_SLIDES = 10;

const DESKTOP_NAV_ITEMS = [
  { label: "Top", slide: 0 },
  { label: "Buyers", slide: 1 },
  { label: "Products", slide: 2 },
  { label: "Lookbook", slide: 3 },
  { label: "Facility", slide: 4 },
  { label: "Certifications", slide: 6 },
  { label: "Contact", slide: 9 },
];

/**
 * Dual-layer C1-continuous periodic SVG waves gliding gently in opposite directions
 * behind the Horizon footer wordmark on both mobile and desktop.
 */
const HorizonWaves: React.FC<{ heightClass: string }> = ({ heightClass }) => {
  const waveBoxRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const el = waveBoxRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setPaused(false);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setPaused(!entries.some((e) => e.isIntersecting));
      },
      { rootMargin: "250px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={waveBoxRef}
      data-marquee-paused={paused ? "true" : "false"}
      aria-hidden="true"
      className={`absolute inset-x-0 bottom-0 w-full ${heightClass} z-20 overflow-hidden pointer-events-none`}
    >
      <svg
        viewBox="0 0 2880 180"
        preserveAspectRatio="none"
        className="horizon-wave-anim-back absolute inset-y-0 left-0 w-[200%] h-full block will-change-transform"
      >
        <path
          className="horizon-wave-back"
          d="M 0 68 C 240 26, 480 118, 720 74 C 960 30, 1200 110, 1440 68 C 1680 26, 1920 118, 2160 74 C 2400 30, 2640 110, 2880 68 L 2880 180 L 0 180 Z"
        />
      </svg>
      <svg
        viewBox="0 0 2880 180"
        preserveAspectRatio="none"
        className="horizon-wave-anim-front absolute inset-y-0 left-0 w-[200%] h-full block will-change-transform"
      >
        <path
          className="horizon-wave-front"
          d="M 0 102 C 240 136, 480 60, 720 98 C 960 136, 1200 68, 1440 102 C 1680 136, 1920 60, 2160 98 C 2400 136, 2640 68, 2880 102 L 2880 180 L 0 180 Z"
        />
      </svg>
    </div>
  );
};

/**
 * Compact footer developer credit centered cleanly over the dark Horizon wave base.
 */
const HorizonCredit: React.FC<{ className?: string }> = ({
  className = "bottom-2.5 text-[10px]",
}) => (
  <div
    className={`absolute inset-x-0 z-30 flex justify-center px-4 pointer-events-none ${className}`}
  >
    <p className="pointer-events-auto m-0 font-normal tracking-wide text-white/75 whitespace-nowrap leading-none">
      Crafted by a solo dev •{" "}
      <a
        href="https://www.facebook.com/share/1HvTZhKCN8/"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold hover:opacity-85 transition-opacity"
        style={{ color: "#f4cf7a" }}
      >
        Connect on Facebook
      </a>
    </p>
  </div>
);

const WORDMARK_LETTERS = [
  ..."Byzid".split(""),
  " ",
  ..."Apparels".split(""),
];

/**
 * Architectural Horizon wordmark emerging from behind the layered SVG waves
 * every time the footer enters the viewport on both mobile and desktop.
 */
const HorizonWordmark: React.FC<{ className: string }> = ({ className }) => {
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wordmarkRef.current;
    if (!el || typeof window === "undefined") return;

    const chars = Array.from(
      el.querySelectorAll<HTMLElement>("[data-horizon-char]")
    );
    if (!chars.length) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let riseTween: gsap.core.Tween | null = null;

      const resetHidden = () => {
        gsap.set(chars, {
          yPercent: 118,
          autoAlpha: 0,
          scaleY: 1.08,
          transformOrigin: "50% 100%",
        });
      };

      resetHidden();

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              riseTween?.kill();
              riseTween = gsap.fromTo(
                chars,
                {
                  yPercent: 118,
                  autoAlpha: 0,
                  scaleY: 1.08,
                  transformOrigin: "50% 100%",
                },
                {
                  yPercent: 0,
                  autoAlpha: 1,
                  scaleY: 1,
                  duration: 1.05,
                  stagger: 0.028,
                  ease: "expo.out",
                  overwrite: "auto",
                }
              );
            } else if (entry.intersectionRatio === 0) {
              riseTween?.kill();
              riseTween = null;
              resetHidden();
            }
          });
        },
        { threshold: [0, 0.12] }
      );

      observer.observe(el);

      return () => {
        observer.disconnect();
        riseTween?.kill();
        gsap.set(chars, {
          clearProps: "transform,opacity,visibility,transformOrigin",
        });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={wordmarkRef} aria-hidden="true" className={className}>
      {WORDMARK_LETTERS.map((char, idx) =>
        char === " " ? (
          <span key={`space-${idx}`} className="inline-block w-[0.24em]">
            &nbsp;
          </span>
        ) : (
          <span
            key={`${char}-${idx}`}
            data-horizon-char
            className="inline-block will-change-transform"
          >
            {char}
          </span>
        )
      )}
    </div>
  );
};

export const DeckContainer: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showStickyNav, setShowStickyNav] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const lenisRef = useRef<Lenis | null>(null);

  useDesktopAnimations(containerRef);
  useMobileReveal(footerRef);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.defaults({ ease: "expo.out", duration: 1.2 });
    });

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        lerp: 0.14,
        smoothWheel: true,
        anchors: true,
      });
      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);

      const updateLenis = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);

      return () => {
        lenis.off("scroll", ScrollTrigger.update);
        gsap.ticker.remove(updateLenis);
        lenis.destroy();
        lenisRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  const scrollToSlide = useCallback((index: number) => {
    if (index < 0 || index >= TOTAL_SLIDES) return;
    const target = slideRefs.current[index];
    if (target) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -24 });
        return;
      }
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "start",
      });
    }
  }, []);

  const handleNext = useCallback(() => {
    if (currentSlide < TOTAL_SLIDES - 1) {
      scrollToSlide(currentSlide + 1);
    }
  }, [currentSlide, scrollToSlide]);

  const handlePrev = useCallback(() => {
    if (currentSlide > 0) {
      scrollToSlide(currentSlide - 1);
    }
  }, [currentSlide, scrollToSlide]);

  // Intersection Observer to trigger GSAP animations as sections scroll into view
  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "-10% 0px -10% 0px",
      threshold: 0.15,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = slideRefs.current.indexOf(entry.target as HTMLElement);
          if (index !== -1) {
            setCurrentSlide(index);
          }
        }
      });
    }, options);

    slideRefs.current.forEach((slide) => {
      if (slide) observer.observe(slide);
    });

    return () => observer.disconnect();
  }, []);

  // Desktop-only sticky minimal header visibility once scrolled past Hero (zero scroll-frame layout reads)
  useEffect(() => {
    const heroEl = slideRefs.current[0];
    if (!heroEl || typeof window === "undefined") return;

    const mq = window.matchMedia("(min-width: 768px)");
    let observer: IntersectionObserver | null = null;

    const setup = () => {
      observer?.disconnect();
      if (!mq.matches) {
        setShowStickyNav(false);
        return;
      }
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          const pastHero =
            !entry.isIntersecting && entry.boundingClientRect.bottom < window.innerHeight * 0.4;
          setShowStickyNav(pastHero && window.scrollY > 20);
        },
        { threshold: [0, 0.32] }
      );
      observer.observe(heroEl);
    };

    setup();
    mq.addEventListener("change", setup);
    return () => {
      observer?.disconnect();
      mq.removeEventListener("change", setup);
    };
  }, []);

  return (
    <main ref={containerRef} className="snap-container relative overflow-x-hidden">
      {/* Desktop-Only Floating Minimal Sticky Header on Scroll (Zero Borders, Zero Dots) */}
      <nav
        aria-label="Floating section navigation"
        className={`no-print hidden md:flex fixed top-4 left-1/2 -translate-x-1/2 z-[9970] tonal-card tonal-floating-hud rounded-full p-1.5 items-center gap-1 shadow-xl transition-all duration-300 ${
          showStickyNav
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        {DESKTOP_NAV_ITEMS.map((item) => {
          const isActive =
            currentSlide === item.slide ||
            (item.slide === 4 && currentSlide === 5) ||
            (item.slide === 6 && (currentSlide === 7 || currentSlide === 8));
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => scrollToSlide(item.slide)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap active:scale-95 ${
                isActive ? "accent-bg" : "ink-secondary hover:opacity-80"
              }`}
            >
              {item.label}
            </button>
          );
        })}

        <a
          href="/Byzid%20Profile.pdf"
          download="Byzid Profile.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="tonal-well px-3 py-1.5 rounded-full text-xs font-medium ink-primary inline-flex items-center gap-1.5 ml-1 hover:opacity-85 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
        >
          <FileDown className="w-3.5 h-3.5 accent-text shrink-0" strokeWidth={1.6} />
          <span>PDF</span>
        </a>
      </nav>
      {/* Subtle Multi-Color Atmospheric & Craft Canvas (Isolated Single Composite Layer) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none [contain:strict]"
      >
        <div className="ambient-orb-1 top-[20%] -left-24 w-[360px] h-[360px] md:w-[680px] md:h-[680px]" />
        <div className="ambient-orb-2 top-[28%] -right-24 w-[360px] h-[360px] md:w-[640px] md:h-[640px]" />
        <div className="ambient-orb-3 top-[50%] left-[8%] w-[340px] h-[340px] md:w-[600px] md:h-[600px]" />
        <div className="ambient-orb-4 top-[68%] -right-16 w-[360px] h-[360px] md:w-[620px] md:h-[620px]" />
        <div className="ambient-orb-5 -bottom-24 left-[20%] w-[380px] h-[380px] md:w-[660px] md:h-[660px]" />

        {/* Pattern-Maker's Drafting Grid Layer */}
        <div className="bg-layer-grid absolute inset-0" />
      </div>

      {/* 1. Hook: Opening Smoke Intro Stage -> Iris Bloom Hero Seam */}
      <HeroIntroStage>
        <IntroAmbiance />

        <section
          ref={(el) => { slideRefs.current[0] = el; }}
          id="slide-1"
          className="slide slide-1 relative z-10"
        >
          <HeroSlide isActive={currentSlide === 0} onNext={handleNext} />
        </section>

        {/* Floating Nameplate Straddling Opening Screen & Hero Horizon Seam */}
        <HeroSeamPlaque />
      </HeroIntroStage>

      {/* 2. Social Proof: Buyers We Handled (16 Global Brands) */}
      <section
        ref={(el) => { slideRefs.current[1] = el; }}
        id="slide-3"
        className="slide slide-3"
      >
        <BuyersSlide isActive={currentSlide === 1} onNext={handleNext} />
      </section>

      {/* 3. Manufacturing Scope: Our Products (6 Garment Verticals) */}
      <section
        ref={(el) => { slideRefs.current[2] = el; }}
        id="slide-4"
        className="slide slide-4"
      >
        <ProductsSlide isActive={currentSlide === 2} />
      </section>

      {/* 4. Craftsmanship & Lookbook: Garment Lookbook (80 Looks) */}
      <section
        ref={(el) => { slideRefs.current[3] = el; }}
        id="slide-5"
        className="slide slide-5 slide-catalog"
      >
        <CatalogSlide isActive={currentSlide === 3} onNext={handleNext} />
      </section>

      {/* 5. Facility & Capacity: Production Unit (300K pcs/mo, 38K sq ft) */}
      <section
        ref={(el) => { slideRefs.current[4] = el; }}
        id="slide-6"
        className="slide slide-6"
      >
        <ProductionUnitSlide isActive={currentSlide === 4} onNext={handleNext} />
      </section>

      {/* 6. Technical Fleet: Machinery Summary (380 Sets Plant Fleet) */}
      <section
        ref={(el) => { slideRefs.current[5] = el; }}
        id="slide-7"
        className="slide slide-7"
      >
        <MachinerySlide isActive={currentSlide === 5} onNext={handleNext} />
      </section>

      {/* 7. Compliance & Trust: Certifications (BSCI, OEKO-TEX) */}
      <section
        ref={(el) => { slideRefs.current[6] = el; }}
        id="slide-2"
        className="slide slide-2"
      >
        <CertificationsSlide isActive={currentSlide === 6} onNext={handleNext} />
      </section>

      {/* 8. Operational Excellence: Strategic Pillars (6 Pillars) */}
      <section
        ref={(el) => { slideRefs.current[7] = el; }}
        id="slide-8"
        className="slide slide-8"
      >
        <StrategySlide isActive={currentSlide === 7} onNext={handleNext} />
      </section>

      {/* 9. Commercial Credentials: Company Details & Banking */}
      <section
        ref={(el) => { slideRefs.current[8] = el; }}
        id="slide-9"
        className="slide slide-9"
      >
        <CompanyDetailsSlide isActive={currentSlide === 8} onNext={handleNext} />
      </section>

      {/* 10. Call to Action: Contact Us (MD & Director Lines) */}
      <section
        ref={(el) => { slideRefs.current[9] = el; }}
        id="slide-10"
        className="slide slide-10"
      >
        <ContactSlide isActive={currentSlide === 9} />
      </section>

      {/* Mobile Horizon Wordmark Footer (Zero Card, Seamless Canvas-to-Oxford Horizon) */}
      <footer
        ref={footerRef}
        className="horizon-footer block md:hidden w-full pt-10 relative z-10 select-none overflow-hidden"
      >
        <div data-reveal className="px-6 flex flex-col gap-6">
          {/* Top Bar: Brand Identity + Back to Top */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="ink-primary text-base font-bold tracking-tight leading-snug">
                Byzid Apparels (Pvt.) Ltd.
              </div>
              <div className="ink-muted text-xs font-normal mt-0.5">
                Export Apparel Manufacturer, Chattogram
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToSlide(0)}
              aria-label="Back to Top"
              className="tonal-card inline-flex items-center justify-center w-9 h-9 rounded-full accent-text active:scale-95 transition-transform cursor-pointer shrink-0"
            >
              <ArrowUp className="w-4 h-4 mobile-up-float" strokeWidth={1.75} />
            </button>
          </div>

          {/* 2-Column Editorial Directory (Plain Links + Address/Desk) */}
          <div className="grid grid-cols-2 gap-6 items-start">
            <nav aria-label="Footer navigation" className="flex flex-col items-start">
              <div className="ink-muted text-[11px] font-semibold uppercase tracking-wider mb-1.5">
                Explore
              </div>
              {[
                { label: "Buyers", slide: 1 },
                { label: "Products", slide: 2 },
                { label: "Lookbook", slide: 3 },
                { label: "Production unit", slide: 4 },
                { label: "Certifications", slide: 6 },
                { label: "Contact us", slide: 9 },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => scrollToSlide(item.slide)}
                  className="py-1 text-xs font-medium ink-secondary text-left hover:opacity-80 active:opacity-60 transition-opacity cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex flex-col gap-3">
              <div>
                <div className="ink-muted text-[11px] font-semibold uppercase tracking-wider mb-1.5">
                  Factory &amp; office
                </div>
                <p className="text-xs leading-relaxed ink-secondary">
                  ABM Tower, 671/1, Sholakbahar, Bahaddarhat, Chattogram, Bangladesh
                </p>
              </div>

              <div>
                <div className="ink-muted text-[11px] font-semibold uppercase tracking-wider mb-1">
                  Trade desk
                </div>
                <a
                  href="mailto:info@byzidapparels.com"
                  className="block text-xs font-medium ink-primary break-all hover:opacity-80 transition-opacity"
                >
                  info@byzidapparels.com
                </a>
                <a
                  href="tel:008802334451856"
                  className="block text-xs ink-secondary tabular-nums mt-0.5 hover:opacity-80 transition-opacity"
                >
                  +880-02334451856
                </a>
                <a
                  href="/Byzid%20Profile.pdf"
                  download="Byzid Profile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tonal-card inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold accent-text mt-2.5 w-fit hover:opacity-85 active:scale-95 transition-all whitespace-nowrap"
                >
                  <FileDown className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                  <span>Profile PDF</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quiet Compliance Line & Legal Strip */}
          <div className="pt-2 text-center">
            <div className="ink-muted text-[10px] font-medium tracking-wide tabular-nums">
              Est. 1995 / BGMEA #2673 / amfori BSCI / OEKO-TEX® 100
            </div>
            <p className="ink-muted text-[11px] mt-1.5 mb-0 leading-tight font-normal">
              © {new Date().getFullYear()} Byzid Apparels (Pvt.) Ltd. All rights reserved.
            </p>
          </div>
        </div>

        {/* Full-Bleed Architectural Horizon Wordmark Emerging Behind Layered Contours */}
        <div className="relative w-full mt-5 pt-3 overflow-hidden select-none">
          <HorizonWordmark className="horizon-wordmark relative z-10 w-full text-center font-bold tracking-[-0.045em] leading-[0.82] whitespace-nowrap text-[12.4vw] pb-[5.8vw]" />
          <HorizonWaves heightClass="h-[62%]" />
          <HorizonCredit className="bottom-2 text-[9.5px]" />
        </div>
      </footer>

      {/* Desktop Horizon Wordmark Footer (PC View Only — Zero Card, Zero Borders, Zero Dots) */}
      <footer className="horizon-footer hidden md:block w-full pt-20 relative z-10 select-none overflow-hidden">
        <div className="px-10 lg:px-16 xl:px-24">
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-start">
            {/* Brand & Compliance Summary */}
            <div className="lg:col-span-4 flex flex-col items-start gap-4">
              <div>
                <div className="ink-primary text-xl lg:text-2xl font-bold tracking-tight">
                  Byzid Apparels (Pvt.) Ltd.
                </div>
                <div className="ink-muted text-sm mt-1">
                  Export Apparel Manufacturer, Chattogram, Bangladesh
                </div>
              </div>

              <div className="ink-muted text-xs tracking-wide tabular-nums">
                Est. 1995 / BGMEA #2673 / amfori BSCI / OEKO-TEX® 100
              </div>

              <a
                href="/Byzid%20Profile.pdf"
                download="Byzid Profile.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="tonal-card inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold accent-text active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
              >
                <FileDown className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                <span>Save Profile PDF</span>
              </a>
            </div>

            {/* Explore Links */}
            <nav aria-label="Desktop footer explore" className="lg:col-span-2 flex flex-col items-start">
              <div className="ink-muted text-[11px] font-semibold uppercase tracking-wider mb-3">
                Explore
              </div>
              {[
                { label: "Top overview", slide: 0 },
                { label: "Buyers handled", slide: 1 },
                { label: "Our products", slide: 2 },
                { label: "Lookbook", slide: 3 },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => scrollToSlide(item.slide)}
                  className="py-1.5 text-sm font-medium ink-secondary text-left hover:opacity-80 transition-opacity cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Manufacturing Links */}
            <nav aria-label="Desktop footer manufacturing" className="lg:col-span-2 flex flex-col items-start">
              <div className="ink-muted text-[11px] font-semibold uppercase tracking-wider mb-3">
                Manufacturing
              </div>
              {[
                { label: "Production unit", slide: 4 },
                { label: "Machinery", slide: 5 },
                { label: "Certifications", slide: 6 },
                { label: "Strategy", slide: 7 },
                { label: "Company details", slide: 8 },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => scrollToSlide(item.slide)}
                  className="py-1.5 text-sm font-medium ink-secondary text-left hover:opacity-80 transition-opacity cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Headquarters, Trade Desk & Back to Top */}
            <div className="lg:col-span-4 flex items-start justify-between gap-6">
              <div className="flex flex-col gap-4">
                <div>
                  <div className="ink-muted text-[11px] font-semibold uppercase tracking-wider mb-2">
                    Headquarters &amp; plant
                  </div>
                  <p className="text-sm leading-relaxed ink-secondary">
                    ABM Tower, 671/1, Sholakbahar, Bahaddarhat, Chattogram, Bangladesh
                  </p>
                </div>

                <div>
                  <div className="ink-muted text-[11px] font-semibold uppercase tracking-wider mb-2">
                    Trade desk
                  </div>
                  <a
                    href="mailto:info@byzidapparels.com"
                    className="block text-sm font-medium ink-primary hover:opacity-80 transition-opacity"
                  >
                    info@byzidapparels.com
                  </a>
                  <a
                    href="mailto:susan@byzidapparels.com"
                    className="block text-sm font-medium ink-primary mt-0.5 hover:opacity-80 transition-opacity"
                  >
                    susan@byzidapparels.com
                  </a>
                  <a
                    href="tel:008802334451856"
                    className="block text-sm ink-secondary tabular-nums mt-1 hover:opacity-80 transition-opacity"
                  >
                    +880-02334451856
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => scrollToSlide(0)}
                aria-label="Back to Top"
                className="tonal-card inline-flex items-center justify-center w-11 h-11 rounded-full accent-text active:scale-95 transition-transform cursor-pointer shrink-0"
              >
                <ArrowUp className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          <div className="pt-12 text-center">
            <p className="ink-muted text-xs mb-0 leading-tight font-normal">
              © {new Date().getFullYear()} Byzid Apparels (Pvt.) Ltd. All rights reserved.
            </p>
          </div>
        </div>

        {/* Full-Bleed Architectural Horizon Wordmark Emerging Behind Layered Contours */}
        <div className="relative w-full mt-8 pt-6 overflow-hidden select-none">
          <HorizonWordmark className="horizon-wordmark relative z-10 w-full text-center font-bold tracking-[-0.045em] leading-[0.8] whitespace-nowrap text-[12.2vw] pb-[4.8vw]" />
          <HorizonWaves heightClass="h-[54%]" />
          <HorizonCredit className="bottom-3.5 text-xs" />
        </div>
      </footer>

      {/* Floating Draggable Day / Night Mode Switcher */}
      <ThemeToggle />

      {/* Desktop-Only Damped Custom Cursor */}
      <DesktopCursor />
    </main>
  );
};
