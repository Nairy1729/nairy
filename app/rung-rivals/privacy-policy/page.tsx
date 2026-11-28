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
  Moon,
  Trash2,
  Globe,
  Store
} from "lucide-react";

interface SectionItem {
  id: string;
  number: string;
  title: string;
}

const SECTIONS: SectionItem[] = [
  { id: "introduction", number: "01", title: "1. Introduction & Application Overview" },
  { id: "offline-gameplay", number: "02", title: "2. Offline Game Modes & Mechanics" },
  { id: "local-data-storage", number: "03", title: "3. What Data Is Handled & Local Storage" },
  { id: "data-removal", number: "04", title: "4. How to Remove Your Data" },
  { id: "information-not-collected", number: "05", title: "5. Information We Do Not Collect" },
  { id: "network-and-rooms", number: "06", title: "6. Network Access & Online Rooms Status" },
  { id: "store-separation", number: "07", title: "7. PhonePe Appstore Platform Separation" },
  { id: "third-party-sdks", number: "08", title: "8. Advertising, Analytics & Third-Party SDKs" },
  { id: "security-retention", number: "09", title: "9. Data Security & Retention" },
  { id: "childrens-privacy", number: "10", title: "10. Children's Privacy" },
  { id: "user-rights-and-contact", number: "11", title: "11. User Rights & Contact Information" },
  { id: "policy-updates", number: "12", title: "12. Policy Updates & Effective Date" }
];

