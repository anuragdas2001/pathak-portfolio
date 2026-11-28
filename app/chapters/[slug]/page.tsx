import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ChapterSlug } from "@/data/types";
import { getChapterBySlug, getMasterPortfolioData } from "@/data/portfolioService";
import { SUBPAGE_SLUGS } from "@/lib/chapters";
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

  return (
    <div className="w-full">
      {resolved.key === "school" && (
        <SchoolChapter data={resolved.chapter} showSubpageLink={false} isStandalone />
      )}
      {resolved.key === "college" && (
        <CollegeChapter data={resolved.chapter} showSubpageLink={false} isStandalone />
      )}
      {resolved.key === "media" && (
        <MediaChapter data={resolved.chapter} showSubpageLink={false} isStandalone />
      )}
      {resolved.key === "communication" && (
        <CommunicationChapter data={resolved.chapter} showSubpageLink={false} isStandalone />
      )}
      {resolved.key === "teaching" && (
        <TeachingChapter data={resolved.chapter} showSubpageLink={false} isStandalone />
      )}
      {resolved.key === "mca" && (
        <McaChapter data={resolved.chapter} showSubpageLink={false} isStandalone />
      )}
      {resolved.key === "business-hr" && (
        <BusinessHrChapter data={resolved.chapter} showSubpageLink={false} isStandalone />
      )}
      {resolved.key === "law" && (
        <LawChapter data={resolved.chapter} showSubpageLink={false} isStandalone />
      )}
      {resolved.key === "future" && (
        <FutureChapter data={resolved.chapter} showSubpageLink={false} isStandalone />
      )}
    </div>
  );
}
