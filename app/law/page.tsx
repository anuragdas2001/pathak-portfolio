import type { Metadata } from "next";
import { getMasterPortfolioData } from "@/data/portfolioService";
import { LawView } from "@/components/chapter/views/LawView";

export async function generateMetadata(): Promise<Metadata> {
  const { profile, law } = await getMasterPortfolioData();
  return {
    title: `${law.meta.number} / LLB — Law — ${profile.name}`,
    description: law.meta.subtitle,
  };
}

export default async function LawPage() {
  const { law } = await getMasterPortfolioData();
  return <LawView data={law} />;
}

