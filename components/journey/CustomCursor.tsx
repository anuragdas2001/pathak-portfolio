"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useJourney } from "@/components/journey/JourneyContext";

export function CustomCursor() {
  const { reducedMotion, skipAnimations } = useJourney();
  const [finePointer, setFinePointer] = useState(false);
  const [isPointerInteractive, setIsPointerInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 520, damping: 38, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 520, damping: 38, mass: 0.4 });

  const enabled = finePointer && !reducedMotion && !skipAnimations;

  useEffect(() => {
    const mqFine = window.matchMedia("(pointer: fine)");
    const mqHover = window.matchMedia("(hover: none)");
    const syncPointer = () => {
      setFinePointer(mqFine.matches && !mqHover.matches);
    };

    const rafId = window.requestAnimationFrame(syncPointer);
    mqFine.addEventListener("change", syncPointer);
    mqHover.addEventListener("change", syncPointer);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, input, textarea, select, [role='slider'], [role='tab']")
      );
      setIsPointerInteractive(interactive);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      mqFine.removeEventListener("change", syncPointer);
      mqHover.removeEventListener("change", syncPointer);
      window.removeEventListener("mousemove", onMove);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[120] pointer-events-none hidden md:block"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <motion.div
        animate={{
          width: isPointerInteractive ? 36 : 16,
          height: isPointerInteractive ? 36 : 16,
          opacity: isPointerInteractive ? 0.85 : 0.5,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className="rounded-full border border-[var(--chapter-accent)] bg-[var(--chapter-accent)]/10"
      />
    </motion.div>
  );
}
