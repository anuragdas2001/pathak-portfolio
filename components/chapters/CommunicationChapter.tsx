"use client";

import React, { useState } from "react";
import { Mic, Pause, Play, Quote, Radio } from "lucide-react";
import type { CommunicationChapterData } from "@/data/types";
import { ChapterWrapper } from "@/components/journey/ChapterWrapper";

interface CommunicationChapterProps {
  data: CommunicationChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
}

export function CommunicationChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
}: CommunicationChapterProps) {
  const [activeClipId, setActiveClipId] = useState<string | null>(null);

  return (
    <ChapterWrapper
      meta={data.meta}
      lenses={["teaching", "business", "legal", "media"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
    >
      <div className="space-y-8">
        {/* Quote Cards */}
        <div className="grid grid-cols-1 gap-5">
          {data.quotes.map((q) => (
            <blockquote
              key={q.id}
              className="journey-card p-6 sm:p-8 space-y-3"
              style={{ "--card-accent": data.meta.accent } as React.CSSProperties}
            >
              <Quote className="h-6 w-6 text-[#a78bfa]" aria-hidden="true" />
              <p className="font-serif text-xl sm:text-2xl italic text-[var(--text)] leading-relaxed">
                &ldquo;{q.quote}&rdquo;
              </p>
              <footer className="font-mono text-xs text-[var(--text-muted)]">
                — {q.context}
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Speaking Engagements & Debates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.events.map((ev) => (
            <article
              key={ev.id}
              className="journey-card p-6 space-y-3"
              style={{ "--card-accent": data.meta.accent2 } as React.CSSProperties}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#a78bfa] font-semibold">
                  <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ev.format}</span>
                </span>
                <span className="text-[var(--text-muted)]">{ev.date}</span>
              </div>

              <h3 className="text-lg font-bold text-[var(--text)]">{ev.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {ev.description}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-2 font-mono text-[11px]">
                <span className="px-2.5 py-1 rounded-sm border border-[var(--border)] bg-[var(--bg)] text-[var(--text)]">
                  Venue: {ev.venue}
                </span>
                {ev.audienceSize && (
                  <span className="px-2.5 py-1 rounded-sm border border-[#a78bfa]/35 bg-[#a78bfa]/10 text-[#c4b5fd]">
                    Audience: {ev.audienceSize}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* User-Initiated Audio Reactive Ring Clip */}
        {data.audioClips.map((clip) => {
          const isPlaying = activeClipId === clip.id;
          return (
            <div
              key={clip.id}
              className="journey-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              style={{ "--card-accent": data.meta.accent } as React.CSSProperties}
            >
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#a78bfa]">
                  <Radio className="h-4 w-4" aria-hidden="true" />
                  <span>VOICE SAMPLE // {clip.date}</span>
                </div>
                <h3 className="text-base font-bold text-[var(--text)]">{clip.title}</h3>
                <p className="text-xs text-[var(--text-secondary)] max-w-xl">{clip.description}</p>
              </div>

              <button
                type="button"
                onClick={() => setActiveClipId(isPlaying ? null : clip.id)}
                className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-full border border-[#a78bfa] bg-[#a78bfa]/15 font-mono text-xs text-[#ddd6fe] cursor-pointer shrink-0"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span>Pause Preview</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span>Play Voice Clip</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </ChapterWrapper>
  );
}

