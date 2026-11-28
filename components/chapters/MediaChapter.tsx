"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Film,
  Headphones,
  Image as ImageIcon,
  Layers,
  Pause,
  Play,
  SlidersHorizontal,
  Volume2,
  X,
} from "lucide-react";
import type { MediaChapterData, MediaProjectItem } from "@/data/types";
import { ChapterSceneShell } from "@/components/journey/ChapterSceneShell";
import { useJourney } from "@/components/journey/JourneyContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface MediaChapterProps {
  data: MediaChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
  isStandalone?: boolean;
}

function AccessibleAudioPlayer({ item }: { item: MediaProjectItem }) {
  const [playing, setPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [bars, setBars] = useState<number[]>(() =>
    Array.from({ length: 24 }, (_, i) => 22 + ((i * 19) % 55))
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

    setPlaying((prev) => !prev);
  };

  useEffect(() => {
    if (!playing || item.media?.src) return;
    const id = window.setInterval(() => {
      setBars((prev) => prev.map((v, i) => 20 + ((v + i * 7 + 13) % 72)));
    }, 180);
    return () => window.clearInterval(id);
  }, [playing, item.media?.src]);

  return (
    <div className="editorial-frame rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
        <span className="inline-flex items-center gap-2 text-[#f472b6]">
          <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
          <span>SOUND DESIGN</span>
        </span>
        <span className="text-[var(--text-muted)]">{item.runtime ?? "TODO: Runtime"}</span>
      </div>

      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-[var(--text)]">{item.title}</h3>
        <p className="text-sm text-[var(--text-secondary)]">{item.description}</p>
        {item.audioTechnique && (
          <p className="font-mono text-xs text-[#fb923c]">Technique: {item.audioTechnique}</p>
        )}
      </div>

      {item.media?.src && (
        <audio ref={audioRef} src={item.media.src} preload="none" onEnded={() => setPlaying(false)} />
      )}

      <div className="p-3 rounded-md border border-[var(--border)] bg-[var(--bg)]/70 flex items-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? `Pause ${item.title}` : `Play ${item.title}`}
          className="h-11 w-11 rounded-full bg-[#ec4899] text-[#07090e] flex items-center justify-center shrink-0 cursor-pointer hover:brightness-110 transition"
        >
          {playing ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4 ml-0.5" aria-hidden="true" />
          )}
        </button>

        <div aria-hidden="true" className="flex-1 flex items-end gap-1 h-9 overflow-hidden">
          {bars.map((height, idx) => (
            <span
              key={idx}
              className="flex-1 rounded-xs transition-all duration-150"
              style={{
                height: `${height}%`,
                backgroundColor: idx % 2 === 0 ? "#fb923c" : "#ec4899",
                opacity: playing ? 0.95 : 0.42,
              }}
            />
          ))}
        </div>

        <Volume2 className="h-4 w-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          aria-expanded={showTranscript}
          onClick={() => setShowTranscript((p) => !p)}
          className="font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text)] cursor-pointer underline-offset-4 hover:underline min-h-[36px]"
        >
          {showTranscript ? "Hide Transcript" : "Transcript / Cues"}
        </button>
        {item.credits && (
          <span className="font-mono text-[11px] text-[var(--text-muted)]">{item.credits}</span>
        )}
      </div>

      {showTranscript && (
        <div className="p-3 rounded border border-[var(--border)] bg-[var(--bg)] text-xs text-[var(--text-secondary)] font-mono">
          {item.media?.transcript ?? "TODO: Add audio transcript."}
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
    <div className="editorial-frame rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
        <span className="inline-flex items-center gap-2 text-[#fb923c]">
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>PHOTO RETOUCH · BEFORE / AFTER</span>
        </span>
        <span className="text-[var(--text-muted)]">{split}%</span>
      </div>

      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-[var(--text)]">{item.title}</h3>
        <p className="text-sm text-[var(--text-secondary)]">{item.description}</p>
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
        className="relative h-52 w-full rounded border border-[var(--border)] overflow-hidden select-none cursor-ew-resize bg-[#100d14]"
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#271420] via-[#171019] to-[#07090e] p-4 text-center">
          <ImageIcon className="h-6 w-6 text-[#ec4899]/75 mb-2" aria-hidden="true" />
          <span className="font-mono text-xs text-[#f472b6]">
            {item.afterLabel ?? "After (TODO)"}
          </span>
        </div>

        <div
          className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#1b2029] to-[#0c0f14] p-4 text-center"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <ImageIcon className="h-6 w-6 text-[var(--text-muted)] mb-2" aria-hidden="true" />
          <span className="font-mono text-xs text-[var(--text-secondary)]">
            {item.beforeLabel ?? "Before (TODO)"}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-y-0 w-px bg-[#fb923c]"
          style={{ left: `${split}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-7 w-7 rounded-full bg-[#fb923c] text-[#07090e] flex items-center justify-center font-mono text-[11px] font-bold">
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
        className="w-full accent-[#fb923c] cursor-pointer"
      />
    </div>
  );
}

export function MediaChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
  isStandalone = false,
}: MediaChapterProps) {
  const { reducedMotion, skipAnimations } = useJourney();
  const [selectedProject, setSelectedProject] = useState<MediaProjectItem | null>(null);
  const [scrubMap, setScrubMap] = useState<Record<string, number>>({});
  const stripContainerRef = useRef<HTMLDivElement>(null);
  const stripTrackRef = useRef<HTMLDivElement>(null);

  const allowMotion = !reducedMotion && !skipAnimations;

  const filmItems = data.projects.filter((p) => p.track === "film");
  const soundItems = data.projects.filter((p) => p.track === "sound");
  const photoItems = data.projects.filter((p) => p.track === "photo");
  const writingItems = data.projects.filter((p) => p.track === "writing");

  useGSAP(
    () => {
      if (!allowMotion || !stripContainerRef.current || !stripTrackRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          stripTrackRef.current,
          { x: 36 },
          {
            x: -48,
            ease: "none",
            scrollTrigger: {
              trigger: stripContainerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: stripContainerRef, dependencies: [allowMotion] }
  );

  return (
    <ChapterSceneShell
      meta={data.meta}
      scene={data.scene}
      isMovementStart
      movementRoman="II"
      lenses={["media"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
      isStandalone={isStandalone}
      decorativeLayer={
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none mood-film-grain" />
      }
    >
      <div className="space-y-12">
        {/* Letterbox Showreel */}
        <div className="border-t-4 border-b-4 border-black bg-[#09070b] rounded-lg overflow-hidden">
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 aspect-video rounded border border-[#fb923c]/25 bg-gradient-to-br from-[#170f15] via-[#0e0a10] to-black flex flex-col items-center justify-center p-6 text-center gap-3">
              {data.showreel.videoSrc ? (
                <video
                  controls
                  preload="none"
                  poster={data.showreel.posterSrc}
                  className="w-full h-full object-cover rounded"
                >
                  <source src={data.showreel.videoSrc} />
                </video>
              ) : (
                <>
                  <Film className="h-9 w-9 text-[#fb923c]/85" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#fb923c]">
                    Showreel Stage · No Autoplay
                  </span>
                  <p className="text-xs text-[var(--text-secondary)] max-w-md">
                    {data.showreel.description}
                  </p>
                </>
              )}
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#ec4899]">
                MASTER SHOWREEL · {data.showreel.duration ?? "TODO"}
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[var(--text)]">
                {data.showreel.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {data.showreel.description}
              </p>
              {data.showreel.transcript && (
                <p className="font-mono text-xs text-[var(--text-muted)] border-l border-[var(--border)] pl-3">
                  {data.showreel.transcript}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Film & Video Cards with Hover Scrubbing + Shared-Element Modal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filmItems.map((clip) => {
            const pct = scrubMap[clip.id] ?? 0;
            return (
              <motion.button
                key={clip.id}
                type="button"
                layoutId={`media-card-${clip.id}`}
                onClick={() => setSelectedProject(clip)}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const next = Math.round(((e.clientX - rect.left) / rect.width) * 100);
                  setScrubMap((prev) => ({ ...prev, [clip.id]: Math.min(100, Math.max(0, next)) }));
                }}
                onMouseLeave={() => setScrubMap((prev) => ({ ...prev, [clip.id]: 0 }))}
                className="editorial-frame group rounded-lg p-5 text-left space-y-4 cursor-pointer overflow-hidden"
              >
                <div className="relative aspect-video rounded border border-[var(--border)] bg-gradient-to-br from-[#1f1218] via-[#0e0b12] to-[#07090e] overflow-hidden flex flex-col items-center justify-center p-4 text-center">
                  <Film
                    className={`h-7 w-7 text-[#fb923c] transition-transform duration-300 ${
                      allowMotion ? "group-hover:scale-110" : ""
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] text-[var(--text-secondary)] mt-2">
                    {clip.role} · {clip.runtime ?? clip.date}
                  </span>
                  {/* Hover-scrub playhead bar */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1 bg-white/10"
                  >
                    <div
                      className="h-full bg-gradient-to-r from-[#fb923c] to-[#ec4899] transition-[width] duration-75"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#fb923c]">
                    <span>FILM &amp; VIDEO</span>
                    <span>Inspect Clip →</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[var(--text)]">
                    {clip.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] line-clamp-2">
                    {clip.description}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Scrubbed Multi-Track NLE Timeline */}
        <div ref={stripContainerRef} className="space-y-4 overflow-hidden">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span className="inline-flex items-center gap-2 text-[#fb923c]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Multi-Track NLE Timeline</span>
            </span>
            <span className="text-[var(--text-muted)] normal-case tracking-normal">
              Click any clip to expand
            </span>
          </div>

          <div
            ref={stripTrackRef}
            className="border-t border-b border-[var(--border)] divide-y divide-[var(--border)] overflow-x-auto"
          >
            {[
              { track: "V1 // FILM", color: "#fb923c", items: filmItems },
              { track: "A1 // SOUND", color: "#ec4899", items: soundItems },
              { track: "FX // PHOTO", color: "#f59e0b", items: photoItems },
              { track: "DOC // WRITE", color: "#a78bfa", items: writingItems },
            ].map((lane) => (
              <div
                key={lane.track}
                className="grid grid-cols-12 gap-4 items-center py-3 min-w-[540px]"
              >
                <div className="col-span-3 font-mono text-[11px] font-semibold" style={{ color: lane.color }}>
                  {lane.track}
                </div>
                <div className="col-span-9 flex flex-wrap gap-2">
                  {lane.items.map((clip) => (
                    <button
                      key={clip.id}
                      type="button"
                      onClick={() => setSelectedProject(clip)}
                      className="flex-1 min-w-[220px] px-4 py-2.5 min-h-[44px] rounded border border-[var(--border)] text-left transition-colors cursor-pointer hover:border-white/30 bg-white/[0.02]"
                    >
                      <div className="font-mono text-xs font-medium text-[var(--text)] truncate">
                        {clip.title}
                      </div>
                      <div className="font-mono text-[10px] text-[var(--text-muted)]">
                        {clip.role} · {clip.runtime ?? clip.date}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sound Design & Before/After Photo Retouch */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {soundItems.map((item) => (
            <AccessibleAudioPlayer key={item.id} item={item} />
          ))}
          {photoItems.map((item) => (
            <BeforeAfterSlider key={item.id} item={item} />
          ))}
        </div>

        {/* Writing Excerpts & Software Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t border-[var(--border)]">
          {writingItems.map((item) => (
            <article key={item.id} className="lg:col-span-6 space-y-2.5">
              <div className="flex items-center justify-between font-mono text-[11px] text-[#c4b5fd]">
                <span>WRITING · {item.medium ?? "Editorial"}</span>
                <span>{item.date}</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-[var(--text)]">{item.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] italic leading-relaxed">
                {item.excerpt ?? item.description}
              </p>
            </article>
          ))}

          <div className="lg:col-span-6 space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#fb923c]">
              Studio Craft &amp; Tools
            </h3>
            <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
              {data.tools.map((tool) => (
                <div
                  key={tool.name}
                  className="py-2.5 flex items-center justify-between gap-3 font-mono text-xs"
                >
                  <span className="text-[var(--text)]">{tool.name}</span>
                  <span className="text-[var(--text-muted)] text-[11px]">
                    {tool.category} · {tool.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Framer Motion Shared-Element Inspect Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            className="fixed inset-0 z-[140] flex items-center justify-center p-4 bg-black/82 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              layoutId={`media-card-${selectedProject.id}`}
              initial={allowMotion ? { scale: 0.96, y: 12 } : false}
              animate={{ scale: 1, y: 0 }}
              exit={allowMotion ? { scale: 0.96, opacity: 0 } : undefined}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-xl border border-[#fb923c]/45 bg-[#0d1018] p-7 space-y-4 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase text-[#fb923c]">
                    {selectedProject.track} · {selectedProject.role}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[var(--text)] mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project modal"
                  className="h-11 w-11 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="flex flex-wrap gap-2 font-mono text-xs text-[var(--text)]">
                {selectedProject.tools.map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded border border-[var(--border)]">
                    {t}
                  </span>
                ))}
              </div>

              {selectedProject.credits && (
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  Credits: {selectedProject.credits}
                </p>
              )}

              {selectedProject.media?.transcript && (
                <div className="p-3 rounded border border-[var(--border)] bg-[var(--bg)] font-mono text-xs text-[var(--text-muted)]">
                  Transcript: {selectedProject.media.transcript}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ChapterSceneShell>
  );
}

