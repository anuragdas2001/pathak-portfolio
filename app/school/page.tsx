import type { Metadata } from "next";
import { getMasterPortfolioData } from "@/data/portfolioService";
import { SchoolView } from "@/components/chapter/views/SchoolView";

export async function generateMetadata(): Promise<Metadata> {
  const { profile, school } = await getMasterPortfolioData();
  return {
    title: `${school.meta.number} / School — ${profile.name}`,
    description: school.meta.subtitle,
  };
}

export default async function SchoolPage() {
  const { school } = await getMasterPortfolioData();
  return <SchoolView data={school} />;
}

