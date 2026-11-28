"use client";

import React, { useEffect, useRef, useState } from "react";
import { Film, Headphones, Pause, Play, SlidersHorizontal } from "lucide-react";
import type { MediaChapterData, MediaProjectItem } from "@/data/types";
import { ChapterTemplate } from "@/components/chapter/ChapterTemplate";

function AccessibleAudioPlayer({ item }: { item: MediaProjectItem }) {
  const [playing, setPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [bars, setBars] = useState<number[]>(() =>
    Array.from({ length: 24 }, (_, i) => 24 + ((i * 17) % 52))
  );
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
    const audioEl = audioRef.current;
    if (item.media?.src && audioEl) {
      if (playing) {
        audioEl.pause();
        setPlaying(false);
        return;
      }
      try {
        if (!audioCtxRef.current) {
          const ctx = new AudioContext();
          const source = ctx.createMediaElementSource(audioEl);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 64;
          source.connect(analyser);
          analyser.connect(ctx.destination);
          audioCtxRef.current = ctx;

          const dataArray = new Uint8Array(analyser.frequencyBinCount);
          const tick = () => {
            analyser.getByteFrequencyData(dataArray);
            setBars(
              Array.from(dataArray.slice(0, 24)).map((v) =>
                Math.max(12, Math.round((v / 255) * 100))
              )
            );
            rafRef.current = requestAnimationFrame(tick);
          };
          tick();
        }
        await audioEl.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
      return;
    }

    setPlaying((p) => !p);
  };

  useEffect(() => {
    if (!playing || item.media?.src) return;
    const id = window.setInterval(() => {
      setBars((prev) => prev.map((v, i) => 20 + ((v + i * 7 + 11) % 70)));
    }, 200);
    return () => window.clearInterval(id);
  }, [playing, item.media?.src]);

  return (
    <div className="calm-card p-6 sm:p-8 space-y-5">
      <div className="flex items-center justify-between gap-2 font-mono text-xs">
        <span className="inline-flex items-center gap-2 text-[var(--accent)]">
          <Headphones className="h-4 w-4" aria-hidden="true" />
          <span>Sound Design</span>
        </span>
        <span className="text-[var(--muted)]">{item.runtime ?? "TODO: Runtime"}</span>
      </div>

      <div className="space-y-2">
        <h4 className="font-serif text-2xl text-[var(--text)]">{item.title}</h4>
        <p className="text-sm text-[var(--muted)] leading-relaxed">{item.description}</p>
        {item.audioTechnique && (
          <p className="font-mono text-xs text-[var(--accent)]">{item.audioTechnique}</p>
        )}
      </div>

      {item.media?.src && (
        <audio ref={audioRef} src={item.media.src} preload="none" onEnded={() => setPlaying(false)} />
      )}

      <div className="p-3 rounded-[4px] border border-[var(--line)] bg-[var(--bg)] flex items-center gap-4">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? `Pause ${item.title}` : `Play ${item.title}`}
          className="h-11 w-11 rounded-[4px] bg-[var(--accent)] text-[var(--accent-contrast)] flex items-center justify-center shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
        >
          {playing ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4 ml-0.5" aria-hidden="true" />
          )}
        </button>

        <div aria-hidden="true" className="flex-1 flex items-end gap-1 h-8 overflow-hidden">
          {bars.map((height, idx) => (
            <span
              key={idx}
              className="flex-1 rounded-[2px] transition-all duration-150"
              style={{
                height: `${height}%`,
                backgroundColor: "var(--accent)",
                opacity: playing ? 0.9 : 0.35,
              }}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          aria-expanded={showTranscript}
          onClick={() => setShowTranscript((p) => !p)}
          className="font-mono text-xs text-[var(--text)] hover:text-[var(--accent)] underline underline-offset-4 cursor-pointer min-h-[44px]"
        >
          {showTranscript ? "Hide transcript" : "Show transcript / cues"}
        </button>
        {item.credits && (
          <span className="font-mono text-xs text-[var(--muted)]">{item.credits}</span>
        )}
      </div>

      {showTranscript && (
        <div className="p-4 rounded-[4px] border border-[var(--line)] bg-[var(--bg)] font-mono text-xs text-[var(--muted)] leading-relaxed">
          {item.media?.transcript ?? "TODO: Add transcript or cue sheet."}
        </div>
      )}
    </div>
  );
}

function BeforeAfterSlider({ item }: { item: MediaProjectItem }) {
  const [split, setSplit] = useState(50);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSplit((s) => Math.max(0, s - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSplit((s) => Math.min(100, s + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setSplit(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setSplit(100);
    }
  };

  return (
    <div className="calm-card p-6 sm:p-8 space-y-5">
      <div className="flex items-center justify-between gap-2 font-mono text-xs">
        <span className="inline-flex items-center gap-2 text-[var(--accent)]">
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          <span>Photo Retouch · Before / After</span>
        </span>
        <span className="text-[var(--muted)]">{split}%</span>
      </div>

      <div className="space-y-2">
        <h4 className="font-serif text-2xl text-[var(--text)]">{item.title}</h4>
        <p className="text-sm text-[var(--muted)] leading-relaxed">{item.description}</p>
      </div>

      <div
        role="slider"
        tabIndex={0}
        aria-label="Before and after photo comparison slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={split}
        onKeyDown={onKeyDown}
        onPointerMove={(e) => {
          if (e.buttons !== 1 && e.pointerType === "mouse") return;
          const rect = e.currentTarget.getBoundingClientRect();
          const pct = Math.round(((e.clientX - rect.left) / rect.width) * 100);
          setSplit(Math.min(100, Math.max(0, pct)));
        }}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const pct = Math.round(((e.clientX - rect.left) / rect.width) * 100);
          setSplit(Math.min(100, Math.max(0, pct)));
        }}
        className="relative h-56 w-full rounded-[4px] border border-[var(--line)] overflow-hidden select-none cursor-ew-resize bg-[var(--bg)]"
      >
        <div className="absolute inset-0 flex items-center justify-center p-4 text-center bg-[#181412]">
          {item.afterImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.afterImage} alt={item.afterLabel ?? "After edit"} className="h-full w-full object-cover" />
          ) : (
            <span className="font-mono text-xs text-[var(--accent)]">
              {item.afterLabel ?? "After (TODO)"}
            </span>
          )}
        </div>

        <div
          className="absolute inset-0 flex items-center justify-center p-4 text-center bg-[#121417]"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          {item.beforeImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.beforeImage} alt={item.beforeLabel ?? "Before edit"} className="h-full w-full object-cover" />
          ) : (
            <span className="font-mono text-xs text-[var(--muted)]">
              {item.beforeLabel ?? "Before (TODO)"}
            </span>
          )}
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-y-0 w-px bg-[var(--accent)]"
          style={{ left: `${split}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-7 w-7 rounded-[4px] bg-[var(--accent)] text-[var(--accent-contrast)] flex items-center justify-center font-mono text-xs font-bold">
            ↔
          </div>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label="Adjust before and after photo comparison percentage"
        className="w-full accent-[#e08a5f] cursor-pointer"
      />
    </div>
  );
}

export function MediaView({ data }: { data: MediaChapterData }) {
  const [showReelTranscript, setShowReelTranscript] = useState(false);

  const filmItems = data.projects.filter((p) => p.track === "film");
  const soundItems = data.projects.filter((p) => p.track === "sound");
  const photoItems = data.projects.filter((p) => p.track === "photo");
  const writingItems = data.projects.filter((p) => p.track === "writing");

  return (
    <ChapterTemplate meta={data.meta} scene={data.scene}>
      <div className="space-y-16">
        {/* Showreel at top (lazy-loaded, no autoplay with sound) */}
        <div data-reveal className="calm-card p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
            <span className="inline-flex items-center gap-2 text-[var(--accent)]">
              <Film className="h-4 w-4" aria-hidden="true" />
              <span>Showreel</span>
            </span>
            <span className="text-[var(--muted)]">{data.showreel.duration ?? "TODO: Runtime"}</span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl text-[var(--text)]">
            {data.showreel.title}
          </h3>
          <p className="text-sm sm:text-base text-[var(--muted)] max-w-[65ch]">
            {data.showreel.description}
          </p>

          {data.showreel.videoSrc ? (
            <video
              controls
              preload="none"
              poster={data.showreel.posterSrc}
              className="w-full rounded-[4px] border border-[var(--line)] bg-[var(--bg)]"
            >
              <source src={data.showreel.videoSrc} />
              Your browser does not support video playback.
            </video>
          ) : (
            <div className="h-56 rounded-[4px] border border-dashed border-[var(--line)] bg-[var(--bg)] flex items-center justify-center px-6 text-center font-mono text-xs text-[var(--muted)]">
              TODO: Add self-hosted showreel video & poster image in public/assets/
            </div>
          )}

          {data.showreel.transcript && (
            <div className="space-y-2">
              <button
                type="button"
                aria-expanded={showReelTranscript}
                onClick={() => setShowReelTranscript((p) => !p)}
                className="font-mono text-xs text-[var(--text)] hover:text-[var(--accent)] underline underline-offset-4 cursor-pointer min-h-[44px]"
              >
                {showReelTranscript ? "Hide showreel transcript" : "Showreel transcript / notes"}
              </button>
              {showReelTranscript && (
                <div className="p-4 rounded-[4px] border border-[var(--line)] bg-[var(--bg)] font-mono text-xs text-[var(--muted)]">
                  {data.showreel.transcript}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Film & Video Cards */}
        {filmItems.length > 0 && (
          <div data-reveal className="space-y-6">
            <h3 className="font-serif text-2xl text-[var(--text)]">Film & Video</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filmItems.map((item) => (
                <div key={item.id} className="calm-card p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--muted)]">
                    <span className="text-[var(--accent)]">{item.role}</span>
                    <span>{item.runtime ?? item.date}</span>
                  </div>
                  <h4 className="font-serif text-2xl text-[var(--text)]">{item.title}</h4>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">{item.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-[4px] border border-[var(--line)] font-mono text-[11px] text-[var(--muted)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  {item.credits && (
                    <p className="font-mono text-xs text-[var(--muted)] pt-2 border-t border-[var(--line)]">
                      {item.credits}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sound Design + Photo Before/After */}
        <div data-reveal className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {soundItems.map((item) => (
            <AccessibleAudioPlayer key={item.id} item={item} />
          ))}
          {photoItems.map((item) => (
            <BeforeAfterSlider key={item.id} item={item} />
          ))}
        </div>

        {/* Writing Samples */}
        {writingItems.length > 0 && (
          <div data-reveal className="space-y-6">
            <h3 className="font-serif text-2xl text-[var(--text)]">Writing Samples</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {writingItems.map((item) => (
                <div key={item.id} className="calm-card p-6 sm:p-8 space-y-3">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--muted)]">
                    <span className="text-[var(--accent)]">{item.medium ?? item.role}</span>
                    <span>{item.date}</span>
                  </div>
                  <h4 className="font-serif text-2xl text-[var(--text)]">{item.title}</h4>
                  {item.excerpt && (
                    <blockquote className="border-l border-[var(--accent)] pl-4 font-serif italic text-sm text-[var(--text)]/90">
                      {item.excerpt}
                    </blockquote>
                  )}
                  <p className="text-sm text-[var(--muted)] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tools Strip */}
        <div data-reveal className="space-y-4">
          <h3 className="font-serif text-2xl text-[var(--text)]">Tools</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.tools.map((tool) => (
              <div key={tool.name} className="calm-card p-5 space-y-1.5">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  {tool.category}
                </div>
                <div className="font-serif text-lg text-[var(--text)]">{tool.name}</div>
                <div className="font-mono text-xs text-[var(--muted)]">{tool.level}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ChapterTemplate>
  );
}

