"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  CHAPTER_REGISTRY,
  getAdjacentChapters,
  getChapterByPath,
  type ChapterRegistryEntry,
} from "@/lib/chapters";

export type ArrivalEdge = "top" | "bottom";

interface MotionPreferenceValue {
  reducedMotion: boolean;
  enable3D: boolean;
  currentChapter: ChapterRegistryEntry;
  prevChapter: ChapterRegistryEntry | null;
  nextChapter: ChapterRegistryEntry | null;
  turnDirection: 1 | -1;
  navigateWithFlip: (path: string, direction: 1 | -1, arriveAt?: ArrivalEdge) => void;
}

const MotionPreferenceContext = createContext<MotionPreferenceValue | null>(null);

function hasWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function MotionPreferenceProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const currentChapter = useMemo(() => getChapterByPath(pathname), [pathname]);
  const { prev: prevChapter, next: nextChapter } = useMemo(
    () => getAdjacentChapters(currentChapter.slug),
    [currentChapter.slug]
  );

  const currentIndex = useMemo(
    () => CHAPTER_REGISTRY.findIndex((c) => c.slug === currentChapter.slug),
    [currentChapter.slug]
  );

  const [navTrack, setNavTrack] = useState<{ index: number; direction: 1 | -1 }>({
    index: currentIndex,
    direction: 1,
  });
  if (currentIndex !== navTrack.index) {
    setNavTrack({
      index: currentIndex,
      direction: currentIndex >= navTrack.index ? 1 : -1,
    });
  }
  const turnDirection = navTrack.direction;

  const pendingArrivalRef = useRef<ArrivalEdge>("top");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const evaluate = () => {
      const prefersReduced = mq.matches;
      setReducedMotion(prefersReduced);

      const nav = navigator as Navigator & {
        connection?: { saveData?: boolean };
        deviceMemory?: number;
      };
      const saveData = Boolean(nav.connection?.saveData);
      const lowCores =
        typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 2;
      const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2;
      const smallViewport = window.innerWidth < 640;

      setEnable3D(
        hasWebGL() && !prefersReduced && !saveData && !lowCores && !lowMemory && !smallViewport
      );
    };

    evaluate();
    mq.addEventListener("change", evaluate);
    window.addEventListener("resize", evaluate, { passive: true });
    return () => {
      mq.removeEventListener("change", evaluate);
      window.removeEventListener("resize", evaluate);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--accent", currentChapter.accent);
    root.style.setProperty("--accent-contrast", currentChapter.accentContrast);
  }, [currentChapter]);

  // Position scroll cleanly when arriving via backward scroll-flip vs forward flip
  useEffect(() => {
    const edge = pendingArrivalRef.current;
    pendingArrivalRef.current = "top";

    if (edge === "bottom") {
      const timer = window.setTimeout(() => {
        const sentinel = document.querySelector<HTMLElement>("[data-turn-sentinel]");
        const safeTarget = sentinel
          ? Math.max(0, sentinel.offsetTop - window.innerHeight * 0.72)
          : Math.max(0, document.documentElement.scrollHeight - window.innerHeight * 1.45);
        window.scrollTo({ top: safeTarget, behavior: "auto" });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [pathname]);

  const navigateWithFlip = useCallback(
    (path: string, direction: 1 | -1, arriveAt: ArrivalEdge = "top") => {
      pendingArrivalRef.current = arriveAt;
      setNavTrack((prev) => ({ ...prev, direction }));
      router.push(path, { scroll: arriveAt === "top" });
    },
    [router]
  );

  const value = useMemo<MotionPreferenceValue>(
    () => ({
      reducedMotion,
      enable3D,
      currentChapter,
      prevChapter,
      nextChapter,
      turnDirection,
      navigateWithFlip,
    }),
    [reducedMotion, enable3D, currentChapter, prevChapter, nextChapter, turnDirection, navigateWithFlip]
  );

  return (
    <MotionPreferenceContext.Provider value={value}>{children}</MotionPreferenceContext.Provider>
  );
}

export function useMotionPreference() {
  const ctx = useContext(MotionPreferenceContext);
  if (!ctx) {
    throw new Error("useMotionPreference must be used within MotionPreferenceProvider");
  }
  return ctx;
}
