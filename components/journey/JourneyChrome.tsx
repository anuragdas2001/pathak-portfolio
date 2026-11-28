"use client";

import React, { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  Sparkles,
  X,
} from "lucide-react";
import type { ProfileData } from "@/data/types";
import { CHAPTER_REGISTRY, LENS_OPTIONS } from "@/lib/chapters";
import { useJourney } from "@/components/journey/JourneyContext";
import { Preloader } from "@/components/journey/Preloader";
import { CustomCursor } from "@/components/journey/CustomCursor";

// Dynamically load 3D Canvas after first paint with SSR disabled
const JourneyCanvas = dynamic(
  () => import("@/components/three/JourneyCanvas").then((mod) => mod.JourneyCanvas),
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

  const [jumpOpen, setJumpOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [scrollPct, setScrollPct] = useState(0);

  // Mobile compact progress bar tracking
  useEffect(() => {
    const onScroll = () => {
      const total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.round((window.scrollY / total) * 100));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Global Cmd/Ctrl+K palette shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setJumpOpen(false);
        setCmdOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredChapters = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase();
    if (!q) return CHAPTER_REGISTRY;
    return CHAPTER_REGISTRY.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.shortLabel.toLowerCase().includes(q)
    );
  }, [cmdQuery]);

  const activeMeta =
    CHAPTER_REGISTRY.find((c) => c.slug === activeChapter) ?? CHAPTER_REGISTRY[0];
  const isHome = pathname === "/";

  return (
    <>
      <Preloader />
      <JourneyCanvas />
      <CustomCursor />

      {/* Slim Top Navigation Bar */}
      <header
        aria-label="Master portfolio navigation"
        className="sticky top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md"
      >
        {/* Compact Mobile Top Progress Bar */}
        <div
          aria-hidden="true"
          className="xl:hidden h-[2px] w-full bg-[var(--border)] overflow-hidden"
        >
          <div
            className="h-full transition-[width] duration-150"
            style={{
              width: `${scrollPct}%`,
              backgroundColor: "var(--chapter-accent)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-3">
          {/* Brand Identity */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 min-h-[44px] font-semibold tracking-tight text-[var(--text)] hover:text-[var(--chapter-accent)] transition-colors"
            >
              <span
                className="h-8 w-8 rounded-sm border flex items-center justify-center font-mono text-xs font-bold shrink-0"
                style={{
                  borderColor: "var(--chapter-accent)",
                  color: "var(--chapter-accent)",
                  backgroundColor: "var(--chapter-bg-tint)",
                }}
              >
                AD
              </span>
              <span className="truncate font-serif text-base sm:text-lg">{profile.name}</span>
            </Link>

            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-sm border border-[var(--border)] bg-[var(--surface)] font-mono text-[11px] text-[var(--chapter-accent)]">
              {activeMeta.number} / {activeMeta.shortLabel}
            </span>
          </div>

          {/* Desktop Controls */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Jump to Chapter Menu */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={jumpOpen}
                aria-haspopup="menu"
                onClick={() => setJumpOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 px-3 min-h-[44px] rounded-sm border border-[var(--border)] bg-[var(--surface)] font-mono text-xs text-[var(--text)] hover:border-[var(--chapter-accent)] transition-colors cursor-pointer"
              >
                <Compass className="h-3.5 w-3.5 text-[var(--chapter-accent)]" aria-hidden="true" />
                <span>Jump to Chapter</span>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              {jumpOpen && (
                <div
                  role="menu"
                  aria-label="Chapters list"
                  className="absolute right-0 mt-2 w-72 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl p-2 z-50 max-h-[75vh] overflow-y-auto"
                >
                  {CHAPTER_REGISTRY.map((chap) => (
                    <button
                      key={chap.slug}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setJumpOpen(false);
                        if (isHome) {
                          jumpToChapter(chap.slug);
                        } else {
                          window.location.href = `/#${chap.slug}`;
                        }
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 min-h-[44px] rounded-sm text-left font-mono text-xs transition-colors cursor-pointer ${
                        activeChapter === chap.slug
                          ? "bg-[var(--bg)] text-[var(--chapter-accent)] font-bold"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg)] hover:text-[var(--text)]"
                      }`}
                    >
                      <span className="truncate">
                        {chap.number} · {chap.shortLabel}
                      </span>
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: chap.accent }}
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Command Palette Trigger */}
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Open chapter search palette (Ctrl+K)"
              className="inline-flex items-center gap-2 px-3 min-h-[44px] rounded-sm border border-[var(--border)] bg-[var(--surface)] font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--chapter-accent)] hover:border-[var(--chapter-accent)] transition-colors cursor-pointer"
            >
              <Command className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Search</span>
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg)] border border-[var(--border)] text-[10px]">
                ⌘K
              </kbd>
            </button>

            {/* Skip Animation / Reduce Motion Toggle */}
            <button
              type="button"
              aria-pressed={skipAnimations}
              onClick={() => setSkipAnimations(!skipAnimations)}
              title="Toggle reduced motion and static 3D fallback"
              className={`inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-sm border font-mono text-xs transition-colors cursor-pointer ${
                skipAnimations
                  ? "border-[var(--chapter-accent)] text-[var(--chapter-accent)] bg-[var(--surface)]"
                  : "border-[var(--border)] text-[var(--text-muted)] bg-[var(--surface)] hover:text-[var(--text)]"
              }`}
            >
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{skipAnimations ? "Static Mode" : "Calm Mode"}</span>
            </button>

            {/* Resume CTA */}
            {profile.resumePath ? (
              <a
                href={profile.resumePath}
                download
                className="journey-btn-primary inline-flex items-center gap-1.5 px-4 min-h-[44px] font-mono text-xs"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </a>
            ) : (
              <a
                href={isHome ? "#contact" : "/#contact"}
                className="journey-btn-primary inline-flex items-center gap-1.5 px-4 min-h-[44px] font-mono text-xs"
                title="TODO: Add resume.pdf to public/assets/"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume / Contact</span>
              </a>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Search chapters"
              className="flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile chapter navigation"
            className="lg:hidden border-t border-[var(--border)] bg-[var(--bg)] px-4 py-4 space-y-4 max-h-[80vh] overflow-y-auto"
          >
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                Lens Filter
              </p>
              <div className="flex flex-wrap gap-1.5">
                {LENS_OPTIONS.map((lens) => (
                  <button
                    key={lens.id}
                    type="button"
                    aria-pressed={activeLens === lens.id}
                    onClick={() => setActiveLens(lens.id)}
                    className={`px-3 min-h-[44px] rounded-sm border font-mono text-xs cursor-pointer ${
                      activeLens === lens.id
                        ? "border-[var(--chapter-accent)] text-[var(--chapter-accent)] bg-[var(--surface)] font-bold"
                        : "border-[var(--border)] text-[var(--text-secondary)] bg-[var(--surface)]"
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
                  className="flex items-center gap-2 px-3 min-h-[44px] rounded-sm border border-[var(--border)] bg-[var(--surface)] font-mono text-xs text-left text-[var(--text)]"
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
          </nav>
        )}
      </header>

      {/* Sticky Left Journey Progress Rail (Desktop) */}
      {isHome && (
        <aside
          aria-label="Journey chapter progress rail"
          className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-40 flex-col items-start gap-2"
        >
          <div className="rounded-full border border-[var(--border)] bg-[var(--surface)]/85 backdrop-blur-md py-3 px-2 flex flex-col items-center gap-2.5 shadow-xl">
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
                  className="group relative flex items-center justify-center h-6 w-6 rounded-full focus-visible:outline-offset-2"
                >
                  <span
                    className={`rounded-full transition-all duration-300 ${
                      isActive ? "h-3 w-3 ring-4" : "h-2 w-2 opacity-55 group-hover:opacity-100"
                    }`}
                    style={{
                      backgroundColor: chap.accent,
                      boxShadow: isActive ? `0 0 12px ${chap.accent}` : undefined,
                    }}
                  />
                  <span className="pointer-events-none absolute left-9 whitespace-nowrap rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text)] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 transition-all shadow-lg">
                    {chap.number} · {chap.shortLabel}
                  </span>
                </a>
              );
            })}
          </div>
        </aside>
      )}

      {/* Command Palette Dialog */}
      {cmdOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Jump to chapter or filter by lens"
          className="fixed inset-0 z-[130] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setCmdOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-md border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border)]">
              <Search className="h-4 w-4 text-[var(--chapter-accent)]" aria-hidden="true" />
              <input
                type="text"
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Search chapters (e.g. Media, MCA, LLB, Teaching)..."
                className="w-full bg-transparent text-sm text-[var(--text)] placeholder-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                aria-label="Close palette"
                className="p-2 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-3 border-b border-[var(--border)] bg-[var(--bg)]/50 space-y-2">
              <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                <Filter className="h-3 w-3" aria-hidden="true" />
                <span>Filter by Lens</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {LENS_OPTIONS.map((lens) => (
                  <button
                    key={lens.id}
                    type="button"
                    onClick={() => setActiveLens(lens.id)}
                    className={`px-2.5 py-1.5 rounded-sm border font-mono text-[11px] cursor-pointer ${
                      activeLens === lens.id
                        ? "border-[var(--chapter-accent)] text-[var(--chapter-accent)] bg-[var(--surface)] font-bold"
                        : "border-[var(--border)] text-[var(--text-secondary)] bg-[var(--surface)]"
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
                    setCmdOpen(false);
                    setCmdQuery("");
                    if (isHome) {
                      jumpToChapter(chap.slug);
                    } else {
                      window.location.href = `/#${chap.slug}`;
                    }
                  }}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2.5 min-h-[44px] rounded-sm text-left hover:bg-[var(--bg)] transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-xs font-semibold text-[var(--text)] truncate">
                      {chap.number} / {chap.title}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] truncate">{chap.subtitle}</div>
                  </div>
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: chap.accent }}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content with Framer Motion Route Transitions */}
      <main id="main-content" className="relative z-10 flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={reducedMotion || skipAnimations ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion || skipAnimations ? undefined : { opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Master Footer */}
      <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--surface)]/90 px-4 sm:px-6 lg:px-10 py-10 backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--text-muted)]">
          <div className="flex items-center gap-2 text-[var(--text-secondary)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--chapter-accent)]" aria-hidden="true" />
            <span>
              © {new Date().getFullYear()} {profile.name} — The Journey Master Portfolio
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span>{profile.location}</span>
            <a
              href={isHome ? "#prologue" : "/"}
              className="text-[var(--chapter-accent)] hover:underline"
            >
              Back to Prologue ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

