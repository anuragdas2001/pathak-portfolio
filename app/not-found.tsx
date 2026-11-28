import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-24">
      <div className="editorial-frame max-w-md w-full rounded-xl p-8 text-center space-y-5">
        <div className="h-12 w-12 rounded-full border border-[var(--border)] bg-[var(--bg)] flex items-center justify-center mx-auto text-[var(--chapter-accent)]">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--chapter-accent)]">
            404 · Uncharted Chapter
          </div>
          <h1 className="font-serif text-3xl font-semibold text-[var(--text)]">
            Chapter Not Found
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            This page isn&apos;t part of the nine-chapter journey. Head back to the Prologue to
            explore every movement.
          </p>
        </div>

        <Link
          href="/"
          className="editorial-btn-primary inline-flex items-center gap-2 px-5 min-h-[44px] font-mono text-xs uppercase tracking-wider"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Return to Prologue</span>
        </Link>
      </div>
    </div>
  );
}
