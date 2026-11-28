import type { Metadata } from "next";
import { getMasterPortfolioData } from "@/data/portfolioService";
import { MediaView } from "@/components/chapter/views/MediaView";

export async function generateMetadata(): Promise<Metadata> {
  const { profile, media } = await getMasterPortfolioData();
  return {
    title: `${media.meta.number} / Media & Creative — ${profile.name}`,
    description: media.meta.subtitle,
  };
}

export default async function MediaPage() {
  const { media } = await getMasterPortfolioData();
  return <MediaView data={media} />;
}

