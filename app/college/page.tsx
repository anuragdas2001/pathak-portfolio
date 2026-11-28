import type { Metadata } from "next";
import { getMasterPortfolioData } from "@/data/portfolioService";
import { CollegeView } from "@/components/chapter/views/CollegeView";

export async function generateMetadata(): Promise<Metadata> {
  const { profile, college } = await getMasterPortfolioData();
  return {
    title: `${college.meta.number} / College — ${profile.name}`,
    description: college.meta.subtitle,
  };
}

export default async function CollegePage() {
  const { college } = await getMasterPortfolioData();
  return <CollegeView data={college} />;
}

