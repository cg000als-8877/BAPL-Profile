"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { HeroSlide } from "./slides/HeroSlide";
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
import { ArrowUp } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_SLIDES = 11;

export const DeckContainer: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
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
        lerp: 0.1,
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
        lenisRef.current.scrollTo(target);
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

  return (
    <main ref={containerRef} className="snap-container relative overflow-x-hidden">
      {/* Subtle Multi-Color Atmospheric Canvas (Shows gently through frosted cards) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      >
        <div className="ambient-orb-1 top-[20%] -left-24 w-[360px] h-[360px] md:w-[680px] md:h-[680px]" />
        <div className="ambient-orb-2 top-[28%] -right-24 w-[360px] h-[360px] md:w-[640px] md:h-[640px]" />
        <div className="ambient-orb-3 top-[50%] left-[8%] w-[340px] h-[340px] md:w-[600px] md:h-[600px]" />
        <div className="ambient-orb-4 top-[68%] -right-16 w-[360px] h-[360px] md:w-[620px] md:h-[620px]" />
        <div className="ambient-orb-5 -bottom-24 left-[20%] w-[380px] h-[380px] md:w-[660px] md:h-[660px]" />
      </div>

      {/* 1. Hook: Hero Overview */}
      <section
        ref={(el) => { slideRefs.current[0] = el; }}
        id="slide-1"
        className="slide slide-1 relative z-10"
      >
        <HeroSlide isActive={currentSlide === 0} onNext={handleNext} />
      </section>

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

      {/* Mobile Full-Bleed Accent Footer (Proper Editorial Website Footer, Non-Card) */}
      <footer
        ref={footerRef}
        className="mobile-accent-footer block md:hidden w-full px-6 pt-8 pb-[6px] relative z-10 select-none"
      >
        <div data-reveal className="flex flex-col gap-6">
          {/* Top Bar: Brand Identity + Back to Top */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-base font-bold tracking-tight leading-snug">
                Byzid Apparels (Pvt.) Ltd.
              </div>
              <div className="footer-muted text-xs font-normal mt-0.5">
                Export Apparel Manufacturer, Chattogram
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToSlide(0)}
              aria-label="Back to Top"
              className="footer-top-btn inline-flex items-center justify-center w-9 h-9 rounded-full active:scale-95 transition-transform cursor-pointer shrink-0"
            >
              <ArrowUp className="w-4 h-4 mobile-up-float" strokeWidth={1.75} />
            </button>
          </div>

          {/* 2-Column Editorial Directory (Plain Links + Address/Desk) */}
          <div className="grid grid-cols-2 gap-6 items-start">
            <nav aria-label="Footer navigation" className="flex flex-col items-start">
              <div className="footer-muted text-[11px] font-semibold uppercase tracking-wider mb-1.5">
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
                  className="py-1 text-xs font-medium text-left hover:opacity-80 active:opacity-60 transition-opacity cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex flex-col gap-3">
              <div>
                <div className="footer-muted text-[11px] font-semibold uppercase tracking-wider mb-1.5">
                  Factory &amp; office
                </div>
                <p className="text-xs leading-relaxed opacity-90">
                  ABM Tower, 671/1, Sholakbahar, Bahaddarhat, Chattogram, Bangladesh
                </p>
              </div>

              <div>
                <div className="footer-muted text-[11px] font-semibold uppercase tracking-wider mb-1">
                  Trade desk
                </div>
                <a
                  href="mailto:info@byzidapparels.com"
                  className="block text-xs font-medium break-all hover:opacity-80 transition-opacity"
                >
                  info@byzidapparels.com
                </a>
                <a
                  href="tel:008802334451856"
                  className="block text-xs opacity-90 tabular-nums mt-0.5 hover:opacity-80 transition-opacity"
                >
                  +880-02334451856
                </a>
              </div>
            </div>
          </div>

          {/* Quiet Compliance Line & Bottom Legal Strip */}
          <div className="pt-2 text-center">
            <div className="footer-muted text-[10px] font-medium tracking-wide tabular-nums">
              Est. 1995 / BGMEA #2673 / amfori BSCI / OEKO-TEX® 100
            </div>
            <p className="footer-muted text-[11px] mt-1.5 mb-0 leading-tight font-normal">
              © {new Date().getFullYear()} Byzid Apparels (Pvt.) Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Draggable Day / Night Mode Switcher */}
      <ThemeToggle />

      {/* Desktop-Only Damped Custom Cursor */}
      <DesktopCursor />
    </main>
  );
};
