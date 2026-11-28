"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import type { ProfileData } from "@/data/types";
import { CHAPTER_REGISTRY } from "@/lib/chapters";
import { useMotionPreference } from "@/components/shell/MotionPreferenceContext";

gsap.registerPlugin(ScrollTrigger);

interface SiteShellProps {
  profile: ProfileData;
  children: React.ReactNode;
}

export function SiteShell({ profile, children }: SiteShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { reducedMotion, currentChapter, prevChapter, turnDirection, navigateWithFlip } =
    useMotionPreference();

  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const indexOpen = openForPath === pathname;
  const setIndexOpen = (open: boolean) => setOpenForPath(open ? pathname : null);

  const [backTurn, setBackTurn] = useState<{ path: string; progress: number }>({
    path: pathname,
    progress: 0,
  });
  const backTurnProgress = backTurn.path === pathname ? backTurn.progress : 0;

  const indexButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  // Thin scroll-progress line on chapter pages using GSAP ScrollTrigger
  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar) return;

    if (!currentChapter.isChapterPage) {
      gsap.set(bar, { scaleX: 0 });
      return;
    }

    if (reducedMotion) {
      const updateStatic = () => {
        const total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        bar.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / total))})`;
      };
      updateStatic();
      window.addEventListener("scroll", updateStatic, { passive: true });
      return () => window.removeEventListener("scroll", updateStatic);
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    });

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 240);
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [pathname, currentChapter.isChapterPage, reducedMotion]);

  // Scroll-up at top of page flips back to the previous chapter like turning a book page
  useEffect(() => {
    if (!prevChapter || indexOpen) return;

    router.prefetch(prevChapter.path);

    let armed = false;
    let turned = false;
    let accumUp = 0;
    let decayTimer: number | null = null;
    let touchStartY: number | null = null;

    const armTimer = window.setTimeout(() => {
      armed = true;
    }, 700);

    const scheduleReset = () => {
      if (decayTimer) window.clearTimeout(decayTimer);
      decayTimer = window.setTimeout(() => {
        accumUp = 0;
        setBackTurn({ path: pathname, progress: 0 });
      }, 650);
    };

    const triggerPrev = () => {
      if (!armed || turned) return;
      turned = true;
      setBackTurn({ path: pathname, progress: 1 });
      navigateWithFlip(prevChapter.path, -1, "bottom");
    };

    const isAtTop = () => window.scrollY <= 2;

    const onWheel = (e: WheelEvent) => {
      if (!armed || turned) return;
      if (e.deltaY < 0 && isAtTop()) {
        accumUp = Math.min(200, accumUp + Math.abs(e.deltaY));
        setBackTurn({ path: pathname, progress: Math.min(1, accumUp / 200) });
        scheduleReset();
        if (accumUp >= 200) {
          triggerPrev();
        }
      } else if (e.deltaY > 0 && accumUp > 0) {
        accumUp = 0;
        setBackTurn({ path: pathname, progress: 0 });
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!armed || turned || touchStartY === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartY;
      const pullDown = currentY - touchStartY; // positive when swiping down (scrolling up)
      if (pullDown > 24 && isAtTop()) {
        setBackTurn({ path: pathname, progress: Math.min(1, pullDown / 110) });
        if (pullDown >= 100) {
          triggerPrev();
        }
      }
    };

    const onTouchEnd = () => {
      touchStartY = null;
      if (!turned) {
        accumUp = 0;
        setBackTurn({ path: pathname, progress: 0 });
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!armed || turned) return;
      if ((e.key === "PageUp" || e.key === "ArrowUp") && isAtTop()) {
        accumUp = Math.min(200, accumUp + 110);
        setBackTurn({ path: pathname, progress: Math.min(1, accumUp / 200) });
        scheduleReset();
        if (accumUp >= 200) {
          triggerPrev();
        }
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(armTimer);
      if (decayTimer) window.clearTimeout(decayTimer);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [pathname, prevChapter, indexOpen, router, navigateWithFlip]);

  // Focus trap, Escape close, body scroll lock, and return focus to Index button
  useEffect(() => {
    if (!indexOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        indexButtonRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpenForPath(null);
        return;
      }

      if (e.key === "Tab" && overlayRef.current) {
        const focusables = overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [indexOpen]);

  const currentIdx = CHAPTER_REGISTRY.findIndex((c) => c.slug === currentChapter.slug);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text)]">
      {/* Thin scroll-progress line at top of chapter pages */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[70] h-[2px] pointer-events-none"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left scale-x-0 transition-colors duration-300"
          style={{ backgroundColor: "var(--accent)" }}
        />
      </div>

      {/* Scroll-up backward page-turn indicator */}
      {prevChapter && backTurnProgress > 0.04 && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-16 left-0 right-0 z-[60] border-b border-[var(--line)] bg-[var(--surface)]/95 backdrop-blur-sm"
        >
          <div className="max-w-6xl mx-auto px-6 sm:px-10 py-2.5 flex items-center justify-between font-mono text-xs">
            <span className="inline-flex items-center gap-2 text-[var(--muted)]">
              <ArrowLeft className="h-3.5 w-3.5" style={{ color: prevChapter.accent }} aria-hidden="true" />
              <span>
                Scroll up to flip back to {prevChapter.number} {prevChapter.shortLabel}
              </span>
            </span>
            <span style={{ color: prevChapter.accent }}>{Math.round(backTurnProgress * 100)}%</span>
          </div>
          <div className="h-[2px] w-full bg-[var(--line)]">
            <div
              className="h-full transition-transform duration-75 origin-left"
              style={{
                backgroundColor: prevChapter.accent,
                transform: `scaleX(${backTurnProgress})`,
              }}
            />
          </div>
        </div>
      )}

      {/* Slim top bar */}
      <header
        aria-label="Site navigation"
        className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)]/88 backdrop-blur-md"
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              onClick={(e) => {
                if (pathname !== "/") {
                  e.preventDefault();
                  navigateWithFlip("/", -1, "top");
                }
              }}
              className="inline-flex items-center gap-2.5 min-h-[44px] font-serif text-lg tracking-tight text-[var(--text)] hover:text-[var(--accent)] transition-colors"
            >
              <span>{profile.name}</span>
            </Link>

            {currentChapter.slug !== "prologue" && (
              <span className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                <span>/</span>
                <span style={{ color: currentChapter.accent }}>
                  {currentChapter.number} {currentChapter.shortLabel}
                </span>
              </span>
            )}
          </div>

          <button
            ref={indexButtonRef}
            type="button"
            aria-expanded={indexOpen}
            aria-controls="journey-index-overlay"
            onClick={() => setIndexOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] min-w-[44px] rounded-[4px] border border-[var(--line)] font-mono text-xs uppercase tracking-[0.18em] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <span>Index</span>
          </button>
        </div>
      </header>

      {/* Full-screen Index Overlay */}
      <AnimatePresence>
        {indexOpen && (
          <motion.div
            id="journey-index-overlay"
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Chapter index"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.22 }}
            className="fixed inset-0 z-[100] bg-[var(--bg)]/98 backdrop-blur-md overflow-y-auto"
          >
            <div className="max-w-5xl mx-auto px-6 sm:px-10 py-6 min-h-screen flex flex-col justify-between gap-12">
              <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
                  The Journey · Index
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setIndexOpen(false)}
                  aria-label="Close chapter index"
                  className="inline-flex items-center gap-2 px-4 min-h-[44px] min-w-[44px] rounded-[4px] border border-[var(--line)] font-mono text-xs uppercase tracking-[0.18em] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  <span>Close</span>
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="All chapters" className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
                {CHAPTER_REGISTRY.map((entry, entryIdx) => {
                  const isCurrent = pathname === entry.path;
                  return (
                    <Link
                      key={entry.slug}
                      href={entry.path}
                      onClick={(e) => {
                        e.preventDefault();
                        setIndexOpen(false);
                        if (!isCurrent) {
                          navigateWithFlip(entry.path, entryIdx >= currentIdx ? 1 : -1, "top");
                        }
                      }}
                      aria-current={isCurrent ? "page" : undefined}
                      className="group py-4 sm:py-5 px-2 grid grid-cols-12 gap-4 items-center transition-colors hover:bg-[var(--surface)]/60"
                    >
                      <span
                        className="col-span-2 sm:col-span-1 font-mono text-xs sm:text-sm transition-colors"
                        style={{ color: isCurrent ? entry.accent : "var(--muted)" }}
                      >
                        {entry.number}
                      </span>

                      <span
                        className="col-span-10 sm:col-span-5 font-serif text-2xl sm:text-3xl font-normal text-[var(--text)] group-hover:text-[var(--row-accent)] transition-colors"
                        style={{ "--row-accent": entry.accent } as React.CSSProperties}
                      >
                        {entry.title}
                      </span>

                      <span className="hidden sm:block sm:col-span-5 text-sm text-[var(--muted)] truncate">
                        {entry.subtitle}
                      </span>

                      <span className="hidden sm:flex sm:col-span-1 justify-end items-center">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full transition-transform group-hover:scale-125"
                          style={{ backgroundColor: entry.accent }}
                        />
                      </span>
                    </Link>
                  );
                })}
              </nav>

              <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[var(--muted)] pt-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-[var(--text)] transition-colors min-h-[44px] inline-flex items-center"
                >
                  {profile.email}
                </a>
                <span>Press Esc to close</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content with tactile 3D Book Page Flip + Turning Leaf Overlay */}
      <main id="main-content" className="relative flex-1 w-full [perspective:2000px] overflow-x-clip">
        {/* Turning page leaf fold overlay */}
        {!reducedMotion && (
          <motion.div
            key={`leaf-${pathname}`}
            aria-hidden="true"
            style={{
              transformOrigin: turnDirection >= 0 ? "left center" : "right center",
              backfaceVisibility: "hidden",
            }}
            initial={{
              opacity: 0.92,
              rotateY: turnDirection >= 0 ? 0 : 0,
            }}
            animate={{
              opacity: 0,
              rotateY: turnDirection >= 0 ? -95 : 95,
            }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-0 z-40 pointer-events-none bg-[var(--surface)] border-r border-[var(--line)]"
          >
            <div
              className="absolute inset-y-0 w-16"
              style={{
                left: turnDirection >= 0 ? 0 : "auto",
                right: turnDirection >= 0 ? "auto" : 0,
                background:
                  turnDirection >= 0
                    ? "linear-gradient(to right, rgba(0,0,0,0.45), transparent)"
                    : "linear-gradient(to left, rgba(0,0,0,0.45), transparent)",
              }}
            />
          </motion.div>
        )}

        {/* Entering page */}
        <motion.div
          key={pathname}
          style={{
            transformOrigin: turnDirection >= 0 ? "left center" : "right center",
          }}
          initial={
            reducedMotion
              ? false
              : {
                  opacity: 0,
                  rotateY: turnDirection >= 0 ? 52 : -52,
                  x: turnDirection >= 0 ? 32 : -32,
                }
          }
          animate={{ opacity: 1, rotateY: 0, x: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.62,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div
            style={{
              transformOrigin: "right center",
              transform:
                !reducedMotion && backTurnProgress > 0
                  ? `rotateY(${backTurnProgress * 12}deg)`
                  : undefined,
            }}
          >
            {children}
          </div>
        </motion.div>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[var(--line)] bg-[var(--bg)]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="font-serif text-base text-[var(--text)]">{profile.name}</div>
            <div className="font-mono text-xs text-[var(--muted)]">{profile.location}</div>
          </div>

          <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {profile.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.url.startsWith("http") ? "_blank" : undefined}
                rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-1 min-h-[44px] font-mono text-xs text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
              >
                <span>{social.name}</span>
              </a>
            ))}
            <Link
              href="/contact"
              className="inline-flex items-center min-h-[44px] font-mono text-xs text-[var(--text)] hover:text-[var(--accent)] transition-colors"
            >
              Contact
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