export default function RungRivalsPrivacyPolicyPage() {
  const [activeSection, setActiveSection] = useState<string>("introduction");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);

      // Active section scroll spy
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
    <div className="min-h-screen bg-[#000319] text-white selection:bg-[#23634e]/40 selection:text-white relative">
      {/* Subtle Background Grid Texture */}
      <div className="fixed inset-0 bg-grid-pattern opacity-20 pointer-events-none z-0" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#23634e]/15 via-[#23634e]/5 to-transparent blur-[120px] pointer-events-none z-0" />

      {/* Top Header / Nav */}
      <header className="sticky top-0 z-40 bg-[#000319]/90 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Left: Back to Portfolio */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white/70 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-[#2ECC71]" />
            <span>Back to Portfolio</span>
            <span className="hidden sm:inline text-white/30 font-mono text-xs">(knairy.ink)</span>
          </Link>

          {/* Center: Rung Rivals Word Tile Badges */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            {[
              { char: "R", color: "bg-[#23634e] border-[#2ECC71]/40 text-white" },
              { char: "U", color: "bg-[#23634e] border-[#2ECC71]/40 text-white" },
              { char: "N", color: "bg-[#23634e] border-[#2ECC71]/40 text-white" },
              { char: "G", color: "bg-[#154735] border-[#2ECC71]/60 text-[#2ECC71]" }
            ].map((tile, i) => (
              <span
                key={i}
                className={`w-6 h-6 sm:w-7 sm:h-7 rounded flex items-center justify-center font-mono font-bold text-[10px] sm:text-xs border shadow-sm ${tile.color}`}
              >
                {tile.char}
              </span>
            ))}
            <span className="ml-2 font-mono text-xs sm:text-sm font-bold tracking-wider text-white hidden md:inline">
              RUNG RIVALS
            </span>
          </div>

          {/* Right: Platform Badge & Mobile TOC Toggle */}
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.1] text-[11px] font-mono text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2ECC71]" />
              <span>PhonePe Appstore Listing</span>
            </span>

            {/* Mobile TOC Button */}
            <button
              onClick={() => setMobileTocOpen(!mobileTocOpen)}
              className="lg:hidden p-2 rounded-lg bg-white/[0.05] border border-white/[0.1] text-white/80 hover:text-white"
              aria-label="Toggle Table of Contents"
            >
              {mobileTocOpen ? <X className="w-5 h-5 text-[#2ECC71]" /> : <Menu className="w-5 h-5 text-white/80" />}
            </button>
          </div>
        </div>

        {/* Mobile TOC Dropdown */}
        {mobileTocOpen && (
          <div className="lg:hidden bg-[#0e101f] border-b border-white/[0.1] px-4 py-4 max-h-[60vh] overflow-y-auto">
            <div className="text-xs font-mono uppercase tracking-wider text-[#2ECC71] font-semibold mb-3">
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
                      ? "bg-[#23634e]/30 text-[#2ECC71] font-bold"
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
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#23634e]/20 border border-[#23634e]/50 text-emerald-300 text-xs font-mono mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2ECC71]" />
              <span>Official Privacy Policy</span>
              <span className="text-white/40">•</span>
              <span>PhonePe Appstore Release</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Rung Rivals Privacy Policy
            </h1>

            <p className="text-base sm:text-lg text-white/70 font-light leading-relaxed mb-6">
              Official privacy documentation for <strong>Rung Rivals</strong>, an offline English word-ladder puzzle game created and published by independent developer <strong>Narendra Kumar</strong> for the PhonePe Appstore.
            </p>

            {/* Document Metadata Chips */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-white/50 border-t border-white/[0.08] pt-4">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#2ECC71]" />
                <span>Effective Date: <strong className="text-white">November 28, 2026</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5 text-[#2ECC71]" />
                <span>Package ID: <strong className="text-white font-mono">com.wordladder.duel</strong></span>
              </div>
              <div>
                <span>Platform: <strong className="text-white">Android (PhonePe Appstore)</strong></span>
              </div>
              <div>
                <span>Publisher: <strong className="text-white">Narendra Kumar</strong></span>
              </div>
            </div>

            {/* Core Privacy Highlights Card */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { title: "100% Offline Release", desc: "No remote server connections", icon: HardDrive },
                { title: "Zero Advertisements", desc: "No AdMob or tracking SDKs", icon: XCircle },
                { title: "No Accounts Required", desc: "No logins or personal data", icon: Lock },
                { title: "On-Device Storage", desc: "Data stays in app storage", icon: Database }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] flex flex-col justify-between"
                >
                  <item.icon className="w-4 h-4 text-[#2ECC71] mb-2" />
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
            <div className="text-xs font-mono uppercase tracking-wider text-[#2ECC71] font-semibold mb-4 flex items-center gap-2">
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
                        ? "bg-[#23634e]/20 text-[#2ECC71] font-semibold border-l-2 border-[#2ECC71] pl-2.5"
                        : "text-white/60 hover:text-white hover:bg-white/[0.03]"
                    }`}
                  >
                    <span className={`text-[10px] shrink-0 mt-0.5 ${isActive ? "text-[#2ECC71]" : "text-white/30"}`}>
                      {sec.number}
                    </span>
                    <span className="leading-snug">{sec.title.replace(/^\d+\.\s*/, "")}</span>
                  </a>
                );
              })}
            </nav>

            {/* Quick Contact Card */}
            <div className="mt-8 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.08]">
              <div className="text-xs font-bold text-white mb-1">Developer Inquiries</div>
              <p className="text-[11px] text-white/60 mb-3 leading-relaxed">
                Have a privacy question, compliance review, or data inquiry?
              </p>
              <button
                onClick={copyEmail}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#23634e]/20 border border-[#23634e]/50 text-xs font-mono text-emerald-300 hover:bg-[#23634e]/30 transition-colors cursor-pointer"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? "Email Copied!" : "Copy Developer Email"}</span>
              </button>
            </div>
          </aside>

          {/* Main Document Body */}
          <main className="flex-1 max-w-4xl space-y-16 text-white/85 text-sm sm:text-base leading-relaxed">

            {/* 1. Introduction and Application Overview */}
            <section id="introduction" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#2ECC71] uppercase tracking-wider font-semibold">
                <span>01</span>
                <span>/</span>
                <span>Overview</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                1. Introduction & Application Overview
              </h2>
              <p>
                Welcome to <strong>Rung Rivals</strong> (&quot;the Game&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), an offline-first English word-ladder puzzle game developed and published by independent software engineer <strong>Narendra Kumar</strong>.
              </p>
              <p>
                Inspired by Lewis Carroll&apos;s classical <em>Doublets</em> puzzle and head-to-head word transformation challenges, Rung Rivals tasks players with transforming a starting word into a target word (for example, <code className="text-[#2ECC71] bg-black/40 px-1.5 py-0.5 rounded font-mono text-xs">SOFT → HARD</code>) by substituting exactly one letter per move while forming valid dictionary words.
              </p>
              <p>
                This Privacy Policy describes our straightforward data practices for the <strong>PhonePe Appstore release</strong> of Rung Rivals. In short: Rung Rivals is an offline game that runs locally on your Android device. We do not operate user accounts, we do not transmit personal data, we do not run advertisements or tracking analytics, and we respect your device privacy unconditionally.
              </p>

              <div className="overflow-x-auto rounded-xl border border-white/[0.08] mt-4">
                <table className="w-full text-xs font-mono text-left">
                  <thead className="bg-white/[0.04] text-white/70 uppercase">
                    <tr>
                      <th className="px-4 py-3">Property</th>
                      <th className="px-4 py-3">Specification / Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-white/80">
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-emerald-300">Application Name</td>
                      <td className="px-4 py-2.5">Rung Rivals</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-emerald-300">Package Identifier</td>
                      <td className="px-4 py-2.5 font-mono text-xs">com.wordladder.duel</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-emerald-300">Release Distribution</td>
                      <td className="px-4 py-2.5">PhonePe Appstore (Android)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-emerald-300">Publisher / Developer</td>
                      <td className="px-4 py-2.5">Narendra Kumar (Independent Developer)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-emerald-300">Publisher Website</td>
                      <td className="px-4 py-2.5">
                        <a href="https://knairy.ink" target="_blank" rel="noopener noreferrer" className="text-[#2ECC71] hover:underline">
                          https://knairy.ink
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-emerald-300">Contact Email</td>
                      <td className="px-4 py-2.5">narendra.kumarvg2@gmail.com</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 2. Offline Game Modes & Mechanics */}
            <section id="offline-gameplay" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#2ECC71] uppercase tracking-wider font-semibold">
                <span>02</span>
                <span>/</span>
                <span>Gameplay Modes</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                2. Offline Game Modes & Mechanics
              </h2>
              <p>
                The PhonePe Appstore release of Rung Rivals operates completely offline without requiring an active internet connection. All game mechanics, dictionaries, and puzzle algorithms are executed locally on your hardware.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-2">
                  <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                    <span className="text-[#2ECC71] font-mono text-base">⇄</span>
                    <span>Pass & Play</span>
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed">
                    Turn-based, two-player duel on a single shared physical device. Players pass the phone back and forth on alternating turns without sending any data over the network.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-2">
                  <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                    <span className="text-[#2ECC71] font-mono text-base">▣</span>
                    <span>Vs. Computer</span>
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed">
                    Single-player mode playing against an on-device AI algorithm across Easy, Medium, and Hard difficulty levels. Pathfinding and move evaluations run entirely in local memory.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-2">
                  <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                    <span className="text-[#2ECC71] font-mono text-base">◫</span>
                    <span>Daily Ladder</span>
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed">
                    A daily word ladder challenge generated deterministically based on the device&apos;s local calendar date. Solved locally with zero leaderboard uploads or server queries.
                  </p>
                </div>
              </div>
            </section>

            {/* 3. What Data Is Handled & Local Storage */}
            <section id="local-data-storage" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#2ECC71] uppercase tracking-wider font-semibold">
                <span>03</span>
                <span>/</span>
                <span>Local Storage</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                3. What Data Is Handled & Local Storage
              </h2>
              <p>
                Rung Rivals stores a minimal set of gameplay and interface preferences strictly on your device using standard HTML5 Web Storage (<code className="text-[#2ECC71] bg-black/40 px-1 py-0.5 rounded font-mono text-xs">localStorage</code>) within the application&apos;s sandboxed Android container:
              </p>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
                    <Volume2 className="w-4 h-4 text-[#2ECC71]" />
                    <span>Sound Preference (<code className="text-[#2ECC71] bg-black/40 px-1 py-0.5 rounded font-mono text-xs">ladder-sound</code>)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Stores your audio toggle preference (<code className="text-emerald-300 font-mono text-xs">&apos;on&apos;</code> or <code className="text-emerald-300 font-mono text-xs">&apos;off&apos;</code>) for the game&apos;s synthetic sound effects.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
                    <Moon className="w-4 h-4 text-[#2ECC71]" />
                    <span>Theme Preference (<code className="text-[#2ECC71] bg-black/40 px-1 py-0.5 rounded font-mono text-xs">ladder-theme</code>)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Stores your chosen visual appearance (<code className="text-emerald-300 font-mono text-xs">&apos;light&apos;</code> or <code className="text-emerald-300 font-mono text-xs">&apos;dark&apos;</code> mode) so the whiteboard interface persists across launches.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
                    <Database className="w-4 h-4 text-[#2ECC71]" />
                    <span>Latest Local Match State (<code className="text-[#2ECC71] bg-black/40 px-1 py-0.5 rounded font-mono text-xs">ladder-local-match-v1</code>)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Saves the active board word, target word, round score, move history, and timestamps for your ongoing Pass &amp; Play or Vs. Computer match so you can resume where you left off.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
                    <Calendar className="w-4 h-4 text-[#2ECC71]" />
                    <span>Daily Puzzle Progress (<code className="text-[#2ECC71] bg-black/40 px-1 py-0.5 rounded font-mono text-xs">ladder-daily:YYYY-MM-DD</code>)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Records whether you completed today&apos;s Daily Ladder puzzle and the moves submitted for that specific date.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-xs text-emerald-200/90 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2ECC71] shrink-0 mt-0.5" />
                <span>
                  <strong>Strictly Local:</strong> None of these keys or values are ever synchronized to external servers, cloud databases, or third-party storage. They remain confined inside the Android application sandbox.
                </span>
              </div>
            </section>

            {/* 4. How to Remove Your Data */}
            <section id="data-removal" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#2ECC71] uppercase tracking-wider font-semibold">
                <span>04</span>
                <span>/</span>
                <span>Data Control</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                4. How to Remove Your Data
              </h2>
              <p>
                Because all preferences, match history, and daily progress reside exclusively on your physical device, you can delete 100% of your data at any time without submitting a request or contacting support:
              </p>

              <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-3">
                <div className="text-sm font-bold text-white flex items-center gap-2">
                  <Trash2 className="w-4 h-4 text-[#2ECC71]" />
                  <span>Clearing Data via Android System Settings</span>
                </div>
                <ol className="text-xs sm:text-sm text-white/70 space-y-2 list-decimal list-inside leading-relaxed">
                  <li>Open the <strong>Settings</strong> app on your Android device.</li>
                  <li>Navigate to <strong>Apps</strong> (or <strong>Apps &amp; Notifications &gt; See all apps</strong>).</li>
                  <li>Scroll and tap <strong>Rung Rivals</strong>.</li>
                  <li>Select <strong>Storage &amp; cache</strong>.</li>
                  <li>Tap <strong>Clear storage</strong> (or <strong>Clear data</strong>).</li>
                </ol>
                <p className="text-xs text-white/60 pt-2 border-t border-white/[0.06]">
                  Performing this action immediately purges all saved match states, daily progress, and sound/theme preferences. Alternatively, <strong>uninstalling the application</strong> automatically causes Android to delete all local app data completely.
                </p>
              </div>
            </section>

            {/* 5. Information We Do Not Collect */}
            <section id="information-not-collected" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#2ECC71] uppercase tracking-wider font-semibold">
                <span>05</span>
                <span>/</span>
                <span>Zero Collection</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                5. Information We Do Not Collect
              </h2>
              <p>
                Rung Rivals was built as a clean, classical puzzle game. We purposefully refrain from collecting any information that could identify you or monitor your device:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-mono">
                {[
                  { label: "No Account Credentials", desc: "No usernames, emails, passwords, phone numbers, or social logins" },
                  { label: "No Sensitive Device Sensors", desc: "Zero access to camera, microphone, GPS location, or gyroscope" },
                  { label: "No Personal Contacts", desc: "No address book, contacts list, or phone directory permissions" },
                  { label: "No Hardware / Ad IDs", desc: "Zero tracking of IMEI, Android ID, MAC address, or GAID" },
                  { label: "No Financial Data", desc: "Free game with zero in-app purchases, microtransactions, or cards" },
                  { label: "No Analytics Telemetry", desc: "No event tracking, behavioral telemetry, session logs, or heatmaps" }
                ].map((item, i) => (
                  <div key={i} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-2.5">
                    <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white text-xs">{item.label}</div>
                      <div className="text-[11px] text-white/50 mt-0.5">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. Network Access & Online Rooms Status */}
            <section id="network-and-rooms" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#2ECC71] uppercase tracking-wider font-semibold">
                <span>06</span>
                <span>/</span>
                <span>Network Architecture</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                6. Network Access & Online Rooms Status
              </h2>
              <p>
                We believe in complete architectural transparency regarding network permissions and backend configurations:
              </p>

              <div className="space-y-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-3">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
                    <Globe className="w-4 h-4 text-[#2ECC71]" />
                    <span>Live Online Rooms Are Disabled in This Release</span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    The underlying Rung Rivals source repository includes optional architectural scaffolding for multi-device rooms backed by Supabase. However, in this PhonePe Appstore release:
                  </p>
                  <ul className="text-xs sm:text-sm text-white/70 space-y-1.5 list-disc list-inside">
                    <li>No Supabase project URLs, API keys, or remote credentials are configured.</li>
                    <li>The <strong className="text-white">&quot;Online Room&quot;</strong> option is completely hidden and disabled on native Android builds.</li>
                    <li>The game makes <strong>zero network requests to Supabase</strong> or any remote database.</li>
                  </ul>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-3">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
                    <Smartphone className="w-4 h-4 text-[#2ECC71]" />
                    <span>Android Manifest Permission Disclosure</span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    The compiled <code className="text-emerald-300 font-mono text-xs">AndroidManifest.xml</code> contains the standard <code className="text-[#2ECC71] bg-black/40 px-1 py-0.5 rounded font-mono text-xs">android.permission.INTERNET</code> permission declaration generated by the Apache Capacitor container framework. Despite this manifest entry, the game logic runs 100% locally from bundled assets, performs no background telemetry, and transmits zero bytes over the internet.
                  </p>
                </div>
              </div>
            </section>

            {/* 7. PhonePe Appstore Platform Separation */}
            <section id="store-separation" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#2ECC71] uppercase tracking-wider font-semibold">
                <span>07</span>
                <span>/</span>
                <span>Store Separation</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                7. PhonePe Appstore Platform Separation
              </h2>
              <p>
                Rung Rivals is distributed to Android users through the <strong>PhonePe Appstore</strong>. It is important to distinguish the game&apos;s own independent data practices from the platform practices of the store:
              </p>

              <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
                  <Store className="w-4 h-4 text-[#2ECC71]" />
                  <span>Platform Data Handled by PhonePe</span>
                </div>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  When you browse, download, install, or update Rung Rivals via the PhonePe Appstore, PhonePe may process account information, device identifiers, IP addresses, and installation statistics as part of operating its application distribution service.
                </p>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  Any such platform-level processing is governed independently by the PhonePe Appstore&apos;s own privacy policy. Rung Rivals does not receive, access, or control any of your PhonePe user credentials or store account details.
                </p>
              </div>
            </section>

            {/* 8. Advertising, Analytics & Third-Party SDKs */}
            <section id="third-party-sdks" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#2ECC71] uppercase tracking-wider font-semibold">
                <span>08</span>
                <span>/</span>
                <span>Third-Party Audits</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                8. Advertising, Analytics & Third-Party SDKs
              </h2>
              <p>
                The PhonePe Appstore release contains <strong>zero third-party commercial SDKs</strong>:
              </p>

              <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
                <table className="w-full text-xs font-mono text-left">
                  <thead className="bg-white/[0.04] text-white/70 uppercase">
                    <tr>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-white/80">
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-white">Advertising Networks (e.g. AdMob, Unity Ads)</td>
                      <td className="px-4 py-2.5 text-emerald-400 font-bold">None (0%)</td>
                      <td className="px-4 py-2.5">No video ads, interstitial banners, or advertising identifiers</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-white">Analytics / Telemetry (e.g. Firebase, Mixpanel)</td>
                      <td className="px-4 py-2.5 text-emerald-400 font-bold">None (0%)</td>
                      <td className="px-4 py-2.5">No user tracking, retention profiling, or telemetry logging</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-white">In-App Billing (IAP)</td>
                      <td className="px-4 py-2.5 text-emerald-400 font-bold">None (0%)</td>
                      <td className="px-4 py-2.5">Completely free game with no paywalls or microtransactions</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-white">External Fonts &amp; Audio CDNs</td>
                      <td className="px-4 py-2.5 text-emerald-400 font-bold">None (0%)</td>
                      <td className="px-4 py-2.5">All fonts are system fonts; audio is generated using Web Audio API</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-white">Dictionary Lexicon</td>
                      <td className="px-4 py-2.5 text-emerald-400 font-bold">Bundled Locally</td>
                      <td className="px-4 py-2.5">1,027 three-letter and 3,942 four-letter words bundled in APK</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 9. Data Security & Retention */}
            <section id="security-retention" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#2ECC71] uppercase tracking-wider font-semibold">
                <span>09</span>
                <span>/</span>
                <span>Security</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                9. Data Security & Retention
              </h2>
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                  <h3 className="font-bold text-white text-xs sm:text-sm">Android Operating System Sandboxing</h3>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Data security is enforced directly by the Android platform architecture. The operating system assigns Rung Rivals an isolated Linux user ID (UID) and sandboxed file storage, preventing other applications installed on your phone from accessing your match history or settings.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                  <h3 className="font-bold text-white text-xs sm:text-sm">Data Retention &amp; Local Lifecycle</h3>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    We retain zero data on external servers. Locally stored preferences and game states remain on your device only until you clear application storage or uninstall the game (subject to any device-level Android backup settings you choose to enable on your device, as standard Android manifest backup support is enabled).
                  </p>
                </div>
              </div>
            </section>

            {/* 10. Children's Privacy */}
            <section id="childrens-privacy" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#2ECC71] uppercase tracking-wider font-semibold">
                <span>10</span>
                <span>/</span>
                <span>Child Protection</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                10. Children&apos;s Privacy
              </h2>
              <p>
                Rung Rivals is an educational word transformation game suitable for players of all ages, including children, students, and puzzle fans.
              </p>
              <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-2 text-xs sm:text-sm text-white/70 leading-relaxed">
                <p>
                  Rung Rivals does not knowingly collect personal information from anyone, including children, because the application collects no personal information at all:
                </p>
                <ul className="space-y-1.5 list-disc list-inside">
                  <li>We do not collect personal information from children or adults.</li>
                  <li>We do not feature behavioral targeting, profiling, or third-party advertisements.</li>
                  <li>We do not include in-app purchases, microtransactions, or chat functionalities.</li>
                  <li>All word pairs and dictionary entries are curated for general audiences.</li>
                </ul>
              </div>
            </section>

            {/* 11. User Rights & Contact Information */}
            <section id="user-rights-and-contact" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#2ECC71] uppercase tracking-wider font-semibold">
                <span>11</span>
                <span>/</span>
                <span>Rights & Contact</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                11. User Rights & Contact Information
              </h2>
              <p>
                Because Rung Rivals stores preferences and game progress strictly on your device and operates without external publisher servers, you maintain direct control to access, manage, or erase all stored game data on your phone at any time through Android&apos;s app storage settings or by uninstalling the game.
              </p>

              {/* Developer Contact Card */}
              <div className="mt-6 p-5 rounded-2xl bg-gradient-to-br from-[#23634e]/20 via-[#23634e]/5 to-transparent border border-[#23634e]/50 space-y-3">
                <div className="text-base font-bold text-white flex items-center gap-2">
                  <Mail className="w-5 h-5 text-[#2ECC71]" />
                  <span>Publisher Contact & Inquiries</span>
                </div>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  For questions regarding this Privacy Policy, PhonePe Appstore compliance, or developer verifications, please contact:
                </p>
                <div className="space-y-1 text-xs font-mono text-white/70">
                  <div>Publisher: <strong className="text-white">Narendra Kumar</strong></div>
                  <div>Website: <a href="https://knairy.ink" className="text-[#2ECC71] hover:underline">https://knairy.ink</a></div>
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2">
                  <button
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#23634e] text-white font-mono font-bold text-xs hover:bg-[#154735] border border-[#2ECC71]/40 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-[#2ECC71]" /> : <Copy className="w-4 h-4 text-emerald-300" />}
                    <span>{copiedEmail ? "Email Copied to Clipboard!" : "Copy: narendra.kumarvg2@gmail.com"}</span>
                  </button>
                  <a
                    href="mailto:narendra.kumarvg2@gmail.com?subject=Rung%20Rivals%20Privacy%20Inquiry"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-300 hover:text-white underline"
                  >
                    Send Direct Email
                  </a>
                </div>
              </div>
            </section>

            {/* 12. Policy Updates & Effective Date */}
            <section id="policy-updates" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#2ECC71] uppercase tracking-wider font-semibold">
                <span>12</span>
                <span>/</span>
                <span>Revisions</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                12. Policy Updates & Effective Date
              </h2>
              <p>
                We may periodically update this policy to reflect any future enhancements or regulatory requirements. Any modifications will be posted directly to this public URL (<code className="text-[#2ECC71] bg-black/40 px-1 py-0.5 rounded font-mono text-xs">https://knairy.ink/rung-rivals/privacy-policy</code>) with a revised effective date.
              </p>
              <p>
                Because Rung Rivals contains no background communication channels, the offline release will never retroactively collect data.
              </p>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs font-mono text-white/60 space-y-1">
                <div>Document Version: 1.0.0 (PhonePe Appstore Release)</div>
                <div>Effective Date: November 28, 2026</div>
                <div>Status: Current &amp; Active</div>
              </div>
            </section>

            {/* Footer Navigation */}
            <div className="border-t border-white/[0.1] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/50">
              <div className="flex items-center gap-3">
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
          className="fixed bottom-8 right-8 z-50 p-3 rounded-full bg-[#23634e] text-white shadow-xl shadow-black/50 hover:bg-[#154735] border border-[#2ECC71]/40 transition-all transform hover:scale-105 cursor-pointer"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5 text-[#2ECC71]" />
        </button>
      )}
    </div>
  );
}
