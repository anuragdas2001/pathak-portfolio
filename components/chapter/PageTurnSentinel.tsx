"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionPreference } from "@/components/shell/MotionPreferenceContext";

gsap.registerPlugin(ScrollTrigger);

interface PageTurnSentinelProps {
  nextPath: string;
  nextNumber: string;
  nextTitle: string;
  nextAccent: string;
}

/**
 * Calm downward book-page turn zone at the end of Home and each Chapter.
 * Works via ScrollTrigger scrub through the bottom turn-page zone AND
 * deliberate downward wheel/touch/PageDown at the bottom edge.
 */
export function PageTurnSentinel({
  nextPath,
  nextNumber,
  nextTitle,
  nextAccent,
}: PageTurnSentinelProps) {
  const router = useRouter();
  const { reducedMotion, navigateWithFlip } = useMotionPreference();

  const zoneRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const armedRef = useRef(false);
  const turnedRef = useRef(false);
  const extraDeltaRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const [turnProgress, setTurnProgress] = useState(0);

  useEffect(() => {
    turnedRef.current = false;
    armedRef.current = false;
    extraDeltaRef.current = 0;

    const armTimer = window.setTimeout(() => {
      armedRef.current = true;
    }, 700);

    router.prefetch(nextPath);

    const triggerNext = () => {
      if (!armedRef.current || turnedRef.current) return;
      turnedRef.current = true;
      navigateWithFlip(nextPath, 1, "top");
    };

    const zone = zoneRef.current;
    if (!zone) {
      return () => window.clearTimeout(armTimer);
    }

    const isAtBottom = () =>
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;

    const onWheel = (e: WheelEvent) => {
      if (!armedRef.current || turnedRef.current) return;
      if (e.deltaY > 0 && isAtBottom()) {
        extraDeltaRef.current = Math.min(180, extraDeltaRef.current + e.deltaY);
        const pct = Math.min(1, extraDeltaRef.current / 180);
        setTurnProgress((prev) => Math.max(prev, pct));
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${Math.max(pct, 0.05)})`;
        }
        if (extraDeltaRef.current >= 180) {
          triggerNext();
        }
      } else if (e.deltaY < 0) {
        extraDeltaRef.current = 0;
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!armedRef.current || turnedRef.current || touchStartYRef.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      const dy = touchStartYRef.current - currentY; // positive when swiping up (scrolling down)
      if (dy > 24 && isAtBottom()) {
        const pct = Math.min(1, dy / 110);
        setTurnProgress((prev) => Math.max(prev, pct));
        if (dy >= 90) {
          triggerNext();
        }
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!armedRef.current || turnedRef.current) return;
      if ((e.key === "PageDown" || e.key === "ArrowDown" || e.key === " ") && isAtBottom()) {
        extraDeltaRef.current += 95;
        const pct = Math.min(1, extraDeltaRef.current / 180);
        setTurnProgress((prev) => Math.max(prev, pct));
        if (extraDeltaRef.current >= 180) {
          triggerNext();
        }
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    if (reducedMotion) {
      const onScroll = () => {
        if (!armedRef.current || turnedRef.current) return;
        const rect = zone.getBoundingClientRect();
        const total = Math.max(1, zone.offsetHeight);
        const passed = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
        setTurnProgress(passed);
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${passed})`;
        }
        if (passed >= 0.96 && isAtBottom()) {
          triggerNext();
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        window.clearTimeout(armTimer);
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("keydown", onKeyDown);
        window.removeEventListener("scroll", onScroll);
      };
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: zone,
        start: "top 85%",
        end: "bottom 92%",
        scrub: true,
        onUpdate: (self) => {
          const p = Math.min(1, Math.max(0, self.progress));
          setTurnProgress(p);

          if (barRef.current) {
            gsap.set(barRef.current, { scaleX: p });
          }

          if (armedRef.current && !turnedRef.current && self.direction === 1 && p >= 0.96) {
            triggerNext();
          }
        },
      });
    }, zoneRef);

    return () => {
      window.clearTimeout(armTimer);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
      ctx.revert();
    };
  }, [nextPath, reducedMotion, router, navigateWithFlip]);

  return (
    <div data-turn-sentinel className="space-y-8">
      {/* Scroll-down to turn page */}
      <div
        ref={zoneRef}
        aria-label={`Scroll down to turn page to ${nextTitle}`}
        className="min-h-[30vh] flex flex-col justify-end pb-8 pt-6 space-y-3"
      >
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
          <span>Scroll down to flip to next chapter</span>
          <span style={{ color: nextAccent }}>
            {nextNumber} {nextTitle} · {Math.round(turnProgress * 100)}%
          </span>
        </div>

        <div className="h-[2px] w-full bg-[var(--line)] overflow-hidden rounded-[2px]">
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0"
            style={{ backgroundColor: nextAccent }}
          />
        </div>
      </div>
    </div>
  );
}
