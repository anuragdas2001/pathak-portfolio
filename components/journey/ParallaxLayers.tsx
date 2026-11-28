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
 * Multi-layer original SVG & gradient atmospheric depth planes per chapter.
 * GSAP ScrollTrigger scrubs `[data-parallax-y]` and `[data-parallax-x]`
 * on desktop viewports only (0.2x, 0.5x, 1.0x, 1.3x speeds).
 */
export function ParallaxLayers({ number, slug, accent, accent2 }: ParallaxLayersProps) {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Layer 1 (0.2x): Deep radial chapter mood wash */}
      <div
        data-parallax-y="-42"
        className="absolute -inset-24 opacity-90"
        style={{
          background: `radial-gradient(ellipse 64% 48% at 84% 16%, color-mix(in srgb, ${accent} 13%, transparent), transparent 65%), radial-gradient(ellipse 56% 44% at 12% 84%, color-mix(in srgb, ${accent2} 9%, transparent), transparent 65%)`,
        }}
      />

      {/* Layer 2 (0.8x): Giant editorial ghost chapter numeral */}
      <div
        data-parallax-y="-115"
        className="hidden md:block absolute top-14 right-6 lg:right-14 font-serif italic font-semibold text-[11rem] lg:text-[16rem] leading-none select-none opacity-[0.036]"
        style={{ color: accent }}
      >
        {number}
      </div>

      {/* Chapter-specific 0.5x midground & 1.3x foreground SVG props */}
      {slug === "school" && (
        <>
          <div data-parallax-y="-64" className="absolute top-20 right-[9%] opacity-[0.17] text-[#fbbf24]">
            <svg width="220" height="160" viewBox="0 0 220 160" fill="none">
              <path
                d="M110 38 C80 24, 40 30, 22 44 V132 C40 118, 80 112, 110 128 C140 112, 180 118, 198 132 V44 C180 30, 140 24, 110 38 Z"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <line x1="110" y1="38" x2="110" y2="128" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
          <div data-parallax-y="-140" className="absolute bottom-24 left-[6%] opacity-[0.13] text-[#f59e0b]">
            <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
              <rect x="24" y="20" width="96" height="114" rx="3" stroke="currentColor" strokeWidth="1.1" />
              <rect x="42" y="40" width="60" height="48" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 4" />
              <line x1="42" y1="106" x2="98" y2="106" stroke="currentColor" strokeWidth="0.9" />
            </svg>
          </div>
        </>
      )}

      {slug === "college" && (
        <>
          <div data-parallax-y="-52" className="absolute bottom-0 inset-x-0 opacity-[0.14] text-[#14b8a6]">
            <svg viewBox="0 0 1440 220" className="w-full h-44" preserveAspectRatio="none" fill="none">
              <path
                d="M0 220 V150 H110 V95 H210 V165 H340 V70 H450 V170 H610 V105 H740 V155 H890 V60 H990 V150 H1140 V100 H1260 V165 H1440 V220"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </div>
          <div data-parallax-y="-136" className="absolute top-24 right-[9%] opacity-[0.15] text-[#38bdf8]">
            <svg width="150" height="190" viewBox="0 0 150 190" fill="none">
              <rect x="18" y="26" width="114" height="142" rx="10" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="75" cy="76" r="22" stroke="currentColor" strokeWidth="1" />
              <line x1="42" y1="120" x2="108" y2="120" stroke="currentColor" strokeWidth="1.1" />
              <line x1="52" y1="138" x2="98" y2="138" stroke="currentColor" strokeWidth="0.9" />
            </svg>
          </div>
        </>
      )}

      {slug === "media" && (
        <>
          <div data-parallax-x="-75" className="absolute top-12 -left-16 -right-16 opacity-[0.14] text-[#fb923c]">
            <svg viewBox="0 0 1440 52" className="w-full h-11" preserveAspectRatio="none" fill="none">
              <rect x="0" y="6" width="1440" height="40" stroke="currentColor" strokeWidth="0.9" />
              {Array.from({ length: 28 }).map((_, i) => (
                <rect key={i} x={16 + i * 52} y="14" width="24" height="10" rx="1.5" stroke="currentColor" strokeWidth="0.9" />
              ))}
            </svg>
          </div>
          <div data-parallax-x="75" className="absolute bottom-14 -left-16 -right-16 opacity-[0.12] text-[#ec4899]">
            <svg viewBox="0 0 1440 52" className="w-full h-11" preserveAspectRatio="none" fill="none">
              <rect x="0" y="6" width="1440" height="40" stroke="currentColor" strokeWidth="0.9" />
              {Array.from({ length: 28 }).map((_, i) => (
                <rect key={i} x={16 + i * 52} y="28" width="24" height="10" rx="1.5" stroke="currentColor" strokeWidth="0.9" />
              ))}
            </svg>
          </div>
          <div data-parallax-y="-128" className="absolute top-1/3 right-[8%] opacity-[0.16] text-[#ec4899]">
            <svg width="160" height="120" viewBox="0 0 160 120" fill="none">
              <circle cx="80" cy="60" r="44" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="80" cy="60" r="22" stroke="currentColor" strokeWidth="0.9" strokeDasharray="4 4" />
            </svg>
          </div>
        </>
      )}

      {slug === "communication" && (
        <>
          <div
            data-parallax-y="-48"
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[500px] opacity-[0.12]"
            style={{
              background:
                "linear-gradient(180deg, rgba(167,139,250,0.34) 0%, rgba(129,140,248,0.05) 55%, transparent 100%)",
              clipPath: "polygon(38% 0%, 62% 0%, 95% 100%, 5% 100%)",
            }}
          />
          <div data-parallax-y="-80" className="absolute top-20 right-[9%] opacity-[0.16] text-[#a78bfa]">
            <svg width="190" height="190" viewBox="0 0 190 190" fill="none">
              <circle cx="95" cy="95" r="28" stroke="currentColor" strokeWidth="1.1" />
              <circle cx="95" cy="95" r="54" stroke="currentColor" strokeWidth="0.9" strokeDasharray="6 6" />
              <circle cx="95" cy="95" r="82" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
            </svg>
          </div>
          <div data-parallax-y="-132" className="absolute bottom-24 left-[7%] opacity-[0.14] text-[#818cf8]">
            <svg width="90" height="130" viewBox="0 0 90 130" fill="none">
              <rect x="28" y="16" width="34" height="54" rx="17" stroke="currentColor" strokeWidth="1.2" />
              <path d="M16 54 A29 29 0 0 0 74 54" stroke="currentColor" strokeWidth="1.2" />
              <line x1="45" y1="83" x2="45" y2="114" stroke="currentColor" strokeWidth="1.2" />
              <line x1="25" y1="114" x2="65" y2="114" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </div>
        </>
      )}

      {slug === "teaching" && (
        <>
          <div data-parallax-y="-66" className="absolute top-20 right-[8%] opacity-[0.16] text-[#34d399]">
            <svg width="210" height="140" viewBox="0 0 210 140" fill="none">
              <rect x="14" y="18" width="182" height="104" rx="4" stroke="currentColor" strokeWidth="1.2" />
              <path d="M40 88 Q74 44, 110 74 T168 48" stroke="currentColor" strokeWidth="1.2" strokeDasharray="5 5" />
            </svg>
          </div>
          <div data-parallax-y="-126" className="absolute bottom-24 left-[7%] opacity-[0.14] text-[#6ee7b7]">
            <svg width="120" height="130" viewBox="0 0 120 130" fill="none">
              <rect x="20" y="14" width="80" height="102" rx="4" stroke="currentColor" strokeWidth="1.1" />
              <line x1="36" y1="42" x2="84" y2="42" stroke="currentColor" strokeWidth="1" />
              <line x1="36" y1="62" x2="84" y2="62" stroke="currentColor" strokeWidth="1" />
              <line x1="36" y1="82" x2="66" y2="82" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
        </>
      )}

      {slug === "mca" && (
        <>
          <div data-parallax-y="-72" className="absolute top-20 right-[8%] opacity-[0.18] text-[#00ff9c]">
            <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
              <circle cx="100" cy="100" r="72" stroke="currentColor" strokeWidth="1" />
              <ellipse cx="100" cy="100" rx="34" ry="72" stroke="currentColor" strokeWidth="0.9" />
              <line x1="28" y1="100" x2="172" y2="100" stroke="currentColor" strokeWidth="0.9" />
              <circle cx="64" cy="68" r="2.5" fill="currentColor" />
              <circle cx="138" cy="128" r="2.5" fill="currentColor" />
            </svg>
          </div>
          <div
            data-parallax-y="-145"
            className="absolute bottom-28 left-[6%] font-mono text-[11px] leading-relaxed text-[#00e5ff] opacity-[0.18] select-none"
          >
            <div>0x4F 0x9A 0xC2 0x11</div>
            <div>AES-256-GCM // AUTH_BOUNDARY</div>
            <div>OSINT_ETHICAL_SCOPE</div>
          </div>
        </>
      )}

      {slug === "business-hr" && (
        <>
          <div data-parallax-y="-66" className="absolute top-20 right-[8%] opacity-[0.16] text-[#eab308]">
            <svg width="200" height="130" viewBox="0 0 200 130" fill="none">
              <path d="M18 108 L64 76 L104 86 L146 42 L182 22" stroke="currentColor" strokeWidth="1.3" />
              <circle cx="64" cy="76" r="3.5" fill="currentColor" />
              <circle cx="104" cy="86" r="3.5" fill="currentColor" />
              <circle cx="146" cy="42" r="3.5" fill="currentColor" />
              <circle cx="182" cy="22" r="3.5" fill="currentColor" />
            </svg>
          </div>
          <div data-parallax-y="-124" className="absolute bottom-24 left-[7%] opacity-[0.14] text-[#93c5fd]">
            <svg width="150" height="115" viewBox="0 0 150 115" fill="none">
              <circle cx="34" cy="38" r="11" stroke="currentColor" strokeWidth="1.1" />
              <circle cx="114" cy="38" r="11" stroke="currentColor" strokeWidth="1.1" />
              <circle cx="74" cy="86" r="11" stroke="currentColor" strokeWidth="1.1" />
              <line x1="44" y1="42" x2="104" y2="42" stroke="currentColor" strokeWidth="0.9" />
              <line x1="40" y1="48" x2="66" y2="76" stroke="currentColor" strokeWidth="0.9" />
              <line x1="108" y1="48" x2="82" y2="76" stroke="currentColor" strokeWidth="0.9" />
            </svg>
          </div>
        </>
      )}

      {slug === "law" && (
        <div data-parallax-y="-34" className="absolute top-16 right-[8%] opacity-[0.12] text-[#f5f0e6]">
          <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
            <line x1="32" y1="24" x2="32" y2="136" stroke="currentColor" strokeWidth="1.4" />
            <line x1="64" y1="24" x2="64" y2="136" stroke="currentColor" strokeWidth="1.4" />
            <line x1="96" y1="24" x2="96" y2="136" stroke="currentColor" strokeWidth="1.4" />
            <line x1="128" y1="24" x2="128" y2="136" stroke="currentColor" strokeWidth="1.4" />
            <line x1="16" y1="24" x2="144" y2="24" stroke="currentColor" strokeWidth="1.4" />
            <line x1="16" y1="136" x2="144" y2="136" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </div>
      )}

      {slug === "future" && (
        <div data-parallax-y="-58" className="absolute bottom-0 inset-x-0 opacity-[0.22] text-[#38bdf8]">
          <svg viewBox="0 0 1440 240" className="w-full h-48" preserveAspectRatio="none" fill="none">
            <path d="M0 228 Q720 100 1440 228" stroke="currentColor" strokeWidth="1.3" />
            <line x1="720" y1="162" x2="310" y2="240" stroke="#f472b6" strokeWidth="0.9" />
            <line x1="720" y1="162" x2="1130" y2="240" stroke="#f472b6" strokeWidth="0.9" />
            <circle cx="720" cy="156" r="28" stroke="#f59e0b" strokeWidth="1.1" />
          </svg>
        </div>
      )}
    </div>
  );
}

