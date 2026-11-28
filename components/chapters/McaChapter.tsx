"use client";

import React, { useMemo, useState } from "react";
import { Briefcase, ExternalLink, Lock, ShieldCheck, Terminal } from "lucide-react";
import type { McaChapterData, McaItem } from "@/data/types";
import { ChapterSceneShell } from "@/components/journey/ChapterSceneShell";
import { useJourney } from "@/components/journey/JourneyContext";

interface McaChapterProps {
  data: McaChapterData;
  showSubpageLink?: boolean;
  hideFooterNav?: boolean;
  isStandalone?: boolean;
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
      className="inline-block px-2.5 py-1 rounded border border-[#00e5ff]/35 bg-[#00e5ff]/10 font-mono text-[11px] text-[#00e5ff] cursor-default focus:outline-none"
    >
      {display}
    </span>
  );
}

export function McaChapter({
  data,
  showSubpageLink = true,
  hideFooterNav = false,
  isStandalone = false,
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
        out = "Commands: whoami, osint, crypto, projects, experience, certs, clear";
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
      case "certs":
        out = `${data.certificationsCount} verified certificates archived in /api/certificates.`;
        break;
      default:
        out = `sh: command not found: ${cmd}. Try "help".`;
    }

    setTerminalLog((prev) => [...prev.slice(-4), { cmd: `$ ${cmd}`, out }]);
    setTerminalCmd("");
  };

  return (
    <ChapterSceneShell
      meta={data.meta}
      scene={data.scene}
      isMovementStart
      movementRoman="III"
      lenses={["tech"]}
      showSubpageLink={showSubpageLink}
      hideFooterNav={hideFooterNav}
      isStandalone={isStandalone}
      className="mood-cyber-bg"
      decorativeLayer={
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 mood-cyber-grid opacity-80" />
          <div className="absolute inset-0 mood-cyber-scanlines" />
        </div>
      }
    >
      <div className="space-y-12">
        {/* Ethical Scope Statement */}
        <div className="border-l-2 border-[#00ff9c] pl-4 py-1 flex items-start gap-3 font-mono text-xs text-[#a7f3d0]">
          <ShieldCheck className="h-4 w-4 text-[#00ff9c] shrink-0 mt-0.5" aria-hidden="true" />
          <p>{data.ethicsStatement}</p>
        </div>

        {/* Interactive Read-Only Terminal + Focus Domains */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 rounded-lg border border-[#1c2733] bg-[#0b1018]/92 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#1c2733] bg-[#080c12] flex items-center justify-between font-mono text-xs">
              <span className="inline-flex items-center gap-2 text-[#00ff9c]">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>lab@mca-sec:~/workspace</span>
              </span>
              <span className="text-[#00e5ff] text-[10px]">READ_ONLY</span>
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
                  className="w-full bg-transparent text-[#eef2f7] placeholder-[#7a8699] focus:outline-none"
                />
              </form>
            </div>

            <div className="px-4 py-2 border-t border-[#1c2733] bg-[#080c12] flex flex-wrap gap-1.5">
              {["help", "osint", "crypto", "projects", "experience", "certs", "clear"].map(
                (cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => runCmd(cmd)}
                    className="px-2.5 py-1 min-h-[36px] rounded border border-[#1c2733] font-mono text-[11px] text-[#9ca7ba] hover:text-[#00ff9c] hover:border-[#00ff9c]/50 cursor-pointer"
                  >
                    {cmd}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="lg:col-span-6 divide-y divide-[#1c2733] border-t border-b border-[#1c2733]">
            {data.focusAreas.map((area) => (
              <div key={area.code} className="py-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[#00ff9c] font-semibold">{area.code}</span>
                  <span className="text-[#00e5ff] text-[11px]">{area.tags.join(" · ")}</span>
                </div>
                <h3 className="font-mono text-sm font-semibold text-[#eef2f7] cyber-glitch-hover">
                  {area.title}
                </h3>
                <p className="text-xs text-[#a8b3c4] leading-relaxed">{area.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Security & Engineering Artifact Filter */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1c2733] pb-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00ff9c]">
              Security Labs &amp; Engineering Builds
            </h3>

            <div role="group" aria-label="Filter MCA artifacts" className="flex flex-wrap gap-2">
              {(["ALL", "TOOL", "RESEARCH", "WRITEUP", "CTF"] as const).map((kind) => {
                const active = filter === kind;
                return (
                  <button
                    key={kind}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(kind)}
                    className={`px-3 min-h-[36px] rounded-full font-mono text-[11px] cursor-pointer transition-colors ${
                      active
                        ? "bg-[#00ff9c]/15 text-[#00ff9c] border border-[#00ff9c]/50 font-semibold"
                        : "text-[#8894a8] hover:text-[#eef2f7] border border-transparent"
                    }`}
                  >
                    [{kind}]
                  </button>
                );
              })}
            </div>
          </div>

          {visibleItems.length === 0 ? (
            <p className="font-mono text-xs text-[#8894a8] py-4">
              No items tagged [{filter}] yet — add verified entries in content/mca.json.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleItems.map((item) => (
                <article
                  key={item.id}
                  className="editorial-frame rounded-lg p-6 flex flex-col justify-between gap-4 bg-[#0b1018]/80"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="text-[#00ff9c] font-semibold">[{item.kind}]</span>
                      <span className="text-[#8894a8]">{item.date}</span>
                    </div>

                    <h4 className="font-mono text-lg font-semibold text-[#eef2f7] cyber-glitch-hover">
                      {item.title}
                    </h4>

                    {item.isCrypto && item.cipherPreview && (
                      <div className="flex items-center gap-2 pt-0.5">
                        <Lock className="h-3.5 w-3.5 text-[#00e5ff]" aria-hidden="true" />
                        <CryptoDecryptLabel text={item.cipherPreview} />
                      </div>
                    )}

                    <p className="text-sm text-[#a8b3c4] leading-relaxed">{item.description}</p>

                    <div className="pt-1">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#00e5ff] mb-1.5">
                        Methodology
                      </div>
                      <ul className="space-y-1 text-xs text-[#a8b3c4] list-disc list-inside">
                        {item.methodology.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#1c2733] font-mono text-[11px]">
                    <span className="text-[#7fd9bd]">{item.tags.slice(0, 4).join(" · ")}</span>
                    {item.links?.map((lnk) => (
                      <a
                        key={lnk.label}
                        href={lnk.url}
                        target={lnk.external ? "_blank" : undefined}
                        rel={lnk.external ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-1 text-[#00ff9c] hover:underline"
                      >
                        <span>{lnk.label}</span>
                        {lnk.external && <ExternalLink className="h-3 w-3" aria-hidden="true" />}
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Verified Production Engineering Experience */}
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#00e5ff]">
            <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Production Engineering Timeline</span>
          </div>

          <div className="divide-y divide-[#1c2733] border-t border-b border-[#1c2733]">
            {data.engineeringExperience.map((exp) => (
              <article
                key={exp.organization}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <div className="md:col-span-4 space-y-1">
                  <div className="font-mono text-xs text-[#00ff9c]">{exp.period}</div>
                  <h4 className="text-base font-semibold text-[#eef2f7]">{exp.role}</h4>
                  {exp.url ? (
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#00e5ff] hover:underline"
                    >
                      <span>{exp.organization}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <div className="font-mono text-xs text-[#00e5ff]">{exp.organization}</div>
                  )}
                </div>

                <div className="md:col-span-8 space-y-2.5">
                  <p className="text-sm text-[#a8b3c4] leading-relaxed">{exp.summary}</p>
                  <ul className="space-y-1 text-xs text-[#c9d1d9] list-disc list-inside">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="font-mono text-[11px] text-[#7fd9bd] pt-1">
                    {exp.stack.join(" · ")}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="font-mono text-xs text-[#8894a8]">{data.certificatesApiNote}</p>
        </div>
      </div>
    </ChapterSceneShell>
  );
}

