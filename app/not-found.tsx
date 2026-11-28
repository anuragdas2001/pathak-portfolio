import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 py-20">
      <div className="journey-card max-w-lg w-full p-8 text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-[var(--border)] bg-[var(--bg)] font-mono text-xs text-[var(--chapter-accent)]">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>404 // CHAPTER_NOT_FOUND</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--text)]">
          Off the Journey Map
        </h1>

        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          This chapter or route doesn&apos;t exist yet. Return to the main timeline to explore all
          nine chapters.
        </p>

        <div className="pt-2">
          <Link
            href="/"
            className="journey-btn-primary inline-flex items-center gap-2 px-5 min-h-[44px] font-mono text-xs uppercase tracking-wider"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Prologue</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

