export type LensId = "all" | "tech" | "media" | "business" | "legal" | "teaching";

export type ChapterSlug =
  | "prologue"
  | "school"
  | "college"
  | "media"
  | "communication"
  | "teaching"
  | "mca"
  | "business-hr"
  | "law"
  | "future"
  | "contact";

export type MovementName = "Roots" | "Craft" | "Depth" | "Horizon";

export interface SceneBeat {
  number: "01." | "02." | "03." | "04.";
  caption: string;
  visualTitle: string;
  visualDetail: string;
  isTodo?: boolean;
}

export interface SceneLayer {
  depth: "background" | "midground" | "subject" | "foreground" | "grain";
  label: string;
  speed: number;
}

export interface ChapterScene {
  movement: MovementName;
  metaLabel: string;
  headlineUpright: string;
  headlineItalic: string;
  beats: SceneBeat[];
  pullQuote: string;
  evidenceLabel: string;
  evidenceHref: string;
  bridgeLine?: string;
  layers: SceneLayer[];
}

export interface ContentLink {
  label: string;
  url: string;
  external?: boolean;
}

export interface ContentMedia {
  type: "image" | "video" | "audio" | "document";
  src?: string;
  poster?: string;
  alt?: string;
  caption?: string;
  transcript?: string;
  credits?: string;
  isPlaceholder?: boolean;
}

export interface JourneyItem {
  id: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  lens: Exclude<LensId, "all">[];
  category?: string;
  links?: ContentLink[];
  media?: ContentMedia;
  credits?: string;
  isTodo?: boolean;
}

export interface ChapterMeta {
  number: string;
  slug: ChapterSlug;
  anchor: string;
  title: string;
  subtitle: string;
  years: string;
  parallelTrack?: string;
  intro: string;
  takeaway: string;
  skills: string[];
  accent: string;
  accent2: string;
  bgTint: string;
}

export interface ProfileData {
  name: string;
  handle: string;
  location: string;
  timezone: string;
  email: string;
  resumePath: string | null;
  cutoutPortraitPath: string | null;
  headlineOptions: string[];
  selectedHeadlineIndex: number;
  oneLineStory: string;
  tldrRoles: Array<{
    label: string;
    chapterSlug: ChapterSlug;
    anchor: string;
    lens: Exclude<LensId, "all">;
  }>;
  socials: Array<{
    name: "GitHub" | "LinkedIn" | "X" | "Email";
    handle: string;
    url: string;
  }>;
  spineTracks: Array<{
    label: string;
    span: string;
    chapters: ChapterSlug[];
  }>;
}

export interface SchoolChapterData {
  meta: ChapterMeta;
  scene: ChapterScene;
  items: JourneyItem[];
}

export interface CollegeChapterData {
  meta: ChapterMeta;
  scene: ChapterScene;
  counters: Array<{
    label: string;
    value: string;
    detail: string;
    isTodo?: boolean;
  }>;
  items: JourneyItem[];
  competitiveProgramming: Array<{
    platform: string;
    badge: string;
    rank: string;
    topPercentage?: string;
    details: string;
  }>;
}

export interface MediaProjectItem extends JourneyItem {
  track: "film" | "sound" | "photo" | "writing";
  role: string;
  tools: string[];
  runtime?: string;
  beforeImage?: string;
  afterImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
  audioTechnique?: string;
  excerpt?: string;
  medium?: string;
}

export interface MediaChapterData {
  meta: ChapterMeta;
  scene: ChapterScene;
  showreel: {
    title: string;
    description: string;
    videoSrc?: string;
    posterSrc?: string;
    transcript?: string;
    duration?: string;
    isTodo?: boolean;
  };
  tools: Array<{
    name: string;
    category: string;
    level: string;
    isTodo?: boolean;
  }>;
  projects: MediaProjectItem[];
}

export interface SpeakingEventItem extends JourneyItem {
  format: "Speaking" | "Debate" | "MC / Hosting" | "Presentation" | "Workshop";
  venue: string;
  audienceSize?: string;
  quote?: string;
}

export interface CommunicationChapterData {
  meta: ChapterMeta;
  scene: ChapterScene;
  quotes: Array<{
    id: string;
    quote: string;
    context: string;
    isTodo?: boolean;
  }>;
  events: SpeakingEventItem[];
  audioClips: Array<{
    id: string;
    title: string;
    date: string;
    description: string;
    src?: string;
    transcript?: string;
    isTodo?: boolean;
  }>;
}

export interface LessonCardItem extends JourneyItem {
  subject: string;
  level: string;
  objective: string;
  method: string;
  outcome: string;
  downloadUrl?: string;
}

export interface TeachingChapterData {
  meta: ChapterMeta;
  scene: ChapterScene;
  philosophy: string;
  mentoringHighlights: Array<{
    role: string;
    organization: string;
    period: string;
    summary: string;
    metrics: string[];
    url?: string;
  }>;
  lessons: LessonCardItem[];
  testimonials: Array<{
    quote: string;
    name: string;
    title: string;
    company: string;
    src: string;
    requiresConfirmation?: boolean;
  }>;
}

export interface McaItem extends JourneyItem {
  kind: "CTF" | "TOOL" | "RESEARCH" | "WRITEUP";
  methodology: string[];
  isCrypto?: boolean;
  cipherPreview?: string;
}

export interface McaChapterData {
  meta: ChapterMeta;
  scene: ChapterScene;
  ethicsStatement: string;
  focusAreas: Array<{
    code: string;
    title: string;
    summary: string;
    tags: string[];
  }>;
  items: McaItem[];
  engineeringExperience: Array<{
    period: string;
    role: string;
    organization: string;
    url?: string;
    summary: string;
    highlights: string[];
    stack: string[];
  }>;
  certificationsCount: number;
  certificatesApiNote: string;
}

export interface CaseStudyItem extends JourneyItem {
  pillar: "Business Development" | "Human Resources";
  context: string;
  myRole: string;
  actions: string[];
  outcome: string;
}

export interface BusinessHrChapterData {
  meta: ChapterMeta;
  scene: ChapterScene;
  pillars: Array<{
    title: "Business Development" | "Human Resources";
    summary: string;
    funnelStages: Array<{ stage: string; detail: string }>;
  }>;
  caseStudies: CaseStudyItem[];
  skillsMatrix: Array<{
    domain: string;
    capabilities: string[];
    isTodo?: boolean;
  }>;
}

export interface LawChapterData {
  meta: ChapterMeta;
  scene: ChapterScene;
  currentStatus: string;
  legalInterests: string[];
  techLawBridge: {
    title: string;
    summary: string;
    focusPoints: string[];
    isTodo?: boolean;
  };
  caseNotes: JourneyItem[];
  disclaimer: string;
}

export interface FutureGoalHorizon {
  id: string;
  horizon: "Short-Term (1 Year)" | "Mid-Term (3–5 Years)" | "Long-Term Vision";
  goal: string;
  steps: string[];
  connectedChapters: ChapterSlug[];
  isTodo?: boolean;
}

export interface FutureChapterData {
  meta: ChapterMeta;
  scene: ChapterScene;
  horizons: FutureGoalHorizon[];
  closingStatement: string;
}

export interface MasterPortfolioData {
  profile: ProfileData;
  school: SchoolChapterData;
  college: CollegeChapterData;
  media: MediaChapterData;
  communication: CommunicationChapterData;
  teaching: TeachingChapterData;
  mca: McaChapterData;
  businessHr: BusinessHrChapterData;
  law: LawChapterData;
  future: FutureChapterData;
}
