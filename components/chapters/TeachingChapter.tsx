"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CheckCircle2, ExternalLink, GraduationCap } from "lucide-react";
import type { TeachingChapterData } from "@/data/types";
import { ChapterSceneShell } from "@/components/journey/ChapterSceneShell";
import { useJourney } from "@/components/journey/JourneyContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface TeachingChapterProps {
  data: TeachingChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
  isStandalone?: boolean;
}

export function TeachingChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
  isStandalone = false,
}: TeachingChapterProps) {
  const { reducedMotion, skipAnimations } = useJourney();
  const chalkPathRef = useRef<SVGPathElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  const allowMotion = !reducedMotion && !skipAnimations;

  useGSAP(
    () => {
      if (!allowMotion || !chalkPathRef.current || !boardRef.current) return;

      const path = chalkPathRef.current;
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;

      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: boardRef.current,
          start: "top 84%",
          once: true,
        },
      });
    },
    { scope: boardRef, dependencies: [allowMotion] }
  );

  return (
    <ChapterSceneShell
      meta={data.meta}
      scene={data.scene}
      lenses={["teaching", "tech"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
      isStandalone={isStandalone}
    >
      <div ref={boardRef} className="space-y-10">
        {/* Chalkboard Teaching Philosophy */}
        <div className="mood-chalkboard rounded-lg p-7 sm:p-9 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#34d399]">
              Teaching Philosophy
            </span>
            <svg
              aria-hidden="true"
              width="132"
              height="18"
              viewBox="0 0 132 18"
              fill="none"
              className="text-[#34d399]"
            >
              <path
                ref={chalkPathRef}
                d="M2 12 Q 36 2, 66 10 T 130 7"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <p className="font-serif text-lg sm:text-xl text-[#d1fae5] leading-relaxed max-w-3xl">
            {data.philosophy}
          </p>
        </div>

        {/* Verified Mentoring Tenure */}
        {data.mentoringHighlights.map((item) => (
          <article
            key={item.organization}
            className="space-y-5 border-t border-b border-[var(--border)] py-7"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="space-y-1">
                <h3 className="text-xl font-semibold text-[var(--text)]">{item.role}</h3>
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#34d399]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <span>{item.organization}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span>{item.organization}</span>
                  )}
                </div>
              </div>
              <span className="font-mono text-xs text-[#6ee7b7]">{item.period}</span>
            </div>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">
              {item.summary}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {item.metrics.map((metric) => (
                <li key={metric} className="flex items-start gap-2.5 text-sm text-[var(--text)]">
                  <CheckCircle2
                    className="h-4 w-4 text-[#34d399] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{metric}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}

        {/* Lesson Cards: Objective -> Method -> Outcome */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {data.lessons.map((lesson) => (
            <article key={lesson.id} className="editorial-frame rounded-lg p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="text-[#34d399] font-semibold">{lesson.subject}</span>
                <span className="text-[var(--text-muted)]">{lesson.level}</span>
              </div>

              <h3 className="font-serif text-xl font-semibold text-[var(--text)]">
                {lesson.title}
              </h3>

              <dl className="space-y-2.5 text-sm">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Objective
                  </dt>
                  <dd className="text-[var(--text-secondary)]">{lesson.objective}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Method
                  </dt>
                  <dd className="text-[var(--text-secondary)]">{lesson.method}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Outcome
                  </dt>
                  <dd className="text-[#6ee7b7]">{lesson.outcome}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        {/* Consent-flagged Testimonials */}
        {data.testimonials.length > 0 && (
          <div className="space-y-3 pt-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Endorsement (Pending Written Display Confirmation)
            </div>
            {data.testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="editorial-frame rounded-lg p-5 space-y-2"
              >
                <p className="text-sm text-[var(--text)] italic">&ldquo;{t.quote}&rdquo;</p>
                <footer className="font-mono text-xs text-[#6ee7b7]">
                  — {t.name}, {t.title} @ {t.company}
                </footer>
              </blockquote>
            ))}
          </div>
        )}
      </div>
    </ChapterSceneShell>
  );
}

