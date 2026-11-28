"use client";

import React from "react";
import type { CollegeChapterData } from "@/data/types";
import { ChapterTemplate } from "@/components/chapter/ChapterTemplate";

export function CollegeView({ data }: { data: CollegeChapterData }) {
  return (
    <ChapterTemplate meta={data.meta} scene={data.scene}>
      <div className="space-y-16">
        {/* Counters */}
        <div data-reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.counters.map((counter) => (
            <div key={counter.label} className="calm-card p-6 space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                {counter.label}
              </div>
              <div className="font-serif text-3xl text-[var(--accent)]">{counter.value}</div>
              <p className="text-xs text-[var(--muted)] leading-relaxed">{counter.detail}</p>
            </div>
          ))}
        </div>

        {/* Competitive Programming Ranks */}
        <div data-reveal className="space-y-6">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-2xl font-normal text-[var(--text)]">
              Competitive Programming
            </h3>
            <span className="font-mono text-xs text-[var(--muted)]">Verified Contests</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.competitiveProgramming.map((cp, idx) => (
              <div key={`${cp.platform}-${idx}`} className="calm-card p-6 space-y-2">
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[var(--accent)]">{cp.platform}</span>
                  <span className="text-[var(--muted)]">{cp.badge}</span>
                </div>
                <div className="font-serif text-xl text-[var(--text)]">
                  {cp.rank}
                  {cp.topPercentage ? ` · ${cp.topPercentage}` : ""}
                </div>
                <p className="text-xs text-[var(--muted)]">{cp.details}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Campus Records & Activities */}
        <div data-reveal className="space-y-6">
          <h3 className="font-serif text-2xl font-normal text-[var(--text)]">
            Campus & Milestones
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.items.map((item) => (
              <div key={item.id} className="calm-card p-6 space-y-3">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--muted)]">
                  <span className="text-[var(--accent)]">{item.category ?? "Campus"}</span>
                  <span>{item.date}</span>
                </div>
                <h4 className="font-serif text-xl text-[var(--text)]">{item.title}</h4>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ChapterTemplate>
  );
}

