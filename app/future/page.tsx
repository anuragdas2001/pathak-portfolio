import type { Metadata } from "next";
import { getMasterPortfolioData } from "@/data/portfolioService";
import { FutureView } from "@/components/chapter/views/FutureView";

export async function generateMetadata(): Promise<Metadata> {
  const { profile, future } = await getMasterPortfolioData();
  return {
    title: `${future.meta.number} / Future Goals — ${profile.name}`,
    description: future.meta.subtitle,
  };
}

export default async function FuturePage() {
  const { future } = await getMasterPortfolioData();
  return <FutureView data={future} />;
}

