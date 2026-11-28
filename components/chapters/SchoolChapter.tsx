"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookMarked, Camera } from "lucide-react";
import type { SchoolChapterData } from "@/data/types";
import { ChapterWrapper } from "@/components/journey/ChapterWrapper";
import { useJourney } from "@/components/journey/JourneyContext";

gsap.registerPlugin(ScrollTrigger);

interface SchoolChapterProps {
  data: SchoolChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
}

export function SchoolChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
}: SchoolChapterProps) {
  const { reducedMotion, skipAnimations } = useJourney();
  const [selectedTab, setSelectedTab] = useState<string>("All");
  const gridRef = useRef<HTMLDivElement>(null);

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

  // GSAP paper-unfold reveal on scroll
  useEffect(() => {
    if (reducedMotion || skipAnimations || !gridRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll(".polaroid-card");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 24, rotateX: 8, opacity: 0 },
          {
            y: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    }, gridRef);

    return () => ctx.revert();
  }, [reducedMotion, skipAnimations, selectedTab]);

  return (
    <ChapterWrapper
      meta={data.meta}
      lenses={["tech", "media", "teaching", "legal", "business"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
      decorativeLayer={
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none mood-paper-grid opacity-70"
        />
      }
    >
      {/* Notebook-Tab Filter */}
      <div className="space-y-6">
        <div
          role="tablist"
          aria-label="Filter school milestones by category"
          className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-3"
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
                className={`inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded-t-md border border-b-0 font-mono text-xs transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1a160d] border-[#f59e0b]/60 text-[#fbbf24] font-bold"
                    : "bg-[var(--surface)] border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text)]"
                }`}
              >
                <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Polaroid-style Achievement Cards */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <article
              key={item.id}
              className="polaroid-card journey-card p-4 pb-6 flex flex-col justify-between gap-4"
              style={{ "--card-accent": data.meta.accent } as React.CSSProperties}
            >
              {/* Polaroid Frame */}
              <div className="space-y-4">
                <div className="aspect-[4/3] w-full rounded-sm border border-[#f59e0b]/25 bg-[#15120b] flex flex-col items-center justify-center p-4 text-center gap-2">
                  <Camera className="h-7 w-7 text-[#f59e0b]/70" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-[#fbbf24]">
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

                  <h3 className="font-serif text-xl font-bold text-[var(--text)] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 px-1">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-sm border border-[#f59e0b]/30 bg-[#f59e0b]/10 font-mono text-[10px] text-[#fbbf24]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </ChapterWrapper>
  );
}

