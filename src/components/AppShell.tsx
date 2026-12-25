"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AArrowDown,
  AArrowUp,
  BookA,
  BookOpen,
  Compass,
  Flame,
  GraduationCap,
  Home,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
  Zap,
} from "lucide-react";
import type { SearchHit } from "@/lib/data";
import { useFontScale, useSiteLanguage, useStudyProgress, useThemeMode } from "@/lib/storage";
import { DarshanChatbot } from "@/components/DarshanChatbot";
import { InstallAppControl } from "@/components/InstallAppControl";

const COURSE_PILLS = [
  { id: "ep705", label: "EP 705", nameNe: "साङ्ख्य-योग", nameEn: "Sankhya-Yoga", color: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30" },
  { id: "ep706", label: "EP 706", nameNe: "न्याय-वैशेषिक", nameEn: "Nyaya-Vaisheshika", color: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30" },
  { id: "ep707", label: "EP 707", nameNe: "मीमांसा-वेदान्त", nameEn: "Mimamsa-Vedanta", color: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30" },
  { id: "ep708", label: "EP 708", nameNe: "विशिष्ट दर्शन", nameEn: "Heterodox & Shaiva", color: "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30" },
  { id: "ep709", label: "EP 709", nameNe: "Writing & Pub.", nameEn: "Writing & Pub.", color: "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30" },
];

export function AppShell({
  children,
  searchHits,
}: {
  children: React.ReactNode;
  searchHits: SearchHit[];
}) {
  const pathname = usePathname();
  const { dark, toggleTheme } = useThemeMode();
  const { progress } = useStudyProgress();
  const { lang, isEn, setLang } = useSiteLanguage();
  const { fontScale, canIncrease, canDecrease, increaseFont, decreaseFont, resetFont } = useFontScale();

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileMenuOpen(false);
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
      {/* Top Sticky Navbar */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/"
              className="flex items-center gap-2 group shrink-0"
              aria-label="Home"
            >
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 via-rose-500 to-indigo-600 text-white font-bold flex items-center justify-center shadow-sm text-sm">
                ॐ
              </span>
              <div className="leading-tight">
                <div className="font-bold text-sm sm:text-base tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                  {isEn ? "Prajna-Kosha" : "प्रज्ञा-कोश"}
                  <span className="hidden sm:inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                    RJU M.Phil. II
                  </span>
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[120px] sm:max-w-none">
                  {isEn ? "EP 705–709 Simple English Edition" : "EP 705–709 Last-Hour Visual Hub"}
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
            <Link
              href="/"
              className={`px-2.5 py-1.5 rounded-lg transition-colors ${
                pathname === "/"
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-semibold"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {isEn ? "Home" : "गृहपृष्ठ"}
            </Link>
            <Link
              href="/visuals"
              className={`px-2.5 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
                isActive("/visuals")
                  ? "bg-indigo-600 text-white font-semibold"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {isEn ? "Diagram Studio" : "सचित्र स्मार्ट-आर्ट"}
            </Link>
            {COURSE_PILLS.map((c) => (
              <Link
                key={c.id}
                href={`/courses/${c.id}`}
                className={`px-2 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                  pathname === `/courses/${c.id}`
                    ? `${c.color} ring-2 ring-offset-1 ring-slate-400/50`
                    : "border-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {c.label}
              </Link>
            ))}
            <Link
              href="/glossary"
              className={`px-2.5 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
                isActive("/glossary")
                  ? "bg-teal-600 text-white font-semibold"
                  : "text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40 font-semibold"
              }`}
            >
              <BookA className="w-3.5 h-3.5" />
              {isEn ? "Glossary" : "शब्दकोश"}
            </Link>
            <Link
              href="/shlokas"
              className={`px-2.5 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
                isActive("/shlokas")
                  ? "bg-amber-600 text-white font-semibold"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              {isEn ? "Shlokas (123)" : "श्लोक (१२३)"}
            </Link>
            <Link
              href="/cheating-codes"
              className={`px-2.5 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
                isActive("/cheating-codes")
                  ? "bg-gradient-to-r from-orange-600 to-rose-600 text-white font-semibold shadow-xs"
                  : "text-orange-700 dark:text-orange-300 hover:bg-orange-50 dark:hover:bg-orange-950/40 font-bold"
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              {isEn ? "Cheat Codes" : "Cheating Code"}
            </Link>
            <Link
              href="/practice"
              className={`px-2.5 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
                isActive("/practice")
                  ? "bg-emerald-600 text-white font-semibold"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              {isEn ? "Practice & 2082" : "अभ्यास र २०८२"}
            </Link>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Global Nepali <-> Simple English Language Switcher */}
            <div
              className="flex items-center rounded-xl border border-indigo-200 dark:border-indigo-700/70 bg-indigo-50/90 dark:bg-indigo-950/50 p-0.5 text-[11px] font-extrabold shrink-0"
              role="group"
              aria-label="Language choice: Nepali or Simple English"
            >
              <button
                type="button"
                onClick={() => setLang("ne")}
                className={`px-2 py-1 rounded-lg transition-colors ${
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
                className={`px-2 py-1 rounded-lg transition-colors ${
                  lang === "en"
                    ? "bg-indigo-600 text-white shadow-2xs"
                    : "text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-800/60"
                }`}
                title="Simple English Version"
              >
                EN
              </button>
            </div>

            {/* Global Font Size Control (A- / A+) */}
            <div
              className="flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-0.5 shrink-0"
              role="group"
              aria-label={isEn ? "Adjust font size" : "फन्ट साइज बढाउनुहोस् वा घटाउनुहोस्"}
            >
              <button
                type="button"
                onClick={decreaseFont}
                disabled={!canDecrease}
                className="p-1.5 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                aria-label={isEn ? "Decrease font size" : "फन्ट सानो बनाउनुहोस्"}
                title={isEn ? `Decrease font size (${fontScale}%)` : `फन्ट सानो बनाउनुहोस् (${fontScale}%)`}
              >
                <AArrowDown className="w-4 h-4" />
              </button>
              {fontScale !== 100 && (
                <button
                  type="button"
                  onClick={resetFont}
                  className="hidden sm:inline-block px-1 text-[10px] font-extrabold text-amber-700 dark:text-amber-300 hover:underline"
                  title={isEn ? "Reset font size to 100%" : "फन्ट सामान्य (100%) बनाउनुहोस्"}
                >
                  {Math.round(fontScale)}%
                </button>
              )}
              <button
                type="button"
                onClick={increaseFont}
                disabled={!canIncrease}
                className="p-1.5 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                aria-label={isEn ? "Increase font size" : "फन्ट ठूलो बनाउनुहोस्"}
                title={isEn ? `Increase font size (${fontScale}%)` : `फन्ट ठूलो बनाउनुहोस् (${fontScale}%)`}
              >
                <AArrowUp className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs text-slate-600 dark:text-slate-300 transition-colors"
              aria-label={isEn ? "Search all topics & shlokas" : "खोज्नुहोस् (Search all topics & shlokas)"}
            >
              <Search className="w-4 h-4 text-slate-500" />
              <span className="hidden xl:inline">{isEn ? "Search..." : "खोज्नुहोस्..."}</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                ⌘K
              </kbd>
            </button>

            <span className="hidden sm:inline-flex items-center px-2 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-semibold border border-emerald-200 dark:border-emerald-800">
              ✓ {progress.masteredIds.length}/221
            </span>

            <InstallAppControl />

            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-amber-300 transition-colors"
              aria-label="Toggle theme"
              title={dark ? "Light Mode" : "Dark Mode"}
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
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
                <Link
                  key={c.id}
                  href={`/courses/${c.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${c.color}`}
                >
                  <div className="text-xs font-extrabold">{c.label}</div>
                  <div className="text-xs font-medium opacity-90">{isEn ? c.nameEn : c.nameNe}</div>
                </Link>
              ))}
              <Link
                href="/visuals"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-left"
              >
                <div className="text-xs font-extrabold">SmartArts</div>
                <div className="text-xs font-medium">{isEn ? "Diagram Studio" : "सचित्र स्मार्ट-आर्ट"}</div>
              </Link>
              <Link
                href="/glossary"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl border border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300 text-left"
              >
                <div className="text-xs font-extrabold">📖 {isEn ? "Glossary (100)" : "शब्दकोश (१००)"}</div>
                <div className="text-xs font-medium">{isEn ? "Terms & Infographics" : "पारिभाषिक शब्द र उदाहरण"}</div>
              </Link>
              <Link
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

      {/* Global Grounded AI Assistant */}
      <DarshanChatbot />

      {/* Mobile Bottom Dock Navigation */}
      <nav
        aria-label="Mobile Navigation"
        className="no-print md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md px-1 pt-1 safe-pb-dock grid grid-cols-6 gap-0.5 text-[10px] font-bold shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
      >
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className={`flex flex-col items-center justify-center min-h-[46px] py-1.5 rounded-xl touch-manipulation select-none active:scale-95 active:bg-slate-100 dark:active:bg-slate-800 transition ${
            pathname === "/" ? "text-amber-600 dark:text-amber-400" : "text-slate-600 dark:text-slate-300"
          }`}
        >
          <Home className="w-4 h-4 mb-0.5" />
          <span>{isEn ? "Home" : "गृह"}</span>
        </Link>
        <Link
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
        <Link
          href="/cheating-codes"
          onClick={() => setMobileMenuOpen(false)}
          className={`flex flex-col items-center justify-center min-h-[46px] py-1.5 rounded-xl touch-manipulation select-none active:scale-95 active:bg-slate-100 dark:active:bg-slate-800 transition ${
            isActive("/cheating-codes") ? "text-orange-600 dark:text-orange-400" : "text-slate-600 dark:text-slate-300"
          }`}
        >
          <Zap className="w-4 h-4 mb-0.5" />
          <span>{isEn ? "Cheats" : "कोड"}</span>
        </Link>
        <Link
          href="/shlokas"
          onClick={() => setMobileMenuOpen(false)}
          className={`flex flex-col items-center justify-center min-h-[46px] py-1.5 rounded-xl touch-manipulation select-none active:scale-95 active:bg-slate-100 dark:active:bg-slate-800 transition ${
            isActive("/shlokas") ? "text-amber-600 dark:text-amber-400" : "text-slate-600 dark:text-slate-300"
          }`}
        >
          <Flame className="w-4 h-4 mb-0.5" />
          <span>{isEn ? "Shlokas" : "श्लोक"}</span>
        </Link>
        <Link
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
              {filteredHits.length === 0 ? (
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
                    <Link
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
