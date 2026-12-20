"use client";

import React, { useRef, useState } from "react";
import { AspectWrapper } from "../AspectWrapper";
import { useMobileReveal } from "@/hooks/useMobileReveal";
import {
  Phone,
  Mail,
  Send,
  Navigation,
  ExternalLink,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";

interface SlideProps {
  isActive: boolean;
}

interface ExecutiveContact {
  key: string;
  name: string;
  role: string;
  company: string;
  email: string;
  subject: string;
}

const EXECUTIVE_CONTACTS: ExecutiveContact[] = [
  {
    key: "ar-email",
    name: "Mr. Abdur Rahaman",
    role: "Managing Director",
    company: "Byzid Apparels (Pvt.) Ltd.",
    email: "info@byzidapparels.com",
    subject: "Business%20Inquiry%20-%20Byzid%20Apparels",
  },
  {
    key: "sr-email",
    name: "Mrs. Susan Rebeiro",
    role: "Director of Operations",
    company: "Byzid Apparels (Pvt.) Ltd.",
    email: "susan@byzidapparels.com",
    subject: "Operational%20Inquiry%20-%20Byzid%20Apparels",
  },
];

const Avatar3DIcon: React.FC<{ uid: string }> = ({ uid }) => {
  const headGradId = `avatarHead3d-${uid}`;
  const bodyGradId = `avatarBody3d-${uid}`;
  const shadowId = `avatarDrop3d-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="relative w-14 h-14 md:w-[70px] md:h-[70px] rounded-2xl overflow-hidden shrink-0 flex items-center justify-center shadow-[0_10px_22px_-6px_rgba(27,54,93,0.45),inset_0_1px_1px_rgba(255,255,255,0.28)]"
      style={{
        background:
          "linear-gradient(145deg, #2b4e82 0%, #1b365d 54%, #10223d 100%)",
      }}
    >
      <svg
        viewBox="0 0 64 64"
        className="w-full h-full block"
        fill="none"
      >
        <defs>
          <radialGradient id={headGradId} cx="38%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="48%" stopColor="#e4eaf3" />
            <stop offset="100%" stopColor="#8ca2c0" />
          </radialGradient>
          <radialGradient id={bodyGradId} cx="38%" cy="18%" r="82%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#dbe3ee" />
            <stop offset="100%" stopColor="#7f97b7" />
          </radialGradient>
          <filter id={shadowId} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="3"
              stdDeviation="2.5"
              floodColor="#071120"
              floodOpacity="0.45"
            />
          </filter>
        </defs>

        <g filter={`url(#${shadowId})`}>
          <circle cx="32" cy="23.5" r="10.2" fill={`url(#${headGradId})`} />
          <path
            d="M11 64 C11 47.5, 20.4 39.5, 32 39.5 C43.6 39.5, 53 47.5, 53 64 Z"
            fill={`url(#${bodyGradId})`}
          />
        </g>
      </svg>
    </div>
  );
};

export const ContactSlide: React.FC<SlideProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useMobileReveal(containerRef);

  const handleCopy = (key: string, value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  return (
    <AspectWrapper>
      <div
        ref={containerRef}
        className="relative w-full px-4 py-10 md:px-12 lg:px-16 xl:px-24 md:py-20 xl:py-24 flex flex-col gap-8 md:gap-12 xl:gap-14 overflow-visible"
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
            Contact us
          </h2>
          <span
            data-desktop-split="words"
            className="text-xs md:text-base type-meta ink-muted"
          >
            Executive &amp; banking directory
          </span>
        </div>

        {/* Executive Leadership */}
        <div className="flex flex-col gap-5 md:gap-7 w-full">
          <h3
            data-reveal
            data-desktop-split="words"
            className="title-text text-sm sm:text-base type-h3 font-semibold tracking-tight text-center"
          >
            Executive contacts
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-7 xl:gap-8 w-full">
            {EXECUTIVE_CONTACTS.map((exec) => (
              <div
                key={exec.key}
                data-reveal
                className="contact-spotlight-card tonal-card relative overflow-hidden p-5 md:p-8 xl:p-9 rounded-2xl md:rounded-3xl flex flex-col justify-between gap-5 md:gap-7 hover:-translate-y-0.5 transition-transform duration-300"
              >
                {/* Soft Top-Right Palette Wash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-14 -right-14 w-44 h-44 rounded-full opacity-20 blur-2xl"
                  style={{
                    background:
                      "radial-gradient(circle, var(--accent-night-soft) 0%, transparent 72%)",
                  }}
                />

                {/* Identity Row: 3D Geometric Avatar Beside Name & Designation */}
                <div className="relative flex items-center gap-4 md:gap-5">
                  <Avatar3DIcon uid={exec.key} />

                  <div className="min-w-0">
                    <h3 className="ink-primary text-lg md:text-2xl type-card-title font-bold tracking-tight leading-snug">
                      {exec.name}
                    </h3>
                    <div className="accent-text text-xs md:text-sm type-body font-semibold mt-0.5">
                      {exec.role}
                    </div>
                    <div className="ink-muted text-xs type-meta mt-0.5">
                      {exec.company}
                    </div>
                  </div>
                </div>

                {/* Email Pill Capsule + Primary Send CTA */}
                <div className="relative flex flex-col gap-3 md:gap-3.5">
                  <div className="tonal-well p-2.5 pl-3 md:p-3 md:pl-4 rounded-xl md:rounded-2xl flex items-center justify-between gap-2 min-w-0">
                    <a
                      href={`mailto:${exec.email}?subject=${exec.subject}`}
                      className="flex items-center gap-2.5 text-xs md:text-sm type-body font-medium ink-primary hover:opacity-80 transition-opacity truncate select-text"
                    >
                      <Mail className="w-4 h-4 accent-text shrink-0" strokeWidth={1.6} />
                      <span className="truncate">{exec.email}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(exec.key, exec.email)}
                      aria-label={`Copy ${exec.role} email`}
                      className={`px-2.5 py-1.5 md:px-3.5 md:py-2 rounded-lg md:rounded-xl text-[11px] type-meta font-semibold inline-flex items-center gap-1.5 shrink-0 active:scale-95 transition-all cursor-pointer ${
                        copiedKey === exec.key
                          ? "accent-tint"
                          : "tonal-card ink-secondary hover:opacity-80"
                      }`}
                    >
                      {copiedKey === exec.key ? (
                        <>
                          <Check className="w-3.5 h-3.5" strokeWidth={1.75} />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={`mailto:${exec.email}?subject=${exec.subject}`}
                    className="group contact-cta-btn accent-bg w-full px-5 py-3 md:px-6 md:py-3.5 rounded-xl md:rounded-2xl text-xs md:text-sm font-semibold inline-flex items-center justify-between active:scale-[0.985] transition-all whitespace-nowrap"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Send className="w-3.5 h-3.5 md:w-4 md:h-4" strokeWidth={1.6} />
                      <span>Send email</span>
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      strokeWidth={1.75}
                    />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Commercial Banking */}
        <div className="flex flex-col gap-5 md:gap-7 w-full">
          <h3
            data-reveal
            data-desktop-split="words"
            className="title-text text-sm sm:text-base type-h3 font-semibold tracking-tight text-center"
          >
            Commercial banking
          </h3>

          <div
            data-reveal
            className="tonal-card p-5 md:p-8 xl:p-9 rounded-2xl md:rounded-3xl flex flex-col gap-4 md:gap-6 w-full"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="ink-primary text-sm type-card-title font-semibold">
                  Commercial banking details
                </h4>
                <span className="ink-muted text-xs type-meta">Rupali Bank Ltd.</span>
              </div>

              <div className="flex items-center gap-3 text-xs type-meta ink-muted tabular-nums">
                <span className="select-text">+880-02333356130</span>
                <span className="accent-text font-medium">Export LC compliant</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 md:gap-4 select-text">
              <div className="tonal-well p-3 md:p-4 rounded-xl md:rounded-2xl">
                <div className="ink-muted text-[11px] type-meta font-medium">
                  Account number
                </div>
                <div className="accent-text text-xs type-body font-semibold md:font-medium mt-1">
                  Available on LC / PI
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy("swift", "RUPBBDDHRSC")}
                className="tonal-well p-3 md:p-4 rounded-xl md:rounded-2xl text-left active:scale-[0.98] transition-transform cursor-pointer"
              >
                <div className="flex items-center justify-between gap-1 text-[11px] type-meta font-medium ink-muted">
                  <span>SWIFT code</span>
                  <span className="accent-text text-[10px] type-meta font-semibold">
                    {copiedKey === "swift" ? "Copied" : "Copy"}
                  </span>
                </div>
                <div className="ink-primary text-xs type-body font-semibold md:font-medium mt-1 tabular-nums">
                  RUPBBDDHRSC
                </div>
              </button>

              <div className="tonal-well col-span-2 md:col-span-1 p-3 md:p-4 rounded-xl md:rounded-2xl">
                <div className="ink-muted text-[11px] type-meta font-medium">
                  Corporate branch &amp; location
                </div>
                <div className="ink-primary text-xs type-body font-semibold md:font-medium mt-1">
                  Rupali Sadan Corporate Branch
                </div>
                <div className="ink-secondary text-xs type-meta mt-0.5">
                  320, Laldighi East, Chattogram, Bangladesh
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Unified Registered Office, Factory & Google Map Card (Mobile & PC View) */}
        <div className="flex flex-col gap-5 md:gap-7 w-full">
          <h3
            data-reveal
            data-desktop-split="words"
            className="title-text text-sm sm:text-base type-h3 font-semibold tracking-tight text-center"
          >
            Office, factory &amp; map
          </h3>

          <div
            data-reveal
            className="tonal-card p-4 sm:p-5 md:p-8 xl:p-9 rounded-2xl md:rounded-3xl grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-stretch w-full"
          >
            <div className="md:col-span-5 flex flex-col justify-between gap-4 md:gap-6 select-text">
              <div className="space-y-3 md:space-y-4">
                <div>
                  <h4 className="ink-primary text-sm type-card-title font-semibold">
                    Registered office &amp; plant
                  </h4>
                  <span className="ink-muted text-xs type-meta">
                    Headquarters &amp; production facility
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2.5 md:gap-3">
                  <div className="tonal-well p-3 md:p-4 rounded-xl md:rounded-2xl">
                    <div className="accent-text text-[11px] type-meta font-semibold">
                      Registered office
                    </div>
                    <div className="ink-primary text-xs type-body font-semibold md:font-medium mt-1">
                      Byzid Apparels (Pvt.) Ltd.
                    </div>
                    <div className="ink-secondary text-xs type-meta leading-snug mt-0.5">
                      ABM Tower, 671/1 Sholakbahar, Bahaddarhat, Chattogram.
                    </div>
                  </div>

                  <div className="tonal-well p-3 md:p-4 rounded-xl md:rounded-2xl">
                    <div className="accent-text text-[11px] type-meta font-semibold">
                      Factory facility
                    </div>
                    <div className="ink-primary text-xs type-body font-semibold md:font-medium mt-1">
                      Chandgaon Industrial Area
                    </div>
                    <div className="ink-secondary text-xs type-meta leading-snug mt-0.5">
                      Chattogram, Bangladesh
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 md:gap-2.5 text-[10.5px] sm:text-[11px] type-meta ink-secondary tabular-nums">
                  <span className="tonal-well px-2.5 py-2 md:px-3.5 md:py-2 rounded-lg md:rounded-xl leading-snug flex items-center justify-center text-center">
                    Port: 12 km to Sea Port
                  </span>
                  <span className="tonal-well px-2.5 py-2 md:px-3.5 md:py-2 rounded-lg md:rounded-xl leading-snug flex items-center justify-center text-center">
                    Airport: 18 km to Shah Amanat Intl
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-stretch gap-2.5">
                <a
                  href="tel:008802334451856"
                  className="tonal-well flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl md:rounded-2xl font-semibold text-xs md:text-sm active:scale-[0.98] transition-all tabular-nums whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 md:w-4 md:h-4 accent-text shrink-0" strokeWidth={1.5} />
                  <span>+880-02334451856</span>
                </a>

                <a
                  href="https://maps.app.goo.gl/rmAxTS1NAkbz3sLC7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-cta-btn accent-bg flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl md:rounded-2xl font-semibold text-xs md:text-sm type-body active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  <Navigation className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" strokeWidth={1.5} />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 md:w-4 md:h-4 opacity-80 shrink-0" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            <div className="order-first md:order-last md:col-span-7 tonal-well rounded-xl md:rounded-2xl overflow-hidden min-h-[220px] sm:min-h-[260px] md:min-h-[360px]">
              <iframe
                title="Byzid Apparels Google Maps Location"
                src="https://maps.google.com/maps?q=Byzid%20Apparels%20Pvt%20Ltd%20Bahaddarhat%20Chattogram%20Bangladesh&t=&z=15&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[220px] sm:min-h-[260px] md:min-h-[360px] border-0 block"
              />
            </div>
          </div>
        </div>
      </div>
    </AspectWrapper>
  );
};
