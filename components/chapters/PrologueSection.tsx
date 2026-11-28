"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowRight, Check, FileText, GitBranch, Mail, Sparkles } from "lucide-react";
import type { ProfileData } from "@/data/types";
import { LENS_OPTIONS } from "@/lib/chapters";
import { useJourney } from "@/components/journey/JourneyContext";
import { MagneticButton } from "@/components/journey/MagneticButton";

interface PrologueSectionProps {
  profile: ProfileData;
}

export function PrologueSection({ profile }: PrologueSectionProps) {
  const { activeLens, setActiveLens, reducedMotion, skipAnimations, jumpToChapter } =
    useJourney();
  const [headlineIdx, setHeadlineIdx] = useState(profile.selectedHeadlineIndex ?? 0);
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (reducedMotion || skipAnimations || !titleRef.current) return;

    const ctx = gsap.context(() => {
      const words = titleRef.current?.querySelectorAll(".hero-word");
      if (words && words.length > 0) {
        gsap.fromTo(
          words,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion, skipAnimations]);

  const activeHeadline = profile.headlineOptions[headlineIdx] ?? profile.headlineOptions[0];

  return (
    <section
      ref={heroRef}
      id="prologue"
      aria-labelledby="prologue-heading"
      className="chapter-section relative w-full min-h-[calc(100vh-4rem)] flex items-center py-16 sm:py-24 px-4 sm:px-6 lg:px-10"
    >
      <div className="relative z-10 max-w-6xl mx-auto w-full space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Primary Identity & Story */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-[var(--border-strong)] bg-[var(--surface)]/80 font-mono text-xs uppercase tracking-[0.2em] text-[var(--chapter-accent)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>00 / PROLOGUE · THE JOURNEY</span>
            </div>

            <div className="space-y-4">
              <h1
                id="prologue-heading"
                ref={titleRef}
                className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[var(--text)] leading-[1.06]"
              >
                {profile.name.split(" ").map((word, idx) => (
                  <span key={idx} className="hero-word inline-block mr-3 sm:mr-4">
                    {word}
                  </span>
                ))}
              </h1>

              <p className="text-xl sm:text-2xl font-medium text-[var(--chapter-accent)] leading-snug max-w-[44ch]">
                {activeHeadline}
              </p>

              {/* Headline Option Previewer (as requested in CLAUDE.md: draft options and let user pick) */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Headline draft:
                </span>
                {profile.headlineOptions.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={headlineIdx === idx}
                    onClick={() => setHeadlineIdx(idx)}
                    className={`px-2.5 py-1 rounded-sm border font-mono text-[11px] transition-colors cursor-pointer ${
                      headlineIdx === idx
                        ? "border-[var(--chapter-accent)] text-[var(--chapter-accent)] bg-[var(--surface)] font-semibold"
                        : "border-[var(--border)] text-[var(--text-muted)] bg-[var(--bg)] hover:text-[var(--text)]"
                    }`}
                  >
                    Option {idx + 1}
                  </button>
                ))}
              </div>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-[62ch] leading-relaxed">
                {profile.oneLineStory}
              </p>
            </div>

            {/* TL;DR Role Strip linking straight to chapters */}
            <nav aria-label="Quick role navigation" className="flex flex-wrap items-center gap-2">
              {profile.tldrRoles.map((role) => (
                <a
                  key={role.label}
                  href={role.anchor}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpToChapter(role.chapterSlug);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/90 font-mono text-xs text-[var(--text)] hover:border-[var(--chapter-accent)] hover:text-[var(--chapter-accent)] transition-colors"
                >
                  <span>{role.label}</span>
                  <ArrowRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
              ))}
            </nav>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <MagneticButton
                href="#school"
                onClick={(e) => {
                  e.preventDefault();
                  jumpToChapter("school");
                }}
                className="journey-btn-primary inline-flex items-center gap-2 px-6 min-h-[46px] font-mono text-xs uppercase tracking-wider"
              >
                <span>Start the Journey</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              {profile.resumePath ? (
                <MagneticButton
                  href={profile.resumePath}
                  download
                  className="journey-btn-secondary inline-flex items-center gap-2 px-5 min-h-[46px] font-mono text-xs uppercase tracking-wider"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </MagneticButton>
              ) : (
                <MagneticButton
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    jumpToChapter("contact");
                  }}
                  className="journey-btn-secondary inline-flex items-center gap-2 px-5 min-h-[46px] font-mono text-xs uppercase tracking-wider"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Resume (TODO: Add PDF)</span>
                </MagneticButton>
              )}

              <MagneticButton
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  jumpToChapter("contact");
                }}
                className="journey-btn-secondary inline-flex items-center gap-2 px-5 min-h-[46px] font-mono text-xs uppercase tracking-wider"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right Column: Lens Filter + Journey Spine Parallel Tracks */}
          <div className="lg:col-span-5 space-y-5">
            {/* Lens Filter Card */}
            <div className="journey-card p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--chapter-accent)]">
                  Perspective Lens
                </h2>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  Focus what matters to you
                </span>
              </div>
              <div
                role="group"
                aria-label="Filter journey by discipline lens"
                className="grid grid-cols-2 gap-2"
              >
                {LENS_OPTIONS.map((lens) => {
                  const selected = activeLens === lens.id;
                  return (
                    <button
                      key={lens.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveLens(lens.id)}
                      className={`flex items-center justify-between gap-2 px-3 py-2.5 min-h-[44px] rounded-sm border text-left font-mono text-xs transition-colors cursor-pointer ${
                        selected
                          ? "border-[var(--chapter-accent)] bg-[var(--chapter-bg-tint)] text-[var(--chapter-accent)] font-bold"
                          : "border-[var(--border)] bg-[var(--bg)]/70 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                      }`}
                    >
                      <span className="truncate">{lens.label}</span>
                      {selected && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Journey Spine (Parallel Tracks Overview) */}
            <div className="journey-card p-6 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)]">
                <GitBranch className="h-3.5 w-3.5 text-[var(--chapter-accent-2)]" aria-hidden="true" />
                <span>The Journey Spine (Parallel Tracks)</span>
              </div>
              <div className="space-y-3">
                {profile.spineTracks.map((track) => (
                  <div
                    key={track.label}
                    className="p-3 rounded-sm border border-[var(--border)] bg-[var(--bg)]/60 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[var(--text)]">
                        {track.label}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--chapter-accent-2)]">
                        {track.span}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {track.chapters.map((slug) => (
                        <button
                          key={slug}
                          type="button"
                          onClick={() => jumpToChapter(slug)}
                          className="px-2 py-0.5 rounded-sm border border-[var(--border)] bg-[var(--surface)] font-mono text-[10px] uppercase text-[var(--text-secondary)] hover:text-[var(--chapter-accent)] hover:border-[var(--chapter-accent)] transition-colors cursor-pointer"
                        >
                          {slug}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

