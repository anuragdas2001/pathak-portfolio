"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUp, BookOpen, Sparkles } from "lucide-react";
import type { ChapterMeta, ChapterSlug, LensId } from "@/data/types";
import { useJourney } from "@/components/journey/JourneyContext";
import { getAdjacentChapters, getChapterMeta } from "@/lib/chapters";

interface ChapterWrapperProps {
  meta: ChapterMeta;
  lenses: Exclude<LensId, "all">[];
  children: React.ReactNode;
  className?: string;
  decorativeLayer?: React.ReactNode;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
}

export function ChapterWrapper({
  meta,
  lenses,
  children,
  className = "",
  decorativeLayer,
  showSubpageLink = true,
  hideFooterNav = false,
}: ChapterWrapperProps) {
  const { setActiveChapter, activeLens, reducedMotion, skipAnimations } = useJourney();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setActiveChapter(meta.slug);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [meta.slug, setActiveChapter]);

  const registryEntry = getChapterMeta(meta.slug);
  const { prev, next } = getAdjacentChapters(meta.slug);
  const matchesLens = activeLens === "all" || lenses.includes(activeLens);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion || skipAnimations ? "auto" : "smooth" });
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
      className={`chapter-section relative w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-[var(--border)] transition-opacity duration-300 ${
        matchesLens ? "opacity-100" : "opacity-35"
      } ${className}`}
    >
      {decorativeLayer}

      <div className="relative z-10 max-w-6xl mx-auto space-y-12">
        {/* Consistent Section Header Pattern: 01 / SCHOOL -> Title -> One-line Intro */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border font-mono text-xs uppercase tracking-[0.18em] font-semibold"
                style={{
                  borderColor: `color-mix(in srgb, ${meta.accent} 45%, transparent)`,
                  backgroundColor: `color-mix(in srgb, ${meta.accent} 10%, transparent)`,
                  color: meta.accent,
                }}
              >
                <span>
                  {meta.number} / {registryEntry.shortLabel.toUpperCase()}
                </span>
              </span>

              <span className="px-2.5 py-1 rounded-sm border border-[var(--border)] bg-[var(--surface)] font-mono text-xs text-[var(--text-secondary)]">
                {meta.years}
              </span>

              {meta.parallelTrack && (
                <span className="px-2.5 py-1 rounded-sm border border-[var(--border)] bg-[var(--bg)] font-mono text-[11px] text-[var(--text-muted)]">
                  {meta.parallelTrack}
                </span>
              )}
            </div>

            {showSubpageLink && registryEntry.hasSubPage && (
              <Link
                href={`/chapters/${meta.slug}`}
                className="inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-sm border border-[var(--border)] bg-[var(--surface)] font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--chapter-accent)] hover:border-[var(--chapter-accent)] transition-colors"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dedicated View</span>
              </Link>
            )}
          </div>

          <div className="space-y-2.5">
            <h2
              id={`${meta.slug}-heading`}
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text)] ${registryEntry.fontClass}`}
            >
              {meta.title}
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-[66ch] leading-relaxed">
              {meta.intro}
            </p>
          </div>
        </header>

        {/* Chapter Content */}
        {children}

        {/* Shared Skills & "What I Learned" Takeaway Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
          <div
            className="lg:col-span-5 journey-card p-6 space-y-3"
            style={{ "--card-accent": meta.accent2 } as React.CSSProperties}
          >
            <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
              Chapter Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {meta.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-sm border border-[var(--border)] bg-[var(--bg)] font-mono text-xs text-[var(--text)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div
            className="lg:col-span-7 journey-card p-6 space-y-2.5"
            style={{ "--card-accent": meta.accent } as React.CSSProperties}
          >
            <h3
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest"
              style={{ color: meta.accent }}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>What I Learned</span>
            </h3>
            <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed">
              {meta.takeaway}
            </p>
          </div>
        </div>

        {/* Chapter Navigation Controls */}
        {!hideFooterNav && (
          <nav
            aria-label={`Chapter ${meta.number} navigation`}
            className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-[var(--border)]/70"
          >
            <div className="flex flex-wrap items-center gap-2">
              {prev && (
                <a
                  href={`#${prev.slug}`}
                  className="journey-btn-secondary inline-flex items-center gap-2 px-4 min-h-[44px] font-mono text-xs"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Prev: {prev.number} {prev.shortLabel}
                  </span>
                </a>
              )}
              <button
                type="button"
                onClick={scrollToTop}
                className="journey-btn-secondary inline-flex items-center gap-1.5 px-3.5 min-h-[44px] font-mono text-xs cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Top</span>
              </button>
            </div>

            {next && (
              <a
                href={`#${next.slug}`}
                className="journey-btn-primary inline-flex items-center gap-2 px-5 min-h-[44px] font-mono text-xs"
              >
                <span>
                  Next: {next.number} {next.shortLabel}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}

export function getChapterAnchorHref(slug: ChapterSlug) {
  return `/#${slug}`;
}

