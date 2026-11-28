"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowLeft } from "lucide-react";
import type { ChapterMeta, ChapterScene } from "@/data/types";
import { getAdjacentChapters, getChapterMeta } from "@/lib/chapters";
import { useMotionPreference } from "@/components/shell/MotionPreferenceContext";
import { ChapterParallax } from "@/components/chapter/ChapterParallax";
import { PageTurnSentinel } from "@/components/chapter/PageTurnSentinel";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ChapterTemplateProps {
  meta: ChapterMeta;
  scene: ChapterScene;
  introHeroExtra?: React.ReactNode;
  children: React.ReactNode;
  footerNote?: string;
}

export function ChapterTemplate({
  meta,
  scene,
  introHeroExtra,
  children,
  footerNote,
}: ChapterTemplateProps) {
  const { reducedMotion, navigateWithFlip } = useMotionPreference();
  const rootRef = useRef<HTMLElement>(null);

  const registry = getChapterMeta(meta.slug);
  const accent = registry.accent;
  const { prev, next } = getAdjacentChapters(meta.slug);

  useGSAP(
    () => {
      if (reducedMotion || !rootRef.current) return;

      // Soft line-by-line fade-up once on intro and reveals
      const reveals = rootRef.current.querySelectorAll<HTMLElement>("[data-reveal]");
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // Book-spread gentle leaf unfold on each beat
      const beatSpreads = rootRef.current.querySelectorAll<HTMLElement>("[data-beat-spread]");
      beatSpreads.forEach((spread) => {
        gsap.fromTo(
          spread,
          { rotateY: 6, y: 20, opacity: 0 },
          {
            rotateY: 0,
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: {
              trigger: spread,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      // Chalkboard path draw-on-scroll (Teaching chapter)
      const drawPaths = rootRef.current.querySelectorAll<SVGPathElement>("[data-draw-path]");
      drawPaths.forEach((path) => {
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "45% top",
            scrub: true,
          },
        });
      });

      const mm = gsap.matchMedia();

      // Desktop: 2-3 parallax layers + differential beat visual/caption scrub
      mm.add("(min-width: 1024px)", () => {
        const yLayers = rootRef.current?.querySelectorAll<HTMLElement>("[data-parallax-y]");
        yLayers?.forEach((layer) => {
          const targetY = Number(layer.dataset.parallaxY ?? "-40");
          gsap.to(layer, {
            y: meta.slug === "law" ? targetY * 0.45 : targetY,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        const xLayers = rootRef.current?.querySelectorAll<HTMLElement>("[data-parallax-x]");
        xLayers?.forEach((layer) => {
          const targetX = Number(layer.dataset.parallaxX ?? "60");
          gsap.fromTo(
            layer,
            { x: -targetX },
            {
              x: targetX,
              ease: "none",
              scrollTrigger: {
                trigger: rootRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });

        const beatVisuals = rootRef.current?.querySelectorAll<HTMLElement>("[data-beat-visual]");
        beatVisuals?.forEach((visual) => {
          gsap.fromTo(
            visual,
            { y: 28 },
            {
              y: -28,
              ease: "none",
              scrollTrigger: {
                trigger: visual.closest("[data-beat-row]") ?? visual,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      });

      // Mobile: reduce to 1 subtle ambient layer
      mm.add("(max-width: 1023px)", () => {
        const firstLayer = rootRef.current?.querySelector<HTMLElement>("[data-parallax-y]");
        if (firstLayer) {
          gsap.to(firstLayer, {
            y: -24,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [reducedMotion, meta.slug] }
  );

  const scrollToBeats = () => {
    const target = document.getElementById(`${meta.slug}-beats`);
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <article
      ref={rootRef}
      className="relative w-full"
      style={{ "--accent": accent } as React.CSSProperties}
    >
      {/* Gentle Parallax Background (2-3 layers; Future can add calm 3D hero) */}
      <ChapterParallax slug={meta.slug} accent={accent} />
      {introHeroExtra}

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10">
        {/* 1. Intro Screen */}
        <header className="min-h-[calc(100vh-4rem)] flex flex-col justify-between py-12 sm:py-16 gap-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-4 font-mono text-xs text-[var(--muted)]">
            <span style={{ color: accent }}>
              {meta.number} / {registry.shortLabel}
            </span>
            <span>{scene.metaLabel || meta.years}</span>
          </div>

          <div className="space-y-8 my-auto py-8">
            <h1 className="font-serif text-[clamp(3.25rem,8vw,6.75rem)] font-normal tracking-tight leading-[0.98] text-[var(--text)]">
              <span>{scene.headlineUpright} </span>
              <span className="italic" style={{ color: accent }}>
                {scene.headlineItalic.replace(/_$/, "")}
              </span>
            </h1>

            <p className="text-lg sm:text-2xl text-[var(--text)]/90 max-w-[58ch] leading-relaxed font-normal">
              {meta.intro}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6">
            <button
              type="button"
              onClick={scrollToBeats}
              className="inline-flex items-center gap-3 min-h-[44px] font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <ArrowDown className="h-4 w-4" style={{ color: accent }} aria-hidden="true" />
              <span>Scroll to read</span>
            </button>

            <span className="font-mono text-xs text-[var(--muted)]">{meta.years}</span>
          </div>
        </header>

        {/* 2. Beats (2-4 screens of calm depth storytelling) */}
        <section
          id={`${meta.slug}-beats`}
          aria-label="Chapter story beats"
          className="py-16 sm:py-24 space-y-24 sm:space-y-36 border-t border-[var(--line)] [perspective:1400px]"
        >
          {scene.beats.map((beat, idx) => (
            <div
              key={beat.number}
              data-beat-row
              data-beat-spread
              style={{ transformOrigin: "left center" }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
            >
              <div
                className={`lg:col-span-6 space-y-5 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs tracking-[0.18em]">
                  <span style={{ color: accent }}>{beat.number}</span>
                  <span className="text-[var(--muted)]">
                    Page {String(idx + 1).padStart(2, "0")} /{" "}
                    {String(scene.beats.length).padStart(2, "0")}
                  </span>
                </div>
                <p className="font-serif text-2xl sm:text-3xl leading-[1.35] text-[var(--text)] max-w-[34ch]">
                  {beat.caption}
                </p>
              </div>

              <div
                data-beat-visual
                className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <div className="calm-card p-8 sm:p-10 space-y-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
                    Moment {beat.number}
                  </div>
                  <h2 className="font-serif text-2xl text-[var(--text)] font-normal">
                    {beat.visualTitle}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed max-w-[52ch]">
                    {beat.visualDetail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* 3. Evidence (spacious chapter-specific grid & extras) */}
        <section
          id={`${meta.slug}-evidence`}
          aria-label="Chapter evidence"
          className="py-16 sm:py-24 border-t border-[var(--line)] space-y-12"
        >
          <div data-reveal className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[var(--text)]">
              {scene.evidenceLabel}
            </h2>
            <span className="font-mono text-xs text-[var(--muted)]">
              {meta.number} · Evidence
            </span>
          </div>

          {children}
        </section>

        {/* 4. Takeaway */}
        <section
          aria-label="Chapter takeaway"
          className="py-20 sm:py-28 border-t border-[var(--line)] space-y-12"
        >
          <div data-reveal className="space-y-5 max-w-[65ch]">
            <div
              className="font-mono text-xs uppercase tracking-[0.2em]"
              style={{ color: accent }}
            >
              What it taught me
            </div>
            <blockquote className="font-serif text-2xl sm:text-4xl leading-[1.35] text-[var(--text)]">
              &ldquo;{meta.takeaway}&rdquo;
            </blockquote>
            {scene.pullQuote && scene.pullQuote !== meta.takeaway && (
              <p className="text-base text-[var(--muted)] leading-relaxed pt-2">
                {scene.pullQuote}
              </p>
            )}
          </div>

          {meta.skills.length > 0 && (
            <div data-reveal className="pt-8 border-t border-[var(--line)] space-y-4">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                Themes & Skills
              </div>
              <div className="flex flex-wrap gap-2">
                {meta.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-[4px] border border-[var(--line)] bg-[var(--surface)] font-mono text-xs text-[var(--text)]/90"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {footerNote && (
            <p className="font-mono text-xs text-[var(--muted)] pt-4 border-t border-[var(--line)]">
              {footerNote}
            </p>
          )}
        </section>

        {/* 5. Next / Previous Chapter Navigation & Scroll-to-Turn-Page Sentinel */}
        <nav
          aria-label={`Chapter ${meta.number} navigation`}
          className="pt-16 sm:pt-20 pb-8 border-t border-[var(--line)] space-y-8"
        >
          {next && (
            <PageTurnSentinel
              nextPath={next.path}
              nextNumber={next.number}
              nextTitle={next.title}
              nextAccent={next.accent}
            />
          )}

          <div className="flex items-center justify-between gap-4">
            {prev ? (
              <Link
                href={prev.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithFlip(prev.path, -1, "top");
                }}
                className="inline-flex items-center gap-2 min-h-[44px] font-mono text-xs text-[var(--muted)] hover:text-[var(--text)] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>
                  Previous · {prev.number} {prev.shortLabel}
                </span>
              </Link>
            ) : (
              <Link
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithFlip("/", -1, "top");
                }}
                className="inline-flex items-center gap-2 min-h-[44px] font-mono text-xs text-[var(--muted)] hover:text-[var(--text)] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
            )}

            <Link
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateWithFlip("/", -1, "top");
              }}
              className="inline-flex items-center min-h-[44px] font-mono text-xs text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
            >
              Journey Index
            </Link>
          </div>
        </nav>
      </div>
    </article>
  );
}

