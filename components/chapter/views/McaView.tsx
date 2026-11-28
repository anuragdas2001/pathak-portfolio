"use client";

import React from "react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import type { McaChapterData } from "@/data/types";
import { ChapterTemplate } from "@/components/chapter/ChapterTemplate";

export function McaView({ data }: { data: McaChapterData }) {
  return (
    <ChapterTemplate meta={data.meta} scene={data.scene}>
      <div className="space-y-16">
        {/* Ethics Statement */}
        <div data-reveal className="calm-card p-6 flex items-start gap-4">
          <ShieldCheck
            className="h-5 w-5 text-[var(--accent)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              Ethical Practice Scope
            </div>
            <p className="text-sm text-[var(--muted)] leading-relaxed max-w-[70ch]">
              {data.ethicsStatement}
            </p>
          </div>
        </div>

        {/* Focus Areas */}
        <div data-reveal className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.focusAreas.map((area) => (
            <div key={area.code} className="calm-card p-6 space-y-3">
              <div className="font-mono text-xs text-[var(--accent)]">[{area.code}]</div>
              <h3 className="font-serif text-xl text-[var(--text)]">{area.title}</h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{area.summary}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {area.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-[4px] border border-[var(--line)] font-mono text-[11px] text-[var(--muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Projects, OSINT, Cryptography & CTF Items */}
        <div data-reveal className="space-y-6">
          <h3 className="font-serif text-2xl text-[var(--text)]">
            Projects, Writeups & Labs
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.items.map((item) => (
              <div key={item.id} className="calm-card p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[var(--accent)]">[{item.kind}]</span>
                  <span className="text-[var(--muted)]">{item.date}</span>
                </div>

                <h4 className="font-serif text-2xl text-[var(--text)]">{item.title}</h4>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{item.description}</p>

                {item.cipherPreview && (
                  <div className="p-3 rounded-[4px] border border-[var(--line)] bg-[var(--bg)] font-mono text-xs text-[var(--accent)]">
                    {item.cipherPreview}
                  </div>
                )}

                {item.methodology.length > 0 && (
                  <div className="space-y-2 border-t border-[var(--line)] pt-4">
                    <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                      Methodology
                    </div>
                    <ul className="space-y-1.5">
                      {item.methodology.map((step) => (
                        <li
                          key={step}
                          className="text-xs sm:text-sm text-[var(--text)]/90 flex items-start gap-2"
                        >
                          <span className="font-mono text-[var(--accent)]">—</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-[4px] border border-[var(--line)] font-mono text-[11px] text-[var(--muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {item.links && item.links.length > 0 && (
                  <div className="flex flex-wrap gap-4 pt-1">
                    {item.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent)] hover:underline min-h-[36px]"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Production Engineering Experience */}
        <div data-reveal className="space-y-6">
          <h3 className="font-serif text-2xl text-[var(--text)]">Engineering Experience</h3>
          <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
            {data.engineeringExperience.map((exp) => (
              <div
                key={`${exp.organization}-${exp.period}`}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
              >
                <div className="md:col-span-4 space-y-1">
                  <div className="font-mono text-xs text-[var(--accent)]">{exp.period}</div>
                  <div className="font-serif text-xl text-[var(--text)]">{exp.organization}</div>
                  {exp.url && (
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[var(--muted)] hover:text-[var(--accent)] min-h-[36px]"
                    >
                      <span>{exp.url.replace(/^https?:\/\//, "")}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="md:col-span-8 space-y-3">
                  <h4 className="font-serif text-2xl text-[var(--text)]">{exp.role}</h4>
                  <p className="text-sm sm:text-base text-[var(--muted)] max-w-[65ch] leading-relaxed">
                    {exp.summary}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {exp.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-sm text-[var(--text)]/90 flex items-start gap-2.5"
                      >
                        <span className="font-mono text-xs text-[var(--accent)] mt-1">—</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Note */}
        <div data-reveal className="calm-card p-6 font-mono text-xs text-[var(--muted)]">
          {data.certificatesApiNote}
        </div>
      </div>
    </ChapterTemplate>
  );
}

