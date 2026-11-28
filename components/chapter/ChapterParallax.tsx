"use client";

import React from "react";
import type { ChapterSlug } from "@/data/types";

interface ChapterParallaxProps {
  slug: ChapterSlug;
  accent: string;
}

/**
 * Calm 2-3 layer parallax artwork per chapter.
 * Uses data-parallax-y / data-parallax-x / data-draw-path attributes
 * driven exclusively by GSAP ScrollTrigger inside ChapterTemplate.
 */
export function ChapterParallax({ slug, accent }: ChapterParallaxProps) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Layer 1 (0.2x): Quiet ambient tint */}
      <div
        data-parallax-y="-40"
        className="absolute -inset-24 opacity-90"
        style={{
          background: `radial-gradient(ellipse 64% 48% at 76% 18%, color-mix(in srgb, ${accent} 10%, transparent), transparent 68%)`,
        }}
      />

      {/* Chapter-specific 2nd & 3rd calm geometric SVG layers */}
      {slug === "school" && (
        <>
          <div
            data-parallax-y="-75"
            className="hidden md:block absolute top-28 right-[7%] opacity-20"
            style={{ color: accent }}
          >
            <svg width="210" height="170" viewBox="0 0 210 170" fill="none">
              <path
                d="M105 34 C72 18, 32 24, 14 40 V136 C32 120, 72 114, 105 130 C138 114, 178 120, 196 136 V40 C178 24, 138 18, 105 34 Z"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <line x1="105" y1="34" x2="105" y2="130" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
          <div
            data-parallax-y="-130"
            className="hidden lg:block absolute top-[46%] left-[5%] opacity-15"
            style={{ color: accent }}
          >
            <svg width="140" height="170" viewBox="0 0 140 170" fill="none">
              <rect x="12" y="12" width="116" height="146" rx="3" stroke="currentColor" strokeWidth="1" />
              <rect x="24" y="24" width="92" height="92" rx="2" stroke="currentColor" strokeWidth="0.9" />
            </svg>
          </div>
        </>
      )}

      {slug === "college" && (
        <>
          <div
            data-parallax-y="-65"
            className="hidden md:block absolute top-[26rem] inset-x-0 opacity-[0.14]"
            style={{ color: accent }}
          >
            <svg viewBox="0 0 1440 220" className="w-full h-44" preserveAspectRatio="none" fill="none">
              <path
                d="M0 220 V150 H110 V88 H215 V165 H340 V62 H475 V170 H640 V98 H785 V158 H945 V52 H1080 V142 H1245 V94 H1360 V160 H1440 V220"
                stroke="currentColor"
                strokeWidth="1.1"
              />
            </svg>
          </div>
          <div
            data-parallax-y="-120"
            className="hidden lg:block absolute top-28 right-[8%] opacity-18"
            style={{ color: accent }}
          >
            <svg width="160" height="190" viewBox="0 0 160 190" fill="none">
              <rect x="20" y="24" width="120" height="146" rx="4" stroke="currentColor" strokeWidth="1.1" />
              <circle cx="80" cy="80" r="22" stroke="currentColor" strokeWidth="1" />
              <line x1="44" y1="124" x2="116" y2="124" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
        </>
      )}

      {slug === "media" && (
        <>
          <div
            data-parallax-x="-70"
            className="hidden md:block absolute top-20 -left-16 -right-16 opacity-[0.14]"
            style={{ color: accent }}
          >
            <svg viewBox="0 0 1440 48" className="w-full h-12" preserveAspectRatio="none" fill="none">
              <rect x="0" y="4" width="1440" height="40" stroke="currentColor" strokeWidth="1" />
              {Array.from({ length: 24 }).map((_, i) => (
                <rect
                  key={i}
                  x={16 + i * 60}
                  y="14"
                  width="26"
                  height="10"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="0.9"
                />
              ))}
            </svg>
          </div>
          <div
            data-parallax-x="70"
            className="hidden md:block absolute top-[34rem] -left-16 -right-16 opacity-[0.11]"
            style={{ color: accent }}
          >
            <svg viewBox="0 0 1440 48" className="w-full h-12" preserveAspectRatio="none" fill="none">
              <rect x="0" y="4" width="1440" height="40" stroke="currentColor" strokeWidth="1" />
              {Array.from({ length: 24 }).map((_, i) => (
                <rect
                  key={i}
                  x={16 + i * 60}
                  y="24"
                  width="26"
                  height="10"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="0.9"
                />
              ))}
            </svg>
          </div>
        </>
      )}

      {slug === "communication" && (
        <>
          <div
            data-parallax-y="-55"
            className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[520px] opacity-[0.09]"
            style={{
              background: `linear-gradient(180deg, ${accent} 0%, transparent 100%)`,
              clipPath: "polygon(38% 0%, 62% 0%, 96% 100%, 4% 100%)",
            }}
          />
          <div
            data-parallax-y="-105"
            className="hidden md:block absolute top-24 right-[8%] opacity-18"
            style={{ color: accent }}
          >
            <svg width="210" height="210" viewBox="0 0 210 210" fill="none">
              <circle cx="105" cy="105" r="34" stroke="currentColor" strokeWidth="1.1" />
              <circle cx="105" cy="105" r="64" stroke="currentColor" strokeWidth="0.9" strokeDasharray="5 5" />
              <circle cx="105" cy="105" r="94" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
              <rect x="96" y="84" width="18" height="30" rx="9" stroke="currentColor" strokeWidth="1.1" />
            </svg>
          </div>
        </>
      )}

      {slug === "teaching" && (
        <div
          data-parallax-y="-80"
          className="hidden md:block absolute top-28 right-[7%] opacity-20"
          style={{ color: accent }}
        >
          <svg width="240" height="170" viewBox="0 0 240 170" fill="none">
            <rect x="12" y="14" width="216" height="142" rx="4" stroke="currentColor" strokeWidth="1.1" />
            <path
              data-draw-path
              d="M40 112 Q 86 46, 126 92 T 198 54"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeDasharray="240"
              strokeDashoffset="240"
            />
            <circle cx="198" cy="54" r="3" fill="currentColor" />
          </svg>
        </div>
      )}

      {slug === "mca" && (
        <>
          <div
            data-parallax-y="-45"
            className="hidden md:block absolute inset-x-0 top-0 h-[560px] opacity-[0.06]"
            style={{
              backgroundImage: `linear-gradient(to right, ${accent} 1px, transparent 1px), linear-gradient(to bottom, ${accent} 1px, transparent 1px)`,
              backgroundSize: "48px 48px",
            }}
          />
          <div
            data-parallax-y="-115"
            className="hidden lg:block absolute top-28 right-[8%] font-mono text-[11px] leading-relaxed opacity-20"
            style={{ color: accent }}
          >
            <div>OSINT // PASSIVE_AUDIT</div>
            <div>CIPHER // AES-256-GCM</div>
            <div>ETHICS // AUTHORIZED_LABS</div>
          </div>
        </>
      )}

      {slug === "business-hr" && (
        <>
          <div
            data-parallax-y="-75"
            className="hidden md:block absolute top-28 right-[7%] opacity-18"
            style={{ color: accent }}
          >
            <svg width="240" height="150" viewBox="0 0 240 150" fill="none">
              <path d="M16 126 L74 86 L124 98 L178 48 L224 22" stroke="currentColor" strokeWidth="1.3" />
              <circle cx="74" cy="86" r="3.5" fill="currentColor" />
              <circle cx="124" cy="98" r="3.5" fill="currentColor" />
              <circle cx="178" cy="48" r="3.5" fill="currentColor" />
              <circle cx="224" cy="22" r="3.5" fill="currentColor" />
            </svg>
          </div>
          <div
            data-parallax-y="-120"
            className="hidden lg:block absolute top-[44%] left-[5%] opacity-15"
            style={{ color: accent }}
          >
            <svg width="160" height="120" viewBox="0 0 160 120" fill="none">
              <circle cx="36" cy="36" r="10" stroke="currentColor" strokeWidth="1.1" />
              <circle cx="124" cy="36" r="10" stroke="currentColor" strokeWidth="1.1" />
              <circle cx="80" cy="92" r="10" stroke="currentColor" strokeWidth="1.1" />
              <line x1="46" y1="38" x2="114" y2="38" stroke="currentColor" strokeWidth="0.9" />
              <line x1="43" y1="44" x2="73" y2="83" stroke="currentColor" strokeWidth="0.9" />
              <line x1="117" y1="44" x2="87" y2="83" stroke="currentColor" strokeWidth="0.9" />
            </svg>
          </div>
        </>
      )}

      {slug === "law" && (
        <>
          <div
            data-parallax-y="-45"
            className="hidden md:block absolute top-24 right-[7%] opacity-[0.16]"
            style={{ color: accent }}
          >
            <svg width="190" height="190" viewBox="0 0 190 190" fill="none">
              <line x1="36" y1="24" x2="36" y2="166" stroke="currentColor" strokeWidth="1.3" />
              <line x1="76" y1="24" x2="76" y2="166" stroke="currentColor" strokeWidth="1.3" />
              <line x1="116" y1="24" x2="116" y2="166" stroke="currentColor" strokeWidth="1.3" />
              <line x1="156" y1="24" x2="156" y2="166" stroke="currentColor" strokeWidth="1.3" />
              <line x1="20" y1="24" x2="172" y2="24" stroke="currentColor" strokeWidth="1.3" />
              <line x1="20" y1="166" x2="172" y2="166" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </div>
          <div
            data-parallax-y="-85"
            className="hidden lg:block absolute top-[45%] left-[6%] opacity-[0.14]"
            style={{ color: accent }}
          >
            <svg width="140" height="130" viewBox="0 0 140 130" fill="none">
              <line x1="70" y1="16" x2="70" y2="112" stroke="currentColor" strokeWidth="1.2" />
              <line x1="24" y1="36" x2="116" y2="36" stroke="currentColor" strokeWidth="1.2" />
              <path d="M24 36 L12 72 H36 Z" stroke="currentColor" strokeWidth="1" />
              <path d="M116 36 L104 72 H128 Z" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
        </>
      )}

      {slug === "future" && (
        <div
          data-parallax-y="-60"
          className="hidden md:block absolute top-[22rem] inset-x-0 opacity-20"
          style={{ color: accent }}
        >
          <svg viewBox="0 0 1440 240" className="w-full h-48" preserveAspectRatio="none" fill="none">
            <path d="M0 220 Q720 96 1440 220" stroke="currentColor" strokeWidth="1.2" />
            <line x1="720" y1="158" x2="360" y2="240" stroke="currentColor" strokeWidth="0.9" />
            <line x1="720" y1="158" x2="1080" y2="240" stroke="currentColor" strokeWidth="0.9" />
            <circle cx="720" cy="148" r="28" stroke="currentColor" strokeWidth="1.1" />
          </svg>
        </div>
      )}
    </div>
  );
}

