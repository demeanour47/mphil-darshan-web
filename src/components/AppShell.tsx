"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AArrowDown,
  AArrowUp,
  BookA,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Compass,
  Flame,
  GraduationCap,
  Home,
  Menu,
  Moon,
  NotebookPen,
  Search,
  Settings,
  Sparkles,
  Sun,
  X,
  Zap,
} from "lucide-react";
import type { SearchHit } from "@/lib/data";
import { useFontScale, useRibbonHidden, useSiteLanguage, useStudyProgress, useThemeMode } from "@/lib/storage";
import { DarshanChatbot } from "@/components/DarshanChatbot";
import { InstallAppControl } from "@/components/InstallAppControl";
import { GlobalWaterHourglassWidget } from "@/components/WaterHourglass";
import { MyNotesOverlay } from "@/components/MyNotesOverlay";
import { openMyNotesDrawer, useMyNotes } from "@/lib/myNotes";

const COURSE_PILLS = [
  { id: "ep705", label: "EP 705", nameNe: "साङ्ख्य-योग", nameEn: "Sankhya-Yoga", color: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30" },
  { id: "ep706", label: "EP 706", nameNe: "न्याय-वैशेषिक", nameEn: "Nyaya-Vaisheshika", color: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30" },
  { id: "ep707", label: "EP 707", nameNe: "मीमांसा-वेदान्त", nameEn: "Mimamsa-Vedanta", color: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30" },
  { id: "ep708", label: "EP 708", nameNe: "विशिष्ट दर्शन", nameEn: "Heterodox & Shaiva", color: "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30" },
  { id: "ep709", label: "EP 709", nameNe: "Writing & Pub.", nameEn: "Writing & Pub.", color: "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30" },
];

export function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { dark, toggleTheme } = useThemeMode();
  const { progress } = useStudyProgress();
  const { lang, isEn, setLang } = useSiteLanguage();
  const { fontScale, canIncrease, canDecrease, increaseFont, decreaseFont, resetFont } = useFontScale();
  const { ribbonHidden, toggleRibbon } = useRibbonHidden();
  const { notes } = useMyNotes();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchHits, setSearchHits] = useState<SearchHit[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Lazy-load the search index only when the user actually opens Search (keeps initial HTML tiny!)
  useEffect(() => {
    if (!searchOpen || searchHits.length > 0 || searchLoading) return;
    setSearchLoading(true);
    fetch("/api/search-index")
      .then((res) => (res.ok ? res.json() : []))
      .then((data: SearchHit[]) => {
        if (Array.isArray(data)) setSearchHits(data);
      })
      .catch(() => {})
      .finally(() => setSearchLoading(false));
  }, [searchOpen, searchHits.length, searchLoading]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileMenuOpen(false);
        setSettingsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filteredHits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchHits.slice(0, 12);
    const terms = q.split(/\s+/).filter(Boolean);
    const results: SearchHit[] = [];
    for (const item of searchHits) {
      const hay = `${item.courseCode} ${item.title} ${item.neTitle || ""} ${item.enTitle || ""} ${item.snippet} ${item.enSnippet || ""}`.toLowerCase();
      if (terms.every((t) => hay.includes(t))) {
        results.push(item);
        if (results.length >= 40) break;
      }
    }
    return results;
  }, [query, searchHits]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-8">
      {/* Microsoft Office-Style Floating Expand Ribbon Tab (when ribbon is manually collapsed) */}
      {ribbonHidden && (
        <div className="no-print fixed top-0 right-4 z-50">
          <button
            type="button"
            onClick={toggleRibbon}
            className="px-3 py-1 rounded-b-xl bg-white/95 dark:bg-slate-900/95 text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 text-[11px] font-extrabold shadow-md border border-t-0 border-slate-300 dark:border-slate-700 backdrop-blur-md inline-flex items-center gap-1 transition-colors"
            aria-label={isEn ? "Show ribbon" : "रिबन देखाउनुहोस्"}
            title={isEn ? "Show Ribbon (Expand Menu)" : "रिबन देखाउनुहोस् (मेनु खोल्नुहोस्)"}
          >
            <ChevronDown className="w-3.5 h-3.5" />
            <span>{isEn ? "Show Ribbon" : "रिबन खोल्नुहोस्"}</span>
          </button>
        </div>
      )}

      {/* Top Sticky Two-Tier Header with Microsoft-Style Collapse Ribbon Chevron */}
      <header
        className={`no-print sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md transition-all duration-200 ${
          ribbonHidden
            ? "max-h-0 overflow-hidden opacity-0 pointer-events-none border-b-0"
            : "max-h-44 opacity-100"
        }`}
      >
        {/* ROW 1: Brand + Centered Search + Minimalist Utility Bar */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Brand */}
          <Link prefetch={false}
            href="/"
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap"
            aria-label="Home"
          >
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 via-rose-500 to-indigo-600 text-white font-bold flex items-center justify-center shadow-sm text-sm shrink-0">
              ॐ
            </span>
            <div className="leading-tight">
              <div className="font-extrabold text-sm sm:text-base tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5 whitespace-nowrap">
                <span>{isEn ? "Prajna-Kosha" : "प्रज्ञा-कोश"}</span>
                <span className="hidden sm:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                  RJU M.Phil. II
                </span>
              </div>
              <div className="hidden sm:block text-[10px] text-slate-500 dark:text-slate-400 whitespace-nowrap">
                {isEn ? "EP 705–709 Simple English Edition" : "EP 705–709 Last-Hour Visual Hub"}
              </div>
            </div>
          </Link>

          {/* Center Wide Global Search Trigger (Desktop/Tablet) */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="hidden md:flex flex-1 max-w-md items-center justify-between gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs text-slate-500 dark:text-slate-400 transition-colors"
            aria-label={isEn ? "Search all topics, glossary & shlokas" : "सबै विषय, शब्दकोश र श्लोक खोज्नुहोस्"}
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">
                {isEn
                  ? "Search topics, glossary, shlokas..."
                  : "विषय, पारिभाषिक शब्द, श्लोक खोज्नुहोस्..."}
              </span>
            </span>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 shrink-0">
              ⌘K
            </kbd>
          </button>

          {/* Right Minimalist Controls: Mobile Search + Language + Settings Popover + Mobile Menu */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Compact Search Icon on Mobile */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="md:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300"
              aria-label={isEn ? "Search" : "खोज्नुहोस्"}
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Global Nepali <-> Simple English Language Switcher */}
            <div
              className="flex items-center rounded-xl border border-indigo-200 dark:border-indigo-700/70 bg-indigo-50/90 dark:bg-indigo-950/50 p-0.5 text-[11px] font-extrabold shrink-0 whitespace-nowrap"
              role="group"
              aria-label="Language choice: Nepali or Simple English"
            >
              <button
                type="button"
                onClick={() => setLang("ne")}
                className={`px-2.5 py-1 rounded-lg transition-colors ${
                  lang === "ne"
                    ? "bg-indigo-600 text-white shadow-2xs"
                    : "text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-800/60"
                }`}
                title="नेपाली संस्करण (Nepali)"
              >
                <span className="sm:hidden">ने</span>
                <span className="hidden sm:inline">नेपाली</span>
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-lg transition-colors ${
                  lang === "en"
                    ? "bg-indigo-600 text-white shadow-2xs"
                    : "text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-800/60"
                }`}
                title="Simple English Version"
              >
                EN
              </button>
            </div>

            {/* Settings Popover Trigger (Font Size, Progress, Theme, Install App) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setSettingsOpen((v) => !v)}
                className={`p-2 rounded-xl border transition-colors flex items-center gap-1 ${
                  settingsOpen
                    ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300"
                    : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
                }`}
                aria-label={isEn ? "Display & App Settings" : "फन्ट, थिम र सेटिङ"}
                title={isEn ? "Font size, theme & progress" : "फन्ट साइज, थिम र प्रगति"}
              >
                <Settings className="w-4 h-4" />
                {fontScale !== 100 && (
                  <span className="hidden sm:inline text-[10px] font-extrabold text-amber-600 dark:text-amber-300">
                    {Math.round(fontScale)}%
                  </span>
                )}
              </button>

              {settingsOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setSettingsOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl p-4 z-50 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {isEn ? "Reading Settings" : "पठन सेटिङ (Settings)"}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSettingsOpen(false)}
                        className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
                        aria-label="Close settings"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Font Size Controls */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
                        <span>{isEn ? "Font Size" : "फन्ट साइज"}</span>
                        <span className="text-amber-700 dark:text-amber-300 font-extrabold">
                          {Math.round(fontScale)}%
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={decreaseFont}
                          disabled={!canDecrease}
                          className="flex-1 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-35 text-xs font-bold flex items-center justify-center gap-1 text-slate-800 dark:text-slate-100"
                        >
                          <AArrowDown className="w-4 h-4" />
                          <span>{isEn ? "Smaller" : "सानो"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={resetFont}
                          className="px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-300"
                        >
                          100%
                        </button>
                        <button
                          type="button"
                          onClick={increaseFont}
                          disabled={!canIncrease}
                          className="flex-1 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-35 text-xs font-bold flex items-center justify-center gap-1 text-slate-800 dark:text-slate-100"
                        >
                          <AArrowUp className="w-4 h-4" />
                          <span>{isEn ? "Larger" : "ठूलो"}</span>
                        </button>
                      </div>
                    </div>

                    {/* Theme Mode */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                        {isEn ? "Appearance" : "थिम (Appearance)"}
                      </span>
                      <button
                        type="button"
                        onClick={toggleTheme}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold flex items-center gap-1.5 text-slate-800 dark:text-amber-300"
                      >
                        {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                        <span>{dark ? (isEn ? "Light Mode" : "उज्यालो मोड") : (isEn ? "Dark Mode" : "डार्क मोड")}</span>
                      </button>
                    </div>

                    {/* Mastery Progress */}
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-slate-700 dark:text-slate-200">
                          {isEn ? "Study Mastery" : "अध्ययन प्रगति"}
                        </span>
                        <span className="text-emerald-700 dark:text-emerald-300 font-extrabold">
                          ✓ {progress.masteredIds.length} / 221
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full transition-all"
                          style={{
                            width: `${Math.min(100, Math.round((progress.masteredIds.length / 221) * 100))}%`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Install App Control */}
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                        {isEn ? "Device App" : "मोबाइल / Mac App"}
                      </span>
                      <InstallAppControl />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Microsoft-Style Collapse Ribbon Chevron Button (^) */}
            <button
              type="button"
              onClick={() => {
                setSettingsOpen(false);
                setMobileMenuOpen(false);
                toggleRibbon();
              }}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
              aria-label={isEn ? "Collapse ribbon" : "रिबन लुकाउनुहोस्"}
              title={isEn ? "Collapse Ribbon (Hide top bars for full-screen reading)" : "रिबन लुकाउनुहोस् (पूर्ण स्क्रिन पठनका लागि)"}
            >
              <ChevronUp className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
              aria-label="Open course menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* ROW 2: Crisp Single-Line Desktop Navigation Strip (zero wrapping at any font zoom) */}
        <div className="hidden lg:block border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/50">
          <nav
            aria-label="Primary Navigation"
            className="max-w-7xl mx-auto px-6 h-11 flex items-center justify-between gap-4 overflow-x-auto thin-scroll whitespace-nowrap"
          >
            {/* Left Group: Home + 5 Courses */}
            <div className="flex items-center gap-1 shrink-0">
              <Link prefetch={false}
                href="/"
                className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                  pathname === "/"
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                }`}
              >
                {isEn ? "Home" : "गृहपृष्ठ"}
              </Link>
              <span className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-1 shrink-0" />
              {COURSE_PILLS.map((c) => (
                <Link prefetch={false}
                  key={c.id}
                  href={`/courses/${c.id}`}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-all border ${
                    pathname === `/courses/${c.id}`
                      ? `${c.color} ring-1 ring-slate-400/50`
                      : "border-transparent text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                  }`}
                >
                  {c.label}
                </Link>
              ))}
            </div>

            {/* Right Group: Study Tools */}
            <div className="flex items-center gap-1 shrink-0">
              <Link prefetch={false}
                href="/visuals"
                className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-colors inline-flex items-center gap-1 ${
                  isActive("/visuals")
                    ? "bg-indigo-600 text-white shadow-2xs"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? "SmartArt" : "स्मार्ट-आर्ट"}</span>
              </Link>
              <Link prefetch={false}
                href="/glossary"
                className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-colors inline-flex items-center gap-1 ${
                  isActive("/glossary")
                    ? "bg-teal-600 text-white shadow-2xs"
                    : "text-teal-700 dark:text-teal-300 hover:bg-teal-100/70 dark:hover:bg-teal-950/50"
                }`}
              >
                <BookA className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? "Glossary" : "शब्दकोश"}</span>
              </Link>
              <Link prefetch={false}
                href="/shlokas"
                className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-colors inline-flex items-center gap-1 ${
                  isActive("/shlokas")
                    ? "bg-amber-600 text-white shadow-2xs"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                }`}
              >
                <Flame className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? "Shlokas" : "श्लोक"}</span>
              </Link>
              <Link prefetch={false}
                href="/notes"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300 text-left"
              >
                <div className="text-xs font-extrabold">
                  📝 {isEn ? `My Notes (${notes.length})` : `मेरा नोट्स (${notes.length})`}
                </div>
                <div className="text-xs font-medium">
                  {isEn ? "Saved Highlights" : "सुरक्षित गरिएका नोट्स"}
                </div>
              </Link>
              <Link prefetch={false}
                href="/cheating-codes"
                className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-colors inline-flex items-center gap-1 ${
                  isActive("/cheating-codes")
                    ? "bg-gradient-to-r from-orange-600 to-rose-600 text-white shadow-2xs"
                    : "text-orange-700 dark:text-orange-300 hover:bg-orange-100/70 dark:hover:bg-orange-950/50"
                }`}
              >
                <Zap className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? "Cheat Codes" : "Cheating Code"}</span>
              </Link>
              <Link prefetch={false}
                href="/notes"
                className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-colors inline-flex items-center gap-1 ${
                  isActive("/notes")
                    ? "bg-amber-600 text-white shadow-2xs"
                    : "text-amber-700 dark:text-amber-300 hover:bg-amber-100/70 dark:hover:bg-amber-950/50"
                }`}
              >
                <NotebookPen className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? "My Notes" : "मेरा नोट्स"}</span>
                {notes.length > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-amber-500/20 text-[10px] font-black">
                    {notes.length}
                  </span>
                )}
              </Link>
              <button
                type="button"
                onClick={openMyNotesDrawer}
                className="px-2 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80"
                title={isEn ? "Open Quick My Notes Side Panel" : "साइडमा मेरा नोट्स खोल्नुहोस्"}
              >
                {isEn ? "Panel" : "प्यानल"}
              </button>
              <Link prefetch={false}
                href="/practice"
                className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-colors inline-flex items-center gap-1 ${
                  isActive("/practice")
                    ? "bg-emerald-600 text-white shadow-2xs"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? "Practice" : "अभ्यास"}</span>
              </Link>
            </div>
          </nav>
        </div>

        {/* Tablet/Mobile Course Strip */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3 py-3 space-y-2 shadow-lg">
            <div className="flex items-center justify-between px-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {isEn ? "All 5 Courses" : "सबै विषय (All 5 Papers)"}
              </div>
              <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-300">
                {isEn ? "Language: Simple English" : "भाषा: नेपाली"}
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {COURSE_PILLS.map((c) => (
                <Link prefetch={false}
                  key={c.id}
                  href={`/courses/${c.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${c.color}`}
                >
                  <div className="text-xs font-extrabold">{c.label}</div>
                  <div className="text-xs font-medium opacity-90">{isEn ? c.nameEn : c.nameNe}</div>
                </Link>
              ))}
              <Link prefetch={false}
                href="/visuals"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-left"
              >
                <div className="text-xs font-extrabold">SmartArts</div>
                <div className="text-xs font-medium">{isEn ? "Diagram Studio" : "सचित्र स्मार्ट-आर्ट"}</div>
              </Link>
              <Link prefetch={false}
                href="/glossary"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl border border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300 text-left"
              >
                <div className="text-xs font-extrabold">📖 {isEn ? "Glossary (100)" : "शब्दकोश (१००)"}</div>
                <div className="text-xs font-medium">{isEn ? "Terms & Infographics" : "पारिभाषिक शब्द र उदाहरण"}</div>
              </Link>
              <Link prefetch={false}
                href="/notes"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300 text-left"
              >
                <div className="text-xs font-extrabold">
                  📝 {isEn ? `My Notes (${notes.length})` : `मेरा नोट्स (${notes.length})`}
                </div>
                <div className="text-xs font-medium">
                  {isEn ? "Saved Highlights" : "सुरक्षित गरिएका नोट्स"}
                </div>
              </Link>
              <Link prefetch={false}
                href="/cheating-codes"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl border border-orange-500/30 bg-orange-500/10 text-orange-700 dark:text-orange-300 text-left col-span-2 sm:col-span-1"
              >
                <div className="text-xs font-extrabold">🔥 Cheat Codes</div>
                <div className="text-xs font-medium">{isEn ? "Exam Memory Hacks" : "परीक्षा ट्रिक र सूत्र"}</div>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-0">{children}</main>

      {/* Global Highlight-to-Save & Slide-Out My Notes Overlay */}
      <MyNotesOverlay />

      {/* Global Live Water-Hourglass Reading Tracker */}
      <GlobalWaterHourglassWidget />

      {/* Global Grounded AI Assistant */}
      <DarshanChatbot />

      {/* Mobile Bottom Dock Navigation */}
      <nav
        aria-label="Mobile Navigation"
        className="no-print md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md px-1 pt-1 safe-pb-dock grid grid-cols-6 gap-0.5 text-[10px] font-bold shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
      >
        <Link prefetch={false}
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className={`flex flex-col items-center justify-center min-h-[46px] py-1.5 rounded-xl touch-manipulation select-none active:scale-95 active:bg-slate-100 dark:active:bg-slate-800 transition ${
            pathname === "/" ? "text-amber-600 dark:text-amber-400" : "text-slate-600 dark:text-slate-300"
          }`}
        >
          <Home className="w-4 h-4 mb-0.5" />
          <span>{isEn ? "Home" : "गृह"}</span>
        </Link>
        <Link prefetch={false}
          href="/visuals"
          onClick={() => setMobileMenuOpen(false)}
          className={`flex flex-col items-center justify-center min-h-[46px] py-1.5 rounded-xl touch-manipulation select-none active:scale-95 active:bg-slate-100 dark:active:bg-slate-800 transition ${
            isActive("/visuals") ? "text-indigo-600 dark:text-indigo-400" : "text-slate-600 dark:text-slate-300"
          }`}
        >
          <Compass className="w-4 h-4 mb-0.5" />
          <span>{isEn ? "Visuals" : "कला"}</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className={`flex flex-col items-center justify-center min-h-[46px] py-1.5 rounded-xl touch-manipulation select-none active:scale-95 active:bg-slate-100 dark:active:bg-slate-800 transition ${
            mobileMenuOpen || isActive("/courses")
              ? "text-rose-600 dark:text-rose-400"
              : "text-slate-600 dark:text-slate-300"
          }`}
        >
          <BookOpen className="w-4 h-4 mb-0.5" />
          <span>{isEn ? "Courses" : "५ विषय"}</span>
        </button>
        <Link prefetch={false}
          href="/cheating-codes"
          onClick={() => setMobileMenuOpen(false)}
          className={`flex flex-col items-center justify-center min-h-[46px] py-1.5 rounded-xl touch-manipulation select-none active:scale-95 active:bg-slate-100 dark:active:bg-slate-800 transition ${
            isActive("/cheating-codes") ? "text-orange-600 dark:text-orange-400" : "text-slate-600 dark:text-slate-300"
          }`}
        >
          <Zap className="w-4 h-4 mb-0.5" />
          <span>{isEn ? "Cheats" : "कोड"}</span>
        </Link>
        <Link prefetch={false}
          href="/shlokas"
          onClick={() => setMobileMenuOpen(false)}
          className={`flex flex-col items-center justify-center min-h-[46px] py-1.5 rounded-xl touch-manipulation select-none active:scale-95 active:bg-slate-100 dark:active:bg-slate-800 transition ${
            isActive("/shlokas") ? "text-amber-600 dark:text-amber-400" : "text-slate-600 dark:text-slate-300"
          }`}
        >
          <Flame className="w-4 h-4 mb-0.5" />
          <span>{isEn ? "Shlokas" : "श्लोक"}</span>
        </Link>
        <Link prefetch={false}
          href="/practice"
          onClick={() => setMobileMenuOpen(false)}
          className={`flex flex-col items-center justify-center min-h-[46px] py-1.5 rounded-xl touch-manipulation select-none active:scale-95 active:bg-slate-100 dark:active:bg-slate-800 transition ${
            isActive("/practice") ? "text-emerald-600 dark:text-emerald-400" : "text-slate-600 dark:text-slate-300"
          }`}
        >
          <GraduationCap className="w-4 h-4 mb-0.5" />
          <span>{isEn ? "Practice" : "अभ्यास"}</span>
        </Link>
      </nav>

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-start justify-center p-3 sm:p-8 pt-12"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isEn
                    ? "Search in English, Sanskrit or Nepali (e.g. Satkaryavada, Apurva, Syadvada, IMRaD)..."
                    : "नेपाली, संस्कृत वा English शब्द खोज्नुहोस् (उदा. सत्कार्यवाद, Apurva, Syadvada, IMRaD, CRAAP)..."
                }
                className="w-full bg-transparent text-sm sm:text-base outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 p-2">
              {searchLoading ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  {isEn ? "Loading search index..." : "खोज सूचकाङ्क लोड हुँदैछ..."}
                </div>
              ) : filteredHits.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  {isEn
                    ? "No matching topics found. Try another keyword in English, Sanskrit, or Nepali."
                    : "कुनै नतिजा भेटिएन। अरू शब्द वा English/Sanskrit मूल शब्द राखी प्रयास गर्नुहोस्।"}
                </div>
              ) : (
                filteredHits.map((hit) => {
                  const displayTitle = isEn ? hit.enTitle || hit.title : hit.neTitle || hit.title;
                  const secondaryTitle = isEn
                    ? hit.title !== displayTitle
                      ? hit.title
                      : undefined
                    : hit.neTitle && hit.title !== hit.neTitle
                      ? hit.neTitle
                      : undefined;
                  const displaySnippet = isEn ? hit.enSnippet || hit.snippet : hit.snippet;

                  return (
                    <Link prefetch={false}
                      key={`${hit.kind}-${hit.id}`}
                      href={hit.href}
                      onClick={() => setSearchOpen(false)}
                      className="block p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300">
                          {hit.courseCode}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {isEn
                            ? hit.kind === "shloka"
                              ? "Shloka / Sutra"
                              : hit.kind === "glossary"
                                ? "Glossary Term"
                                : hit.kind === "syllabus"
                                  ? "Main Syllabus"
                                  : hit.kind === "cheat"
                                    ? "Cheat Code"
                                    : "Last-Hour Q&A"
                            : hit.kind === "shloka"
                              ? "श्लोक / सूत्र"
                              : hit.kind === "glossary"
                                ? "पारिभाषिक शब्दकोश"
                                : hit.kind === "syllabus"
                                  ? "मुख्य पाठ्यक्रम"
                                  : hit.kind === "cheat"
                                    ? "Cheating Code"
                                    : "अन्तिम घण्टा प्रश्नोत्तर"}
                        </span>
                        {hit.marks && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                            {isEn ? `${hit.marks} Marks` : `${hit.marks} अङ्क`}
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white line-clamp-1">
                        {displayTitle}
                      </div>
                      {secondaryTitle && (
                        <div className="text-xs font-medium text-sky-700 dark:text-sky-300 line-clamp-1">
                          {secondaryTitle}
                        </div>
                      )}
                      <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">
                        {displaySnippet}
                      </div>
                    </Link>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
