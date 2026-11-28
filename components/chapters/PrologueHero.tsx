"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, FileText, Mail, Sparkles } from "lucide-react";
import type { LensId, ProfileData } from "@/data/types";
import { CHAPTER_REGISTRY, LENS_OPTIONS } from "@/lib/chapters";
import { useJourney } from "@/components/journey/JourneyContext";
import { MagneticButton } from "@/components/journey/MagneticButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PrologueHeroProps {
  profile: ProfileData;
}

const HERO_SYMBOLS: Array<{
  id: string;
  label: string;
  lens: Exclude<LensId, "all">;
  color: string;
  positionClass: string;
  scrollY: number;
  mouseFactor: number;
  svg: React.ReactNode;
}> = [
  {
    id: "sym-clapper",
    label: "Media & Film",
    lens: "media",
    color: "#fb923c",
    positionClass: "top-6 left-4 sm:left-8",
    scrollY: -44,
    mouseFactor: -16,
    svg: (
      <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" aria-hidden="true">
        <rect x="6" y="15" width="28" height="19" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M6 15 L34 15 L31 8 L5 11 Z" stroke="currentColor" strokeWidth="1.4" />
        <line x1="13" y1="10" x2="16" y2="15" stroke="currentColor" strokeWidth="1.2" />
        <line x1="22" y1="9" x2="25" y2="15" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: "sym-terminal",
    label: "MCA & Security",
    lens: "tech",
    color: "#00ff9c",
    positionClass: "top-10 right-4 sm:right-8",
    scrollY: -62,
    mouseFactor: 18,
    svg: (
      <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" aria-hidden="true">
        <rect x="5" y="8" width="30" height="22" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M12 16 L17 20 L12 24"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="20" y1="24" x2="28" y2="24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "sym-mic",
    label: "Voice & Teaching",
    lens: "teaching",
    color: "#34d399",
    positionClass: "bottom-12 left-4 sm:left-8",
    scrollY: -28,
    mouseFactor: 14,
    svg: (
      <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" aria-hidden="true">
        <rect x="15" y="6" width="10" height="17" rx="5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M10 19 A10 10 0 0 0 30 19" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="20" y1="29" x2="20" y2="35" stroke="currentColor" strokeWidth="1.4" />
        <line x1="14" y1="35" x2="26" y2="35" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "sym-scales",
    label: "LLB Law",
    lens: "legal",
    color: "#fda4af",
    positionClass: "bottom-10 right-4 sm:right-8",
    scrollY: -50,
    mouseFactor: -15,
    svg: (
      <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" aria-hidden="true">
        <line x1="20" y1="7" x2="20" y2="33" stroke="currentColor" strokeWidth="1.4" />
        <line x1="8" y1="13" x2="32" y2="13" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8 13 L4.5 23 H11.5 Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M32 13 L28.5 23 H35.5 Z" stroke="currentColor" strokeWidth="1.2" />
        <line x1="13" y1="33" x2="27" y2="33" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: "sym-book",
    label: "Roots & Business",
    lens: "business",
    color: "#eab308",
    positionClass: "top-1/2 -translate-y-1/2 right-2 sm:right-4",
    scrollY: -34,
    mouseFactor: 11,
    svg: (
      <svg viewBox="0 0 40 40" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M20 11 C15 8, 9 9, 6 11 V31 C9 29, 15 28, 20 31 C25 28, 31 29, 34 31 V11 C31 9, 25 8, 20 11 Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <line x1="20" y1="11" x2="20" y2="31" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
];

export function PrologueHero({ profile }: PrologueHeroProps) {
  const { activeLens, setActiveLens, reducedMotion, skipAnimations, jumpToChapter } =
    useJourney();
  const [mouseNorm, setMouseNorm] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const allowMotion = !reducedMotion && !skipAnimations;

  useGSAP(
    () => {
      if (!allowMotion || !heroRef.current) return;

      const words = titleRef.current?.querySelectorAll(".hero-word");
      if (words && words.length > 0) {
        gsap.fromTo(
          words,
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.09, ease: "power3.out" }
        );
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const layers = heroRef.current?.querySelectorAll<HTMLElement>("[data-scroll-y]");
        layers?.forEach((layer) => {
          const speed = Number(layer.dataset.scrollY ?? "-24");
          gsap.to(layer, {
            y: speed,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: heroRef, dependencies: [allowMotion] }
  );

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!allowMotion) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setMouseNorm({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  };

  const activeHeadline =
    profile.headlineOptions[profile.selectedHeadlineIndex ?? 0] ?? profile.headlineOptions[0];
  const activeSwatch = LENS_OPTIONS.find((l) => l.id === activeLens) ?? LENS_OPTIONS[0];
  const parts = profile.name.split(" ");
  const firstName = parts[0] ?? profile.name;
  const lastName = parts.slice(1).join(" ") || "Journey";
  const chapterPages = CHAPTER_REGISTRY.filter((c) => c.hasSubPage);

  return (
    <section
      ref={heroRef}
      id="prologue"
      aria-labelledby="prologue-heading"
      className="chapter-section relative w-full min-h-[calc(100vh-3.5rem)] flex items-center py-12 sm:py-18 px-4 sm:px-6 lg:px-12"
    >
      <div className="relative z-10 max-w-6xl mx-auto w-full space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Editorial Hero Statement & Lens Swatch Selector */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full transition-colors duration-300"
                style={{ backgroundColor: activeSwatch.color }}
              />
              <span>{profile.location} · Chapters 00 — 09</span>
            </div>

            <div className="space-y-4">
              <h1
                id="prologue-heading"
                ref={titleRef}
                className="text-5xl sm:text-6xl lg:text-[4.65rem] font-bold tracking-tight text-[var(--text)] leading-[0.98]"
              >
                <span className="inline-block overflow-hidden align-bottom">
                  <span className="hero-word inline-block mr-3.5">{firstName}</span>
                </span>
                <span className="inline-block overflow-hidden align-bottom">
                  <span
                    className="hero-word inline-block font-serif italic font-semibold transition-colors duration-300"
                    style={{ color: activeSwatch.color }}
                  >
                    {lastName}_
                  </span>
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-[var(--text)] font-normal leading-relaxed max-w-[44ch]">
                {activeHeadline}
              </p>

              <p className="text-sm text-[var(--text-secondary)] max-w-[54ch] leading-relaxed">
                {profile.oneLineStory}
              </p>
            </div>

            {/* Swatch-Style "Choose your lens_" Selector */}
            <div className="space-y-3 pt-1">
              <div className="flex items-baseline justify-between max-w-md border-b border-[var(--border)] pb-2">
                <span className="font-serif text-base text-[var(--text)]">
                  Choose your <em style={{ color: activeSwatch.color }}>lens_</em>
                </span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {activeSwatch.description}
                </span>
              </div>

              <div
                role="group"
                aria-label="Choose your lens to focus the portfolio"
                className="flex flex-wrap items-center gap-2"
              >
                {LENS_OPTIONS.map((lens) => {
                  const selected = activeLens === lens.id;
                  return (
                    <button
                      key={lens.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveLens(lens.id)}
                      className={`inline-flex items-center gap-2 px-3.5 min-h-[44px] rounded-full border font-mono text-xs transition-all cursor-pointer ${
                        selected
                          ? "bg-white/[0.07] text-[var(--text)] font-semibold"
                          : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text)] hover:border-[var(--border)]"
                      }`}
                      style={{
                        borderColor: selected ? lens.color : undefined,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: lens.color }}
                      />
                      <span>{lens.short}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* TL;DR Role Links -> Open Dedicated Chapter Pages */}
            <nav
              aria-label="Dedicated chapter pages by role"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-[var(--text-muted)]"
            >
              {profile.tldrRoles.map((role) => (
                <Link
                  key={role.label}
                  href={`/chapters/${role.chapterSlug}`}
                  className="inline-flex items-center gap-1 py-1.5 hover:text-[var(--chapter-accent)] transition-colors"
                >
                  <span>{role.label}</span>
                  <ArrowRight className="h-3 w-3 opacity-65" aria-hidden="true" />
                </Link>
              ))}
            </nav>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton
                href="#school"
                onClick={(e) => {
                  e.preventDefault();
                  jumpToChapter("school");
                }}
                className="journey-btn-primary inline-flex items-center gap-2 px-6 min-h-[46px] font-mono text-xs uppercase tracking-wider"
              >
                <span>Scroll Down</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <Link
                href="/chapters/school"
                className="journey-btn-ghost inline-flex items-center gap-2 px-5 min-h-[46px] font-mono text-xs uppercase tracking-wider"
              >
                <span>Chapter 01 Page</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {profile.resumePath ? (
                <MagneticButton
                  href={profile.resumePath}
                  download
                  className="journey-btn-ghost inline-flex items-center gap-2 px-5 min-h-[46px] font-mono text-xs uppercase tracking-wider"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Resume</span>
                </MagneticButton>
              ) : (
                <MagneticButton
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    jumpToChapter("contact");
                  }}
                  className="journey-btn-ghost inline-flex items-center gap-2 px-5 min-h-[46px] font-mono text-xs uppercase tracking-wider"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Contact</span>
                </MagneticButton>
              )}
            </div>
          </div>

          {/* Right: Typography + Layered Parallax Centerpiece */}
          <div className="lg:col-span-6">
            <div
              onMouseMove={handleStageMouseMove}
              onMouseLeave={() => setMouseNorm({ x: 0, y: 0 })}
              className="relative h-[410px] sm:h-[470px] w-full flex items-center justify-center"
            >
              <div
                aria-hidden="true"
                data-scroll-y="-18"
                className="absolute inset-0 pointer-events-none transition-all duration-500"
                style={{
                  background: `radial-gradient(circle at 50% 50%, color-mix(in srgb, ${activeSwatch.color} 18%, transparent), transparent 60%)`,
                }}
              />

              <div
                aria-hidden="true"
                data-scroll-y="-34"
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <div
                  className="h-72 w-72 sm:h-80 sm:w-80 rounded-full border border-dashed opacity-30 transition-colors duration-500"
                  style={{ borderColor: activeSwatch.color }}
                />
                <div className="absolute h-96 w-96 rounded-full border border-white/[0.06]" />
              </div>

              <motion.div
                animate={allowMotion ? { x: mouseNorm.x * 10, y: mouseNorm.y * 10 } : { x: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 24 }}
                className="relative z-10 w-64 sm:w-72 h-80 sm:h-96 rounded-2xl border border-white/12 bg-gradient-to-b from-[#131824]/85 to-[#07090e]/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center gap-4"
              >
                {profile.cutoutPortraitPath ? (
                  <div className="relative h-full w-full">
                    <Image
                      src={profile.cutoutPortraitPath}
                      alt={`${profile.name} portrait`}
                      fill
                      priority
                      sizes="288px"
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <>
                    <div
                      className="h-20 w-20 rounded-full border flex items-center justify-center transition-colors duration-300"
                      style={{
                        borderColor: `color-mix(in srgb, ${activeSwatch.color} 55%, transparent)`,
                        backgroundColor: `color-mix(in srgb, ${activeSwatch.color} 10%, transparent)`,
                      }}
                    >
                      <span
                        className="font-serif italic text-3xl font-semibold"
                        style={{ color: activeSwatch.color }}
                      >
                        AD
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="font-serif text-xl font-semibold text-[var(--text)]">
                        {profile.name}
                      </div>
                      <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                        <Sparkles
                          className="h-3 w-3"
                          style={{ color: activeSwatch.color }}
                          aria-hidden="true"
                        />
                        <span>4 Movements · 9 Chapters</span>
                      </div>
                    </div>
                    <p className="font-mono text-[10px] text-[var(--text-muted)] leading-relaxed max-w-[24ch]">
                      TODO: Supply transparent PNG/WebP cutout portrait for center parallax layer
                    </p>
                  </>
                )}
              </motion.div>

              {HERO_SYMBOLS.map((prop) => {
                const highlighted = activeLens === "all" || activeLens === prop.lens;
                return (
                  <div
                    key={prop.id}
                    data-scroll-y={prop.scrollY}
                    className={`absolute z-20 pointer-events-none ${prop.positionClass}`}
                  >
                    <motion.div
                      animate={
                        allowMotion
                          ? {
                              x: mouseNorm.x * prop.mouseFactor,
                              y: mouseNorm.y * prop.mouseFactor * 0.8,
                              opacity: highlighted ? 0.92 : 0.16,
                              scale: highlighted && activeLens !== "all" ? 1.12 : 1,
                            }
                          : { x: 0, y: 0, opacity: highlighted ? 0.88 : 0.2 }
                      }
                      transition={{ type: "spring", stiffness: 190, damping: 22 }}
                      title={prop.label}
                      className="p-2.5 rounded-full border border-white/12 bg-[#07090e]/80 backdrop-blur-sm"
                      style={{
                        color: prop.color,
                        borderColor:
                          highlighted && activeLens !== "all"
                            ? `color-mix(in srgb, ${prop.color} 50%, transparent)`
                            : undefined,
                      }}
                    >
                      {prop.svg}
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dedicated Chapter Pages Quick Directory */}
        <div className="space-y-4 border-t border-[var(--border)] pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              9 Dedicated Chapter Pages · Scroll-Down Parallax Scenes
            </span>
            <span className="font-mono text-[11px] text-[var(--chapter-accent)]">
              Scroll below for full timeline, or open any chapter directly
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-2">
            {chapterPages.map((chap) => {
              const matches = activeLens === "all" || chap.lenses.includes(activeLens);
              return (
                <Link
                  key={chap.slug}
                  href={`/chapters/${chap.slug}`}
                  className={`group rounded-lg border border-[var(--border)] bg-[var(--surface)]/75 px-3 py-2.5 min-h-[56px] flex flex-col justify-between transition-all hover:border-[var(--border-strong)] ${
                    matches ? "opacity-100" : "opacity-35"
                  }`}
                  style={{ borderTop: `2px solid ${chap.accent}` }}
                >
                  <span className="font-mono text-[10px]" style={{ color: chap.accent }}>
                    {chap.number}
                  </span>
                  <span className="font-mono text-xs font-medium text-[var(--text)] truncate group-hover:underline">
                    {chap.shortLabel}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
