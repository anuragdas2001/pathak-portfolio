import type { Metadata } from "next";
import { getMasterPortfolioData } from "@/data/portfolioService";
import { CommunicationView } from "@/components/chapter/views/CommunicationView";

export async function generateMetadata(): Promise<Metadata> {
  const { profile, communication } = await getMasterPortfolioData();
  return {
    title: `${communication.meta.number} / Communication & PD — ${profile.name}`,
    description: communication.meta.subtitle,
  };
}

export default async function CommunicationPage() {
  const { communication } = await getMasterPortfolioData();
  return <CommunicationView data={communication} />;
}

