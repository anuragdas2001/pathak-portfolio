"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, FileText, Mail } from "lucide-react";
import type { LensId, ProfileData } from "@/data/types";
import { CHAPTER_REGISTRY, LENS_OPTIONS } from "@/lib/chapters";
import { useJourney } from "@/components/journey/JourneyContext";
import { MagneticButton } from "@/components/journey/MagneticButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PrologueHeroProps {
  profile: ProfileData;
}

const ORBIT_PROPS: Array<{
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
    positionClass: "top-6 left-4 sm:left-12",
    scrollY: -52,
    mouseFactor: -18,
    svg: (
      <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" aria-hidden="true">
        <rect x="6" y="15" width="28" height="19" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M6 15 L34 15 L31 8 L5 11 Z" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: "sym-terminal",
    label: "MCA & Security",
    lens: "tech",
    color: "#00ff9c",
    positionClass: "top-8 right-4 sm:right-12",
    scrollY: -74,
    mouseFactor: 20,
    svg: (
      <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" aria-hidden="true">
        <rect x="5" y="8" width="30" height="22" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M12 16 L17 20 L12 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="20" y1="24" x2="28" y2="24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "sym-mic",
    label: "Voice & Teaching",
    lens: "teaching",
    color: "#34d399",
    positionClass: "bottom-8 left-4 sm:left-14",
    scrollY: -36,
    mouseFactor: 15,
    svg: (
      <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" aria-hidden="true">
        <rect x="15" y="6" width="10" height="17" rx="5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M10 19 A10 10 0 0 0 30 19" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="20" y1="29" x2="20" y2="35" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: "sym-scales",
    label: "LLB Law",
    lens: "legal",
    color: "#fda4af",
    positionClass: "bottom-8 right-4 sm:right-14",
    scrollY: -60,
    mouseFactor: -16,
    svg: (
      <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" aria-hidden="true">
        <line x1="20" y1="7" x2="20" y2="33" stroke="currentColor" strokeWidth="1.4" />
        <line x1="8" y1="13" x2="32" y2="13" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8 13 L4.5 23 H11.5 Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M32 13 L28.5 23 H35.5 Z" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
];

export function PrologueHero({ profile }: PrologueHeroProps) {
  const { activeLens, setActiveLens, reducedMotion, skipAnimations, jumpToChapter } =
    useJourney();
  const [mouseNorm, setMouseNorm] = useState({ x: 0, y: 0 });
  const [hoveredChapter, setHoveredChapter] = useState<string | null>(null);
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
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: "power3.out" }
        );
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const layers = heroRef.current?.querySelectorAll<HTMLElement>("[data-scroll-y]");
        layers?.forEach((layer) => {
          const speed = Number(layer.dataset.scrollY ?? "-30");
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

  const handleStageMouseMove = (e: React.MouseEvent<HTMLElement>) => {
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
      onMouseMove={handleStageMouseMove}
      onMouseLeave={() => setMouseNorm({ x: 0, y: 0 })}
      className="chapter-section relative w-full"
    >
      {/* 1. Full-Viewport Monumental Cinema Hero */}
      <div className="relative min-h-[calc(100vh-3.5rem)] flex flex-col justify-between py-10 sm:py-14 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        {/* Top Coordinate Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)] border-b border-[var(--border)] pb-4">
          <div className="inline-flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full transition-colors duration-300"
              style={{ backgroundColor: activeSwatch.color }}
            />
            <span>{profile.location}</span>
          </div>
          <span>00 / 09 · THE JOURNEY</span>
          <span>4 MOVEMENTS</span>
        </div>

        {/* Center Monumental Typography + Orbiting Chapter Symbols (No Boxy Card!) */}
        <div className="relative py-10 sm:py-16 flex flex-col items-center text-center">
          {/* Floating Parallax Chapter Symbols */}
          {ORBIT_PROPS.map((prop) => {
            const highlighted = activeLens === "all" || activeLens === prop.lens;
            return (
              <div
                key={prop.id}
                data-scroll-y={prop.scrollY}
                className={`hidden md:block absolute z-10 pointer-events-none ${prop.positionClass}`}
              >
                <motion.div
                  animate={
                    allowMotion
                      ? {
                          x: mouseNorm.x * prop.mouseFactor,
                          y: mouseNorm.y * prop.mouseFactor * 0.8,
                          opacity: highlighted ? 0.88 : 0.16,
                          scale: highlighted && activeLens !== "all" ? 1.15 : 1,
                        }
                      : { x: 0, y: 0, opacity: highlighted ? 0.8 : 0.2 }
                  }
                  transition={{ type: "spring", stiffness: 190, damping: 22 }}
                  title={prop.label}
                  className="p-3 rounded-full border border-white/15 bg-black/50 backdrop-blur-md"
                  style={{ color: prop.color }}
                >
                  {prop.svg}
                </motion.div>
              </div>
            );
          })}

          {profile.cutoutPortraitPath && (
            <motion.div
              animate={allowMotion ? { x: mouseNorm.x * 10, y: mouseNorm.y * 8 } : { x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 24 }}
              className="relative w-44 h-56 sm:w-52 sm:h-64 mb-4 pointer-events-none"
            >
              <Image
                src={profile.cutoutPortraitPath}
                alt={`${profile.name} portrait`}
                fill
                priority
                sizes="208px"
                className="object-contain drop-shadow-2xl"
              />
            </motion.div>
          )}

          <h1
            id="prologue-heading"
            ref={titleRef}
            className="text-[clamp(3.6rem,10vw,8.75rem)] font-bold tracking-tight text-[var(--text)] leading-[0.92]"
          >
            <span className="inline-block overflow-hidden align-bottom mr-4 sm:mr-6">
              <span className="hero-word inline-block">{firstName}</span>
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

          <p className="mt-6 text-lg sm:text-2xl text-[var(--text)] font-normal leading-relaxed max-w-[46ch]">
            {activeHeadline}
          </p>

          <p className="mt-3 text-xs sm:text-sm text-[var(--text-secondary)] max-w-[58ch] leading-relaxed">
            {profile.oneLineStory}
          </p>

          {/* Swatch-Style "Choose your lens_" Selector */}
          <div className="mt-8 space-y-3 w-full max-w-2xl">
            <div className="flex items-center justify-center gap-3 font-mono text-xs text-[var(--text-muted)]">
              <span className="font-serif text-base text-[var(--text)]">
                Choose your <em style={{ color: activeSwatch.color }}>lens_</em>
              </span>
              <span>·</span>
              <span>{activeSwatch.description}</span>
            </div>

            <div
              role="group"
              aria-label="Choose your lens to focus the portfolio"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {LENS_OPTIONS.map((lens) => {
                const selected = activeLens === lens.id;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveLens(lens.id)}
                    className={`inline-flex items-center gap-2 px-4 min-h-[44px] rounded-full border font-mono text-xs transition-all cursor-pointer ${
                      selected
                        ? "bg-white/[0.08] text-[var(--text)] font-semibold"
                        : "border-white/10 text-[var(--text-secondary)] hover:text-[var(--text)] hover:border-white/25"
                    }`}
                    style={{ borderColor: selected ? lens.color : undefined }}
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

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              href="#chapter-index"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("chapter-index")?.scrollIntoView({
                  behavior: reducedMotion || skipAnimations ? "auto" : "smooth",
                });
              }}
              className="editorial-btn-primary inline-flex items-center gap-2 px-6 min-h-[46px] font-mono text-xs uppercase tracking-wider"
            >
              <span>Explore Chapters</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <Link
              href="/chapters/school"
              className="editorial-btn-ghost inline-flex items-center gap-2 px-5 min-h-[46px] font-mono text-xs uppercase tracking-wider"
            >
              <span>Start Chapter 01</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {profile.resumePath ? (
              <MagneticButton
                href={profile.resumePath}
                download
                className="editorial-btn-ghost inline-flex items-center gap-2 px-5 min-h-[46px] font-mono text-xs uppercase tracking-wider"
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
                className="editorial-btn-ghost inline-flex items-center gap-2 px-5 min-h-[46px] font-mono text-xs uppercase tracking-wider"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact</span>
              </MagneticButton>
            )}
          </div>
        </div>

        {/* Bottom Scroll Cue + Role Links */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
          <nav
            aria-label="Quick role chapter links"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-[var(--text-muted)]"
          >
            {profile.tldrRoles.map((role) => (
              <Link
                key={role.label}
                href={`/chapters/${role.chapterSlug}`}
                className="inline-flex items-center gap-1 py-1 hover:text-[var(--chapter-accent)] transition-colors"
              >
                <span>{role.label}</span>
                <ArrowRight className="h-3 w-3 opacity-60" aria-hidden="true" />
              </Link>
            ))}
          </nav>

          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
            <ArrowDown
              className={`h-3.5 w-3.5 text-[var(--chapter-accent)] ${allowMotion ? "animate-bounce" : ""}`}
              aria-hidden="true"
            />
            <span>Scroll Down</span>
          </span>
        </div>
      </div>

      {/* 2. Architectural Monograph Chapter Index */}
      <div
        id="chapter-index"
        className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-20 sm:py-28 space-y-10 border-t border-[var(--border)]"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--chapter-accent)]">
              CHAPTER INDEX · DEDICATED PARALLAX SCENES
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text)]">
              Nine Chapters,{" "}
              <span className="font-serif italic font-semibold text-[var(--chapter-accent)]">
                Four Movements_
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md">
            Open any chapter on its own dedicated scroll-down parallax page, or keep scrolling
            below to experience the continuous story.
          </p>
        </div>

        <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {chapterPages.map((chap) => {
            const matches = activeLens === "all" || chap.lenses.includes(activeLens);
            const isHovered = hoveredChapter === chap.slug;
            return (
              <Link
                key={chap.slug}
                href={`/chapters/${chap.slug}`}
                onMouseEnter={() => setHoveredChapter(chap.slug)}
                onMouseLeave={() => setHoveredChapter(null)}
                className={`group relative py-5 sm:py-6 px-2 sm:px-4 grid grid-cols-12 gap-4 items-center transition-all duration-300 ${
                  matches ? "opacity-100" : "opacity-30"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 transition-all duration-300"
                  style={{
                    backgroundColor: chap.accent,
                    opacity: isHovered ? 1 : 0,
                  }}
                />

                <div className="col-span-2 sm:col-span-1 font-mono text-sm sm:text-base font-bold" style={{ color: chap.accent }}>
                  {chap.number}
                </div>

                <div className="col-span-7 sm:col-span-5">
                  <div className="font-serif text-xl sm:text-2xl font-semibold text-[var(--text)] group-hover:translate-x-1.5 transition-transform">
                    {chap.title}
                  </div>
                </div>

                <div className="hidden sm:block sm:col-span-4 font-mono text-xs text-[var(--text-secondary)]">
                  {chap.movement} · {chap.subtitle}
                </div>

                <div className="col-span-3 sm:col-span-2 flex items-center justify-end gap-2 font-mono text-xs" style={{ color: chap.accent }}>
                  <span className="hidden md:inline">Enter Scene</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Parallel-Track Spine Note */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {profile.spineTracks.map((track) => (
            <div key={track.label} className="space-y-1">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--chapter-accent)]">
                {track.label}
              </div>
              <div className="text-xs text-[var(--text-secondary)]">{track.span}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
