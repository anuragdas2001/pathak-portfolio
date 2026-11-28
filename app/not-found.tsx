import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-24">
      <div className="calm-card max-w-md w-full p-8 sm:p-10 space-y-6">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
          404 · Page Not Found
        </div>
        <h1 className="font-serif text-3xl font-normal text-[var(--text)]">
          This chapter does not exist.
        </h1>
        <p className="text-sm text-[var(--muted)] leading-relaxed">
          Return to the home page to browse all chapters of the journey.
        </p>

        <Link
          href="/"
          className="calm-btn-ghost inline-flex items-center gap-2 px-5 min-h-[44px] font-mono text-xs"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
