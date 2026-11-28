import type { ChapterSlug, LensId, MovementName } from "@/data/types";

export interface ChapterRegistryEntry {
  number: string;
  slug: ChapterSlug;
  id: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  movement: MovementName;
  accent: string;
  accent2: string;
  accentContrast: string;
  bgTint: string;
  fontClass: "font-sans" | "font-mono" | "font-serif";
  lenses: Exclude<LensId, "all">[];
  waypoint: [number, number, number];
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
    movement: "Roots",
    accent: "#38bdf8",
    accent2: "#a78bfa",
    accentContrast: "#061018",
    bgTint: "rgba(56, 189, 248, 0.055)",
    fontClass: "font-sans",
    lenses: ["tech", "media", "business", "legal", "teaching"],
    waypoint: [0, 0.2, 8.8],
  },
  {
    number: "01",
    slug: "school",
    id: "school",
    shortLabel: "School",
    title: "School — Foundation",
    subtitle: "Early achievements & curiosity",
    movement: "Roots",
    accent: "#f59e0b",
    accent2: "#fbbf24",
    accentContrast: "#0b0d12",
    bgTint: "rgba(245, 158, 11, 0.06)",
    fontClass: "font-serif",
    lenses: ["tech", "media", "teaching", "legal", "business"],
    waypoint: [-1.8, 0.45, 6.2],
    hasSubPage: true,
  },
  {
    number: "02",
    slug: "college",
    id: "college",
    shortLabel: "College",
    title: "College — Growth",
    subtitle: "Fests, leadership & competitive coding",
    movement: "Roots",
    accent: "#14b8a6",
    accent2: "#38bdf8",
    accentContrast: "#061413",
    bgTint: "rgba(20, 184, 166, 0.06)",
    fontClass: "font-sans",
    lenses: ["tech", "business", "media"],
    waypoint: [1.6, 0.1, 4.0],
    hasSubPage: true,
  },
  {
    number: "03",
    slug: "media",
    id: "media",
    shortLabel: "Media",
    title: "Media & Creative — The Studio",
    subtitle: "Film, sound, photo & writing",
    movement: "Craft",
    accent: "#fb923c",
    accent2: "#ec4899",
    accentContrast: "#0b0d12",
    bgTint: "rgba(251, 146, 60, 0.06)",
    fontClass: "font-sans",
    lenses: ["media"],
    waypoint: [-1.4, -0.35, 1.8],
    hasSubPage: true,
  },
  {
    number: "04",
    slug: "communication",
    id: "communication",
    shortLabel: "Voice",
    title: "Communication & PD — The Voice",
    subtitle: "Speaking, hosting & persuasion",
    movement: "Craft",
    accent: "#a78bfa",
    accent2: "#818cf8",
    accentContrast: "#0b0d12",
    bgTint: "rgba(167, 139, 250, 0.06)",
    fontClass: "font-serif",
    lenses: ["teaching", "business", "legal", "media"],
    waypoint: [1.3, 0.55, -0.4],
    hasSubPage: true,
  },
  {
    number: "05",
    slug: "teaching",
    id: "teaching",
    shortLabel: "Teaching",
    title: "Teaching — The Classroom",
    subtitle: "Mentoring 250+ builders",
    movement: "Craft",
    accent: "#34d399",
    accent2: "#6ee7b7",
    accentContrast: "#06150f",
    bgTint: "rgba(52, 211, 153, 0.06)",
    fontClass: "font-sans",
    lenses: ["teaching", "tech"],
    waypoint: [-1.1, 0.25, -2.8],
    hasSubPage: true,
  },
  {
    number: "06",
    slug: "mca",
    id: "mca",
    shortLabel: "MCA Lab",
    title: "MCA — The Lab",
    subtitle: "Full-stack, OSINT & cryptography",
    movement: "Depth",
    accent: "#00ff9c",
    accent2: "#00e5ff",
    accentContrast: "#070b0f",
    bgTint: "rgba(0, 255, 156, 0.05)",
    fontClass: "font-mono",
    lenses: ["tech"],
    waypoint: [1.5, -0.25, -5.2],
    hasSubPage: true,
  },
  {
    number: "07",
    slug: "business-hr",
    id: "business-hr",
    shortLabel: "BDM & HR",
    title: "BDM & HR — The Business",
    subtitle: "Growth funnels & people operations",
    movement: "Depth",
    accent: "#eab308",
    accent2: "#93c5fd",
    accentContrast: "#0b0d12",
    bgTint: "rgba(30, 58, 95, 0.16)",
    fontClass: "font-sans",
    lenses: ["business"],
    waypoint: [-1.2, 0.35, -7.4],
    hasSubPage: true,
  },
  {
    number: "08",
    slug: "law",
    id: "law",
    shortLabel: "LLB Law",
    title: "LLB — The Law",
    subtitle: "Legal studies & tech governance",
    movement: "Depth",
    accent: "#fda4af",
    accent2: "#f5f0e6",
    accentContrast: "#1f0810",
    bgTint: "rgba(136, 19, 55, 0.16)",
    fontClass: "font-serif",
    lenses: ["legal"],
    waypoint: [0.2, 0.05, -9.6],
    hasSubPage: true,
  },
  {
    number: "09",
    slug: "future",
    id: "future",
    shortLabel: "Horizon",
    title: "Future Goals — The Horizon",
    subtitle: "Convergence & roadmap",
    movement: "Horizon",
    accent: "#38bdf8",
    accent2: "#f472b6",
    accentContrast: "#0b0d12",
    bgTint: "rgba(56, 189, 248, 0.07)",
    fontClass: "font-sans",
    lenses: ["tech", "media", "business", "legal", "teaching"],
    waypoint: [0, 0.9, -12.6],
    hasSubPage: true,
  },
  {
    number: "10",
    slug: "contact",
    id: "contact",
    shortLabel: "Contact",
    title: "Contact",
    subtitle: "Always reachable",
    movement: "Horizon",
    accent: "#38bdf8",
    accent2: "#00ff9c",
    accentContrast: "#0b0d12",
    bgTint: "rgba(56, 189, 248, 0.045)",
    fontClass: "font-sans",
    lenses: ["tech", "media", "business", "legal", "teaching"],
    waypoint: [0, 0.4, -14.2],
  },
];

