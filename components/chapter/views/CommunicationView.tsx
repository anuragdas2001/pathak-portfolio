"use client";

import React, { useState } from "react";
import { Mic, Quote } from "lucide-react";
import type { CommunicationChapterData } from "@/data/types";
import { ChapterTemplate } from "@/components/chapter/ChapterTemplate";

export function CommunicationView({ data }: { data: CommunicationChapterData }) {
  const [openTranscriptId, setOpenTranscriptId] = useState<string | null>(null);

  return (
    <ChapterTemplate meta={data.meta} scene={data.scene}>
      <div className="space-y-16">
        {/* Talks, Debates, Hosting, Workshops */}
        <div data-reveal className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
          {data.events.map((evt) => (
            <div
              key={evt.id}
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
            >
              <div className="md:col-span-4 space-y-1 font-mono text-xs">
                <div className="text-[var(--accent)]">{evt.format}</div>
                <div className="text-[var(--muted)]">{evt.date}</div>
                <div className="text-[var(--muted)]">{evt.venue}</div>
              </div>
              <div className="md:col-span-8 space-y-3">
                <h3 className="font-serif text-2xl text-[var(--text)]">{evt.title}</h3>
                <p className="text-sm sm:text-base text-[var(--muted)] max-w-[65ch] leading-relaxed">
                  {evt.description}
                </p>
                {evt.audienceSize && (
                  <p className="font-mono text-xs text-[var(--muted)]">
                    Context: {evt.audienceSize}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Quotes & Recordings */}
        <div data-reveal className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {data.quotes.map((q) => (
            <div key={q.id} className="calm-card p-6 sm:p-8 space-y-4">
              <Quote className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <p className="font-serif text-xl text-[var(--text)] leading-relaxed">{q.quote}</p>
              <div className="font-mono text-xs text-[var(--muted)]">{q.context}</div>
            </div>
          ))}

          {data.audioClips.map((clip) => {
            const open = openTranscriptId === clip.id;
            return (
              <div key={clip.id} className="calm-card p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="inline-flex items-center gap-2 text-[var(--accent)]">
                    <Mic className="h-4 w-4" aria-hidden="true" />
                    <span>Recording</span>
                  </span>
                  <span className="text-[var(--muted)]">{clip.date}</span>
                </div>
                <h3 className="font-serif text-xl text-[var(--text)]">{clip.title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{clip.description}</p>

                {clip.src && (
                  <audio controls preload="none" className="w-full">
                    <source src={clip.src} />
                  </audio>
                )}

                {clip.transcript && (
                  <div>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenTranscriptId(open ? null : clip.id)}
                      className="font-mono text-xs text-[var(--text)] hover:text-[var(--accent)] underline underline-offset-4 cursor-pointer min-h-[44px]"
                    >
                      {open ? "Hide transcript" : "Show transcript"}
                    </button>
                    {open && (
                      <div className="mt-2 p-4 rounded-[4px] border border-[var(--line)] bg-[var(--bg)] font-mono text-xs text-[var(--muted)]">
                        {clip.transcript}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </ChapterTemplate>
  );
}

