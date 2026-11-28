import type { ChapterSlug } from "@/data/types";

export interface ChapterRegistryEntry {
  number: string;
  slug: ChapterSlug;
  path: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  accent: string;
  accentContrast: string;
  isChapterPage: boolean;
}

export const CHAPTER_REGISTRY: ChapterRegistryEntry[] = [
  {
    number: "00",
    slug: "prologue",
    path: "/",
    shortLabel: "Home",
    title: "The Journey",
    subtitle: "Overview & chapter index",
    accent: "#e8e6e1",
    accentContrast: "#0d0e10",
    isChapterPage: false,
  },
  {
    number: "01",
    slug: "school",
    path: "/school",
    shortLabel: "School",
    title: "School",
    subtitle: "Early curiosity, discipline, and foundation",
    accent: "#d9b46a",
    accentContrast: "#0d0e10",
    isChapterPage: true,
  },
  {
    number: "02",
    slug: "college",
    path: "/college",
    shortLabel: "College",
    title: "College",
    subtitle: "Campus life, fests, and competitive coding",
    accent: "#6fb3c2",
    accentContrast: "#0d0e10",
    isChapterPage: true,
  },
  {
    number: "03",
    slug: "media",
    path: "/media",
    shortLabel: "Media & Creative",
    title: "Media & Creative",
    subtitle: "Film, sound design, retouching, and writing",
    accent: "#e08a5f",
    accentContrast: "#0d0e10",
    isChapterPage: true,
  },
  {
    number: "04",
    slug: "communication",
    path: "/communication",
    shortLabel: "Communication & PD",
    title: "Communication & Personality Development",
    subtitle: "Public speaking, hosting, and persuasion",
    accent: "#a79bd6",
    accentContrast: "#0d0e10",
    isChapterPage: true,
  },
  {
    number: "05",
    slug: "teaching",
    path: "/teaching",
    shortLabel: "Teaching",
    title: "Teaching",
    subtitle: "Mentoring 250+ builders and clarity of craft",
    accent: "#8fbf91",
    accentContrast: "#0d0e10",
    isChapterPage: true,
  },
  {
    number: "06",
    slug: "mca",
    path: "/mca",
    shortLabel: "MCA — Tech & Security",
    title: "MCA — Tech & Security",
    subtitle: "Full-stack engineering, OSINT, and cryptography",
    accent: "#5fd1a5",
    accentContrast: "#0d0e10",
    isChapterPage: true,
  },
  {
    number: "07",
    slug: "business-hr",
    path: "/business-hr",
    shortLabel: "BDM & HR",
    title: "BDM & HR",
    subtitle: "Business development, recruiting workflows, and people ops",
    accent: "#7fa4d9",
    accentContrast: "#0d0e10",
    isChapterPage: true,
  },
  {
    number: "08",
    slug: "law",
    path: "/law",
    shortLabel: "LLB — Law",
    title: "LLB — Law",
    subtitle: "Legal reasoning and the governance of technology",
    accent: "#c27b86",
    accentContrast: "#0d0e10",
    isChapterPage: true,
  },
  {
    number: "09",
    slug: "future",
    path: "/future",
    shortLabel: "Future Goals",
    title: "Future Goals",
    subtitle: "Where engineering, craft, business, and law converge",
    accent: "#e6d3a3",
    accentContrast: "#0d0e10",
    isChapterPage: true,
  },
  {
    number: "10",
    slug: "contact",
    path: "/contact",
    shortLabel: "Contact",
    title: "Contact",
    subtitle: "Direct email and links",
    accent: "#e8e6e1",
    accentContrast: "#0d0e10",
    isChapterPage: false,
  },
];

export const CHAPTER_PAGES = CHAPTER_REGISTRY.filter((c) => c.isChapterPage);

export const CHAPTER_SLUGS: ChapterSlug[] = CHAPTER_PAGES.map((c) => c.slug);

export function getChapterMeta(slug: ChapterSlug): ChapterRegistryEntry {
  return CHAPTER_REGISTRY.find((c) => c.slug === slug) ?? CHAPTER_REGISTRY[0];
}

export function getChapterByPath(pathname: string): ChapterRegistryEntry {
  if (pathname === "/") return CHAPTER_REGISTRY[0];
  const clean = pathname.split("?")[0].replace(/\/+$/, "");
  return CHAPTER_REGISTRY.find((c) => c.path === clean) ?? CHAPTER_REGISTRY[0];
}

export function getAdjacentChapters(slug: ChapterSlug): {
  prev: ChapterRegistryEntry | null;
  next: ChapterRegistryEntry | null;
} {
  const idx = CHAPTER_REGISTRY.findIndex((c) => c.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? CHAPTER_REGISTRY[idx - 1] : null,
    next: idx < CHAPTER_REGISTRY.length - 1 ? CHAPTER_REGISTRY[idx + 1] : null,
  };
}
