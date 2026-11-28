"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useJourney } from "@/components/journey/JourneyContext";

function subscribePointerFine(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getPointerFineSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: fine)").matches;
}

export function CustomCursor() {
  const { reducedMotion, skipAnimations } = useJourney();
  const hasFinePointer = useSyncExternalStore(
    subscribePointerFine,
    getPointerFineSnapshot,
    () => false
  );
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 440, damping: 32, mass: 0.35 });
  const springY = useSpring(cursorY, { stiffness: 440, damping: 32, mass: 0.35 });

  const enabled = hasFinePointer && !reducedMotion && !skipAnimations;

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cursorX.set(e.clientX - 14);
      cursorY.set(e.clientY - 14);
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY, borderColor: "var(--chapter-accent)" }}
      className="fixed top-0 left-0 z-[180] h-7 w-7 rounded-full border opacity-55 pointer-events-none hidden lg:block transition-colors duration-300"
    />
  );
}
