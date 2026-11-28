import { getMasterPortfolioData } from "@/data/portfolioService";
import { PrologueSection } from "@/components/chapters/PrologueSection";
import { SchoolChapter } from "@/components/chapters/SchoolChapter";
import { CollegeChapter } from "@/components/chapters/CollegeChapter";
import { MediaChapter } from "@/components/chapters/MediaChapter";
import { CommunicationChapter } from "@/components/chapters/CommunicationChapter";
import { TeachingChapter } from "@/components/chapters/TeachingChapter";
import { McaChapter } from "@/components/chapters/McaChapter";
import { BusinessHrChapter } from "@/components/chapters/BusinessHrChapter";
import { LawChapter } from "@/components/chapters/LawChapter";
import { FutureChapter } from "@/components/chapters/FutureChapter";
import { ContactSection } from "@/components/chapters/ContactSection";

export default async function Home() {
  const data = await getMasterPortfolioData();

  return (
    <div className="flex flex-col w-full">
      <PrologueSection profile={data.profile} />
      <SchoolChapter data={data.school} />
      <CollegeChapter data={data.college} />
      <MediaChapter data={data.media} />
      <CommunicationChapter data={data.communication} />
      <TeachingChapter data={data.teaching} />
      <McaChapter data={data.mca} />
      <BusinessHrChapter data={data.businessHr} />
      <LawChapter data={data.law} />
      <FutureChapter data={data.future} />
      <ContactSection profile={data.profile} />
    </div>
  );
}
