"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, Check, Copy, ExternalLink, Mail, Send } from "lucide-react";
import type { ProfileData } from "@/data/types";
import { useJourney } from "@/components/journey/JourneyContext";

interface ContactSectionProps {
  profile: ProfileData;
}

export function ContactSection({ profile }: ContactSectionProps) {
  const { setActiveChapter, reducedMotion, skipAnimations } = useJourney();
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActiveChapter("contact");
        }
      },
      { rootMargin: "-30% 0px -35% 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [setActiveChapter]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    subject || "Hello Anurag — Reaching out via your portfolio"
  )}&body=${encodeURIComponent(body)}`;

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="chapter-section relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-12 border-t border-[var(--border)]"
    >
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#38bdf8]">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>10 / CONTACT</span>
          </div>

          <h2
            id="contact-heading"
            className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text)] leading-[1.04]"
          >
            Always{" "}
            <span className="font-serif italic font-semibold text-[#38bdf8]">
              Reachable_
            </span>
          </h2>

          <p className="text-base text-[var(--text-secondary)] max-w-[50ch] leading-relaxed">
            Whether you are hiring for engineering or security, commissioning a media story,
            inviting a speaker or mentor, or exploring legal-tech collaboration — let&apos;s connect.
          </p>

          <div className="border-t border-b border-[var(--border)] py-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
                Direct Email
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-sm font-semibold text-[var(--text)] hover:text-[#38bdf8] break-all"
              >
                {profile.email}
              </a>
            </div>
            <button
              type="button"
              onClick={copyEmail}
              className="editorial-btn-ghost inline-flex items-center gap-1.5 px-4 min-h-[44px] font-mono text-xs cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#00ff9c]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            {profile.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.url.startsWith("http") ? "_blank" : undefined}
                rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                className="editorial-btn-ghost inline-flex items-center gap-2 px-4 min-h-[44px] font-mono text-xs"
              >
                <span>{social.name}</span>
                <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 editorial-frame rounded-xl p-7 space-y-5">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#38bdf8]">
            Compose via Mail App (mailto:)
          </h3>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono text-xs text-[var(--text-secondary)] mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g., Engineering role / Media project / Speaking invite"
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded border border-[var(--border)] bg-[var(--bg)]/75 text-sm text-[var(--text)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#38bdf8]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-body"
                className="block font-mono text-xs text-[var(--text-secondary)] mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-body"
                rows={4}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write a brief note..."
                className="w-full px-3.5 py-2.5 rounded border border-[var(--border)] bg-[var(--bg)]/75 text-sm text-[var(--text)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#38bdf8]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <a
                href={mailtoHref}
                className="editorial-btn-primary inline-flex items-center gap-2 px-6 min-h-[44px] font-mono text-xs uppercase tracking-wider"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Email Client</span>
              </a>

              <button
                type="button"
                onClick={() =>
                  window.scrollTo({
                    top: 0,
                    behavior: reducedMotion || skipAnimations ? "auto" : "smooth",
                  })
                }
                className="editorial-btn-ghost inline-flex items-center gap-1.5 px-4 min-h-[44px] font-mono text-xs cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

