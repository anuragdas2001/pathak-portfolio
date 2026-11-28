"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Quote,
} from "lucide-react";
import type { ChapterMeta, ChapterScene, ChapterSlug, LensId } from "@/data/types";
import { useJourney } from "@/components/journey/JourneyContext";
import { getAdjacentChapters, getChapterMeta } from "@/lib/chapters";
import { ParallaxLayers } from "@/components/journey/ParallaxLayers";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ChapterSceneShellProps {
  meta: ChapterMeta;
  scene: ChapterScene;
  isMovementStart?: boolean;
  movementRoman?: string;
  lenses: Exclude<LensId, "all">[];
  children: React.ReactNode;
  className?: string;
  decorativeLayer?: React.ReactNode;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
  enablePin?: boolean;
  isStandalone?: boolean;
}

function BeatVisualGraphic({
  slug,
  beatIndex,
  accent,
  accent2,
}: {
  slug: ChapterSlug;
  beatIndex: number;
  accent: string;
  accent2: string;
}) {
  const rotation = beatIndex * 28;
  const scale = 0.92 + (beatIndex % 3) * 0.08;

  return (
    <div
      aria-hidden="true"
      className="relative h-40 w-full overflow-hidden rounded-lg border border-white/10 bg-black/45 flex items-center justify-center"
    >
      <div
        className="absolute inset-0 opacity-45 transition-all duration-500"
        style={{
          background: `radial-gradient(circle at ${25 + beatIndex * 20}% 50%, color-mix(in srgb, ${accent} 24%, transparent), transparent 62%)`,
        }}
      />

      <svg
        viewBox="0 0 360 140"
        className="relative z-10 w-full h-full px-6 transition-transform duration-500"
        style={{ transform: `scale(${scale})` }}
        fill="none"
      >
        {/* Architectural grid lines */}
        <line x1="0" y1="70" x2="360" y2="70" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <line x1="180" y1="0" x2="180" y2="140" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

        {slug === "mca" ? (
          <g transform={`rotate(${rotation} 180 70)`}>
            <polygon
              points="180,22 228,70 180,118 132,70"
              stroke={accent}
              strokeWidth="1.4"
            />
            <circle cx="180" cy="70" r={26 + beatIndex * 7} stroke={accent2} strokeWidth="1" strokeDasharray="4 4" />
          </g>
        ) : slug === "media" ? (
          <g>
            {Array.from({ length: 16 }).map((_, i) => {
              const h = 16 + ((i * 19 + beatIndex * 23) % 72);
              return (
                <rect
                  key={i}
                  x={44 + i * 18}
                  y={70 - h / 2}
                  width="8"
                  height={h}
                  rx="2"
                  fill={i % 2 === 0 ? accent : accent2}
                  opacity="0.72"
                />
              );
            })}
          </g>
        ) : slug === "law" ? (
          <g>
            <line x1="180" y1="22" x2="180" y2="118" stroke={accent} strokeWidth="1.5" />
            <line x1="110" y1="42" x2="250" y2="42" stroke={accent2} strokeWidth="1.5" />
            <path d="M110 42 L94 82 H126 Z" stroke={accent} strokeWidth="1.2" />
            <path d="M250 42 L234 82 H266 Z" stroke={accent} strokeWidth="1.2" />
          </g>
        ) : (
          <g transform={`rotate(${rotation * 0.45} 180 70)`}>
            <circle cx="180" cy="70" r={30 + beatIndex * 9} stroke={accent} strokeWidth="1.3" />
            <circle
              cx="180"
              cy="70"
              r={54 - beatIndex * 6}
              stroke={accent2}
              strokeWidth="1"
              strokeDasharray="5 5"
            />
            <circle cx={130 + beatIndex * 32} cy="70" r="4.5" fill={accent} />
          </g>
        )}
      </svg>

      <div className="absolute bottom-2.5 right-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
        SCENE {slug.toUpperCase()} · 0{beatIndex + 1}
      </div>
    </div>
  );
}

