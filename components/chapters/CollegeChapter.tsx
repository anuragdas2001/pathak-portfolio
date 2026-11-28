"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, Trophy } from "lucide-react";
import type { CollegeChapterData } from "@/data/types";
import { ChapterSceneShell } from "@/components/journey/ChapterSceneShell";
import { useJourney } from "@/components/journey/JourneyContext";

interface CollegeChapterProps {
  data: CollegeChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
  isStandalone?: boolean;
}

function TiltIdCard({ children }: { children: React.ReactNode }) {
  const { reducedMotion, skipAnimations } = useJourney();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const disabled = reducedMotion || skipAnimations;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 8, rotateY: x * 8 });
  };

  return (
    <motion.article
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
      animate={disabled ? { rotateX: 0, rotateY: 0 } : tilt}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      style={{ transformPerspective: 900 }}
      className="editorial-frame rounded-lg p-6 flex flex-col justify-between gap-4"
    >
      {children}
    </motion.article>
  );
}

export function CollegeChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
  isStandalone = false,
}: CollegeChapterProps) {
  return (
    <ChapterSceneShell
      meta={data.meta}
      scene={data.scene}
      lenses={["tech", "business", "media"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
      isStandalone={isStandalone}
    >
      <div className="space-y-12">
        {/* Hairline Stat Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-b border-[var(--border)] py-6">
          {data.counters.map((counter) => (
            <div key={counter.label} className="space-y-1">
              <div className="font-mono text-2xl sm:text-3xl font-bold text-[#14b8a6]">
                {counter.value}
              </div>
              <div className="font-mono text-xs uppercase tracking-wider text-[var(--text)]">
                {counter.label}
              </div>
              <div className="text-xs text-[var(--text-muted)]">{counter.detail}</div>
            </div>
          ))}
        </div>

        {/* 3D Tilt Campus ID-Badge Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.items.map((item, idx) => (
            <TiltIdCard key={item.id}>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border)] font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-[#14b8a6] font-semibold uppercase">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.category ?? "Campus"}</span>
                  </span>
                  <span className="text-[var(--text-muted)]">
                    ID-{String(idx + 1).padStart(2, "0")} · {item.date}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[var(--text)] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[10px] text-[#5eead4]/85">
                {item.tags.map((tag) => (
                  <span key={tag}>#{tag}</span>
                ))}
              </div>
            </TiltIdCard>
          ))}
        </div>

        {/* Verified Competitive Programming Ranks */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#38bdf8]">
            <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Competitive Programming</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)] border border-[var(--border)] rounded-lg bg-[#0c1119]/65">
            {data.competitiveProgramming.map((cp, idx) => (
              <div key={`${cp.platform}-${idx}`} className="p-5 space-y-1.5">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-semibold text-[var(--text)]">{cp.platform}</span>
                  {cp.topPercentage && (
                    <span className="text-[11px] text-[#7dd3fc]">{cp.topPercentage}</span>
                  )}
                </div>
                <div className="font-mono text-sm font-bold text-[#14b8a6]">{cp.rank}</div>
                <div className="text-xs text-[var(--text-secondary)]">{cp.badge}</div>
                <p className="text-[11px] text-[var(--text-muted)]">{cp.details}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ChapterSceneShell>
  );
}

