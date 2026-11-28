"use client";

import React from "react";
import { ArrowUpRight, Download } from "lucide-react";
import type { TeachingChapterData } from "@/data/types";
import { ChapterTemplate } from "@/components/chapter/ChapterTemplate";

export function TeachingView({ data }: { data: TeachingChapterData }) {
  return (
    <ChapterTemplate meta={data.meta} scene={data.scene}>
      <div className="space-y-16">
        {/* Teaching Philosophy Chalkboard Panel */}
        <div data-reveal className="chalkboard-panel p-8 sm:p-10 space-y-4">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            Teaching Philosophy
          </div>
          <p className="font-serif text-xl sm:text-2xl text-[var(--text)] leading-relaxed max-w-[62ch]">
            {data.philosophy}
          </p>
        </div>

        {/* Verified Mentoring Highlights (Coding Ninjas) */}
        <div data-reveal className="space-y-6">
          <h3 className="font-serif text-2xl text-[var(--text)]">Mentoring</h3>
          <div className="space-y-6">
            {data.mentoringHighlights.map((item) => (
              <div key={item.organization} className="calm-card p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h4 className="font-serif text-2xl text-[var(--text)]">{item.role}</h4>
                    <div className="font-mono text-xs text-[var(--accent)]">
                      {item.organization}
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[var(--muted)]">{item.period}</span>
                </div>

                <p className="text-sm sm:text-base text-[var(--muted)] max-w-[65ch]">
                  {item.summary}
                </p>

                <ul className="space-y-2 border-t border-[var(--line)] pt-4">
                  {item.metrics.map((metric) => (
                    <li
                      key={metric}
                      className="text-sm text-[var(--text)]/90 flex items-start gap-2.5"
                    >
                      <span className="text-[var(--accent)] font-mono text-xs mt-1">—</span>
                      <span>{metric}</span>
                    </li>
                  ))}
                </ul>

                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent)] hover:underline min-h-[36px]"
                  >
                    <span>{item.organization}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sample Lesson Cards */}
        <div data-reveal className="space-y-6">
          <h3 className="font-serif text-2xl text-[var(--text)]">Subjects & Sample Lessons</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.lessons.map((lesson) => (
              <div key={lesson.id} className="calm-card p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--muted)]">
                  <span className="text-[var(--accent)]">{lesson.subject}</span>
                  <span>{lesson.level}</span>
                </div>
                <h4 className="font-serif text-2xl text-[var(--text)]">{lesson.title}</h4>
                <dl className="space-y-2.5 text-sm border-t border-[var(--line)] pt-4">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                      Objective
                    </dt>
                    <dd className="text-[var(--text)]/90">{lesson.objective}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                      Method
                    </dt>
                    <dd className="text-[var(--muted)]">{lesson.method}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                      Outcome
                    </dt>
                    <dd className="text-[var(--text)]/90">{lesson.outcome}</dd>
                  </div>
                </dl>

                {lesson.downloadUrl && (
                  <a
                    href={lesson.downloadUrl}
                    download
                    className="calm-btn-ghost inline-flex items-center gap-2 px-4 min-h-[44px] font-mono text-xs"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download Lesson Notes</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials placeholder (only shown as real/permitted once confirmed) */}
        <div data-reveal className="calm-card p-6 space-y-2">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            Student & Peer Notes
          </div>
          <p className="text-sm text-[var(--muted)]">
            TODO: Add verified testimonials only with explicit permission to publish names and quotes.
          </p>
        </div>
      </div>
    </ChapterTemplate>
  );
}

