import type { ChapterSlug, LensId } from "@/data/types";

export interface ChapterRegistryEntry {
  number: string;
  slug: ChapterSlug;
  id: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  accent: string;
  accent2: string;
  accentContrast: string;
  bgTint: string;
  fontClass: "font-sans" | "font-mono" | "font-serif";
  lenses: Exclude<LensId, "all">[];
  hasSubPage?: boolean;
}

export const CHAPTER_REGISTRY: ChapterRegistryEntry[] = [
  {
    number: "00",
    slug: "prologue",
    id: "prologue",
    shortLabel: "Prologue",
    title: "Prologue",
    subtitle: "The Multi-Disciplinary Journey",
    accent: "#38bdf8",
    accent2: "#a78bfa",
    accentContrast: "#081018",
    bgTint: "rgba(56, 189, 248, 0.05)",
    fontClass: "font-sans",
    lenses: ["tech", "media", "business", "legal", "teaching"],
  },
  {
    number: "01",
    slug: "school",
    id: "school",
    shortLabel: "School",
    title: "School — Foundation",
    subtitle: "Early achievements & curiosity",
    accent: "#f59e0b",
    accent2: "#fbbf24",
    accentContrast: "#0b0d12",
    bgTint: "rgba(245, 158, 11, 0.06)",
    fontClass: "font-serif",
    lenses: ["tech", "media", "teaching", "legal", "business"],
    hasSubPage: true,
  },
  {
    number: "02",
    slug: "college",
    id: "college",
    shortLabel: "College",
    title: "College — Growth",
    subtitle: "Fests, leadership & competitive coding",
    accent: "#14b8a6",
    accent2: "#38bdf8",
    accentContrast: "#071312",
    bgTint: "rgba(20, 184, 166, 0.06)",
    fontClass: "font-sans",
    lenses: ["tech", "business", "media"],
    hasSubPage: true,
  },
  {
    number: "03",
    slug: "media",
    id: "media",
    shortLabel: "Media",
    title: "Media & Creative — The Studio",
    subtitle: "Film, sound, photo & writing",
    accent: "#fb923c",
    accent2: "#ec4899",
    accentContrast: "#0b0d12",
    bgTint: "rgba(251, 146, 60, 0.06)",
    fontClass: "font-sans",
    lenses: ["media"],
    hasSubPage: true,
  },
  {
    number: "04",
    slug: "communication",
    id: "communication",
    shortLabel: "Voice",
    title: "Communication & PD — The Voice",
    subtitle: "Speaking, hosting & persuasion",
    accent: "#a78bfa",
    accent2: "#818cf8",
    accentContrast: "#0b0d12",
    bgTint: "rgba(167, 139, 250, 0.06)",
    fontClass: "font-serif",
    lenses: ["teaching", "business", "legal", "media"],
    hasSubPage: true,
  },
  {
    number: "05",
    slug: "teaching",
    id: "teaching",
    shortLabel: "Teaching",
    title: "Teaching — The Classroom",
    subtitle: "Mentoring 250+ builders",
    accent: "#34d399",
    accent2: "#6ee7b7",
    accentContrast: "#06150f",
    bgTint: "rgba(52, 211, 153, 0.06)",
    fontClass: "font-sans",
    lenses: ["teaching", "tech"],
    hasSubPage: true,
  },
  {
    number: "06",
    slug: "mca",
    id: "mca",
    shortLabel: "MCA Lab",
    title: "MCA — The Lab",
    subtitle: "Full-stack, OSINT & cryptography",
    accent: "#00ff9c",
    accent2: "#00e5ff",
    accentContrast: "#0a0e14",
    bgTint: "rgba(0, 255, 156, 0.04)",
    fontClass: "font-mono",
    lenses: ["tech"],
    hasSubPage: true,
  },
  {
    number: "07",
    slug: "business-hr",
    id: "business-hr",
    shortLabel: "BDM & HR",
    title: "BDM & HR — The Business",
    subtitle: "Growth funnels & people operations",
    accent: "#eab308",
    accent2: "#93c5fd",
    accentContrast: "#0b0d12",
    bgTint: "rgba(30, 58, 95, 0.14)",
    fontClass: "font-sans",
    lenses: ["business"],
    hasSubPage: true,
  },
  {
    number: "08",
    slug: "law",
    id: "law",
    shortLabel: "LLB Law",
    title: "LLB — The Law",
    subtitle: "Legal studies & tech governance",
    accent: "#fda4af",
    accent2: "#f5f0e6",
    accentContrast: "#1f0810",
    bgTint: "rgba(136, 19, 55, 0.14)",
    fontClass: "font-serif",
    lenses: ["legal"],
    hasSubPage: true,
  },
  {
    number: "09",
    slug: "future",
    id: "future",
    shortLabel: "Horizon",
    title: "Future Goals — The Horizon",
    subtitle: "Convergence & roadmap",
    accent: "#38bdf8",
    accent2: "#f472b6",
    accentContrast: "#0b0d12",
    bgTint: "rgba(56, 189, 248, 0.06)",
    fontClass: "font-sans",
    lenses: ["tech", "media", "business", "legal", "teaching"],
    hasSubPage: true,
  },
  {
    number: "10",
    slug: "contact",
    id: "contact",
    shortLabel: "Contact",
    title: "Contact",
    subtitle: "Always reachable",
    accent: "#38bdf8",
    accent2: "#00ff9c",
    accentContrast: "#0b0d12",
    bgTint: "rgba(56, 189, 248, 0.04)",
    fontClass: "font-sans",
    lenses: ["tech", "media", "business", "legal", "teaching"],
  },
];

export const SUBPAGE_SLUGS: ChapterSlug[] = CHAPTER_REGISTRY.filter((c) => c.hasSubPage).map(
  (c) => c.slug
);

export const LENS_OPTIONS: Array<{
  id: LensId;
  label: string;
  description: string;
}> = [
  { id: "all", label: "All Chapters", description: "Full multi-disciplinary story" },
  { id: "tech", label: "Tech & Security", description: "Engineering, MCA, OSINT & Crypto" },
  { id: "media", label: "Media & Creative", description: "Film, sound, photo & writing" },
  { id: "business", label: "BDM & HR", description: "Growth, outreach, recruiting & ops" },
  { id: "legal", label: "Legal (LLB)", description: "Law studies & tech governance" },
  { id: "teaching", label: "Teaching & Voice", description: "Mentoring, pedagogy & speaking" },
];

export function getChapterMeta(slug: ChapterSlug): ChapterRegistryEntry {
  return CHAPTER_REGISTRY.find((c) => c.slug === slug) ?? CHAPTER_REGISTRY[0];
}

export function getAdjacentChapters(slug: ChapterSlug) {
  const index = CHAPTER_REGISTRY.findIndex((c) => c.slug === slug);
  return {
    prev: index > 0 ? CHAPTER_REGISTRY[index - 1] : null,
    next: index >= 0 && index < CHAPTER_REGISTRY.length - 1 ? CHAPTER_REGISTRY[index + 1] : null,
  };
}