export function ChapterSceneShell({
  meta,
  scene,
  isMovementStart = false,
  movementRoman = "I",
  lenses,
  children,
  className = "",
  decorativeLayer,
  showSubpageLink = true,
  hideFooterNav = false,
  enablePin = true,
  isStandalone = false,
}: ChapterSceneShellProps) {
  const { setActiveChapter, activeLens, reducedMotion, skipAnimations } = useJourney();
  const [activeBeatIdx, setActiveBeatIdx] = useState(0);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const isRestrainedLaw = meta.slug === "law";
  const allowMotion = !reducedMotion && !skipAnimations;
  const shouldPinDesktop = allowMotion && enablePin && !isRestrainedLaw && scene.beats.length > 1;

  React.useEffect(() => {
    if (isStandalone) return;
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActiveChapter(meta.slug);
        }
      },
      { rootMargin: "-28% 0px -48% 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isStandalone, meta.slug, setActiveChapter]);

  useGSAP(
    () => {
      if (!allowMotion || !sectionRef.current) return;

      const words = headlineRef.current?.querySelectorAll(".scene-word");
      if (words && words.length > 0) {
        gsap.fromTo(
          words,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: isRestrainedLaw ? 0.5 : 0.8,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: isStandalone
              ? undefined
              : {
                  trigger: headlineRef.current,
                  start: "top 86%",
                  once: true,
                },
          }
        );
      }

      const turnRule = sectionRef.current.querySelector<HTMLElement>("[data-turn-rule]");
      if (turnRule) {
        gsap.fromTo(
          turnRule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: isStandalone
              ? undefined
              : {
                  trigger: sectionRef.current,
                  start: "top 85%",
                  once: true,
                },
          }
        );
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const yLayers = sectionRef.current?.querySelectorAll<HTMLElement>("[data-parallax-y]");
        yLayers?.forEach((layer) => {
          const targetY = Number(layer.dataset.parallaxY ?? "-40");
          gsap.to(layer, {
            y: isRestrainedLaw ? targetY * 0.35 : targetY,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: isStandalone ? "top top" : "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        const xLayers = sectionRef.current?.querySelectorAll<HTMLElement>("[data-parallax-x]");
        xLayers?.forEach((layer) => {
          const targetX = Number(layer.dataset.parallaxX ?? "50");
          gsap.fromTo(
            layer,
            { x: -targetX },
            {
              x: targetX,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: isStandalone ? "top top" : "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });

        if (shouldPinDesktop && pinStageRef.current) {
          ScrollTrigger.create({
            trigger: pinStageRef.current,
            start: "top 14%",
            end: `+=${Math.max(960, scene.beats.length * 460)}`,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.25,
            onUpdate: (self) => {
              const nextIdx = Math.min(
                scene.beats.length - 1,
                Math.floor(self.progress * scene.beats.length)
              );
              setActiveBeatIdx((prev) => (prev === nextIdx ? prev : nextIdx));
            },
          });
        }
      });

      return () => {
        mm.revert();
      };
    },
    {
      scope: sectionRef,
      dependencies: [allowMotion, isRestrainedLaw, isStandalone, shouldPinDesktop, scene.beats.length],
    }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!allowMotion || isRestrainedLaw) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setMouseTilt({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 14,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 12,
    });
  };

  const registryEntry = getChapterMeta(meta.slug);
  const { prev, next } = getAdjacentChapters(meta.slug);
  const matchesLens = isStandalone || activeLens === "all" || lenses.includes(activeLens);
  const activeBeat = scene.beats[activeBeatIdx] ?? scene.beats[0];
  const HeadingTag = isStandalone ? "h1" : "h2";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion || skipAnimations ? "auto" : "smooth" });
  };

  const scrollToStage = () => {
    const el = document.getElementById(`${meta.slug}-scene`);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion || skipAnimations ? "auto" : "smooth" });
    }
  };

  const getFooterLinkHref = (slug: ChapterMeta["slug"]) => {
    if (isStandalone) {
      if (slug === "prologue") return "/";
      if (slug === "contact") return "/#contact";
      return `/chapters/${slug}`;
    }
    return `#${slug}`;
  };

  return (
    <section
      ref={sectionRef}
      id={meta.slug}
      aria-labelledby={`${meta.slug}-heading`}
      style={
        {
          "--section-accent": meta.accent,
          "--section-accent-2": meta.accent2,
        } as React.CSSProperties
      }
      className={`chapter-section relative w-full ${
        isStandalone ? "pb-24 sm:pb-32" : "py-28 sm:py-36"
      } px-4 sm:px-6 lg:px-12 transition-opacity duration-500 ${
        matchesLens ? "opacity-100" : "opacity-30"
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 z-0"
        style={{
          background: "linear-gradient(to bottom, var(--chapter-canvas-bg, var(--bg)), transparent)",
        }}
      />

      <ParallaxLayers
        number={meta.number}
        slug={meta.slug}
        accent={meta.accent}
        accent2={meta.accent2}
      />
      {decorativeLayer}

      <div className="relative z-10 max-w-6xl mx-auto space-y-20">
        {/* Chapter Opening Stage */}
        <header
          className={
            isStandalone
              ? "min-h-[calc(100vh-3.5rem)] flex flex-col justify-between py-10 sm:py-14 gap-12"
              : "space-y-6"
          }
        >
          {isStandalone && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/"
                className="editorial-btn-ghost inline-flex items-center gap-2 px-4 min-h-[44px] font-mono text-xs"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Full Journey</span>
              </Link>

              <div className="flex items-center gap-2">
                {prev && prev.hasSubPage && (
                  <Link
                    href={`/chapters/${prev.slug}`}
                    className="editorial-btn-ghost inline-flex items-center gap-1.5 px-3.5 min-h-[44px] font-mono text-xs"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{prev.shortLabel}</span>
                  </Link>
                )}
                {next && next.hasSubPage && (
                  <Link
                    href={`/chapters/${next.slug}`}
                    className="editorial-btn-primary inline-flex items-center gap-1.5 px-4 min-h-[44px] font-mono text-xs"
                  >
                    <span>{next.shortLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          )}

          <div className="space-y-6">
            <div
              data-turn-rule
              aria-hidden="true"
              className="h-px w-full origin-left bg-gradient-to-r from-[var(--section-accent)] via-white/15 to-transparent"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.22em]">
                <span
                  className="inline-flex items-center gap-2 font-semibold"
                  style={{ color: meta.accent }}
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: meta.accent }}
                  />
                  <span>
                    {meta.number} / {meta.title}
                  </span>
                </span>

                {(isMovementStart || isStandalone) && (
                  <>
                    <span className="text-[var(--text-muted)]">·</span>
                    <span className="text-[var(--text-secondary)]">
                      Movement {movementRoman}: {scene.movement}
                    </span>
                  </>
                )}

                <span className="text-[var(--text-muted)]">·</span>
                <span className="text-[var(--text-muted)] normal-case tracking-normal">
                  {scene.metaLabel}
                </span>
              </div>

              {showSubpageLink && registryEntry.hasSubPage && !isStandalone && (
                <Link
                  href={`/chapters/${meta.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded-full border border-[var(--border-strong)] font-mono text-[11px] text-[var(--text)] hover:text-[var(--chapter-accent)] hover:border-[var(--chapter-accent)] transition-colors"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Enter Chapter Page →</span>
                </Link>
              )}
            </div>

            <div data-parallax-y="-26" className="space-y-5 pt-2">
              <HeadingTag
                id={`${meta.slug}-heading`}
                ref={headlineRef}
                className={`${
                  isStandalone
                    ? "text-[clamp(3.2rem,8.5vw,7.4rem)]"
                    : "text-[clamp(2.7rem,6.5vw,5.2rem)]"
                } font-bold tracking-tight text-[var(--text)] leading-[0.96] ${registryEntry.fontClass}`}
              >
                <span className="inline-block overflow-hidden align-bottom mr-4">
                  <span className="scene-word inline-block">{scene.headlineUpright}</span>
                </span>
                <span className="inline-block overflow-hidden align-bottom">
                  <span
                    className="scene-word inline-block font-serif italic font-semibold"
                    style={{ color: meta.accent }}
                  >
                    {scene.headlineItalic}
                  </span>
                </span>
              </HeadingTag>

              <p className="text-base sm:text-xl text-[var(--text-secondary)] max-w-[58ch] leading-relaxed">
                {meta.intro}
              </p>
            </div>
          </div>

          {isStandalone && (
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--border)]">
              <button
                type="button"
                onClick={scrollToStage}
                className="inline-flex items-center gap-3.5 min-h-[44px] font-mono text-xs uppercase tracking-[0.22em] text-[var(--text)] hover:text-[var(--chapter-accent)] transition-colors cursor-pointer group"
              >
                <span
                  className="h-11 w-11 rounded-full border flex items-center justify-center transition-transform duration-300 group-hover:translate-y-0.5"
                  style={{ borderColor: meta.accent, color: meta.accent }}
                >
                  <ArrowDown
                    className={`h-4 w-4 ${allowMotion ? "animate-bounce" : ""}`}
                    aria-hidden="true"
                  />
                </span>
                <span>Scroll down · Enter {registryEntry.shortLabel}</span>
              </button>

              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                Depth Layers · {scene.layers.map((l) => `${l.speed}×`).join(" / ")}
              </span>
            </div>
          )}
        </header>

        {/* Scrubbed Pinned Narrative Stage + Lens Window */}
        <div
          id={`${meta.slug}-scene`}
          ref={pinStageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setMouseTilt({ x: 0, y: 0 })}
          className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* Left: Numbered Story Beats with live progress indicator */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em]">
              <span style={{ color: meta.accent }}>
                Beat {String(activeBeatIdx + 1).padStart(2, "0")} /{" "}
                {String(scene.beats.length).padStart(2, "0")}
              </span>
              <span className="text-[var(--text-muted)]">{scene.movement}</span>
            </div>

            <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${((activeBeatIdx + 1) / scene.beats.length) * 100}%`,
                  backgroundColor: meta.accent,
                }}
              />
            </div>

            <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
              {scene.beats.map((beat, idx) => {
                const active = idx === activeBeatIdx;
                return (
                  <button
                    key={beat.number}
                    type="button"
                    aria-current={active ? "step" : undefined}
                    onClick={() => setActiveBeatIdx(idx)}
                    className={`relative w-full text-left py-4 px-3.5 min-h-[56px] transition-opacity duration-300 cursor-pointer flex items-start gap-4 ${
                      active ? "opacity-100" : "opacity-45 hover:opacity-85"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-3 bottom-3 w-[2px] rounded-full transition-opacity duration-300"
                      style={{
                        backgroundColor: meta.accent,
                        opacity: active ? 1 : 0,
                      }}
                    />
                    <span
                      className="font-mono text-xs font-semibold shrink-0 mt-1"
                      style={{ color: active ? meta.accent : "var(--text-muted)" }}
                    >
                      {beat.number}
                    </span>
                    <span className="text-sm sm:text-[15px] text-[var(--text)] leading-relaxed">
                      {beat.caption}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: "The Lens Window" Parallax Visual Stage */}
          <div className="lg:col-span-7">
            <motion.div
              animate={
                allowMotion && !isRestrainedLaw
                  ? { x: mouseTilt.x, y: mouseTilt.y }
                  : { x: 0, y: 0 }
              }
              transition={{ type: "spring", stiffness: 190, damping: 24 }}
              className="editorial-frame rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBeat.number}
                  initial={allowMotion ? { opacity: 0, y: 12 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={allowMotion ? { opacity: 0, y: -10 } : undefined}
                  transition={{ duration: 0.24 }}
                  className="space-y-5"
                >
                  <BeatVisualGraphic
                    slug={meta.slug}
                    beatIndex={activeBeatIdx}
                    accent={meta.accent}
                    accent2={meta.accent2}
                  />

                  <div className="space-y-2">
                    <div className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: meta.accent }}>
                      Beat {activeBeat.number}
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text)] leading-snug">
                      {activeBeat.visualTitle}
                    </h2>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-[54ch]">
                      {activeBeat.visualDetail}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-5 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)] italic max-w-md">
                  <Quote
                    className="h-3.5 w-3.5 shrink-0 mt-0.5"
                    style={{ color: meta.accent }}
                    aria-hidden="true"
                  />
                  <span>{scene.pullQuote}</span>
                </div>

                <a
                  href={`#${meta.slug}-evidence`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs shrink-0 hover:underline min-h-[36px]"
                  style={{ color: meta.accent }}
                >
                  <span>{scene.evidenceLabel}</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Optional Bridge Line */}
        {scene.bridgeLine && (
          <p
            className="font-mono text-xs text-[var(--text-secondary)] border-l-2 pl-4 max-w-2xl"
            style={{ borderColor: meta.accent2 }}
          >
            {scene.bridgeLine}
          </p>
        )}

        {/* Chapter Evidence & Interactive Modules */}
        <div id={`${meta.slug}-evidence`} className="scroll-mt-24 pt-2">
          {children}
        </div>

        {/* Skills + What It Taught Me Takeaway */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-[var(--border)]">
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Capabilities
            </h2>
            <div className="flex flex-wrap gap-x-3 gap-y-2">
              {meta.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-mono text-[var(--text-secondary)] border-b border-[var(--border)] pb-0.5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-2.5">
            <h2
              className="font-mono text-[11px] uppercase tracking-[0.2em]"
              style={{ color: meta.accent }}
            >
              What It Taught Me
            </h2>
            <p className="font-serif text-lg sm:text-xl text-[var(--text)] leading-relaxed">
              {meta.takeaway}
            </p>
          </div>
        </div>

        {/* Oversized Next Chapter Portal */}
        {!hideFooterNav && (
          <nav
            aria-label={`Chapter ${meta.number} navigation`}
            className="pt-8 border-t border-[var(--border)] space-y-6"
          >
            {next && (
              <Link
                href={getFooterLinkHref(next.slug)}
                className="group block rounded-xl border border-[var(--border)] bg-white/[0.02] hover:border-[var(--border-strong)] p-6 sm:p-8 transition-all"
                style={{ borderTop: `2px solid ${next.accent}` }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: next.accent }}>
                      Next Chapter · {next.number}
                    </div>
                    <div className="font-serif text-2xl sm:text-4xl font-semibold text-[var(--text)] group-hover:translate-x-1 transition-transform">
                      {next.title}
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                      {next.subtitle}
                    </p>
                  </div>
                  <span
                    className="h-12 w-12 rounded-full border flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-1"
                    style={{ borderColor: next.accent, color: next.accent }}
                  >
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              {prev ? (
                <Link
                  href={getFooterLinkHref(prev.slug)}
                  className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-full border border-[var(--border)] font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Previous: {prev.number} {prev.shortLabel}
                  </span>
                </Link>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded-full border border-[var(--border)] font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Top</span>
              </button>
            </div>
          </nav>
        )}
      </div>
    </section>
  );
}
