import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { getMasterPortfolioData } from "@/data/portfolioService";
import { JourneyProvider } from "@/components/journey/JourneyContext";
import { JourneyChrome } from "@/components/journey/JourneyChrome";

const openSans = localFont({
  src: [
    { path: "./fonts/OpenSans-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/OpenSans-Semibold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/OpenSans-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-open-sans",
  display: "swap",
});

const sourceCodePro = localFont({
  src: [
    { path: "./fonts/SourceCodePro-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/SourceCodePro-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/SourceCodePro-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-source-code-pro",
  display: "swap",
});

const stixTwoText = localFont({
  src: [
    { path: "./fonts/STIXTwoText-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/STIXTwoText-Italic.otf", weight: "400", style: "italic" },
    { path: "./fonts/STIXTwoText-SemiBold.otf", weight: "600", style: "normal" },
    { path: "./fonts/STIXTwoText-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-stix-two",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b0d12",
  colorScheme: "dark",
};

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getMasterPortfolioData();
  const title = `${profile.name} — The Journey | Master Portfolio`;
  const description =
    "A nine-chapter interactive portfolio tracing Anurag Das across School, College, Media & Creative, Communication, Teaching, MCA Tech & Security, BDM & HR, LLB Law, and Future Goals.";

  return {
    metadataBase: new URL("https://anuragdas-portfolio.vercel.app"),
    title,
    description,
    keywords: [
      "Anurag Das",
      "Master Portfolio",
      "Full Stack Engineer",
      "AI Application Engineer",
      "MCA Security",
      "Media & Filmmaking",
      "Teaching",
      "BDM & HR",
      "LLB Law Student",
    ],
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const data = await getMasterPortfolioData();

  // Structured data strictly limited to confirmed facts
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: data.profile.name,
    email: `mailto:${data.profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    sameAs: data.profile.socials
      .filter((s) => s.url.startsWith("http"))
      .map((s) => s.url),
  };

  return (
    <html
      lang="en"
      className={`${openSans.variable} ${sourceCodePro.variable} ${stixTwoText.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text)] overflow-x-hidden font-sans relative">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        {/* Skip Links for Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-sm focus:bg-[var(--chapter-accent)] focus:text-[var(--chapter-accent-contrast)] focus:font-mono focus:text-xs focus:font-bold"
        >
          Skip to main content
        </a>

        <JourneyProvider>
          <JourneyChrome profile={data.profile}>{children}</JourneyChrome>
        </JourneyProvider>
      </body>
    </html>
  );
}
