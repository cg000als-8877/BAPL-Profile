"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AspectWrapper } from "../AspectWrapper";
import { useMobileReveal } from "@/hooks/useMobileReveal";
import { Check, ChevronDown, Copy } from "lucide-react";

interface SlideProps {
  isActive: boolean;
  onNext?: () => void;
}

const CORPORATE_ITEMS = [
  { label: "Legal entity", value: "Byzid Apparels (Pvt.) Ltd." },
  { label: "Incorporated", value: "1995", numeric: true },
  { label: "Company type", value: "Private limited company" },
  { label: "Managing director", value: "Abdur Rahaman", accent: true },
  { label: "Business operation", value: "Woven & knit manufacturing" },
  { label: "Payment terms", value: "Export LC / PI" },
];

const REGISTRATION_ITEMS = [
  { key: "bin", label: "BIN", value: "001287924-0505" },
  { key: "irc", label: "IRC", value: "260315120087920" },
  { key: "erc", label: "ERC", value: "260315210089519" },
  { key: "bgmea", label: "BGMEA Reg. No.", value: "2673" },
  { key: "fire", label: "Fire license", value: "CHATTA-6961/97-98" },
];

export const CompanyDetailsSlide: React.FC<SlideProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const desktopCardRef = useRef<HTMLDivElement>(null);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [openSections, setOpenSections] = useState<
    Array<"corporate" | "licenses">
  >(["corporate"]);

  const toggleSection = (key: "corporate" | "licenses") => {
    setOpenSections((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const isCorporateOpen = openSections.includes("corporate");
  const isLicensesOpen = openSections.includes("licenses");

  useMobileReveal(containerRef);

  // Desktop GSAP card reveal
  useEffect(() => {
    const card = desktopCardRef.current;
    if (!card || typeof window === "undefined") return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        let tween: gsap.core.Tween | null = null;

        const observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              tween?.kill();
              tween = gsap.fromTo(
                card,
                { autoAlpha: 0, y: 22 },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.9,
                  ease: "expo.out",
                  clearProps: "transform",
                  overwrite: "auto",
                }
              );
              observer.disconnect();
            }
          },
          { threshold: 0.15 }
        );

        observer.observe(card);

        return () => {
          observer.disconnect();
          tween?.kill();
        };
      }
    );

    return () => mm.revert();
  }, []);

  const handleCopy = (key: string, value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1700);
  };

  return (
    <AspectWrapper>
      <div
        ref={containerRef}
        className="relative w-full px-4 py-10 md:px-10 lg:px-16 xl:px-24 md:py-20 flex flex-col gap-6 md:gap-10 overflow-visible"
      >
        {/* Header */}
        <div
          data-reveal
          className="flex flex-col items-center text-center gap-1 md:gap-1.5"
        >
          <h2
            data-desktop-split="words"
            className="title-text text-2xl sm:text-3xl type-h2 font-bold tracking-tight"
          >
            Company details
          </h2>
          <span
            data-desktop-split="words"
            className="text-xs md:text-base type-meta ink-muted tabular-nums"
          >
            Corporate entity &amp; export registrations
          </span>
        </div>

        {/* Single Merged Corporate & Regulatory Card (Mobile Accordion / PC 2-Column) */}
        <div
          ref={desktopCardRef}
          data-reveal
          className="tonal-card p-5 md:p-9 xl:p-10 rounded-2xl md:rounded-3xl w-full select-text"
        >
          {/* Mobile Compact Expandable Sections Inside One Single Card */}
          <div
            style={{ overflowAnchor: "none" }}
            className="flex md:hidden flex-col gap-3"
          >
            <div className="tonal-well rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => toggleSection("corporate")}
                aria-expanded={isCorporateOpen}
                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left"
              >
                <div>
                  <div className="ink-primary text-sm font-semibold">
                    Byzid Apparels (Pvt.) Ltd.
                  </div>
                  <div className="ink-muted text-[11px] mt-0.5">
                    Private limited company, incorporated 1995
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 accent-text shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isCorporateOpen ? "rotate-180" : "rotate-0"
                  }`}
                  strokeWidth={1.75}
                />
              </button>

              <div
                style={{
                  gridTemplateRows: isCorporateOpen ? "1fr" : "0fr",
                  transition: "grid-template-rows 680ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="grid"
              >
                <div className="overflow-hidden min-h-0">
                  <div
                    style={{
                      opacity: isCorporateOpen ? 1 : 0,
                      transform: isCorporateOpen ? "translateY(0px)" : "translateY(-10px)",
                      transition:
                        "opacity 520ms ease, transform 620ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                    className="px-3 pb-3 space-y-1"
                  >
                    {CORPORATE_ITEMS.map((item) => (
                      <div
                        key={item.label}
                        className="tonal-row flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs"
                      >
                        <span className="ink-muted">{item.label}</span>
                        <span
                          className={`font-semibold text-right ${
                            item.accent ? "accent-text" : "ink-primary"
                          } ${item.numeric ? "tabular-nums" : ""}`}
                        >
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="tonal-well rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => toggleSection("licenses")}
                aria-expanded={isLicensesOpen}
                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left"
              >
                <div>
                  <div className="ink-primary text-sm font-semibold">
                    Export &amp; regulatory IDs
                  </div>
                  <div className="ink-muted text-[11px] mt-0.5">
                    BIN, IRC, ERC, BGMEA &amp; Fire license
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 accent-text shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isLicensesOpen ? "rotate-180" : "rotate-0"
                  }`}
                  strokeWidth={1.75}
                />
              </button>

              <div
                style={{
                  gridTemplateRows: isLicensesOpen ? "1fr" : "0fr",
                  transition: "grid-template-rows 680ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="grid"
              >
                <div className="overflow-hidden min-h-0">
                  <div
                    style={{
                      opacity: isLicensesOpen ? 1 : 0,
                      transform: isLicensesOpen ? "translateY(0px)" : "translateY(-10px)",
                      transition:
                        "opacity 520ms ease, transform 620ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                    className="px-3 pb-3 space-y-1"
                  >
                    {REGISTRATION_ITEMS.map((reg) => {
                      const isCopied = copiedKey === reg.key;
                      return (
                        <button
                          key={reg.key}
                          type="button"
                          onClick={() => handleCopy(reg.key, reg.value)}
                          aria-label={isCopied ? `${reg.label} copied` : `Copy ${reg.label}`}
                          className="tonal-row w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs text-left active:scale-[0.99]"
                        >
                          <span className="ink-muted">{reg.label}</span>
                          <span className="inline-flex items-center gap-2 font-semibold ink-primary tabular-nums">
                            <span>{reg.value}</span>
                            <span className="accent-text inline-flex items-center justify-center shrink-0">
                              {isCopied ? (
                                <Check className="w-3.5 h-3.5" strokeWidth={2} />
                              ) : (
                                <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                              )}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Single Merged 2-Column Sheet */}
          <div className="hidden md:grid md:grid-cols-2 gap-8 xl:gap-12">
            <div className="flex flex-col gap-4">
              <div className="accent-text type-card-title font-semibold">
                Byzid Apparels (Pvt.) Ltd.
              </div>
              <div className="space-y-1.5">
                {CORPORATE_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className="tonal-row flex items-center justify-between gap-4 px-4 py-3 rounded-xl type-body"
                  >
                    <span className="ink-muted">{item.label}</span>
                    <span
                      className={`font-medium text-right ${
                        item.accent ? "accent-text" : "ink-primary"
                      } ${item.numeric ? "tabular-nums" : ""}`}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="accent-text type-card-title font-semibold">
                Export &amp; regulatory registrations
              </div>
              <div className="space-y-1.5">
                {REGISTRATION_ITEMS.map((reg) => {
                  const isCopied = copiedKey === reg.key;
                  return (
                    <button
                      key={reg.key}
                      type="button"
                      onClick={() => handleCopy(reg.key, reg.value)}
                      aria-label={
                        isCopied ? `${reg.label} copied` : `Copy ${reg.label}`
                      }
                      className="tonal-row w-full flex items-center justify-between gap-4 px-4 py-3 rounded-xl type-body cursor-pointer text-left hover:opacity-90"
                    >
                      <span className="ink-muted">{reg.label}</span>
                      <span className="inline-flex items-center gap-2.5 font-medium ink-primary tabular-nums">
                        <span>{reg.value}</span>
                        <span className="accent-text inline-flex items-center justify-center shrink-0">
                          {isCopied ? (
                            <Check className="w-4 h-4" strokeWidth={2} />
                          ) : (
                            <Copy className="w-4 h-4" strokeWidth={1.75} />
                          )}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AspectWrapper>
  );
};
