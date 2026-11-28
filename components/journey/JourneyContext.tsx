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
import { LENS_OPTIONS, getChapterIndex, getChapterMeta } from "@/lib/chapters";

interface JourneyContextValue {
  activeChapter: ChapterSlug;
  setActiveChapter: (slug: ChapterSlug) => void;
  activeLens: LensId;
  setActiveLens: (lens: LensId) => void;
  reducedMotion: boolean;
  skipAnimations: boolean;
  setSkipAnimations: (skip: boolean) => void;
  enable3D: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  activeIndexRef: React.MutableRefObject<number>;
  activeLensRef: React.MutableRefObject<LensId>;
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
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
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

  const scrollProgressRef = useRef(0);
  const activeIndexRef = useRef(0);
  const activeLensRef = useRef<LensId>("all");
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const evaluateDevice = () => {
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
        detectWebGLSupport() &&
          !prefersReduced &&
          !saveData &&
          !lowCores &&
          !lowMemory &&
          !smallViewport
      );
    };

    evaluateDevice();
    mq.addEventListener("change", evaluateDevice);
    window.addEventListener("resize", evaluateDevice, { passive: true });
    return () => {
      mq.removeEventListener("change", evaluateDevice);
      window.removeEventListener("resize", evaluateDevice);
    };
  }, []);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  // Sync active chapter theme tokens across document root
  useEffect(() => {
    const meta = getChapterMeta(activeChapter);
    activeIndexRef.current = getChapterIndex(activeChapter);

    const lensSwatch = LENS_OPTIONS.find((l) => l.id === activeLens);
    const accent =
      activeChapter === "prologue" && activeLens !== "all" && lensSwatch
        ? lensSwatch.color
        : meta.accent;

    const root = document.documentElement;
    root.style.setProperty("--chapter-accent", accent);
    root.style.setProperty("--chapter-accent-2", meta.accent2);
    root.style.setProperty("--chapter-accent-contrast", meta.accentContrast);
    root.style.setProperty("--chapter-bg-tint", meta.bgTint);
  }, [activeChapter, activeLens]);

  useEffect(() => {
    activeLensRef.current = activeLens;
  }, [activeLens]);

  const jumpToChapter = useCallback(
    (slug: ChapterSlug) => {
      const target = document.getElementById(slug);
      if (target) {
        target.scrollIntoView({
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
      scrollProgressRef,
      activeIndexRef,
      activeLensRef,
      pointerRef,
      jumpToChapter,
    }),
    [activeChapter, activeLens, reducedMotion, skipAnimations, enable3D, jumpToChapter]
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
