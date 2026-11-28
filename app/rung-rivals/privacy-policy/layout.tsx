import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rung Rivals Privacy Policy",
  description:
    "Official Privacy Policy for Rung Rivals, an offline English word-ladder Android puzzle game on PhonePe Appstore. 100% on-device gameplay, zero ads, zero analytics, and no remote data collection.",
  keywords: [
    "Rung Rivals",
    "Rung Rivals Privacy Policy",
    "Word Ladder Game",
    "Doublets Puzzle",
    "PhonePe Appstore Privacy Policy",
    "Android Word Game",
    "Narendra Kumar",
    "No Data Collection App"
  ],
  authors: [{ name: "Narendra Kumar" }],
  alternates: {
    canonical: "https://knairy.ink/rung-rivals/privacy-policy",
  },
  openGraph: {
    title: "Rung Rivals Privacy Policy",
    description:
      "100% on-device gameplay, zero tracking, zero third-party ads, and no remote data collection. Official PhonePe Appstore Privacy Policy for Rung Rivals.",
    url: "https://knairy.ink/rung-rivals/privacy-policy",
    siteName: "Narendra Portfolio",
    type: "article",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Rung Rivals Privacy Policy",
    description:
      "100% offline word-ladder gameplay, zero tracking, zero third-party ads. Official Privacy Policy for Rung Rivals.",
  },
};

export default function RungRivalsPrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
