"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BriefcaseBusiness, Users } from "lucide-react";
import type { BusinessHrChapterData } from "@/data/types";
import { ChapterWrapper } from "@/components/journey/ChapterWrapper";
import { useJourney } from "@/components/journey/JourneyContext";

gsap.registerPlugin(ScrollTrigger);

interface BusinessHrChapterProps {
  data: BusinessHrChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
}

export function BusinessHrChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
}: BusinessHrChapterProps) {
  const { reducedMotion, skipAnimations } = useJourney();
  const [pillarFilter, setPillarFilter] = useState<
    "All" | "Business Development" | "Human Resources"
  >("All");
  const diagramRef = useRef<HTMLDivElement>(null);

  const visibleCases = useMemo(() => {
    if (pillarFilter === "All") return data.caseStudies;
    return data.caseStudies.filter((c) => c.pillar === pillarFilter);
  }, [data.caseStudies, pillarFilter]);

  // GSAP self-drawing funnel connector lines on scroll
  useEffect(() => {
    if (reducedMotion || skipAnimations || !diagramRef.current) return;

    const ctx = gsap.context(() => {
      const lines = diagramRef.current?.querySelectorAll(".funnel-connector");
      if (lines && lines.length > 0) {
        gsap.fromTo(
          lines,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: diagramRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    }, diagramRef);

    return () => ctx.revert();
  }, [reducedMotion, skipAnimations]);

  return (
    <ChapterWrapper
      meta={data.meta}
      lenses={["business"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
    >
      <div className="space-y-10">
        {/* Dual Funnel Pillars: Business Development & Human Resources */}
        <div ref={diagramRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {data.pillars.map((pillar) => {
            const isBd = pillar.title === "Business Development";
            return (
              <div
                key={pillar.title}
                className="journey-card p-6 sm:p-7 space-y-5"
                style={{ "--card-accent": isBd ? "#eab308" : "#93c5fd" } as React.CSSProperties}
              >
                <div className="flex items-center gap-2.5">
                  {isBd ? (
                    <BriefcaseBusiness className="h-5 w-5 text-[#eab308]" aria-hidden="true" />
                  ) : (
                    <Users className="h-5 w-5 text-[#93c5fd]" aria-hidden="true" />
                  )}
                  <h3 className="text-xl font-bold text-[var(--text)]">{pillar.title}</h3>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {pillar.summary}
                </p>

                {/* Process Funnel Diagram */}
                <ol className="space-y-3">
                  {pillar.funnelStages.map((step, idx) => (
                    <li
                      key={step.stage}
                      className="p-3 rounded-sm border border-[var(--border)] bg-[var(--bg)]/70 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#eab308]">
                          {step.stage}
                        </span>
                        <span
                          aria-hidden="true"
                          className="funnel-connector h-[2px] origin-left rounded-full"
                          style={{
                            width: `${90 - idx * 14}px`,
                            backgroundColor: isBd ? "#eab308" : "#93c5fd",
                            opacity: 0.6,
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

        {/* Case Studies: Context -> My Role -> Actions -> Outcome */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#eab308]">
              Case Studies // Context → Role → Actions → Outcome
            </h3>
            <div
              role="group"
              aria-label="Filter case studies by pillar"
              className="flex flex-wrap gap-2"
            >
              {(["All", "Business Development", "Human Resources"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={pillarFilter === tab}
                  onClick={() => setPillarFilter(tab)}
                  className={`px-3 min-h-[40px] rounded-sm border font-mono text-xs cursor-pointer transition-colors ${
                    pillarFilter === tab
                      ? "border-[#eab308] bg-[#eab308]/15 text-[#fde047] font-bold"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]"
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
                className="journey-card p-6 flex flex-col justify-between gap-4"
                style={{
                  "--card-accent":
                    cs.pillar === "Business Development" ? "#eab308" : "#93c5fd",
                } as React.CSSProperties}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[#93c5fd] uppercase">{cs.pillar}</span>
                    <span className="text-[var(--text-muted)]">{cs.date}</span>
                  </div>
                  <h4 className="text-lg font-bold text-[var(--text)]">{cs.title}</h4>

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

                <div className="flex flex-wrap gap-1.5">
                  {cs.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-sm border border-[var(--border)] bg-[var(--bg)] font-mono text-[10px] text-[var(--text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Skills Matrix */}
        <div
          className="journey-card p-6 space-y-4"
          style={{ "--card-accent": "#eab308" } as React.CSSProperties}
        >
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#93c5fd]">
            BDM &amp; HR Capability Matrix
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.skillsMatrix.map((row) => (
              <div
                key={row.domain}
                className="p-4 rounded-sm border border-[var(--border)] bg-[var(--bg)]/60 space-y-2"
              >
                <div className="font-semibold text-sm text-[var(--text)]">{row.domain}</div>
                <ul className="space-y-1 text-xs text-[var(--text-secondary)] list-disc list-inside">
                  {row.capabilities.map((cap) => (
                    <li key={cap}>{cap}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ChapterWrapper>
  );
}

