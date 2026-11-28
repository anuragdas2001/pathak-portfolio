import type { Metadata } from "next";
import { getMasterPortfolioData } from "@/data/portfolioService";
import { ContactView } from "@/components/contact/ContactView";

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getMasterPortfolioData();
  return {
    title: `Contact — ${profile.name}`,
    description: `Contact ${profile.name} via email or social links.`,
  };
}

export default async function ContactPage() {
  const { profile } = await getMasterPortfolioData();
  return <ContactView profile={profile} />;
}

