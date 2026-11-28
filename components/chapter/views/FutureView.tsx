"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { FutureChapterData } from "@/data/types";
import { getChapterMeta } from "@/lib/chapters";
import { ChapterTemplate } from "@/components/chapter/ChapterTemplate";

const HeroAmbientScene = dynamic(
  () => import("@/components/three/HeroAmbientScene").then((m) => m.HeroAmbientScene),
  { ssr: false }
);

export function FutureView({ data }: { data: FutureChapterData }) {
  return (
    <ChapterTemplate
      meta={data.meta}
      scene={data.scene}
      introHeroExtra={
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[100vh] pointer-events-none">
          <HeroAmbientScene accentColor="#e6d3a3" variant="future" />
        </div>
      }
    >
      <div className="space-y-16">
        {/* Three-Horizon Roadmap */}
        <div data-reveal className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
          {data.horizons.map((item) => (
            <div
              key={item.id}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-4 space-y-3">
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                  {item.horizon}
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.connectedChapters.map((slug) => {
                    const ch = getChapterMeta(slug);
                    return (
                      <Link
                        key={slug}
                        href={ch.path}
                        className="px-2.5 py-1 rounded-[4px] border border-[var(--line)] font-mono text-[11px] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)] transition-colors"
                      >
                        {ch.number} {ch.shortLabel}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <h3 className="font-serif text-2xl sm:text-3xl text-[var(--text)] font-normal">
                  {item.goal}
                </h3>
                <ul className="space-y-2">
                  {item.steps.map((step) => (
                    <li
                      key={step}
                      className="text-sm sm:text-base text-[var(--muted)] flex items-start gap-2.5"
                    >
                      <span className="font-mono text-xs text-[var(--accent)] mt-1">—</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Closing Statement */}
        <div data-reveal className="calm-card p-8 sm:p-10 space-y-3">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Closing Note
          </div>
          <p className="font-serif text-xl sm:text-2xl text-[var(--text)] leading-relaxed max-w-[62ch]">
            {data.closingStatement}
          </p>
        </div>
      </div>
    </ChapterTemplate>
  );
}

