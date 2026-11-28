import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ChapterSlug } from "@/data/types";
import { getChapterBySlug, getMasterPortfolioData } from "@/data/portfolioService";
import { SUBPAGE_SLUGS, getAdjacentChapters } from "@/lib/chapters";
import { SchoolChapter } from "@/components/chapters/SchoolChapter";
import { CollegeChapter } from "@/components/chapters/CollegeChapter";
import { MediaChapter } from "@/components/chapters/MediaChapter";
import { CommunicationChapter } from "@/components/chapters/CommunicationChapter";
import { TeachingChapter } from "@/components/chapters/TeachingChapter";
import { McaChapter } from "@/components/chapters/McaChapter";
import { BusinessHrChapter } from "@/components/chapters/BusinessHrChapter";
import { LawChapter } from "@/components/chapters/LawChapter";
import { FutureChapter } from "@/components/chapters/FutureChapter";

interface ChapterPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SUBPAGE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const { slug } = await params;
  const resolved = await getChapterBySlug(slug as ChapterSlug);
  const { profile } = await getMasterPortfolioData();

  if (!resolved) {
    return { title: `Chapter Not Found — ${profile.name}` };
  }

  return {
    title: `${resolved.chapter.meta.number} / ${resolved.chapter.meta.title} — ${profile.name}`,
    description: resolved.chapter.meta.intro,
  };
}

export default async function ChapterSubPage({ params }: ChapterPageProps) {
  const { slug } = await params;
  const resolved = await getChapterBySlug(slug as ChapterSlug);

  if (!resolved) {
    notFound();
  }

  const { prev, next } = getAdjacentChapters(resolved.chapter.meta.slug);

  return (
    <div className="w-full">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/#${resolved.chapter.meta.slug}`}
          className="journey-btn-secondary inline-flex items-center gap-2 px-4 min-h-[44px] font-mono text-xs"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Full Journey</span>
        </Link>

        <div className="flex items-center gap-2">
          {prev && prev.hasSubPage && (
            <Link
              href={`/chapters/${prev.slug}`}
              className="journey-btn-secondary inline-flex items-center gap-1.5 px-3.5 min-h-[44px] font-mono text-xs"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{prev.shortLabel}</span>
            </Link>
          )}
          {next && next.hasSubPage && (
            <Link
              href={`/chapters/${next.slug}`}
              className="journey-btn-primary inline-flex items-center gap-1.5 px-4 min-h-[44px] font-mono text-xs"
            >
              <span>{next.shortLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      {resolved.key === "school" && (
        <SchoolChapter data={resolved.chapter} showSubpageLink={false} hideFooterNav />
      )}
      {resolved.key === "college" && (
        <CollegeChapter data={resolved.chapter} showSubpageLink={false} hideFooterNav />
      )}
      {resolved.key === "media" && (
        <MediaChapter data={resolved.chapter} showSubpageLink={false} hideFooterNav />
      )}
      {resolved.key === "communication" && (
        <CommunicationChapter data={resolved.chapter} showSubpageLink={false} hideFooterNav />
      )}
      {resolved.key === "teaching" && (
        <TeachingChapter data={resolved.chapter} showSubpageLink={false} hideFooterNav />
      )}
      {resolved.key === "mca" && (
        <McaChapter data={resolved.chapter} showSubpageLink={false} hideFooterNav />
      )}
      {resolved.key === "business-hr" && (
        <BusinessHrChapter data={resolved.chapter} showSubpageLink={false} hideFooterNav />
      )}
      {resolved.key === "law" && (
        <LawChapter data={resolved.chapter} showSubpageLink={false} hideFooterNav />
      )}
      {resolved.key === "future" && (
        <FutureChapter data={resolved.chapter} showSubpageLink={false} hideFooterNav />
      )}
    </div>
  );
}

