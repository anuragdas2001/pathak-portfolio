"use client";

import React from "react";
import type { ChapterSlug } from "@/data/types";

interface ParallaxLayersProps {
  number: string;
  slug: ChapterSlug;
  accent: string;
  accent2: string;
}

/**
 * Full-bleed multi-speed architectural SVG & atmospheric parallax planes.
 * GSAP ScrollTrigger scrubs `[data-parallax-y]` and `[data-parallax-x]`
 * on desktop viewports only (0.2x, 0.5x, 0.85x, 1.3x speeds).
 */
export function ParallaxLayers({ number, slug, accent, accent2 }: ParallaxLayersProps) {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Layer 1 (0.2x): Full-viewport atmospheric lighting wash */}
      <div
        data-parallax-y="-55"
        className="absolute -inset-28 opacity-95"
        style={{
          background: `radial-gradient(ellipse 68% 52% at 80% 18%, color-mix(in srgb, ${accent} 16%, transparent), transparent 66%), radial-gradient(ellipse 58% 46% at 14% 82%, color-mix(in srgb, ${accent2} 11%, transparent), transparent 66%)`,
        }}
      />

      {/* Layer 2 (0.85x): Monumental editorial ghost numeral */}
      <div
        data-parallax-y="-160"
        className="hidden md:block absolute -top-6 right-4 lg:right-12 font-serif italic font-semibold text-[20vw] leading-[0.82] select-none opacity-[0.045]"
        style={{ color: accent }}
      >
        {number}
      </div>

      {/* Chapter-specific full-bleed midground (0.5x) & foreground (1.3x) parallax art */}
      {slug === "school" && (
        <>
          <div data-parallax-y="-75" className="absolute inset-x-0 top-16 opacity-[0.18] text-[#fbbf24]">
            <svg viewBox="0 0 1440 340" className="w-full h-72" preserveAspectRatio="none" fill="none">
              <path
                d="M0 240 Q 360 120, 720 220 T 1440 160"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="6 6"
              />
              <circle cx="1160" cy="140" r="95" stroke="currentColor" strokeWidth="1" />
              <circle cx="1160" cy="140" r="56" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 5" />
            </svg>
          </div>
          <div data-parallax-y="-180" className="absolute bottom-24 left-[5%] opacity-[0.16] text-[#f59e0b]">
            <svg width="240" height="220" viewBox="0 0 240 220" fill="none">
              <path
                d="M120 48 C82 28, 36 36, 16 54 V166 C36 148, 82 140, 120 160 C158 140, 204 148, 224 166 V54 C204 36, 158 28, 120 48 Z"
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <line x1="120" y1="48" x2="120" y2="160" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
        </>
      )}

      {slug === "college" && (
        <>
          <div data-parallax-y="-65" className="absolute bottom-0 inset-x-0 opacity-[0.18] text-[#14b8a6]">
            <svg viewBox="0 0 1440 280" className="w-full h-56" preserveAspectRatio="none" fill="none">
              <path
                d="M0 280 V185 H90 V110 H185 V200 H310 V75 H430 V205 H585 V125 H725 V190 H875 V65 H995 V175 H1145 V115 H1275 V195 H1440 V280"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M0 280 V225 H150 V160 H290 V220 H490 V140 H640 V230 H830 V150 H1040 V215 H1230 V165 H1440 V280"
                stroke="#38bdf8"
                strokeWidth="0.9"
                opacity="0.65"
              />
            </svg>
          </div>
          <div data-parallax-y="-165" className="absolute top-28 right-[8%] opacity-[0.17] text-[#38bdf8]">
            <svg width="200" height="240" viewBox="0 0 200 240" fill="none">
              <rect x="24" y="34" width="152" height="186" rx="14" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="100" cy="100" r="30" stroke="currentColor" strokeWidth="1.1" />
              <line x1="56" y1="154" x2="144" y2="154" stroke="currentColor" strokeWidth="1.2" />
              <line x1="68" y1="178" x2="132" y2="178" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
        </>
      )}

      {slug === "media" && (
        <>
          <div data-parallax-x="-90" className="absolute top-14 -left-20 -right-20 opacity-[0.17] text-[#fb923c]">
            <svg viewBox="0 0 1440 60" className="w-full h-14" preserveAspectRatio="none" fill="none">
              <rect x="0" y="6" width="1440" height="48" stroke="currentColor" strokeWidth="1" />
              {Array.from({ length: 28 }).map((_, i) => (
                <rect key={i} x={14 + i * 52} y="16" width="24" height="12" rx="2" stroke="currentColor" strokeWidth="1" />
              ))}
            </svg>
          </div>
          <div data-parallax-x="90" className="absolute bottom-16 -left-20 -right-20 opacity-[0.14] text-[#ec4899]">
            <svg viewBox="0 0 1440 60" className="w-full h-14" preserveAspectRatio="none" fill="none">
              <rect x="0" y="6" width="1440" height="48" stroke="currentColor" strokeWidth="1" />
              {Array.from({ length: 28 }).map((_, i) => (
                <rect key={i} x={14 + i * 52} y="32" width="24" height="12" rx="2" stroke="currentColor" strokeWidth="1" />
              ))}
            </svg>
          </div>
          <div data-parallax-y="-150" className="absolute top-1/3 right-[7%] opacity-[0.18] text-[#ec4899]">
            <svg width="220" height="220" viewBox="0 0 220 220" fill="none">
              <circle cx="110" cy="110" r="88" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="110" cy="110" r="54" stroke="currentColor" strokeWidth="0.9" strokeDasharray="5 5" />
              <circle cx="110" cy="110" r="18" stroke="#fb923c" strokeWidth="1.2" />
            </svg>
          </div>
        </>
      )}

      {slug === "communication" && (
        <>
          <div
            data-parallax-y="-55"
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[620px] opacity-[0.14]"
            style={{
              background:
                "linear-gradient(180deg, rgba(167,139,250,0.4) 0%, rgba(129,140,248,0.06) 55%, transparent 100%)",
              clipPath: "polygon(36% 0%, 64% 0%, 98% 100%, 2% 100%)",
            }}
          />
          <div data-parallax-y="-95" className="absolute top-20 right-[8%] opacity-[0.18] text-[#a78bfa]">
            <svg width="240" height="240" viewBox="0 0 240 240" fill="none">
              <circle cx="120" cy="120" r="36" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="120" cy="120" r="70" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
              <circle cx="120" cy="120" r="106" stroke="currentColor" strokeWidth="0.8" opacity="0.65" />
            </svg>
          </div>
        </>
      )}

      {slug === "teaching" && (
        <>
          <div data-parallax-y="-72" className="absolute top-24 right-[7%] opacity-[0.18] text-[#34d399]">
            <svg width="260" height="180" viewBox="0 0 260 180" fill="none">
              <rect x="14" y="18" width="232" height="140" rx="6" stroke="currentColor" strokeWidth="1.2" />
              <path d="M46 114 Q 94 46, 134 96 T 216 56" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" />
            </svg>
          </div>
          <div data-parallax-y="-150" className="absolute bottom-24 left-[6%] opacity-[0.15] text-[#6ee7b7]">
            <svg width="160" height="180" viewBox="0 0 160 180" fill="none">
              <rect x="20" y="18" width="116" height="142" rx="6" stroke="currentColor" strokeWidth="1.2" />
              <line x1="42" y1="54" x2="114" y2="54" stroke="currentColor" strokeWidth="1.1" />
              <line x1="42" y1="80" x2="114" y2="80" stroke="currentColor" strokeWidth="1.1" />
              <line x1="42" y1="106" x2="88" y2="106" stroke="currentColor" strokeWidth="1.1" />
            </svg>
          </div>
        </>
      )}

      {slug === "mca" && (
        <>
          <div data-parallax-y="-85" className="absolute top-20 right-[7%] opacity-[0.2] text-[#00ff9c]">
            <svg width="250" height="250" viewBox="0 0 250 250" fill="none">
              <circle cx="125" cy="125" r="96" stroke="currentColor" strokeWidth="1.1" />
              <ellipse cx="125" cy="125" rx="46" ry="96" stroke="currentColor" strokeWidth="0.9" />
              <ellipse cx="125" cy="125" rx="96" ry="38" stroke="#00e5ff" strokeWidth="0.8" opacity="0.7" />
              <circle cx="78" cy="82" r="3" fill="currentColor" />
              <circle cx="172" cy="162" r="3" fill="#00e5ff" />
            </svg>
          </div>
          <div
            data-parallax-y="-165"
            className="absolute bottom-28 left-[5%] font-mono text-xs leading-relaxed text-[#00e5ff] opacity-[0.22] select-none"
          >
            <div>0x4F 0x9A 0xC2 0x11 :: AES-256-GCM</div>
            <div>ETHICAL_OSINT // PASSIVE_RECON</div>
            <div>RBAC_VERIFIED // ZERO_PII_EXPOSURE</div>
          </div>
        </>
      )}

      {slug === "business-hr" && (
        <>
          <div data-parallax-y="-72" className="absolute top-20 right-[7%] opacity-[0.18] text-[#eab308]">
            <svg width="260" height="170" viewBox="0 0 260 170" fill="none">
              <path d="M18 142 L78 96 L132 110 L188 54 L238 24" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="78" cy="96" r="4" fill="currentColor" />
              <circle cx="132" cy="110" r="4" fill="currentColor" />
              <circle cx="188" cy="54" r="4" fill="currentColor" />
              <circle cx="238" cy="24" r="4" fill="currentColor" />
            </svg>
          </div>
          <div data-parallax-y="-145" className="absolute bottom-24 left-[6%] opacity-[0.16] text-[#93c5fd]">
            <svg width="190" height="140" viewBox="0 0 190 140" fill="none">
              <circle cx="42" cy="44" r="13" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="148" cy="44" r="13" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="95" cy="108" r="13" stroke="currentColor" strokeWidth="1.2" />
              <line x1="55" y1="48" x2="135" y2="48" stroke="currentColor" strokeWidth="1" />
              <line x1="50" y1="55" x2="86" y2="96" stroke="currentColor" strokeWidth="1" />
              <line x1="140" y1="55" x2="104" y2="96" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
        </>
      )}

      {slug === "law" && (
        <div data-parallax-y="-38" className="absolute top-16 right-[7%] opacity-[0.14] text-[#f5f0e6]">
          <svg width="210" height="210" viewBox="0 0 210 210" fill="none">
            <line x1="38" y1="28" x2="38" y2="182" stroke="currentColor" strokeWidth="1.6" />
            <line x1="82" y1="28" x2="82" y2="182" stroke="currentColor" strokeWidth="1.6" />
            <line x1="128" y1="28" x2="128" y2="182" stroke="currentColor" strokeWidth="1.6" />
            <line x1="172" y1="28" x2="172" y2="182" stroke="currentColor" strokeWidth="1.6" />
            <line x1="20" y1="28" x2="190" y2="28" stroke="currentColor" strokeWidth="1.6" />
            <line x1="20" y1="182" x2="190" y2="182" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </div>
      )}

      {slug === "future" && (
        <div data-parallax-y="-65" className="absolute bottom-0 inset-x-0 opacity-[0.25] text-[#38bdf8]">
          <svg viewBox="0 0 1440 280" className="w-full h-56" preserveAspectRatio="none" fill="none">
            <path d="M0 264 Q720 112 1440 264" stroke="currentColor" strokeWidth="1.5" />
            <line x1="720" y1="186" x2="260" y2="280" stroke="#f472b6" strokeWidth="1" />
            <line x1="720" y1="186" x2="1180" y2="280" stroke="#f472b6" strokeWidth="1" />
            <circle cx="720" cy="178" r="36" stroke="#f59e0b" strokeWidth="1.3" />
          </svg>
        </div>
      )}
    </div>
  );
}
