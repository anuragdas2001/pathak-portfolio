"use client";

import React, { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Camera } from "lucide-react";
import type { SchoolChapterData } from "@/data/types";
import { ChapterSceneShell } from "@/components/journey/ChapterSceneShell";
import { useJourney } from "@/components/journey/JourneyContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SchoolChapterProps {
  data: SchoolChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
  isStandalone?: boolean;
}

export function SchoolChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
  isStandalone = false,
}: SchoolChapterProps) {
  const { reducedMotion, skipAnimations } = useJourney();
  const [selectedTab, setSelectedTab] = useState<string>("All");
  const gridRef = useRef<HTMLDivElement>(null);

  const allowMotion = !reducedMotion && !skipAnimations;

  const categories = useMemo(() => {
    const cats = new Set<string>(["All"]);
    data.items.forEach((item) => {
      if (item.category) cats.add(item.category);
    });
    return Array.from(cats);
  }, [data.items]);

  const visibleItems = useMemo(() => {
    if (selectedTab === "All") return data.items;
    return data.items.filter((i) => i.category === selectedTab);
  }, [data.items, selectedTab]);

  useGSAP(
    () => {
      if (!allowMotion || !gridRef.current) return;
      const cards = gridRef.current.querySelectorAll(".polaroid-card");
      if (cards.length === 0) return;

      gsap.fromTo(
        cards,
        { y: 24, rotateX: 8, opacity: 0 },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.09,
          ease: "power2.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    },
    { scope: gridRef, dependencies: [allowMotion, selectedTab] }
  );

  return (
    <ChapterSceneShell
      meta={data.meta}
      scene={data.scene}
      isMovementStart
      movementRoman="I"
      lenses={["tech", "media", "teaching", "legal", "business"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
      isStandalone={isStandalone}
      decorativeLayer={
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none mood-paper-grid opacity-60"
        />
      }
    >
      <div className="space-y-8">
        {/* Notebook Tab Selector */}
        <div
          role="tablist"
          aria-label="Filter school milestones by category"
          className="flex flex-wrap items-center gap-4 border-b border-[var(--border)]"
        >
          {categories.map((cat) => {
            const active = selectedTab === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTab(cat)}
                className={`relative pb-3 min-h-[44px] font-mono text-xs transition-colors cursor-pointer ${
                  active
                    ? "text-[#fbbf24] font-semibold"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {cat}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#f59e0b]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Polaroid Achievement Cards */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <article
              key={item.id}
              className="polaroid-card editorial-frame rounded-lg p-4 pb-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="aspect-[4/3] w-full rounded border border-[#f59e0b]/25 bg-[#120f09]/85 flex flex-col items-center justify-center p-4 text-center gap-2">
                  <Camera className="h-6 w-6 text-[#f59e0b]/70" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-[#fbbf24]/90">
                    {item.media?.caption ?? "TODO: Add verified photo or certificate"}
                  </span>
                </div>

                <div className="space-y-2 px-1">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[#fbbf24] uppercase tracking-wider">
                      {item.category ?? "Milestone"}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      #{String(idx + 1).padStart(2, "0")} · {item.date}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[var(--text)] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-x-2.5 gap-y-1 px-1 font-mono text-[10px] text-[#fbbf24]/85">
                {item.tags.map((tag) => (
                  <span key={tag}>#{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </ChapterSceneShell>
  );
}

