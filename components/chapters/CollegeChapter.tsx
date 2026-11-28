"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, BadgeCheck, Code2, Trophy } from "lucide-react";
import type { CollegeChapterData } from "@/data/types";
import { ChapterWrapper } from "@/components/journey/ChapterWrapper";
import { useJourney } from "@/components/journey/JourneyContext";

interface CollegeChapterProps {
  data: CollegeChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
}

function TiltBadgeCard({
  children,
  accent,
}: {
  children: React.ReactNode;
  accent: string;
}) {
  const { reducedMotion, skipAnimations } = useJourney();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || skipAnimations) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 8, rotateY: x * 8 });
  };

  return (
    <motion.article
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
      animate={reducedMotion || skipAnimations ? { rotateX: 0, rotateY: 0 } : tilt}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      style={
        {
          transformPerspective: 900,
          "--card-accent": accent,
        } as React.CSSProperties
      }
      className="journey-card p-6 flex flex-col justify-between gap-4"
    >
      {children}
    </motion.article>
  );
}

export function CollegeChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
}: CollegeChapterProps) {
  return (
    <ChapterWrapper
      meta={data.meta}
      lenses={["tech", "business", "media"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
    >
      <div className="space-y-10">
        {/* Counter Row (Honest TODO markers where real counts are missing) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {data.counters.map((counter) => (
            <div
              key={counter.label}
              className="journey-card p-5 space-y-1"
              style={{ "--card-accent": data.meta.accent2 } as React.CSSProperties}
            >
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

        {/* 3D Tilt ID-Card / Badge Style Achievement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.items.map((item, idx) => (
            <TiltBadgeCard key={item.id} accent={data.meta.accent}>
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

                <h3 className="text-lg font-bold text-[var(--text)] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-sm border border-[#14b8a6]/30 bg-[#14b8a6]/10 font-mono text-[10px] text-[#5eead4]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </TiltBadgeCard>
          ))}
        </div>

        {/* Verified Competitive Programming Achievements Carried Over */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#38bdf8]">
            <Trophy className="h-4 w-4" aria-hidden="true" />
            <span>Verified Competitive Programming Milestones</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.competitiveProgramming.map((cp, idx) => (
              <div
                key={`${cp.platform}-${idx}`}
                className="journey-card p-4 space-y-2"
                style={{ "--card-accent": "#38bdf8" } as React.CSSProperties}
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[var(--text)]">
                    <Code2 className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
                    <span>{cp.platform}</span>
                  </span>
                  {cp.topPercentage && (
                    <span className="px-2 py-0.5 rounded-sm bg-[#38bdf8]/15 text-[#7dd3fc] text-[10px] font-semibold">
                      {cp.topPercentage}
                    </span>
                  )}
                </div>
                <div className="font-mono text-sm font-bold text-[#14b8a6]">{cp.rank}</div>
                <div className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                  <Award className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
                  <span>{cp.badge}</span>
                </div>
                <p className="text-xs text-[var(--text-muted)]">{cp.details}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ChapterWrapper>
  );
}

