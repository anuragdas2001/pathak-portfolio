"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookText, Scale } from "lucide-react";
import type { LawChapterData } from "@/data/types";
import { ChapterWrapper } from "@/components/journey/ChapterWrapper";
import { useJourney } from "@/components/journey/JourneyContext";

gsap.registerPlugin(ScrollTrigger);

interface LawChapterProps {
  data: LawChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
}

export function LawChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
}: LawChapterProps) {
  const { reducedMotion, skipAnimations } = useJourney();
  const inkLineRef = useRef<SVGLineElement>(null);
  const sectionBodyRef = useRef<HTMLDivElement>(null);

  // Deliberately restrained ink-line draw animation
  useEffect(() => {
    if (reducedMotion || skipAnimations || !inkLineRef.current || !sectionBodyRef.current) {
      return;
    }

    const line = inkLineRef.current;
    const len = line.getTotalLength();
    line.style.strokeDasharray = `${len}`;
    line.style.strokeDashoffset = `${len}`;

    const ctx = gsap.context(() => {
      gsap.to(line, {
        strokeDashoffset: 0,
        duration: 1.0,
        ease: "power1.out",
        scrollTrigger: {
          trigger: sectionBodyRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionBodyRef);

    return () => ctx.revert();
  }, [reducedMotion, skipAnimations]);

  return (
    <ChapterWrapper
      meta={data.meta}
      lenses={["legal"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
    >
      <div ref={sectionBodyRef} className="space-y-8">
        {/* Formal Status + Original Scales-of-Justice SVG Line Motif */}
        <div
          className="journey-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          style={{
            "--card-accent": "#fda4af",
            backgroundColor: "rgba(38, 12, 22, 0.55)",
          } as React.CSSProperties}
        >
          <div className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-widest text-[#fda4af]">
              Academic Standing (LLB Candidate)
            </div>
            <p className="font-serif text-xl sm:text-2xl text-[#f5f0e6] leading-snug">
              {data.currentStatus}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {data.legalInterests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1 rounded-sm border border-[#fda4af]/35 bg-[#881337]/30 font-mono text-xs text-[#ffe4e6]"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {/* Original geometric Scales of Justice SVG */}
          <svg
            aria-hidden="true"
            width="84"
            height="84"
            viewBox="0 0 84 84"
            fill="none"
            className="shrink-0 text-[#fda4af]"
          >
            <line x1="42" y1="12" x2="42" y2="70" stroke="currentColor" strokeWidth="1.6" />
            <line x1="24" y1="70" x2="60" y2="70" stroke="currentColor" strokeWidth="1.6" />
            <line
              ref={inkLineRef}
              x1="14"
              y1="24"
              x2="70"
              y2="24"
              stroke="#f5f0e6"
              strokeWidth="1.6"
            />
            <path d="M14 24 L8 44 H20 Z" stroke="currentColor" strokeWidth="1.4" />
            <path d="M70 24 L64 44 H76 Z" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </div>

        {/* "Where Law Meets Tech" Bridge Block */}
        <div
          className="journey-card p-6 sm:p-7 space-y-4"
          style={{ "--card-accent": "#f5f0e6" } as React.CSSProperties}
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#f5f0e6]">
            <Scale className="h-4 w-4 text-[#fda4af]" aria-hidden="true" />
            <span>{data.techLawBridge.title}</span>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {data.techLawBridge.summary}
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {data.techLawBridge.focusPoints.map((pt) => (
              <li
                key={pt}
                className="p-3 rounded-sm border border-[var(--border)] bg-[var(--bg)]/70 font-serif text-sm text-[#f5f0e6]"
              >
                {pt}
              </li>
            ))}
          </ul>
        </div>

        {/* Case-Note Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.caseNotes.map((note) => (
            <article
              key={note.id}
              className="journey-card p-6 space-y-3"
              style={{ "--card-accent": "#fda4af" } as React.CSSProperties}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#fda4af]">
                <span className="inline-flex items-center gap-1.5">
                  <BookText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{note.category ?? "Case Note"}</span>
                </span>
                <span className="text-[var(--text-muted)]">{note.date}</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-[#f5f0e6]">{note.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {note.description}
              </p>
            </article>
          ))}
        </div>

        {/* Mandatory Disclaimer */}
        <p className="p-4 rounded-sm border border-[#fda4af]/30 bg-[#1a0b12] font-mono text-xs text-[#ffe4e6] text-center">
          {data.disclaimer}
        </p>
      </div>
    </ChapterWrapper>
  );
}

