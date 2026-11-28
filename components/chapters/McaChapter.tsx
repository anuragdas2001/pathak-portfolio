"use client";

import React, { useMemo, useState } from "react";
import { Briefcase, ExternalLink, Lock, ShieldCheck, Terminal } from "lucide-react";
import type { McaChapterData, McaItem } from "@/data/types";
import { ChapterWrapper } from "@/components/journey/ChapterWrapper";
import { useJourney } from "@/components/journey/JourneyContext";

interface McaChapterProps {
  data: McaChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
}

const SCRAMBLE_CHARS = "0123456789ABCDEF!@#$%*";

function CryptoDecryptLabel({ text }: { text: string }) {
  const { reducedMotion, skipAnimations } = useJourney();
  const [display, setDisplay] = useState(text);

  const triggerScramble = () => {
    if (reducedMotion || skipAnimations) return;
    let frame = 0;
    const totalFrames = 14;
    const id = window.setInterval(() => {
      frame += 1;
      const revealedCount = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " " || idx < revealedCount) return ch;
          return SCRAMBLE_CHARS[(idx * 7 + frame * 3) % SCRAMBLE_CHARS.length];
        })
        .join("");
      setDisplay(next);
      if (frame >= totalFrames) {
        window.clearInterval(id);
        setDisplay(text);
      }
    }, 28);
  };

  return (
    <span
      onMouseEnter={triggerScramble}
      onFocus={triggerScramble}
      tabIndex={0}
      title="Hover or focus to decrypt preview"
      className="inline-block px-2.5 py-1 rounded-sm border border-[#00e5ff]/40 bg-[#00e5ff]/10 font-mono text-[11px] text-[#00e5ff] cursor-default focus:outline-none"
    >
      {display}
    </span>
  );
}

