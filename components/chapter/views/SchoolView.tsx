"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import type { SchoolChapterData } from "@/data/types";
import { ChapterTemplate } from "@/components/chapter/ChapterTemplate";

export function SchoolView({ data }: { data: SchoolChapterData }) {
  return (
    <ChapterTemplate meta={data.meta} scene={data.scene}>
      <div className="space-y-8">
        <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
          {data.items.map((item) => (
            <div
              key={item.id}
              data-reveal
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
            >
              <div className="md:col-span-3 space-y-1">
                <div className="font-mono text-xs text-[var(--accent)]">
                  {item.category ?? "Milestone"}
                </div>
                <div className="font-mono text-xs text-[var(--muted)]">{item.date}</div>
              </div>

              <div className="md:col-span-9 space-y-3">
                <h3 className="font-serif text-2xl font-normal text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[var(--muted)] max-w-[65ch] leading-relaxed">
                  {item.description}
                </p>

                {item.media?.caption && (
                  <div className="calm-card p-4 text-xs font-mono text-[var(--muted)]">
                    {item.media.caption}
                  </div>
                )}

                {item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-[4px] border border-[var(--line)] font-mono text-[11px] text-[var(--muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {item.links && item.links.length > 0 && (
                  <div className="flex flex-wrap gap-4 pt-1">
                    {item.links.map((link) => (
                      <a
                        key={link.url}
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
            </div>
          ))}
        </div>
      </div>
    </ChapterTemplate>
  );
}

