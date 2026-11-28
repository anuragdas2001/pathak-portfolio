"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useJourney } from "@/components/journey/JourneyContext";

const BRAND_CHARS = "ANURAG DAS".split("");

export function Preloader() {
  const { reducedMotion, skipAnimations } = useJourney();
  const [dismissed, setDismissed] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const visible = !dismissed && !reducedMotion && !skipAnimations;

  useEffect(() => {
    if (!visible) return;

    const ctx = gsap.context(() => {
      const chars = overlayRef.current?.querySelectorAll(".preloader-letter");
      const tl = gsap.timeline({
        onComplete: () => setDismissed(true),
      });

      if (chars && chars.length > 0) {
        tl.fromTo(
          chars,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.44,
            stagger: 0.042,
            ease: "power3.out",
          }
        );
      }

      if (progressRef.current) {
        tl.to(
          progressRef.current,
          { scaleX: 1, duration: 0.85, ease: "power2.inOut" },
          0.1
        );
      }

      if (overlayRef.current) {
        tl.to(overlayRef.current, {
          opacity: 0,
          duration: 0.34,
          ease: "power2.out",
          delay: 0.16,
        });
      }
    }, overlayRef);

    const failsafe = window.setTimeout(() => setDismissed(true), 1850);

    return () => {
      window.clearTimeout(failsafe);
      ctx.revert();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading Anurag Das portfolio"
      className="fixed inset-0 z-[190] flex flex-col items-center justify-center bg-[#07090e] px-6"
    >
      <div className="w-full max-w-sm space-y-6 text-center">
        <div className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#8894a8]">
          MASTER PORTFOLIO · 00 → 09
        </div>

        <div
          aria-hidden="true"
          className="flex items-center justify-center flex-wrap gap-x-0.5 font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#eef2f7]"
        >
          {BRAND_CHARS.map((ch, idx) => (
            <span key={idx} className="inline-block overflow-hidden py-1">
              <span className="preloader-letter inline-block">
                {ch === " " ? "\u00A0" : ch}
              </span>
            </span>
          ))}
        </div>

        <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
          <div
            ref={progressRef}
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#f59e0b] via-[#38bdf8] to-[#00ff9c]"
          />
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="inline-flex items-center justify-center px-5 min-h-[44px] rounded-full border border-white/15 font-mono text-[11px] uppercase tracking-[0.22em] text-[#a8b3c4] hover:text-white hover:border-white/40 transition-colors cursor-pointer"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}

