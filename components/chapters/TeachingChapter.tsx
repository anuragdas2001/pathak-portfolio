"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpenCheck, CheckCircle2, ExternalLink, GraduationCap } from "lucide-react";
import type { TeachingChapterData } from "@/data/types";
import { ChapterWrapper } from "@/components/journey/ChapterWrapper";
import { useJourney } from "@/components/journey/JourneyContext";

gsap.registerPlugin(ScrollTrigger);

interface TeachingChapterProps {
  data: TeachingChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
}

export function TeachingChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
}: TeachingChapterProps) {
  const { reducedMotion, skipAnimations } = useJourney();
  const chalkPathRef = useRef<SVGPathElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  // Chalk-style SVG stroke-draw animation
  useEffect(() => {
    if (reducedMotion || skipAnimations || !chalkPathRef.current || !boardRef.current) return;

    const path = chalkPathRef.current;
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: boardRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, boardRef);

    return () => ctx.revert();
  }, [reducedMotion, skipAnimations]);

  return (
    <ChapterWrapper
      meta={data.meta}
      lenses={["teaching", "tech"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
    >
      <div ref={boardRef} className="space-y-8">
        {/* Chalkboard Teaching Philosophy Panel */}
        <div className="mood-chalkboard rounded-lg p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#34d399]">
              Teaching Philosophy
            </span>
            <svg
              aria-hidden="true"
              width="120"
              height="16"
              viewBox="0 0 120 16"
              fill="none"
              className="text-[#34d399]"
            >
              <path
                ref={chalkPathRef}
                d="M2 10 Q 32 2, 60 9 T 118 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <p className="font-serif text-lg sm:text-xl text-[#d1fae5] leading-relaxed">
            {data.philosophy}
          </p>
        </div>

        {/* Verified Coding Ninjas TA Mentoring Highlight */}
        {data.mentoringHighlights.map((item) => (
          <article
            key={item.organization}
            className="journey-card p-6 sm:p-7 space-y-4"
            style={{ "--card-accent": data.meta.accent } as React.CSSProperties}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
              <div>
                <h3 className="text-xl font-bold text-[var(--text)]">{item.role}</h3>
                <div className="flex items-center gap-2 font-mono text-xs text-[#34d399] mt-1">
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
              <span className="px-3 py-1 rounded-sm border border-[#34d399]/40 bg-[#34d399]/10 font-mono text-xs text-[#6ee7b7]">
                {item.period}
              </span>
            </div>

            <p className="text-sm sm:text-base text-[var(--text-secondary)]">{item.summary}</p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {item.metrics.map((metric) => (
                <li
                  key={metric}
                  className="flex items-start gap-2 text-sm text-[var(--text)] bg-[var(--bg)]/60 p-3 rounded-sm border border-[var(--border)]"
                >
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.lessons.map((lesson) => (
            <article
              key={lesson.id}
              className="journey-card p-6 space-y-4"
              style={{ "--card-accent": data.meta.accent2 } as React.CSSProperties}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#34d399] font-semibold">
                  <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{lesson.subject}</span>
                </span>
                <span className="text-[var(--text-muted)]">{lesson.level}</span>
              </div>

              <h3 className="text-lg font-bold text-[var(--text)]">{lesson.title}</h3>

              <dl className="space-y-2 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
                    Objective
                  </dt>
                  <dd className="text-[var(--text-secondary)]">{lesson.objective}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
                    Method
                  </dt>
                  <dd className="text-[var(--text-secondary)]">{lesson.method}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
                    Outcome
                  </dt>
                  <dd className="text-[#6ee7b7]">{lesson.outcome}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        {/* Testimonials (Marked for consent confirmation) */}
        {data.testimonials.map((t) => (
          <blockquote
            key={t.name}
            className="journey-card p-6 space-y-2 border-dashed"
            style={{ "--card-accent": "#34d399" } as React.CSSProperties}
          >
            <p className="text-sm sm:text-base text-[var(--text)] italic">
              &ldquo;{t.quote}&rdquo;
            </p>
            <footer className="font-mono text-xs text-[var(--text-muted)]">
              — {t.name}, {t.title} @ {t.company}
            </footer>
          </blockquote>
        ))}
      </div>
    </ChapterWrapper>
  );
}

