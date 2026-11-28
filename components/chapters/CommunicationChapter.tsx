"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mic, Pause, Play, Quote, Radio } from "lucide-react";
import type { CommunicationChapterData } from "@/data/types";
import { ChapterSceneShell } from "@/components/journey/ChapterSceneShell";

interface CommunicationChapterProps {
  data: CommunicationChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
  isStandalone?: boolean;
}

function VoiceClipRingCard({
  clip,
}: {
  clip: CommunicationChapterData["audioClips"][number];
}) {
  const [playing, setPlaying] = useState(false);
  const [ringScale, setRingScale] = useState(1);
  const [showTranscript, setShowTranscript] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      audioCtxRef.current?.close().catch(() => undefined);
    };
  }, []);

  const togglePlay = async () => {
    const el = audioRef.current;
    if (clip.src && el) {
      if (playing) {
        el.pause();
        setPlaying(false);
        setRingScale(1);
        return;
      }
      try {
        if (!audioCtxRef.current) {
          const ctx = new AudioContext();
          const source = ctx.createMediaElementSource(el);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 32;
          source.connect(analyser);
          analyser.connect(ctx.destination);
          audioCtxRef.current = ctx;

          const bins = new Uint8Array(analyser.frequencyBinCount);
          const tick = () => {
            analyser.getByteFrequencyData(bins);
            const avg = bins.reduce((sum, v) => sum + v, 0) / bins.length;
            setRingScale(1 + (avg / 255) * 0.42);
            rafRef.current = requestAnimationFrame(tick);
          };
          tick();
        }
        await el.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
      return;
    }

    setPlaying((prev) => {
      if (prev) setRingScale(1);
      return !prev;
    });
  };

  useEffect(() => {
    if (!playing || clip.src) {
      return;
    }
    let step = 0;
    const id = window.setInterval(() => {
      step += 1;
      setRingScale(1.08 + Math.sin(step * 0.7) * 0.14);
    }, 150);
    return () => window.clearInterval(id);
  }, [playing, clip.src]);

  const effectiveRingScale = playing ? ringScale : 1;

  return (
    <div className="editorial-frame rounded-lg p-6 space-y-4">
      {clip.src && (
        <audio ref={audioRef} src={clip.src} preload="none" onEnded={() => setPlaying(false)} />
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="relative mt-0.5 h-12 w-12 flex items-center justify-center shrink-0">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-[#a78bfa]/50 transition-transform duration-150"
              style={{ transform: `scale(${effectiveRingScale})`, opacity: playing ? 0.85 : 0.3 }}
            />
            <span className="relative h-10 w-10 rounded-full border border-[var(--border)] bg-[#0c1018] flex items-center justify-center">
              <Radio className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
            </span>
          </div>

          <div className="space-y-1">
            <div className="font-mono text-xs text-[#a78bfa]">VOICE SAMPLE · {clip.date}</div>
            <h3 className="text-base font-semibold text-[var(--text)]">{clip.title}</h3>
            <p className="text-xs text-[var(--text-secondary)] max-w-xl">{clip.description}</p>
          </div>
        </div>

        <button
          type="button"
          aria-pressed={playing}
          onClick={togglePlay}
          className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-full border border-[#a78bfa] bg-[#a78bfa]/12 font-mono text-xs text-[#ddd6fe] cursor-pointer shrink-0 hover:bg-[#a78bfa]/20 transition-colors"
        >
          {playing ? (
            <>
              <Pause className="h-4 w-4" aria-hidden="true" />
              <span>Pause Clip</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>Play Voice Clip</span>
            </>
          )}
        </button>
      </div>

      {clip.transcript && (
        <div>
          <button
            type="button"
            aria-expanded={showTranscript}
            onClick={() => setShowTranscript((p) => !p)}
            className="font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text)] underline-offset-4 hover:underline cursor-pointer"
          >
            {showTranscript ? "Hide Transcript" : "Show Transcript"}
          </button>
          {showTranscript && (
            <p className="mt-2 p-3 rounded border border-[var(--border)] bg-[var(--bg)] font-mono text-xs text-[var(--text-secondary)]">
              {clip.transcript}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export function CommunicationChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
  isStandalone = false,
}: CommunicationChapterProps) {
  return (
    <ChapterSceneShell
      meta={data.meta}
      scene={data.scene}
      lenses={["teaching", "business", "legal", "media"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
      isStandalone={isStandalone}
    >
      <div className="space-y-10">
        {data.quotes.map((q) => (
          <blockquote
            key={q.id}
            className="border-l-2 border-[#a78bfa] pl-6 py-2 space-y-2 max-w-3xl"
          >
            <Quote className="h-5 w-5 text-[#a78bfa]/80" aria-hidden="true" />
            <p className="font-serif text-xl sm:text-2xl italic text-[var(--text)] leading-relaxed">
              &ldquo;{q.quote}&rdquo;
            </p>
            <footer className="font-mono text-xs text-[var(--text-muted)]">— {q.context}</footer>
          </blockquote>
        ))}

        <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {data.events.map((ev) => (
            <article
              key={ev.id}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
            >
              <div className="md:col-span-3 font-mono text-xs space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[#a78bfa] font-semibold">
                  <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ev.format}</span>
                </div>
                <div className="text-[var(--text-muted)]">{ev.date}</div>
              </div>

              <div className="md:col-span-9 space-y-2">
                <h3 className="text-lg font-semibold text-[var(--text)]">{ev.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {ev.description}
                </p>
                <div className="flex flex-wrap gap-4 font-mono text-[11px] text-[var(--text-muted)] pt-1">
                  <span>Venue: {ev.venue}</span>
                  {ev.audienceSize && <span>Audience: {ev.audienceSize}</span>}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="space-y-4">
          {data.audioClips.map((clip) => (
            <VoiceClipRingCard key={clip.id} clip={clip} />
          ))}
        </div>
      </div>
    </ChapterSceneShell>
  );
}