export const SUBPAGE_SLUGS: ChapterSlug[] = CHAPTER_REGISTRY.filter((c) => c.hasSubPage).map(
  (c) => c.slug
);

export const LENS_OPTIONS: Array<{
  id: LensId;
  label: string;
  short: string;
  color: string;
  description: string;
}> = [
  {
    id: "all",
    label: "All Chapters",
    short: "All",
    color: "#38bdf8",
    description: "Full multi-disciplinary story",
  },
  {
    id: "tech",
    label: "Tech & Security",
    short: "Tech",
    color: "#00ff9c",
    description: "Engineering, MCA, OSINT & Crypto",
  },
  {
    id: "media",
    label: "Media & Creative",
    short: "Media",
    color: "#fb923c",
    description: "Film, sound, photo & writing",
  },
  {
    id: "business",
    label: "BDM & HR",
    short: "BDM & HR",
    color: "#eab308",
    description: "Growth, outreach, recruiting & ops",
  },
  {
    id: "legal",
    label: "Legal (LLB)",
    short: "Legal",
    color: "#fda4af",
    description: "Law studies & tech governance",
  },
  {
    id: "teaching",
    label: "Teaching & Voice",
    short: "Teaching",
    color: "#34d399",
    description: "Mentoring, pedagogy & speaking",
  },
];

export function getChapterMeta(slug: ChapterSlug): ChapterRegistryEntry {
  return CHAPTER_REGISTRY.find((c) => c.slug === slug) ?? CHAPTER_REGISTRY[0];
}

export function getChapterIndex(slug: ChapterSlug): number {
  const idx = CHAPTER_REGISTRY.findIndex((c) => c.slug === slug);
  return idx >= 0 ? idx : 0;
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
