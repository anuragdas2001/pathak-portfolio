"use client";

import React from "react";
import { Compass, Sparkles } from "lucide-react";
import type { FutureChapterData } from "@/data/types";
import { ChapterWrapper } from "@/components/journey/ChapterWrapper";
import { useJourney } from "@/components/journey/JourneyContext";
import { getChapterMeta } from "@/lib/chapters";

interface FutureChapterProps {
  data: FutureChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
}

export function FutureChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
}: FutureChapterProps) {
  const { jumpToChapter } = useJourney();

  return (
    <ChapterWrapper
      meta={data.meta}
      lenses={["tech", "media", "business", "legal", "teaching"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
      decorativeLayer={
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none mood-horizon-glow"
        />
      }
    >
      <div className="space-y-8">
        {/* Three-Horizon Roadmap Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {data.horizons.map((item) => (
            <article
              key={item.id}
              className="journey-card p-6 flex flex-col justify-between gap-5"
              style={{ "--card-accent": "#38bdf8" } as React.CSSProperties}
            >
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#38bdf8]">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.horizon}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[var(--text)] leading-snug">
                  {item.goal}
                </h3>
                <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] list-disc list-inside">
                  {item.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>

              {/* Constellation Links Back to Earlier Chapters */}
              <div className="pt-3 border-t border-[var(--border)] space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Built on Chapters
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {item.connectedChapters.map((slug) => {
                    const m = getChapterMeta(slug);
                    return (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => jumpToChapter(slug)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-[var(--border)] bg-[var(--bg)] font-mono text-[11px] text-[var(--text)] hover:border-[var(--chapter-accent)] cursor-pointer"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: m.accent }}
                          aria-hidden="true"
                        />
                        <span>
                          {m.number} {m.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Closing Horizon Statement */}
        <div
          className="journey-card p-6 sm:p-8 text-center space-y-2"
          style={{ "--card-accent": "#f472b6" } as React.CSSProperties}
        >
          <Sparkles className="h-5 w-5 text-[#f472b6] mx-auto" aria-hidden="true" />
          <p className="font-serif text-lg sm:text-xl text-[var(--text)] max-w-2xl mx-auto">
            {data.closingStatement}
          </p>
        </div>
      </div>
    </ChapterWrapper>
  );
}

