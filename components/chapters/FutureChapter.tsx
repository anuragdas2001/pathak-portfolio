"use client";

import React from "react";
import { Compass, Sparkles } from "lucide-react";
import type { FutureChapterData } from "@/data/types";
import { ChapterSceneShell } from "@/components/journey/ChapterSceneShell";
import { useJourney } from "@/components/journey/JourneyContext";
import { getChapterMeta } from "@/lib/chapters";

interface FutureChapterProps {
  data: FutureChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
  isStandalone?: boolean;
}

export function FutureChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
  isStandalone = false,
}: FutureChapterProps) {
  const { jumpToChapter } = useJourney();

  return (
    <ChapterSceneShell
      meta={data.meta}
      scene={data.scene}
      isMovementStart
      movementRoman="IV"
      lenses={["tech", "media", "business", "legal", "teaching"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
      isStandalone={isStandalone}
      decorativeLayer={
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none mood-horizon-glow" />
      }
    >
      <div className="space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {data.horizons.map((item) => (
            <article
              key={item.id}
              className="editorial-frame rounded-lg p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#38bdf8]">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.horizon}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-[var(--text)] leading-snug">
                  {item.goal}
                </h3>
                <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] list-disc list-inside">
                  {item.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[var(--border)] space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Connected Chapters
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.connectedChapters.map((slug) => {
                    const m = getChapterMeta(slug);
                    return (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => jumpToChapter(slug)}
                        className="inline-flex items-center gap-1.5 px-2.5 min-h-[36px] rounded-full border border-[var(--border)] font-mono text-[11px] text-[var(--text)] hover:border-[var(--chapter-accent)] cursor-pointer transition-colors"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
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

        <div className="py-6 text-center space-y-3 border-t border-[var(--border)]">
          <Sparkles className="h-4 w-4 text-[#f472b6] mx-auto" aria-hidden="true" />
          <p className="font-serif text-xl sm:text-2xl text-[var(--text)] max-w-2xl mx-auto italic">
            {data.closingStatement}
          </p>
        </div>
      </div>
    </ChapterSceneShell>
  );
}

