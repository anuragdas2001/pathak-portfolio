import type { Metadata } from "next";
import { getMasterPortfolioData } from "@/data/portfolioService";
import { BusinessHrView } from "@/components/chapter/views/BusinessHrView";

export async function generateMetadata(): Promise<Metadata> {
  const { profile, businessHr } = await getMasterPortfolioData();
  return {
    title: `${businessHr.meta.number} / BDM & HR — ${profile.name}`,
    description: businessHr.meta.subtitle,
  };
}

export default async function BusinessHrPage() {
  const { businessHr } = await getMasterPortfolioData();
  return <BusinessHrView data={businessHr} />;
}

