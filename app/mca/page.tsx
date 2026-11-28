import type { Metadata } from "next";
import { getMasterPortfolioData } from "@/data/portfolioService";
import { McaView } from "@/components/chapter/views/McaView";

export async function generateMetadata(): Promise<Metadata> {
  const { profile, mca } = await getMasterPortfolioData();
  return {
    title: `${mca.meta.number} / MCA — Tech & Security — ${profile.name}`,
    description: mca.meta.subtitle,
  };
}

export default async function McaPage() {
  const { mca } = await getMasterPortfolioData();
  return <McaView data={mca} />;
}

