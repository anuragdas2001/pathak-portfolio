"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Copy, Send } from "lucide-react";
import type { ProfileData } from "@/data/types";
import { useMotionPreference } from "@/components/shell/MotionPreferenceContext";

export function ContactView({ profile }: { profile: ProfileData }) {
  const { navigateWithFlip } = useMotionPreference();
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    subject || "Hello Anurag"
  )}&body=${encodeURIComponent(body)}`;

  return (
    <section
      aria-labelledby="contact-heading"
      className="max-w-5xl mx-auto px-6 sm:px-10 py-16 sm:py-24 space-y-16"
    >
      <div className="space-y-6 border-b border-[var(--line)] pb-12">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
          10 / Contact
        </div>
        <h1
          id="contact-heading"
          className="font-serif text-[clamp(3rem,7vw,5.5rem)] font-normal tracking-tight leading-[1] text-[var(--text)]"
        >
          Contact
        </h1>
        <p className="text-base sm:text-xl text-[var(--muted)] max-w-[58ch] leading-relaxed">
          Reach out directly by email or through any of the links below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6 space-y-8">
          <div className="calm-card p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0 space-y-1">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                Email
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-sm text-[var(--text)] hover:underline break-all"
              >
                {profile.email}
              </a>
            </div>
            <button
              type="button"
              onClick={copyEmail}
              className="calm-btn-ghost inline-flex items-center gap-2 px-4 min-h-[44px] font-mono text-xs cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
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

          <div className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
              Links
            </div>
            <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
              {profile.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith("http") ? "_blank" : undefined}
                  rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="py-4 flex items-center justify-between gap-4 min-h-[44px] hover:text-[var(--text)] text-[var(--text)]/90 transition-colors group"
                >
                  <span className="font-serif text-xl">{social.name}</span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-[var(--muted)] group-hover:text-[var(--text)]">
                    <span>{social.handle}</span>
                    {social.url.startsWith("http") && (
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 calm-card p-6 sm:p-8 space-y-5">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            Draft email (opens mail client)
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono text-xs text-[var(--muted)] mb-2"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject"
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded-[4px] border border-[var(--line)] bg-[var(--bg)] text-sm text-[var(--text)] placeholder-[var(--muted)] focus:outline-none focus:border-[var(--text)]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-body"
                className="block font-mono text-xs text-[var(--muted)] mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-body"
                rows={4}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write a brief note..."
                className="w-full px-3.5 py-2.5 rounded-[4px] border border-[var(--line)] bg-[var(--bg)] text-sm text-[var(--text)] placeholder-[var(--muted)] focus:outline-none focus:border-[var(--text)]"
              />
            </div>

            <a
              href={mailtoHref}
              className="calm-btn-primary inline-flex items-center gap-2 px-6 min-h-[44px] font-mono text-xs uppercase tracking-wider"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Email Client</span>
            </a>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-[var(--line)] flex items-center justify-between">
        <Link
          href="/future"
          onClick={(e) => {
            e.preventDefault();
            navigateWithFlip("/future", -1, "top");
          }}
          className="inline-flex items-center gap-2 min-h-[44px] font-mono text-xs text-[var(--muted)] hover:text-[var(--text)] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Previous · 09 Future Goals</span>
        </Link>
        <Link
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateWithFlip("/", -1, "top");
          }}
          className="inline-flex items-center min-h-[44px] font-mono text-xs text-[var(--muted)] hover:text-[var(--text)] transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}

