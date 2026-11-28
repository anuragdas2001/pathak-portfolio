"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useJourney } from "@/components/journey/JourneyContext";

export function Preloader() {
  const { reducedMotion, skipAnimations } = useJourney();
  const [dismissed, setDismissed] = useState(false);
  const [chapterTick, setChapterTick] = useState("00");
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const visible = !dismissed && !reducedMotion && !skipAnimations;

  useEffect(() => {
    if (!visible) return;

    const ticks = ["00", "01", "03", "05", "06", "08", "09"];
    let tickIdx = 0;
    const tickTimer = window.setInterval(() => {
      tickIdx = Math.min(ticks.length - 1, tickIdx + 1);
      setChapterTick(ticks[tickIdx]);
    }, 170);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDismissed(true);
        },
      });

      if (barRef.current) {
        tl.to(barRef.current, {
          scaleX: 1,
          duration: 1.15,
          ease: "power2.inOut",
        });
      }

      if (containerRef.current) {
        tl.to(containerRef.current, {
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
        });
      }
    }, containerRef);

    // Hard safety cap so preloader never exceeds ~1.8s
    const hardCap = window.setTimeout(() => setDismissed(true), 1850);

    return () => {
      window.clearInterval(tickTimer);
      window.clearTimeout(hardCap);
      ctx.revert();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      role="status"
      aria-label="Loading portfolio experience"
      className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-[#0b0d12] px-6"
    >
      <div className="w-full max-w-sm space-y-5 text-center">
        <div className="font-mono text-xs uppercase tracking-[0.28em] text-[#7c879b]">
          THE JOURNEY // CHAPTER {chapterTick} → 09
        </div>
        <div className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#e2e7f0]">
          Anurag Das
        </div>
        <div className="h-[2px] w-full bg-[#1f2430] overflow-hidden rounded-full">
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#f59e0b] via-[#38bdf8] to-[#00ff9c]"
          />
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="inline-flex items-center justify-center px-4 min-h-[44px] rounded border border-[#2d3546] text-xs font-mono uppercase tracking-wider text-[#a1abbe] hover:text-white hover:border-white/50 transition-colors cursor-pointer"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
