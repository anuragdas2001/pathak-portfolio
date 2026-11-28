import { getMasterPortfolioData } from "@/data/portfolioService";
import { HomeView } from "@/components/home/HomeView";

export default async function HomePage() {
  const data = await getMasterPortfolioData();
  return <HomeView profile={data.profile} />;
}
