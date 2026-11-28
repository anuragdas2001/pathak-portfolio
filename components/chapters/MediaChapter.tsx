"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Film,
  FileText,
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
import { ChapterWrapper } from "@/components/journey/ChapterWrapper";
import { useJourney } from "@/components/journey/JourneyContext";

gsap.registerPlugin(ScrollTrigger);

interface MediaChapterProps {
  data: MediaChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
}

function AccessibleAudioDeck({ item }: { item: MediaProjectItem }) {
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
            setBars(Array.from(dataArray.slice(0, 24)).map((v) => Math.max(12, Math.round((v / 255) * 100))));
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

    // Gentle UI preview toggle when audio file is still a TODO placeholder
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
    <div
      className="journey-card p-6 space-y-4"
      style={{ "--card-accent": "#ec4899" } as React.CSSProperties}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-xs text-[#f472b6]">
          <Headphones className="h-4 w-4" aria-hidden="true" />
          <span>SOUND DESIGN &amp; AUDIO</span>
        </div>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          {item.runtime ?? "TODO: Runtime"}
        </span>
      </div>

      <div>
        <h3 className="text-lg font-bold text-[var(--text)]">{item.title}</h3>
        <p className="text-sm text-[var(--text-secondary)] mt-1">{item.description}</p>
        {item.audioTechnique && (
          <p className="font-mono text-xs text-[#fb923c] mt-2">
            Technique: {item.audioTechnique}
          </p>
        )}
      </div>

      {item.media?.src && (
        <audio
          ref={audioRef}
          src={item.media.src}
          preload="none"
          onEnded={() => setPlaying(false)}
        />
      )}

      {/* Accessible Waveform Control */}
      <div className="p-3 rounded-sm border border-[var(--border)] bg-[var(--bg)] flex items-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? `Pause ${item.title}` : `Play ${item.title}`}
          className="h-11 w-11 rounded-full bg-[#ec4899] text-[#0b0d12] flex items-center justify-center shrink-0 cursor-pointer hover:brightness-110 transition"
        >
          {playing ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4 ml-0.5" aria-hidden="true" />
          )}
        </button>

        <div
          aria-hidden="true"
          className="flex-1 flex items-end gap-1 h-10 overflow-hidden"
        >
          {bars.map((height, idx) => (
            <span
              key={idx}
              className="flex-1 rounded-xs transition-all duration-150"
              style={{
                height: `${height}%`,
                backgroundColor: idx % 2 === 0 ? "#fb923c" : "#ec4899",
                opacity: playing ? 0.95 : 0.45,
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
          className="px-3 min-h-[40px] rounded-sm border border-[var(--border)] font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text)] cursor-pointer"
        >
          {showTranscript ? "Hide Transcript" : "Show Transcript / Cues"}
        </button>
        {item.credits && (
          <span className="font-mono text-[11px] text-[var(--text-muted)]">{item.credits}</span>
        )}
      </div>

      {showTranscript && (
        <div className="p-3 rounded-sm border border-[var(--border)] bg-[var(--bg)] text-xs text-[var(--text-secondary)] font-mono">
          {item.media?.transcript ?? "TODO: Add audio transcript."}
        </div>
      )}
    </div>
  );
}

function BeforeAfterComparison({ item }: { item: MediaProjectItem }) {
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
    <div
      className="journey-card p-6 space-y-4"
      style={{ "--card-accent": "#fb923c" } as React.CSSProperties}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-xs text-[#fb923c]">
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          <span>PHOTO EDITING · BEFORE / AFTER</span>
        </span>
        <span className="font-mono text-xs text-[var(--text-muted)]">{split}% split</span>
      </div>

      <div>
        <h3 className="text-lg font-bold text-[var(--text)]">{item.title}</h3>
        <p className="text-sm text-[var(--text-secondary)] mt-1">{item.description}</p>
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
        className="relative h-56 w-full rounded-sm border border-[var(--border)] overflow-hidden select-none cursor-ew-resize bg-[#121016]"
      >
        {/* After Layer */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#2b1724] via-[#1c131d] to-[#0b0d12] p-4 text-center">
          <ImageIcon className="h-7 w-7 text-[#ec4899]/80 mb-2" aria-hidden="true" />
          <span className="font-mono text-xs text-[#f472b6]">
            {item.afterLabel ?? "After (TODO)"}
          </span>
        </div>

        {/* Before Layer Clipped */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#1f242d] to-[#0f1117] p-4 text-center"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <ImageIcon className="h-7 w-7 text-[var(--text-muted)] mb-2" aria-hidden="true" />
          <span className="font-mono text-xs text-[var(--text-secondary)]">
            {item.beforeLabel ?? "Before (TODO)"}
          </span>
        </div>

        {/* Divider Handle */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 w-0.5 bg-[#fb923c]"
          style={{ left: `${split}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-[#fb923c] text-[#0b0d12] flex items-center justify-center font-mono text-xs font-bold shadow-lg">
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
}: MediaChapterProps) {
  const { reducedMotion, skipAnimations } = useJourney();
  const [selectedProject, setSelectedProject] = useState<MediaProjectItem | null>(null);
  const stripContainerRef = useRef<HTMLDivElement>(null);
  const stripTrackRef = useRef<HTMLDivElement>(null);

  const filmItems = data.projects.filter((p) => p.track === "film");
  const soundItems = data.projects.filter((p) => p.track === "sound");
  const photoItems = data.projects.filter((p) => p.track === "photo");
  const writingItems = data.projects.filter((p) => p.track === "writing");

  // GSAP subtle horizontal film-strip drift on scroll (never pins/hijacks keyboard)
  useEffect(() => {
    if (reducedMotion || skipAnimations || !stripContainerRef.current || !stripTrackRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stripTrackRef.current,
        { x: 24 },
        {
          x: -24,
          ease: "none",
          scrollTrigger: {
            trigger: stripContainerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, stripContainerRef);

    return () => ctx.revert();
  }, [reducedMotion, skipAnimations]);

  return (
    <ChapterWrapper
      meta={data.meta}
      lenses={["media"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
      decorativeLayer={
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none mood-film-grain" />
      }
    >
      <div className="space-y-12">
        {/* Cinematic Showreel Frame (Letterbox aesthetic, lazy-load, no autoplay with sound) */}
        <div
          className="journey-card overflow-hidden"
          style={{ "--card-accent": "#fb923c" } as React.CSSProperties}
        >
          <div className="h-3 bg-black border-b border-white/10" aria-hidden="true" />
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-[#0d0a0f]">
            <div className="lg:col-span-7 aspect-video rounded-sm border border-[#fb923c]/30 bg-gradient-to-br from-[#1b1218] via-[#110c14] to-black flex flex-col items-center justify-center p-6 text-center gap-3">
              {data.showreel.videoSrc ? (
                <video
                  controls
                  preload="none"
                  poster={data.showreel.posterSrc}
                  className="w-full h-full object-cover rounded-sm"
                >
                  <source src={data.showreel.videoSrc} />
                </video>
              ) : (
                <>
                  <Film className="h-10 w-10 text-[#fb923c]" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-widest text-[#fb923c]">
                    Showreel Stage · No Autoplay
                  </span>
                  <p className="text-xs text-[var(--text-secondary)] max-w-md">
                    {data.showreel.description}
                  </p>
                </>
              )}
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="font-mono text-xs uppercase tracking-widest text-[#ec4899]">
                MASTER SHOWREEL // {data.showreel.duration ?? "TODO"}
              </div>
              <h3 className="text-2xl font-bold text-[var(--text)]">{data.showreel.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {data.showreel.description}
              </p>
              {data.showreel.transcript && (
                <div className="p-3 rounded-sm border border-[var(--border)] bg-[var(--bg)] font-mono text-xs text-[var(--text-muted)]">
                  Transcript: {data.showreel.transcript}
                </div>
              )}
            </div>
          </div>
          <div className="h-3 bg-black border-t border-white/10" aria-hidden="true" />
        </div>

        {/* NLE Timeline-Editor Layout (Tracks & Clips) */}
        <div ref={stripContainerRef} className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#fb923c]">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>Timeline Editor // Multi-Track Studio</span>
            </div>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              Click any film clip to open modal
            </span>
          </div>

          <div
            ref={stripTrackRef}
            className="rounded-md border border-[var(--border)] bg-[#0c0a10] p-4 space-y-3 overflow-x-auto"
          >
            {[
              { track: "V1 // FILM", color: "#fb923c", items: filmItems },
              { track: "A1 // SOUND", color: "#ec4899", items: soundItems },
              { track: "FX // PHOTO", color: "#f59e0b", items: photoItems },
              { track: "DOC // WRITE", color: "#a78bfa", items: writingItems },
            ].map((lane) => (
              <div key={lane.track} className="grid grid-cols-12 gap-3 items-center min-w-[540px]">
                <div
                  className="col-span-3 px-3 py-2 rounded-sm border border-[var(--border)] bg-[var(--bg)] font-mono text-[11px] font-semibold"
                  style={{ color: lane.color }}
                >
                  {lane.track}
                </div>
                <div className="col-span-9 flex flex-wrap gap-2">
                  {lane.items.map((clip) => (
                    <button
                      key={clip.id}
                      type="button"
                      onClick={() => setSelectedProject(clip)}
                      className="flex-1 min-w-[220px] px-4 py-2.5 min-h-[44px] rounded-sm border text-left transition-colors cursor-pointer bg-[var(--surface)] hover:bg-[var(--surface-elevated)]"
                      style={{ borderColor: `color-mix(in srgb, ${lane.color} 45%, transparent)` }}
                    >
                      <div className="font-mono text-xs font-semibold text-[var(--text)] truncate">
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

        {/* Sub-sections: Audio Player + Before/After Slider + Writing */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {soundItems.map((item) => (
            <AccessibleAudioDeck key={item.id} item={item} />
          ))}
          {photoItems.map((item) => (
            <BeforeAfterComparison key={item.id} item={item} />
          ))}
        </div>

        {/* Writing Excerpt & Tools Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {writingItems.map((item) => (
            <article
              key={item.id}
              className="lg:col-span-6 journey-card p-6 space-y-3"
              style={{ "--card-accent": "#a78bfa" } as React.CSSProperties}
            >
              <div className="flex items-center justify-between font-mono text-xs text-[#c4b5fd]">
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WRITING // {item.medium ?? "Editorial"}</span>
                </span>
                <span>{item.date}</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-[var(--text)]">{item.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] italic">
                {item.excerpt ?? item.description}
              </p>
            </article>
          ))}

          <div
            className="lg:col-span-6 journey-card p-6 space-y-4"
            style={{ "--card-accent": "#fb923c" } as React.CSSProperties}
          >
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#fb923c]">
              Studio Software &amp; Tools (Confirm Proficiency)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.tools.map((tool) => (
                <div
                  key={tool.name}
                  className="p-3 rounded-sm border border-[var(--border)] bg-[var(--bg)] space-y-1"
                >
                  <div className="font-mono text-xs font-bold text-[var(--text)]">{tool.name}</div>
                  <div className="font-mono text-[10px] text-[var(--text-muted)]">
                    {tool.category} · {tool.level}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Framer Motion Play / Inspect Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            className="fixed inset-0 z-[140] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={reducedMotion || skipAnimations ? false : { scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={reducedMotion || skipAnimations ? undefined : { scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-md border border-[#fb923c]/50 bg-[var(--surface)] p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase text-[#fb923c]">
                    {selectedProject.track} · {selectedProject.role}
                  </span>
                  <h3 className="text-xl font-bold text-[var(--text)] mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project modal"
                  className="h-10 w-10 rounded-sm border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tools.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-sm border border-[var(--border)] bg-[var(--bg)] font-mono text-xs text-[var(--text)]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {selectedProject.media?.transcript && (
                <div className="p-3 rounded-sm border border-[var(--border)] bg-[var(--bg)] font-mono text-xs text-[var(--text-muted)]">
                  Transcript: {selectedProject.media.transcript}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ChapterWrapper>
  );
}

