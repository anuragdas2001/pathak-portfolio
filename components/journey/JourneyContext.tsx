"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ChapterSlug, LensId } from "@/data/types";
import { CHAPTER_REGISTRY, getChapterMeta } from "@/lib/chapters";

interface JourneyContextValue {
  activeChapter: ChapterSlug;
  setActiveChapter: (slug: ChapterSlug) => void;
  activeLens: LensId;
  setActiveLens: (lens: LensId) => void;
  reducedMotion: boolean;
  skipAnimations: boolean;
  setSkipAnimations: (skip: boolean) => void;
  enable3D: boolean;
  isLowEndDevice: boolean;
  journeyProgressRef: React.MutableRefObject<number>;
  activeIndexRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  jumpToChapter: (slug: ChapterSlug) => void;
}

const JourneyContext = createContext<JourneyContextValue | null>(null);

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function JourneyProvider({ children }: { children: React.ReactNode }) {
  const [activeChapter, setActiveChapter] = useState<ChapterSlug>("prologue");
  const [activeLens, setActiveLens] = useState<LensId>("all");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [skipAnimations, setSkipAnimations] = useState(false);
  const [enable3D, setEnable3D] = useState(false);
  const [isLowEndDevice, setIsLowEndDevice] = useState(false);

  const journeyProgressRef = useRef(0);
  const activeIndexRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  // Evaluate motion preference, Save-Data, hardware capabilities, and WebGL after paint
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateCapabilities = () => {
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
      const lowEnd = saveData || lowCores || lowMemory || smallViewport;
      setIsLowEndDevice(lowEnd);

      const hasWebGL = detectWebGLSupport();
      setEnable3D(hasWebGL && !prefersReduced && !saveData && !lowCores && !lowMemory);
    };

    updateCapabilities();
    mq.addEventListener("change", updateCapabilities);
    window.addEventListener("resize", updateCapabilities, { passive: true });
    return () => {
      mq.removeEventListener("change", updateCapabilities);
      window.removeEventListener("resize", updateCapabilities);
    };
  }, []);

  // Track pointer position in a mutable ref (zero React re-renders)
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  // Track global scroll progress in a mutable ref for Three.js without React state churn
  useEffect(() => {
    const updateScrollRef = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      journeyProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    updateScrollRef();
    window.addEventListener("scroll", updateScrollRef, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollRef);
  }, []);

  // Smoothly cross-fade active chapter mood CSS variables
  useEffect(() => {
    const meta = getChapterMeta(activeChapter);
    const idx = CHAPTER_REGISTRY.findIndex((c) => c.slug === activeChapter);
    activeIndexRef.current = idx >= 0 ? idx : 0;

    const root = document.documentElement;
    root.style.setProperty("--chapter-accent", meta.accent);
    root.style.setProperty("--chapter-accent-2", meta.accent2);
    root.style.setProperty("--chapter-accent-contrast", meta.accentContrast);
    root.style.setProperty("--chapter-bg-tint", meta.bgTint);
  }, [activeChapter]);

  const jumpToChapter = useCallback(
    (slug: ChapterSlug) => {
      const el = document.getElementById(slug);
      if (el) {
        el.scrollIntoView({
          behavior: reducedMotion || skipAnimations ? "auto" : "smooth",
        });
        setActiveChapter(slug);
      } else {
        window.location.href = `/#${slug}`;
      }
    },
    [reducedMotion, skipAnimations]
  );

  const value = useMemo<JourneyContextValue>(
    () => ({
      activeChapter,
      setActiveChapter,
      activeLens,
      setActiveLens,
      reducedMotion,
      skipAnimations,
      setSkipAnimations,
      enable3D: enable3D && !skipAnimations,
      isLowEndDevice,
      journeyProgressRef,
      activeIndexRef,
      pointerRef,
      jumpToChapter,
    }),
    [
      activeChapter,
      activeLens,
      reducedMotion,
      skipAnimations,
      enable3D,
      isLowEndDevice,
      jumpToChapter,
    ]
  );

  return <JourneyContext.Provider value={value}>{children}</JourneyContext.Provider>;
}

export function useJourney() {
  const ctx = useContext(JourneyContext);
  if (!ctx) {
    throw new Error("useJourney must be used within a JourneyProvider");
  }
  return ctx;
}

