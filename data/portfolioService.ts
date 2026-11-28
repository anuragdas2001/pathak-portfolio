import type {
  BusinessHrChapterData,
  ChapterSlug,
  CollegeChapterData,
  CommunicationChapterData,
  FutureChapterData,
  LawChapterData,
  MasterPortfolioData,
  McaChapterData,
  MediaChapterData,
  ProfileData,
  SchoolChapterData,
  TeachingChapterData,
} from "@/data/types";

import profileJson from "@/content/profile.json";
import schoolJson from "@/content/school.json";
import collegeJson from "@/content/college.json";
import mediaProjectsJson from "@/content/media/projects.json";
import communicationJson from "@/content/communication.json";
import teachingJson from "@/content/teaching.json";
import mcaJson from "@/content/mca.json";
import businessHrJson from "@/content/business-hr.json";
import lawJson from "@/content/law.json";
import futureJson from "@/content/future.json";

export async function getMasterPortfolioData(): Promise<MasterPortfolioData> {
  return {
    profile: profileJson as ProfileData,
    school: schoolJson as SchoolChapterData,
    college: collegeJson as CollegeChapterData,
    media: mediaProjectsJson as MediaChapterData,
    communication: communicationJson as CommunicationChapterData,
    teaching: teachingJson as TeachingChapterData,
    mca: mcaJson as McaChapterData,
    businessHr: businessHrJson as BusinessHrChapterData,
    law: lawJson as LawChapterData,
    future: futureJson as FutureChapterData,
  };
}

export async function getChapterBySlug(slug: ChapterSlug) {
  const data = await getMasterPortfolioData();
  switch (slug) {
    case "school":
      return { key: "school" as const, chapter: data.school };
    case "college":
      return { key: "college" as const, chapter: data.college };
    case "media":
      return { key: "media" as const, chapter: data.media };
    case "communication":
      return { key: "communication" as const, chapter: data.communication };
    case "teaching":
      return { key: "teaching" as const, chapter: data.teaching };
    case "mca":
      return { key: "mca" as const, chapter: data.mca };
    case "business-hr":
      return { key: "business-hr" as const, chapter: data.businessHr };
    case "law":
      return { key: "law" as const, chapter: data.law };
    case "future":
      return { key: "future" as const, chapter: data.future };
    default:
      return null;
  }
}
