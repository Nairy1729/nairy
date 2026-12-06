"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUp,
  ShieldCheck,
  Smartphone,
  Database,
  Lock,
  HardDrive,
  Mail,
  Calendar,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Menu,
  X,
  Volume2,
  Layers,
  Share2,
  Archive,
  Trash2,
  Globe,
  Headphones
} from "lucide-react";

interface SectionItem {
  id: string;
  number: string;
  title: string;
}

const SECTIONS: SectionItem[] = [
  { id: "what-this-policy-covers", number: "01", title: "1. What this policy covers" },
  { id: "audio-video-and-library-data", number: "02", title: "2. Audio, video, and library data" },
  { id: "floating-soundboard-permissions", number: "03", title: "3. Floating soundboard & permissions" },
  { id: "sharing-and-backups", number: "04", title: "4. Sharing clips & exporting backups" },
  { id: "keeping-and-deleting-data", number: "05", title: "5. Keeping & deleting your data" },
  { id: "privacy-questions-and-requests", number: "06", title: "6. Privacy questions & requests" },
  { id: "changes-to-this-policy", number: "07", title: "7. Changes to this policy" },
  { id: "website-privacy", number: "08", title: "8. Website privacy (knairy.ink)" }
];

export default function VeryaPrivacyPolicyPage() {
  const [activeSection, setActiveSection] = useState<string>("what-this-policy-covers");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);

      const scrollPosition = window.scrollY + 160;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("narendra.kumarvg2@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#000319] text-white selection:bg-[#78E2CD]/30 selection:text-white relative">
      {/* Subtle Background Grid Texture */}
      <div className="fixed inset-0 bg-grid-pattern opacity-20 pointer-events-none z-0" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#78E2CD]/12 via-[#125147]/10 to-transparent blur-[120px] pointer-events-none z-0" />

      {/* Top Header / Nav */}
      <header className="sticky top-0 z-40 bg-[#000319]/90 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Left: Back to Portfolio */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white/70 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-[#78E2CD]" />
            <span>Back to Portfolio</span>
            <span className="hidden sm:inline text-white/30 font-mono text-xs">(knairy.ink)</span>
          </Link>

          {/* Center: Verya Brand Mark */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#0C1718] border border-[#78E2CD]/50 flex items-center justify-center shadow-md shadow-[#78E2CD]/15">
              <Headphones className="w-4 h-4 text-[#78E2CD]" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono font-bold text-sm sm:text-base tracking-wider text-white">
                VERYA
              </span>
              <span className="hidden md:inline font-mono text-[10px] text-[#78E2CD] tracking-widest uppercase">
                v1.2.0
              </span>
            </div>
          </div>

          {/* Right: Platform Badge & Mobile TOC Toggle */}
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.1] text-[11px] font-mono text-[#A0F4E3]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#78E2CD]" />
              <span>PhonePe Appstore</span>
            </span>

            {/* Mobile TOC Button */}
            <button
              onClick={() => setMobileTocOpen(!mobileTocOpen)}
              className="lg:hidden p-2 rounded-lg bg-white/[0.05] border border-white/[0.1] text-white/80 hover:text-white"
              aria-label="Toggle Table of Contents"
            >
              {mobileTocOpen ? <X className="w-5 h-5 text-[#78E2CD]" /> : <Menu className="w-5 h-5 text-white/80" />}
            </button>
          </div>
        </div>

        {/* Mobile TOC Dropdown */}
        {mobileTocOpen && (
          <div className="lg:hidden bg-[#0e101f] border-b border-white/[0.1] px-4 py-4 max-h-[60vh] overflow-y-auto">
            <div className="text-xs font-mono uppercase tracking-wider text-[#78E2CD] font-semibold mb-3">
              Table of Contents
            </div>
            <div className="space-y-1">
              {SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={() => setMobileTocOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-xs font-mono transition-colors ${
                    activeSection === sec.id
                      ? "bg-[#125147]/50 text-[#78E2CD] font-bold"
                      : "text-white/70 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <span className="text-white/40 mr-2">{sec.number}</span>
                  {sec.title.replace(/^\d+\.\s*/, "")}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero Header Section */}
      <section className="relative z-10 pt-12 pb-8 border-b border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#125147]/35 border border-[#78E2CD]/40 text-[#A0F4E3] text-xs font-mono mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-[#78E2CD]" />
              <span>Official Privacy Policy</span>
              <span className="text-white/40">•</span>
              <span>Verya 1.2.0 Customer Build</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Verya Privacy Policy
            </h1>

            <p className="text-base sm:text-lg text-white/70 font-light leading-relaxed mb-6">
              Official privacy policy for <strong>Verya</strong>, an Android application for extracting, editing, organizing, and sharing sound clips, covering the customer build distributed through the <strong>PhonePe Appstore</strong>.
            </p>

            {/* Document Metadata Chips */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-white/50 border-t border-white/[0.08] pt-4">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#78E2CD]" />
                <span>Effective Date: <strong className="text-white">December 6, 2026</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5 text-[#78E2CD]" />
                <span>Package ID: <strong className="text-white font-mono">com.soundly.audiostickers</strong></span>
              </div>
              <div>
                <span>Publisher: <strong className="text-white">Narendra Kumar</strong></span>
              </div>
              <div>
                <span>Contact: <strong className="text-white">narendra.kumarvg2@gmail.com</strong></span>
              </div>
            </div>

            {/* Core Privacy Highlights Card */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { title: "On-Device Audio", desc: "Files processed locally only", icon: HardDrive },
                { title: "No Ads or Analytics", desc: "Zero tracking or ad SDKs", icon: XCircle },
                { title: "No Sign-In Needed", desc: "Zero user accounts", icon: Lock },
                { title: "No Cloud Sync", desc: "Backups excluded in manifest", icon: Database }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] flex flex-col justify-between"
                >
                  <item.icon className="w-4 h-4 text-[#78E2CD] mb-2" />
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">{item.title}</div>
                    <div className="text-[11px] text-white/50 font-mono mt-0.5">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-start">

          {/* Desktop Sticky Table of Contents (Sidebar) */}
          <aside className="hidden lg:block w-72 shrink-0 sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-4 scrollbar-thin">
            <div className="text-xs font-mono uppercase tracking-wider text-[#78E2CD] font-semibold mb-4 flex items-center gap-2">
              <Menu className="w-3.5 h-3.5" />
              <span>Table of Contents</span>
            </div>
            <nav className="space-y-1">
              {SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className={`group flex items-start gap-2.5 px-3 py-2 rounded-xl text-xs font-mono transition-all duration-200 ${
                      isActive
                        ? "bg-[#125147]/40 text-[#78E2CD] font-semibold border-l-2 border-[#78E2CD] pl-2.5"
                        : "text-white/60 hover:text-white hover:bg-white/[0.03]"
                    }`}
                  >
                    <span className={`text-[10px] shrink-0 mt-0.5 ${isActive ? "text-[#78E2CD]" : "text-white/30"}`}>
                      {sec.number}
                    </span>
                    <span className="leading-snug">{sec.title.replace(/^\d+\.\s*/, "")}</span>
                  </a>
                );
              })}
            </nav>

            {/* Quick Contact Card */}
            <div className="mt-8 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.08]">
              <div className="text-xs font-bold text-white mb-1">Privacy Contact</div>
              <p className="text-[11px] text-white/60 mb-3 leading-relaxed">
                Questions about Verya 1.2.0 or PhonePe Appstore compliance?
              </p>
              <button
                onClick={copyEmail}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#125147]/40 border border-[#78E2CD]/40 text-xs font-mono text-[#A0F4E3] hover:bg-[#125147]/60 transition-colors cursor-pointer"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? "Email Copied!" : "Copy Privacy Email"}</span>
              </button>
            </div>
          </aside>

          {/* Main Document Body */}
          <main className="flex-1 max-w-4xl space-y-16 text-white/85 text-sm sm:text-base leading-relaxed">

            {/* 1. What this policy covers */}
            <section id="what-this-policy-covers" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#78E2CD] uppercase tracking-wider font-semibold">
                <span>01</span>
                <span>/</span>
                <span>Scope</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                1. What this policy covers
              </h2>
              <p>
                <strong>Verya</strong> is an Android app for extracting, editing, organizing, and sharing sound clips. This policy covers the customer build (version <strong>1.2.0</strong>) distributed through <strong>PhonePe Appstore</strong>.
              </p>
              <p>
                This application is published by independent developer <strong>Narendra Kumar</strong>. Only import, edit, or share audio and video files that you have permission to use.
              </p>

              <div className="overflow-x-auto rounded-xl border border-white/[0.08] mt-4">
                <table className="w-full text-xs font-mono text-left">
                  <thead className="bg-white/[0.04] text-white/70 uppercase">
                    <tr>
                      <th className="px-4 py-3">Property</th>
                      <th className="px-4 py-3">Verified Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-white/80">
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-[#78E2CD]">Application Name</td>
                      <td className="px-4 py-2.5">Verya</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-[#78E2CD]">Package Identifier</td>
                      <td className="px-4 py-2.5">com.soundly.audiostickers</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-[#78E2CD]">Version</td>
                      <td className="px-4 py-2.5">1.2.0 (versionCode 3 · Android 10 / API 29+)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-[#78E2CD]">Effective Date</td>
                      <td className="px-4 py-2.5">December 6, 2026</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-[#78E2CD]">Publisher</td>
                      <td className="px-4 py-2.5">Narendra Kumar</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-[#78E2CD]">Privacy Contact</td>
                      <td className="px-4 py-2.5">narendra.kumarvg2@gmail.com</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 2. Audio, video, and library data */}
            <section id="audio-video-and-library-data" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#78E2CD] uppercase tracking-wider font-semibold">
                <span>02</span>
                <span>/</span>
                <span>Media &amp; Library</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                2. Audio, video, and library data
              </h2>
              <p>
                Verya accesses audio and video files you select through Android&apos;s file picker or share directly with the app. It processes those files on your device to extract audio, create previews, and save or edit clips.
              </p>
              <p>
                Verya keeps your clips and library information in its private app storage (stored on-device in its Room database and private audio directory). This can include clip names, categories, tags, favourites, sound packs, waveforms, and source links associated with clips. Verya also stores recent playback and sharing activity on your device to power views such as <strong>Recently played</strong> and <strong>Recently shared</strong>.
              </p>
              <p>
                The app does not require an account, include advertising or analytics, or upload your files, library activity, or Reel links to Verya&apos;s servers. If you share a Reel link, the app can guide you to select a video you already downloaded.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-mono pt-2">
                {[
                  {
                    label: "No Internet Permission in Release",
                    desc: "The customer release manifest omits android.permission.INTERNET entirely and disables backup extraction."
                  },
                  {
                    label: "Local Backup Exclusions",
                    desc: "Android manifest sets allowBackup=\"false\" and excludes database and preferences from cloud backup or device transfer."
                  }
                ].map((card, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.08] flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#78E2CD] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white text-xs">{card.label}</div>
                      <div className="text-[11px] text-white/60 mt-0.5 leading-relaxed">{card.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Floating soundboard and Android permissions */}
            <section id="floating-soundboard-permissions" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#78E2CD] uppercase tracking-wider font-semibold">
                <span>03</span>
                <span>/</span>
                <span>Permissions</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                3. Floating soundboard and Android permissions
              </h2>
              <p>
                The floating soundboard is optional. If you enable it, Verya uses the following Android permissions and capabilities:
              </p>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
                    <Layers className="w-4 h-4 text-[#78E2CD]" />
                    <span>Display over other apps (<code className="text-[#78E2CD] bg-black/40 px-1.5 py-0.5 rounded font-mono text-xs">SYSTEM_ALERT_WINDOW</code>)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Lets Verya show its floating bubble and soundboard over the apps you select.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
                    <Smartphone className="w-4 h-4 text-[#78E2CD]" />
                    <span>Usage Access (<code className="text-[#78E2CD] bg-black/40 px-1.5 py-0.5 rounded font-mono text-xs">PACKAGE_USAGE_STATS</code>)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Lets Verya check which app is in the foreground. It compares app identifiers on your device against your selected list to decide when to show the bubble. <strong>Verya does not use this access to read your messages, see your screen contents, or record your activity in those apps.</strong>
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
                    <Volume2 className="w-4 h-4 text-[#78E2CD]" />
                    <span>Notifications and foreground service (<code className="text-[#78E2CD] bg-black/40 px-1.5 py-0.5 rounded font-mono text-xs">POST_NOTIFICATIONS</code>, <code className="text-[#78E2CD] bg-black/40 px-1.5 py-0.5 rounded font-mono text-xs">FOREGROUND_SERVICE_SPECIAL_USE</code>)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Let Android show that the floating soundboard is active. When notifications are permitted, you can use the soundboard notification to stop it.
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-white/70">
                You can change the allowed apps or disable the floating soundboard in Verya&apos;s Settings. You can also revoke its permissions in Android Settings at any time.
              </p>
            </section>

            {/* 4. Sharing clips and exporting backups */}
            <section id="sharing-and-backups" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#78E2CD] uppercase tracking-wider font-semibold">
                <span>04</span>
                <span>/</span>
                <span>Sharing &amp; Backups</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                4. Sharing clips and exporting backups
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-3">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
                    <Share2 className="w-4 h-4 text-[#78E2CD]" />
                    <span>Sharing Clips</span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    When you share a clip, Android grants the receiving app access to the selected audio file (via <code className="text-[#A0F4E3] bg-black/40 px-1 py-0.5 rounded font-mono text-xs">FileProvider</code> authority <code className="text-[#A0F4E3] bg-black/40 px-1 py-0.5 rounded font-mono text-xs">com.soundly.audiostickers.audio</code>). That app, such as WhatsApp, handles recipient selection and delivery. Its own privacy policy applies to its handling of the clip.
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-3">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
                    <Archive className="w-4 h-4 text-[#78E2CD]" />
                    <span>Exporting Backups</span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    When you export a backup, Verya creates a ZIP file containing backed-up clips and library information, which can include associated source links. You choose where to save it. Verya does not password-protect the ZIP. If you save it to a cloud service, that service handles the backup under its own terms and privacy policy.
                  </p>
                </div>
              </div>
            </section>

            {/* 5. Keeping and deleting your data */}
            <section id="keeping-and-deleting-data" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#78E2CD] uppercase tracking-wider font-semibold">
                <span>05</span>
                <span>/</span>
                <span>Retention &amp; Deletion</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                5. Keeping and deleting your data
              </h2>
              <p>
                Verya keeps saved clips and library information on your device until you delete them or remove the app&apos;s data. You can delete individual clips in Verya. To remove all local app data, clear Verya&apos;s storage in Android Settings or uninstall the app.
              </p>

              <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-3">
                <div className="text-sm font-bold text-white flex items-center gap-2">
                  <Trash2 className="w-4 h-4 text-[#78E2CD]" />
                  <span>Important Note on Exported &amp; Shared Copies</span>
                </div>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  Deleting data from Verya does not remove backups you exported, original files you imported, or copies already shared with another app or person. Manage those copies in the location or service that received them.
                </p>
              </div>
            </section>

            {/* 6. Privacy questions and requests */}
            <section id="privacy-questions-and-requests" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#78E2CD] uppercase tracking-wider font-semibold">
                <span>06</span>
                <span>/</span>
                <span>Contact</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                6. Privacy questions and requests
              </h2>
              <p>
                For privacy questions, concerns, or requests about information you have provided to us, email <a href="mailto:narendra.kumarvg2@gmail.com" className="text-[#78E2CD] hover:underline font-mono text-sm">narendra.kumarvg2@gmail.com</a>. Your sound library is stored on your device, so you can manage or delete it directly using the controls described above.
              </p>

              {/* Developer Contact Card */}
              <div className="mt-4 p-5 rounded-2xl bg-gradient-to-br from-[#125147]/35 via-[#125147]/10 to-transparent border border-[#78E2CD]/35 space-y-3">
                <div className="text-base font-bold text-white flex items-center gap-2">
                  <Mail className="w-5 h-5 text-[#78E2CD]" />
                  <span>Publisher Contact Details</span>
                </div>
                <div className="space-y-1 text-xs font-mono text-white/70">
                  <div>Publisher: <strong className="text-white">Narendra Kumar</strong></div>
                  <div>App: <strong className="text-white">Verya 1.2.0</strong> (<code className="text-[#78E2CD]">com.soundly.audiostickers</code>)</div>
                  <div>Website: <a href="https://knairy.ink" className="text-[#78E2CD] hover:underline">https://knairy.ink</a></div>
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2">
                  <button
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#78E2CD] text-[#00382F] font-mono font-bold text-xs hover:bg-[#A0F4E3] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-[#00382F]" /> : <Copy className="w-4 h-4 text-[#00382F]" />}
                    <span>{copiedEmail ? "Email Copied to Clipboard!" : "Copy: narendra.kumarvg2@gmail.com"}</span>
                  </button>
                  <a
                    href="mailto:narendra.kumarvg2@gmail.com?subject=Verya%20Privacy%20Inquiry"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A0F4E3] hover:text-white underline"
                  >
                    Send Direct Email
                  </a>
                </div>
              </div>
            </section>

            {/* 7. Changes to this policy */}
            <section id="changes-to-this-policy" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#78E2CD] uppercase tracking-wider font-semibold">
                <span>07</span>
                <span>/</span>
                <span>Policy Updates</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                7. Changes to this policy
              </h2>
              <p>
                If Verya&apos;s data practices change, we will update this page (<code className="text-[#78E2CD] bg-black/40 px-1 py-0.5 rounded font-mono text-xs">https://knairy.ink/verya/privacy-policy</code>) and revise the effective date.
              </p>
              <p className="text-xs sm:text-sm text-white/70">
                If optional server-assisted media imports (such as direct Reel imports through an external backend) are ever enabled in a future customer release, this policy and our store data-safety disclosures will be updated before release to explain what information is sent to the server, who processes it, how long it is kept, and how users can request deletion.
              </p>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs font-mono text-white/60 space-y-1">
                <div>Release Scope: Verya 1.2.0 Customer Build (PhonePe Appstore)</div>
                <div>Effective Date: December 6, 2026</div>
                <div>Status: Current &amp; Active</div>
              </div>
            </section>

            {/* 8. Website privacy (knairy.ink) */}
            <section id="website-privacy" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#78E2CD] uppercase tracking-wider font-semibold">
                <span>08</span>
                <span>/</span>
                <span>Website Hosting</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                8. Website privacy (<code className="font-mono text-2xl sm:text-3xl text-[#78E2CD]">knairy.ink</code>)
              </h2>
              <p>
                The sections above describe the <strong>Verya</strong> Android application. This privacy policy page itself is hosted as a static public web page on <a href="https://knairy.ink" className="text-[#78E2CD] hover:underline">knairy.ink</a>:
              </p>
              <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-2.5 text-xs sm:text-sm text-white/75">
                <div className="flex items-start gap-2.5">
                  <Globe className="w-4 h-4 text-[#78E2CD] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">No website analytics, tracking cookies, or contact forms:</strong> This policy page does not load analytics scripts, set advertising or tracking cookies, embed third-party widgets, or collect form submissions. Email links open your device&apos;s own mail client.
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <HardDrive className="w-4 h-4 text-[#78E2CD] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Standard hosting infrastructure logs:</strong> This site is served via Vercel. When your browser requests this page over HTTPS, the hosting provider may automatically process standard server and edge connection metadata (such as IP address, user-agent, timestamp, and requested path) to deliver the page securely and reliably under Vercel&apos;s own infrastructure policies.
                  </div>
                </div>
              </div>
            </section>

            {/* Footer Navigation */}
            <div className="border-t border-white/[0.1] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/50">
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/" className="hover:text-white transition-colors">
                  knairy.ink
                </Link>
                <span>•</span>
                <Link href="/lexora/privacy-policy" className="hover:text-white transition-colors">
                  Lexora
                </Link>
                <span>•</span>
                <Link href="/worddrop/privacy-policy" className="hover:text-white transition-colors">
                  WordDrop
                </Link>
                <span>•</span>
                <Link href="/rung-rivals/privacy-policy" className="hover:text-white transition-colors">
                  Rung Rivals
                </Link>
              </div>
              <div>
                © 2026 Narendra Kumar. All rights reserved.
              </div>
            </div>

          </main>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-3 rounded-full bg-[#125147] text-white shadow-xl shadow-black/50 hover:bg-[#006B5B] border border-[#78E2CD]/50 transition-all transform hover:scale-105 cursor-pointer"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5 text-[#78E2CD]" />
        </button>
      )}
    </div>
  );
}
