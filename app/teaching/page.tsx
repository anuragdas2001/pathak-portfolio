import type { Metadata } from "next";
import { getMasterPortfolioData } from "@/data/portfolioService";
import { TeachingView } from "@/components/chapter/views/TeachingView";

export async function generateMetadata(): Promise<Metadata> {
  const { profile, teaching } = await getMasterPortfolioData();
  return {
    title: `${teaching.meta.number} / Teaching — ${profile.name}`,
    description: teaching.meta.subtitle,
  };
}

export default async function TeachingPage() {
  const { teaching } = await getMasterPortfolioData();
  return <TeachingView data={teaching} />;
}

