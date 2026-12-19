import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://abhishek-ai-portfolio.vercel.app";

export const viewport: Viewport = {
  themeColor: "#05070d",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} — ${PROFILE.role}`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.tagline,
  applicationName: `${PROFILE.name} Portfolio`,
  keywords: [
    "Abhishek Gautam",
    "abhishekgautam95",
    "Agentic AI Developer",
    "Full-Stack Engineer",
    "Tech Educator",
    "Solana Developer",
    "RAG",
    "LLM Engineering",
    "Three.js Portfolio",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.socials.github }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.tagline,
    siteName: `${PROFILE.name} (${PROFILE.handle})`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.tagline,
    creator: "@Abhishek954820",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-transparent font-sans text-slate-100 flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-slate-950"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
