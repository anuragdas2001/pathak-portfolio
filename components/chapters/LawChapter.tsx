"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BookText, Scale } from "lucide-react";
import type { LawChapterData } from "@/data/types";
import { ChapterSceneShell } from "@/components/journey/ChapterSceneShell";
import { useJourney } from "@/components/journey/JourneyContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface LawChapterProps {
  data: LawChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
  isStandalone?: boolean;
}

export function LawChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
  isStandalone = false,
}: LawChapterProps) {
  const { reducedMotion, skipAnimations } = useJourney();
  const inkLineRef = useRef<SVGLineElement>(null);
  const sectionBodyRef = useRef<HTMLDivElement>(null);

  const allowMotion = !reducedMotion && !skipAnimations;

  useGSAP(
    () => {
      if (!allowMotion || !inkLineRef.current || !sectionBodyRef.current) return;

      const line = inkLineRef.current;
      const len = line.getTotalLength();
      line.style.strokeDasharray = `${len}`;
      line.style.strokeDashoffset = `${len}`;

      gsap.to(line, {
        strokeDashoffset: 0,
        duration: 1.0,
        ease: "power1.out",
        scrollTrigger: {
          trigger: sectionBodyRef.current,
          start: "top 84%",
          once: true,
        },
      });
    },
    { scope: sectionBodyRef, dependencies: [allowMotion] }
  );

  return (
    <ChapterSceneShell
      meta={data.meta}
      scene={data.scene}
      lenses={["legal"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
      isStandalone={isStandalone}
      enablePin={false}
    >
      <div ref={sectionBodyRef} className="space-y-10">
        {/* Academic Standing + Original Ink-Line Scales of Justice */}
        <div className="rounded-lg border border-[#fda4af]/25 border-t-2 border-t-[#fda4af] bg-[#1b0a11]/65 p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#fda4af]">
              Academic Standing (LLB Candidate)
            </div>
            <p className="font-serif text-xl sm:text-2xl text-[#f5f0e6] leading-snug max-w-2xl">
              {data.currentStatus}
            </p>
            <div className="flex flex-wrap gap-3 pt-1 font-mono text-xs text-[#ffe4e6]/90">
              {data.legalInterests.map((interest) => (
                <span key={interest} className="border-b border-[#fda4af]/40 pb-0.5">
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <svg
            aria-hidden="true"
            width="84"
            height="84"
            viewBox="0 0 84 84"
            fill="none"
            className="shrink-0 text-[#fda4af]"
          >
            <line x1="42" y1="12" x2="42" y2="70" stroke="currentColor" strokeWidth="1.5" />
            <line x1="24" y1="70" x2="60" y2="70" stroke="currentColor" strokeWidth="1.5" />
            <line
              ref={inkLineRef}
              x1="14"
              y1="24"
              x2="70"
              y2="24"
              stroke="#f5f0e6"
              strokeWidth="1.5"
            />
            <path d="M14 24 L8 44 H20 Z" stroke="currentColor" strokeWidth="1.3" />
            <path d="M70 24 L64 44 H76 Z" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        </div>

        {/* Where Law Meets Technology Bridge */}
        <div className="border-t border-b border-[var(--border)] py-7 space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#f5f0e6]">
            <Scale className="h-3.5 w-3.5 text-[#fda4af]" aria-hidden="true" />
            <span>{data.techLawBridge.title}</span>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            {data.techLawBridge.summary}
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {data.techLawBridge.focusPoints.map((pt) => (
              <li
                key={pt}
                className="border-l border-[#fda4af]/45 pl-3 font-serif text-sm text-[#f5f0e6]"
              >
                {pt}
              </li>
            ))}
          </ul>
        </div>

        {/* Case Notes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.caseNotes.map((note) => (
            <article key={note.id} className="editorial-frame rounded-lg p-6 space-y-3">
              <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#fda4af]">
                <span className="inline-flex items-center gap-1.5">
                  <BookText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{note.category ?? "Case Note"}</span>
                </span>
                <span className="text-[var(--text-muted)]">{note.date}</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#f5f0e6]">{note.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {note.description}
              </p>
            </article>
          ))}
        </div>

        {/* Mandatory Disclaimer */}
        <p className="font-mono text-xs text-[#ffe4e6]/85 border-t border-[#fda4af]/25 pt-4 text-center">
          {data.disclaimer}
        </p>
      </div>
    </ChapterSceneShell>
  );
}

