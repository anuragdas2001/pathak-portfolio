import type { MetadataRoute } from "next";
import { CHAPTER_PAGES } from "@/lib/chapters";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://anuragdas-portfolio.vercel.app";
  const now = new Date();

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...CHAPTER_PAGES.map((chapter) => ({
      url: `${baseUrl}${chapter.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
