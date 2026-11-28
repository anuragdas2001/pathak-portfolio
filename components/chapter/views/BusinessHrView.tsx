"use client";

import React from "react";
import type { BusinessHrChapterData } from "@/data/types";
import { ChapterTemplate } from "@/components/chapter/ChapterTemplate";

export function BusinessHrView({ data }: { data: BusinessHrChapterData }) {
  return (
    <ChapterTemplate meta={data.meta} scene={data.scene}>
      <div className="space-y-16">
        {/* Two Blocks: Business Development & Human Resources */}
        <div data-reveal className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {data.pillars.map((pillar) => (
            <div key={pillar.title} className="calm-card p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                  Pillar
                </div>
                <h3 className="font-serif text-2xl text-[var(--text)]">{pillar.title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{pillar.summary}</p>
              </div>

              <div className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
                {pillar.funnelStages.map((stage) => (
                  <div key={stage.stage} className="py-3.5 space-y-1">
                    <div className="font-mono text-xs text-[var(--accent)]">{stage.stage}</div>
                    <div className="text-sm text-[var(--text)]/90">{stage.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Case Studies */}
        <div data-reveal className="space-y-6">
          <h3 className="font-serif text-2xl text-[var(--text)]">Case Studies</h3>
          <div className="space-y-6">
            {data.caseStudies.map((cs) => (
              <div key={cs.id} className="calm-card p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[var(--accent)]">{cs.pillar}</span>
                  <span className="text-[var(--muted)]">{cs.date}</span>
                </div>

                <h4 className="font-serif text-2xl text-[var(--text)]">{cs.title}</h4>
                <p className="text-sm text-[var(--muted)] max-w-[68ch] leading-relaxed">
                  {cs.description}
                </p>

                <dl className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[var(--line)] text-sm">
                  <div className="space-y-1">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                      Context
                    </dt>
                    <dd className="text-[var(--text)]/90">{cs.context}</dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                      My Role
                    </dt>
                    <dd className="text-[var(--text)]/90">{cs.myRole}</dd>
                  </div>
                  <div className="space-y-1.5">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                      Actions
                    </dt>
                    <dd>
                      <ul className="space-y-1 text-[var(--muted)]">
                        {cs.actions.map((a) => (
                          <li key={a} className="flex items-start gap-2">
                            <span className="font-mono text-[var(--accent)]">—</span>
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                      Outcome
                    </dt>
                    <dd className="text-[var(--accent)]">{cs.outcome}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Matrix */}
        <div data-reveal className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.skillsMatrix.map((group) => (
            <div key={group.domain} className="calm-card p-6 space-y-3">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                {group.domain}
              </div>
              <ul className="space-y-1.5 text-sm text-[var(--muted)]">
                {group.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2">
                    <span className="font-mono text-[var(--accent)]">—</span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </ChapterTemplate>
  );
}

