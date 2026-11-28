import { notFound, permanentRedirect } from "next/navigation";
import type { ChapterSlug } from "@/data/types";
import { CHAPTER_SLUGS } from "@/lib/chapters";

interface LegacyChapterPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CHAPTER_SLUGS.map((slug) => ({ slug }));
}

export default async function LegacyChapterRedirectPage({ params }: LegacyChapterPageProps) {
  const { slug } = await params;
  if (!CHAPTER_SLUGS.includes(slug as ChapterSlug)) {
    notFound();
  }
  permanentRedirect(`/${slug}`);
}
