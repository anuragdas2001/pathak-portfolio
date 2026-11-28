import type { MetadataRoute } from "next";
import { SUBPAGE_SLUGS } from "@/lib/chapters";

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
    ...SUBPAGE_SLUGS.map((slug) => ({
      url: `${baseUrl}/chapters/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}

