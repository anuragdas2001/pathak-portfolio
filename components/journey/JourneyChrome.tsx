"use client";

import React, { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Command,
  Compass,
  EyeOff,
  FileText,
  Filter,
  Menu,
  Search,
  X,
} from "lucide-react";
import type { ProfileData } from "@/data/types";
import { CHAPTER_REGISTRY, LENS_OPTIONS } from "@/lib/chapters";
import { useJourney } from "@/components/journey/JourneyContext";
import { Preloader } from "@/components/journey/Preloader";
import { CustomCursor } from "@/components/journey/CustomCursor";

gsap.registerPlugin(ScrollTrigger);

const MasterCanvas = dynamic(
  () => import("@/components/three/MasterCanvas").then((mod) => mod.MasterCanvas),
  { ssr: false }
);

interface JourneyChromeProps {
  profile: ProfileData;
  children: React.ReactNode;
}

export function JourneyChrome({ profile, children }: JourneyChromeProps) {
  const pathname = usePathname();
  const {
    activeChapter,
    activeLens,
    setActiveLens,
    skipAnimations,
    setSkipAnimations,
    reducedMotion,
    jumpToChapter,
  } = useJourney();

  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.round((window.scrollY / total) * 100));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 320);

    return () => {
      cancelled = true;
      window.clearTimeout(refreshId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setChaptersOpen(false);
        setPaletteOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredChapters = useMemo(() => {
    const q = paletteQuery.trim().toLowerCase();
    if (!q) return CHAPTER_REGISTRY;
    return CHAPTER_REGISTRY.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.shortLabel.toLowerCase().includes(q) ||
        c.movement.toLowerCase().includes(q)
    );
  }, [paletteQuery]);

  const activeMeta =
    CHAPTER_REGISTRY.find((c) => c.slug === activeChapter) ?? CHAPTER_REGISTRY[0];
  const isHome = pathname === "/";

  return (
    <>
      <Preloader />
      <MasterCanvas />
      <CustomCursor />

      {/* Slim Sticky Top Navigation */}
      <header
        aria-label="Primary journey navigation"
        className="sticky top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/82 backdrop-blur-md"
      >
        {/* Mobile Progress Bar */}
        <div aria-hidden="true" className="xl:hidden h-[2px] w-full bg-white/5 overflow-hidden">
          <div
            className="h-full transition-[width] duration-150"
            style={{
              width: `${scrollPct}%`,
              backgroundColor: "var(--chapter-accent)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 min-h-[44px] font-medium tracking-tight text-[var(--text)] hover:text-[var(--chapter-accent)] transition-colors"
            >
              <span
                className="h-2.5 w-2.5 rounded-full shrink-0 transition-colors duration-300"
                style={{ backgroundColor: "var(--chapter-accent)" }}
                aria-hidden="true"
              />
              <span className="truncate font-serif text-base sm:text-lg">{profile.name}</span>
            </Link>

            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
              <span>/</span>
              <span style={{ color: "var(--chapter-accent)" }}>
                {activeMeta.number} · {activeMeta.shortLabel}
              </span>
            </span>
          </div>

          {/* Desktop Controls */}
          <div className="hidden lg:flex items-center gap-1.5">
            <div className="relative">
              <button
                type="button"
                aria-expanded={chaptersOpen}
                aria-haspopup="menu"
                onClick={() => setChaptersOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-full font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors cursor-pointer"
              >
                <Compass className="h-3.5 w-3.5 text-[var(--chapter-accent)]" aria-hidden="true" />
                <span>Jump to Chapter</span>
                <ChevronDown className="h-3 w-3 opacity-75" aria-hidden="true" />
              </button>

              <AnimatePresence>
                {chaptersOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                    role="menu"
                    aria-label="Chapters directory"
                    className="absolute right-0 mt-2 w-72 rounded-xl border border-[var(--border-strong)] bg-[#0c1018]/95 backdrop-blur-xl shadow-2xl p-2 z-50 max-h-[75vh] overflow-y-auto"
                  >
                    {CHAPTER_REGISTRY.map((chap) => (
                      <button
                        key={chap.slug}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setChaptersOpen(false);
                          if (isHome) {
                            jumpToChapter(chap.slug);
                          } else {
                            window.location.href = `/#${chap.slug}`;
                          }
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 min-h-[42px] rounded-lg text-left font-mono text-xs transition-colors cursor-pointer ${
                          activeChapter === chap.slug
                            ? "bg-white/[0.06] text-[var(--chapter-accent)] font-semibold"
                            : "text-[var(--text-secondary)] hover:bg-white/[0.04] hover:text-[var(--text)]"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="truncate">
                            {chap.number} · {chap.shortLabel}
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)] truncate">
                            {chap.subtitle}
                          </div>
                        </div>
                        <span
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{ backgroundColor: chap.accent }}
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick chapter palette (Ctrl+K)"
              className="inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-full font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors cursor-pointer"
            >
              <Command className="h-3.5 w-3.5" aria-hidden="true" />
              <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-[var(--border)] text-[10px] text-[var(--text-muted)]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              aria-pressed={skipAnimations}
              onClick={() => setSkipAnimations(!skipAnimations)}
              title="Toggle static mode (disables motion & 3D)"
              className={`inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-full font-mono text-xs transition-colors cursor-pointer ${
                skipAnimations
                  ? "text-[var(--chapter-accent)] bg-white/[0.06]"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{skipAnimations ? "Static On" : "Skip Motion"}</span>
            </button>

            {profile.resumePath ? (
              <a
                href={profile.resumePath}
                download
                className="journey-btn-primary inline-flex items-center gap-1.5 px-4 min-h-[40px] font-mono text-xs ml-1"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </a>
            ) : (
              <a
                href={isHome ? "#contact" : "/#contact"}
                className="journey-btn-ghost inline-flex items-center gap-1.5 px-4 min-h-[40px] font-mono text-xs ml-1"
                title="TODO: Add resume.pdf to public/assets/"
              >
                <span>Contact</span>
              </a>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Search chapters"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] cursor-pointer"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              aria-label="Mobile chapter navigation"
              className="lg:hidden overflow-hidden border-t border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-xl px-4 py-5 space-y-4 max-h-[80vh] overflow-y-auto"
            >
              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  Choose Lens
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {LENS_OPTIONS.map((lens) => (
                    <button
                      key={lens.id}
                      type="button"
                      aria-pressed={activeLens === lens.id}
                      onClick={() => setActiveLens(lens.id)}
                      className={`px-3 min-h-[44px] rounded-full border font-mono text-xs cursor-pointer ${
                        activeLens === lens.id
                          ? "border-[var(--chapter-accent)] text-[var(--chapter-accent)] font-semibold"
                          : "border-[var(--border)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {lens.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {CHAPTER_REGISTRY.map((chap) => (
                  <button
                    key={chap.slug}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      if (isHome) {
                        jumpToChapter(chap.slug);
                      } else {
                        window.location.href = `/#${chap.slug}`;
                      }
                    }}
                    className="flex items-center gap-2 px-3 min-h-[44px] rounded-lg border border-[var(--border)] font-mono text-xs text-left text-[var(--text)] cursor-pointer"
                  >
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: chap.accent }}
                      aria-hidden="true"
                    />
                    <span className="truncate">
                      {chap.number} {chap.shortLabel}
                    </span>
                  </button>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Sticky Desktop Left Journey Progress Rail */}
      {isHome && (
        <aside
          aria-label="Journey chapter progress rail"
          className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center"
        >
          <div className="relative py-2 flex flex-col items-center gap-3">
            <span
              aria-hidden="true"
              className="absolute inset-y-4 w-px bg-white/12 pointer-events-none"
            />
            {CHAPTER_REGISTRY.map((chap) => {
              const isActive = activeChapter === chap.slug;
              return (
                <a
                  key={chap.slug}
                  href={`#${chap.slug}`}
                  aria-label={`Chapter ${chap.number}: ${chap.title}`}
                  aria-current={isActive ? "step" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpToChapter(chap.slug);
                  }}
                  className="group relative z-10 flex items-center justify-center h-6 w-6 rounded-full focus-visible:outline-offset-2"
                >
                  <span
                    className={`rounded-full transition-all duration-300 ${
                      isActive
                        ? "h-3 w-3 scale-110"
                        : "h-1.5 w-1.5 opacity-45 group-hover:opacity-100 group-hover:scale-125"
                    }`}
                    style={{
                      backgroundColor: chap.accent,
                      boxShadow: isActive ? `0 0 14px ${chap.accent}` : undefined,
                    }}
                  />
                  <span className="pointer-events-none absolute left-8 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[#0c1018]/95 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[var(--text)] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 transition-all">
                    {chap.number} · {chap.shortLabel}
                  </span>
                </a>
              );
            })}
          </div>
        </aside>
      )}

      {/* Command Palette (⌘K) */}
      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Jump to chapter or filter by lens"
            className="fixed inset-0 z-[130] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/75 backdrop-blur-sm"
            onClick={() => setPaletteOpen(false)}
          >
            <motion.div
              initial={reducedMotion || skipAnimations ? false : { scale: 0.97, y: 8 }}
              animate={{ scale: 1, y: 0 }}
              exit={reducedMotion || skipAnimations ? undefined : { scale: 0.97, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-xl border border-[var(--border-strong)] bg-[#0c1018] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border)]">
                <Search className="h-4 w-4 text-[var(--chapter-accent)]" aria-hidden="true" />
                <input
                  type="text"
                  autoFocus
                  value={paletteQuery}
                  onChange={(e) => setPaletteQuery(e.target.value)}
                  placeholder="Jump to chapter (School, Media, MCA, LLB)..."
                  className="w-full bg-transparent text-sm text-[var(--text)] placeholder-[var(--text-muted)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  aria-label="Close palette"
                  className="h-10 w-10 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-3 border-b border-[var(--border)] space-y-2">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  <Filter className="h-3 w-3" aria-hidden="true" />
                  <span>Filter Story by Lens</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {LENS_OPTIONS.map((lens) => (
                    <button
                      key={lens.id}
                      type="button"
                      onClick={() => setActiveLens(lens.id)}
                      className={`px-3 min-h-[36px] rounded-full border font-mono text-[11px] cursor-pointer ${
                        activeLens === lens.id
                          ? "border-[var(--chapter-accent)] text-[var(--chapter-accent)] font-semibold"
                          : "border-[var(--border)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {lens.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="max-h-72 overflow-y-auto p-2 space-y-1">
                {filteredChapters.map((chap) => (
                  <button
                    key={chap.slug}
                    type="button"
                    onClick={() => {
                      setPaletteOpen(false);
                      setPaletteQuery("");
                      if (isHome) {
                        jumpToChapter(chap.slug);
                      } else {
                        window.location.href = `/#${chap.slug}`;
                      }
                    }}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2.5 min-h-[44px] rounded-lg text-left hover:bg-white/[0.05] transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-xs font-semibold text-[var(--text)] truncate">
                        {chap.number} / {chap.title}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] truncate">
                        {chap.subtitle}
                      </div>
                    </div>
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: chap.accent }}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content with Framer Motion Route Transitions */}
      <main id="main-content" className="relative z-10 flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={reducedMotion || skipAnimations ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion || skipAnimations ? undefined : { opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Quiet Credits Footer */}
      <footer className="relative z-10 border-t border-[var(--border)] px-4 sm:px-6 lg:px-12 py-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[var(--text-muted)]">
          <span className="text-[var(--text-secondary)]">
            © {new Date().getFullYear()} {profile.name} — The Journey
          </span>
          <span>Original art direction · Self-hosted fonts · Zero tracking</span>
          <div className="flex items-center gap-4">
            <span>{profile.location}</span>
            <a
              href={isHome ? "#prologue" : "/"}
              className="text-[var(--chapter-accent)] hover:underline"
            >
              Prologue ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