export function McaChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
}: McaChapterProps) {
  const [filter, setFilter] = useState<"ALL" | McaItem["kind"]>("ALL");
  const [terminalCmd, setTerminalCmd] = useState("");
  const [terminalLog, setTerminalLog] = useState<Array<{ cmd: string; out: string }>>([
    {
      cmd: "$ whoami",
      out: "anurag-das :: MCA Student · Full Stack & AI Engineer · Ethical Security Researcher",
    },
    {
      cmd: "$ cat ethics.policy",
      out: "Authorized labs, CTFs & defensive tooling only. Zero private PII. Zero exploit payloads.",
    },
  ]);

  const visibleItems = useMemo(() => {
    if (filter === "ALL") return data.items;
    return data.items.filter((i) => i.kind === filter);
  }, [data.items, filter]);

  const runCmd = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setTerminalLog([]);
      setTerminalCmd("");
      return;
    }

    let out = "";
    switch (cmd) {
      case "help":
        out = "Commands: whoami, osint, crypto, projects, experience, clear";
        break;
      case "whoami":
        out = "Anurag Das — MCA + Full-Stack SaaS & AI Engineering + Ethical Security";
        break;
      case "osint":
        out = "Ethical OSINT only: public-source hygiene, metadata audit, authorized CTF workflows.";
        break;
      case "crypto":
        out = "Cryptography focus: AES-GCM, RSA-OAEP, SHA-256, TLS/PKI & JWT boundary verification.";
        break;
      case "projects":
        out = data.items.map((i) => `[${i.kind}] ${i.title}`).join(" | ");
        break;
      case "experience":
        out = data.engineeringExperience
          .map((e) => `${e.role} @ ${e.organization} (${e.period})`)
          .join(" · ");
        break;
      default:
        out = `sh: command not found: ${cmd}. Try "help".`;
    }

    setTerminalLog((prev) => [...prev.slice(-4), { cmd: `$ ${cmd}`, out }]);
    setTerminalCmd("");
  };

  return (
    <ChapterWrapper
      meta={data.meta}
      lenses={["tech"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
      className="mood-cyber-bg"
      decorativeLayer={
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 mood-cyber-grid opacity-90" />
          <div className="absolute inset-0 mood-cyber-scanlines" />
        </div>
      }
    >
      <div className="space-y-10">
        {/* Strict Ethics Banner */}
        <div className="rounded-sm border border-[#00ff9c]/40 bg-[#00ff9c]/8 p-4 flex items-start gap-3 font-mono text-xs text-[#a7f3d0]">
          <ShieldCheck className="h-4 w-4 text-[#00ff9c] shrink-0 mt-0.5" aria-hidden="true" />
          <p>{data.ethicsStatement}</p>
        </div>

        {/* Terminal + Focus Areas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Harmless Terminal */}
          <div className="lg:col-span-6 rounded-md border border-[#1c2733] bg-[#0c121b] overflow-hidden shadow-2xl">
            <div className="px-4 py-2.5 border-b border-[#1c2733] bg-[#090d14] flex items-center justify-between font-mono text-xs">
              <span className="inline-flex items-center gap-2 text-[#00ff9c]">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>lab@mca-sec:~/workspace</span>
              </span>
              <span className="text-[#00e5ff] text-[10px]">READ_ONLY_SHELL</span>
            </div>

            <div className="p-4 space-y-3 font-mono text-xs min-h-[210px]">
              {terminalLog.map((entry, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-[#00ff9c] font-semibold">{entry.cmd}</div>
                  <div className="text-[#c9d1d9] pl-3 border-l border-[#1c2733] leading-relaxed">
                    {entry.out}
                  </div>
                </div>
              ))}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runCmd(terminalCmd);
                }}
                className="flex items-center gap-2 pt-1"
              >
                <label htmlFor="mca-terminal-input" className="sr-only">
                  Run harmless MCA lab command
                </label>
                <span className="text-[#00ff9c] font-bold" aria-hidden="true">
                  $
                </span>
                <input
                  id="mca-terminal-input"
                  type="text"
                  value={terminalCmd}
                  onChange={(e) => setTerminalCmd(e.target.value)}
                  placeholder="type 'help', 'osint', 'crypto', 'projects'..."
                  className="w-full bg-transparent text-[#e2e7f0] placeholder-[#6b7a90] focus:outline-none"
                />
              </form>
            </div>

            <div className="px-4 py-2 border-t border-[#1c2733] bg-[#090d14] flex flex-wrap gap-1.5">
              {["help", "osint", "crypto", "projects", "experience", "clear"].map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCmd(cmd)}
                  className="px-2.5 py-1 min-h-[32px] rounded-sm border border-[#1c2733] bg-[#0f1620] font-mono text-[11px] text-[#95a4b8] hover:text-[#00ff9c] hover:border-[#00ff9c]/60 cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          {/* MCA Focus Areas */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-4">
            {data.focusAreas.map((area) => (
              <div
                key={area.code}
                className="rounded-md border border-[#1c2733] border-t-2 border-t-[#00e5ff] bg-[#0f1620]/90 p-5 space-y-2"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#00ff9c] font-bold">{area.code}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {area.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-sm bg-[#0a0e14] border border-[#1c2733] text-[10px] text-[#00e5ff]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="font-mono text-base font-bold text-[#e2e7f0] cyber-glitch-hover">
                  {area.title}
                </h3>
                <p className="text-sm text-[#a1abbe] leading-relaxed">{area.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Severity-Style Filter + Lab / Project Cards */}
        <div className="space-y-5">
          <div
            role="group"
            aria-label="Filter MCA projects and lab writeups"
            className="flex flex-wrap items-center gap-2"
          >
            {(["ALL", "TOOL", "RESEARCH", "WRITEUP", "CTF"] as const).map((kind) => {
              const active = filter === kind;
              return (
                <button
                  key={kind}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(kind)}
                  className={`px-3.5 min-h-[44px] rounded-sm border font-mono text-xs transition-colors cursor-pointer ${
                    active
                      ? "border-[#00ff9c] bg-[#00ff9c]/15 text-[#00ff9c] font-bold"
                      : "border-[#1c2733] bg-[#0f1620] text-[#95a4b8] hover:text-[#00e5ff]"
                  }`}
                >
                  {kind === "ALL" ? "ALL" : `[${kind}]`}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="rounded-md border border-[#1c2733] border-t-2 border-t-[#00ff9c] bg-[#0f1620]/95 p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="px-2 py-0.5 rounded-sm border border-[#00ff9c]/40 bg-[#00ff9c]/10 text-[#00ff9c] font-bold">
                      [{item.kind}]
                    </span>
                    <span className="text-[#7c879b]">{item.date}</span>
                  </div>

                  <h3 className="font-mono text-lg font-bold text-[#e2e7f0] cyber-glitch-hover">
                    {item.title}
                  </h3>

                  {item.isCrypto && item.cipherPreview && (
                    <div className="flex items-center gap-2">
                      <Lock className="h-3.5 w-3.5 text-[#00e5ff]" aria-hidden="true" />
                      <CryptoDecryptLabel text={item.cipherPreview} />
                    </div>
                  )}

                  <p className="text-sm text-[#a1abbe] leading-relaxed">{item.description}</p>

                  <div className="space-y-1.5 pt-1">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#00e5ff]">
                      Methodology
                    </div>
                    <ul className="space-y-1 text-xs text-[#c9d1d9] list-disc list-inside">
                      {item.methodology.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#1c2733]">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-sm bg-[#0a0e14] border border-[#1c2733] font-mono text-[10px] text-[#95a4b8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {item.links?.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#00ff9c] hover:underline"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Carried-over Production Engineering Timeline */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#00e5ff]">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              <span>Verified Full-Stack &amp; AI Engineering Experience</span>
            </h3>
            <span className="font-mono text-[11px] text-[#7c879b]">
              {data.certificatesApiNote}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {data.engineeringExperience.map((exp) => (
              <article
                key={exp.organization}
                className="rounded-md border border-[#1c2733] bg-[#0f1620]/90 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="font-mono text-[11px] text-[#00ff9c]">{exp.period}</div>
                  <h4 className="font-mono text-base font-bold text-[#e2e7f0]">{exp.role}</h4>
                  <div className="font-mono text-xs text-[#00e5ff]">
                    {exp.url ? (
                      <a
                        href={exp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        <span>{exp.organization}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      exp.organization
                    )}
                  </div>
                  <p className="text-xs text-[#a1abbe] leading-relaxed">{exp.summary}</p>
                  <ul className="space-y-1 text-xs text-[#c9d1d9] list-disc list-inside">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-sm bg-[#0a0e14] border border-[#1c2733] font-mono text-[10px] text-[#95a4b8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </ChapterWrapper>
  );
}

