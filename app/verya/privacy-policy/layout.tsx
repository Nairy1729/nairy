import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verya Privacy Policy",
  description:
    "Official Privacy Policy for Verya (version 1.2.0), an Android app for extracting, editing, organizing, and sharing sound clips distributed on PhonePe Appstore. 100% on-device processing with zero accounts, ads, or analytics.",
  keywords: [
    "Verya",
    "Verya Privacy Policy",
    "Verya Soundboard",
    "Audio Clip Extractor",
    "PhonePe Appstore Privacy Policy",
    "Android Sound Clip App",
    "Narendra Kumar",
    "On-Device Audio App"
  ],
  authors: [{ name: "Narendra Kumar" }],
  alternates: {
    canonical: "https://knairy.ink/verya/privacy-policy",
  },
  openGraph: {
    title: "Verya Privacy Policy",
    description:
      "On-device audio extraction, soundboard organization, and backup export. No accounts, no ads, no analytics, and no server uploads in the PhonePe Appstore release.",
    url: "https://knairy.ink/verya/privacy-policy",
    siteName: "Narendra Portfolio",
    type: "article",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Verya Privacy Policy",
    description:
      "Official Privacy Policy for Verya 1.2.0 on PhonePe Appstore. On-device audio processing with zero tracking or ads.",
  },
};

export default function VeryaPrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
