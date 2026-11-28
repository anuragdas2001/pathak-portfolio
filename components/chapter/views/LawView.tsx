"use client";

import React from "react";
import type { LawChapterData } from "@/data/types";
import { ChapterTemplate } from "@/components/chapter/ChapterTemplate";

export function LawView({ data }: { data: LawChapterData }) {
  return (
    <ChapterTemplate
      meta={data.meta}
      scene={data.scene}
      footerNote="Portfolio content, not legal advice."
    >
      <div className="space-y-16">
        {/* Current Status & Legal Interests */}
        <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 calm-card p-6 sm:p-8 space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              Current Standing
            </div>
            <p className="font-serif text-xl text-[var(--text)] leading-relaxed">
              {data.currentStatus}
            </p>
          </div>

          <div className="lg:col-span-7 calm-card p-6 sm:p-8 space-y-4">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              Areas of Legal Interest
            </div>
            <ul className="space-y-2 text-sm text-[var(--muted)] leading-relaxed">
              {data.legalInterests.map((interest) => (
                <li key={interest} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[var(--accent)] mt-0.5">—</span>
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Where Law Meets Technology */}
        <div data-reveal className="calm-card p-6 sm:p-8 space-y-4">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Intersection
          </div>
          <h3 className="font-serif text-2xl text-[var(--text)]">{data.techLawBridge.title}</h3>
          <p className="text-sm sm:text-base text-[var(--muted)] max-w-[68ch] leading-relaxed">
            {data.techLawBridge.summary}
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-[var(--line)]">
            {data.techLawBridge.focusPoints.map((point) => (
              <li key={point} className="text-sm text-[var(--text)]/90">
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Moots, Legal Writing & Internships */}
        <div data-reveal className="space-y-6">
          <h3 className="font-serif text-2xl text-[var(--text)]">
            Moots, Research & Clinical Experience
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.caseNotes.map((note) => (
              <div key={note.id} className="calm-card p-6 sm:p-8 space-y-3">
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[var(--accent)]">{note.category ?? "Legal Note"}</span>
                  <span className="text-[var(--muted)]">{note.date}</span>
                </div>
                <h4 className="font-serif text-2xl text-[var(--text)]">{note.title}</h4>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{note.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ChapterTemplate>
  );
}

