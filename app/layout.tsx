import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { getMasterPortfolioData } from "@/data/portfolioService";
import { MotionPreferenceProvider } from "@/components/shell/MotionPreferenceContext";
import { SiteShell } from "@/components/shell/SiteShell";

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
  themeColor: "#0d0e10",
  colorScheme: "dark",
};

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getMasterPortfolioData();
  const title = `${profile.name} — The Journey`;
  const description =
    "A personal portfolio telling the journey of Anurag Das across School, College, Media & Creative, Communication, Teaching, MCA, BDM & HR, LLB Law, and Future Goals.";

  return {
    metadataBase: new URL("https://anuragdas-portfolio.vercel.app"),
    title,
    description,
    keywords: [
      "Anurag Das",
      "Portfolio",
      "Full Stack Engineer",
      "MCA",
      "Media & Creative",
      "Teaching",
      "BDM & HR",
      "LLB Student",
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
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text)] font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-[4px] focus:bg-[var(--accent)] focus:text-[var(--accent-contrast)] focus:font-mono focus:text-xs focus:font-semibold"
        >
          Skip to main content
        </a>

        <MotionPreferenceProvider>
          <SiteShell profile={data.profile}>{children}</SiteShell>
        </MotionPreferenceProvider>
      </body>
    </html>
  );
}
