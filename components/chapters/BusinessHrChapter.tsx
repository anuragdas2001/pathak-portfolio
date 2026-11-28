"use client";

import React, { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BriefcaseBusiness, Users } from "lucide-react";
import type { BusinessHrChapterData } from "@/data/types";
import { ChapterSceneShell } from "@/components/journey/ChapterSceneShell";
import { useJourney } from "@/components/journey/JourneyContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface BusinessHrChapterProps {
  data: BusinessHrChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
  isStandalone?: boolean;
}

export function BusinessHrChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
  isStandalone = false,
}: BusinessHrChapterProps) {
  const { reducedMotion, skipAnimations } = useJourney();
  const [pillarFilter, setPillarFilter] = useState<
    "All" | "Business Development" | "Human Resources"
  >("All");
  const diagramRef = useRef<HTMLDivElement>(null);

  const allowMotion = !reducedMotion && !skipAnimations;

  const visibleCases = useMemo(() => {
    if (pillarFilter === "All") return data.caseStudies;
    return data.caseStudies.filter((c) => c.pillar === pillarFilter);
  }, [data.caseStudies, pillarFilter]);

  useGSAP(
    () => {
      if (!allowMotion || !diagramRef.current) return;

      const lines = diagramRef.current.querySelectorAll(".funnel-connector");
      if (lines.length === 0) return;

      gsap.fromTo(
        lines,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: diagramRef.current,
            start: "top 84%",
            once: true,
          },
        }
      );
    },
    { scope: diagramRef, dependencies: [allowMotion] }
  );

  return (
    <ChapterSceneShell
      meta={data.meta}
      scene={data.scene}
      lenses={["business"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
      isStandalone={isStandalone}
    >
      <div className="space-y-12">
        {/* Self-Drawing BDM & HR Funnel Diagrams */}
        <div ref={diagramRef} className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {data.pillars.map((pillar) => {
            const isBd = pillar.title === "Business Development";
            const accent = isBd ? "#eab308" : "#93c5fd";
            return (
              <div key={pillar.title} className="space-y-5">
                <div className="flex items-center gap-2.5 border-b border-[var(--border)] pb-3">
                  {isBd ? (
                    <BriefcaseBusiness className="h-4 w-4 text-[#eab308]" aria-hidden="true" />
                  ) : (
                    <Users className="h-4 w-4 text-[#93c5fd]" aria-hidden="true" />
                  )}
                  <h3 className="font-serif text-2xl font-semibold text-[var(--text)]">
                    {pillar.title}
                  </h3>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {pillar.summary}
                </p>

                <ol className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                  {pillar.funnelStages.map((step, idx) => (
                    <li key={step.stage} className="py-3.5 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold" style={{ color: accent }}>
                          {step.stage}
                        </span>
                        <span
                          aria-hidden="true"
                          className="funnel-connector h-[2px] origin-left rounded-full"
                          style={{
                            width: `${96 - idx * 14}px`,
                            backgroundColor: accent,
                            opacity: 0.65,
                          }}
                        />
                      </div>
                      <p className="text-xs text-[var(--text-secondary)]">{step.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>

        {/* Case Studies */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#eab308]">
              Case Studies · Context → Role → Actions → Outcome
            </h3>
            <div
              role="group"
              aria-label="Filter case studies by pillar"
              className="flex flex-wrap gap-3"
            >
              {(["All", "Business Development", "Human Resources"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={pillarFilter === tab}
                  onClick={() => setPillarFilter(tab)}
                  className={`font-mono text-xs cursor-pointer min-h-[36px] px-2 transition-colors ${
                    pillarFilter === tab
                      ? "text-[#fde047] font-semibold underline underline-offset-4"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleCases.map((cs) => (
              <article
                key={cs.id}
                className="editorial-frame rounded-lg p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[#93c5fd] uppercase">{cs.pillar}</span>
                    <span className="text-[var(--text-muted)]">{cs.date}</span>
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-[var(--text)]">
                    {cs.title}
                  </h4>

                  <dl className="space-y-2 text-xs">
                    <div>
                      <dt className="font-mono uppercase text-[var(--text-muted)]">Context</dt>
                      <dd className="text-[var(--text-secondary)]">{cs.context}</dd>
                    </div>
                    <div>
                      <dt className="font-mono uppercase text-[var(--text-muted)]">My Role</dt>
                      <dd className="text-[var(--text)]">{cs.myRole}</dd>
                    </div>
                    <div>
                      <dt className="font-mono uppercase text-[var(--text-muted)]">Actions</dt>
                      <dd>
                        <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-0.5">
                          {cs.actions.map((a) => (
                            <li key={a}>{a}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono uppercase text-[#eab308]">Outcome</dt>
                      <dd className="text-[var(--text)] font-medium">{cs.outcome}</dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[10px] text-[var(--text-muted)]">
                  {cs.tags.map((t) => (
                    <span key={t}>#{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Capability Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[var(--border)]">
          {data.skillsMatrix.map((row) => (
            <div key={row.domain} className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-wider text-[#93c5fd]">
                {row.domain}
              </div>
              <ul className="space-y-1 text-sm text-[var(--text-secondary)] list-disc list-inside">
                {row.capabilities.map((cap) => (
                  <li key={cap}>{cap}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </ChapterSceneShell>
  );
}

