"use client";

import React, { useMemo, useState } from "react";
import { Check, Copy, Flame, Search, Volume2 } from "lucide-react";
import type { ShlokaEntry } from "@/types/mphil";
import { useSiteLanguage } from "@/lib/storage";
import shlokasMetaEnRaw from "@/data/en/shlokas_meta.json";

interface ShlokaMetaEn {
  school: string;
  title: string;
  source: string;
  meter?: string;
  pronunciationNotes?: string;
  philosophicalImport?: string;
}

const SHLOKA_META_EN = shlokasMetaEnRaw as Record<string, ShlokaMetaEn>;

const COURSE_FILTERS = [
  { id: "all", labelNe: "सबै श्लोक (१२३)", labelEn: "All Shlokas (123)" },
  { id: "ep705", labelNe: "EP 705 : साङ्ख्य-योग (४१)", labelEn: "EP 705: Sankhya-Yoga (41)" },
  { id: "ep706", labelNe: "EP 706 : न्याय-वैशेषिक (८)", labelEn: "EP 706: Nyaya-Vaisheshika (8)" },
  { id: "ep707", labelNe: "EP 707 : मीमांसा-वेदान्त (३८)", labelEn: "EP 707: Mimamsa-Vedanta (38)" },
  { id: "ep708", labelNe: "EP 708 : चार्वाक-जैन-बौद्ध-शैव-बोन (३६)", labelEn: "EP 708: Carvaka-Jaina-Buddha-Shaiva-Bon (36)" },
] as const;

export function ShlokaVaultClient({ shlokas }: { shlokas: ShlokaEntry[] }) {
  const { isEn } = useSiteLanguage();
  const [courseFilter, setCourseFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showPhonetics, setShowPhonetics] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return shlokas.filter((s) => {
      if (courseFilter !== "all" && s.courseId !== courseFilter) return false;
      if (q) {
        const enM = SHLOKA_META_EN[s.id];
        const hay = `${s.title} ${enM?.title || ""} ${s.school} ${enM?.school || ""} ${s.source} ${s.verse} ${s.nepaliMeaning} ${s.englishTranslation}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [shlokas, courseFilter, query]);

  const copyVerse = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const speakVerse = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text.replace(/॥|।/g, " "));
    utter.lang = "hi-IN";
    utter.rate = 0.85;
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-5">
      <div className="rounded-2xl bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 text-white p-5 sm:p-6 shadow-md">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-100 mb-1">
          <Flame className="w-4 h-4" /> Canonical Verse &amp; Pronunciation Vault
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold">
          {isEn
            ? `Master Sanskrit Shloka, Sutra & Pronunciation Vault (${shlokas.length} Canonical Verses)`
            : `मास्टर संस्कृत श्लोक, सूत्र र उच्चारण भण्डार (${shlokas.length} शास्त्रीय पाठ)`}
        </h1>
        <p className="text-xs sm:text-sm text-amber-50 mt-1">
          {isEn
            ? "Four Pillars per Verse: (1) Original Verse & Source, (2) Word Split (Padachchheda) & Phonetics, (3) English Translation & Commentary, (4) Nepali Meaning & Philosophical Import."
            : "चार स्तम्भ : (१) मूल श्लोक र स्रोत, (२) पदच्छेद र ध्वन्यात्मक उच्चारण, (३) नेपाली भावार्थ र तात्पर्य, (४) English Translation र भाष्य।"}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-4">
          {COURSE_FILTERS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCourseFilter(c.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                courseFilter === c.id
                  ? "bg-white text-slate-900 shadow-sm"
                  : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              {isEn ? c.labelEn : c.labelNe}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 sm:p-4">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isEn
                ? "Search shloka, sutra, source, or meaning (e.g. Satkaryavada, Athato, Pratitya)..."
                : "श्लोक, सूत्र, स्रोत वा अर्थ खोज्नुहोस् (उदा. सत्कार्यवाद, अथातो, चोदना, प्रतीत्य)..."
            }
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm text-slate-900 dark:text-white"
          />
        </div>
        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setShowPhonetics((v) => !v)}
            className={`px-3 py-2 rounded-xl font-bold border ${
              showPhonetics
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
            }`}
          >
            {isEn
              ? showPhonetics
                ? "Hide Phonetics Guide"
                : "Show Phonetics & Word Split"
              : showPhonetics
                ? "उच्चारण निर्देश लुकाउनुहोस्"
                : "उच्चारण र पदच्छेद देखाउनुहोस्"}
          </button>
          <span className="font-bold text-slate-500 px-2">
            {isEn ? `${filtered.length} Verses` : `${filtered.length} श्लोक`}
          </span>
        </div>
      </div>

      {/* Shloka Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((s) => {
          const enM = SHLOKA_META_EN[s.id];
          const cardTitle = isEn && enM ? enM.title : s.title;
          const cardSchool = isEn && enM ? enM.school : s.school;
          const cardSource = isEn && enM ? enM.source : s.source;
          const cardMeter = isEn && enM ? enM.meter || s.meter : s.meter;
          const cardPron = isEn && enM ? enM.pronunciationNotes || s.pronunciationNotes : s.pronunciationNotes;
          const cardImport = isEn && enM ? enM.philosophicalImport || s.philosophicalImport : s.philosophicalImport;

          return (
          <article
            key={s.id}
            id={s.id}
            className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold mb-1">
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
                    {s.courseId.toUpperCase()}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {cardSchool}
                  </span>
                  {cardMeter && (
                    <span className="text-slate-500 dark:text-slate-400">
                      • {cardMeter}
                    </span>
                  )}
                </div>
                <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                  {cardTitle}
                </h2>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isEn ? `Source: ${cardSource}` : `स्रोत : ${cardSource}`}
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => speakVerse(s.verse)}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-amber-50 dark:hover:bg-amber-950/30 text-slate-600 dark:text-slate-300"
                  title={isEn ? "Voice Recitation" : "सुन्नुहोस् (Voice Recitation)"}
                  aria-label="Listen to verse"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => copyVerse(s.id, s.verse)}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                  title={isEn ? "Copy verse" : "श्लोक कपी गर्नुहोस्"}
                  aria-label="Copy verse"
                >
                  {copiedId === s.id ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Pillar 1: Verse */}
            <div className="shloka-text rounded-xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 p-3.5 text-center text-sm sm:text-base font-bold text-amber-950 dark:text-amber-100 whitespace-pre-line">
              {s.verse}
            </div>

            {/* Pillar 2: Padachchheda + Phonetics */}
            {showPhonetics && (s.padachchheda || s.phonetics || cardPron) && (
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3 text-xs space-y-1">
                {s.padachchheda && (
                  <div className="text-slate-800 dark:text-slate-200">
                    <span className="font-bold text-indigo-700 dark:text-indigo-300">
                      {isEn ? "Word Split (Padachchheda): " : "पदच्छेद : "}
                    </span>
                    {s.padachchheda}
                  </div>
                )}
                {s.phonetics && (
                  <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                    <span className="font-sans font-bold text-slate-700 dark:text-slate-300">
                      {isEn ? "Syllabic Pronunciation: " : "ध्वनि : "}
                    </span>
                    {s.phonetics}
                  </div>
                )}
                {cardPron && (
                  <div className="text-slate-600 dark:text-slate-400">
                    {cardPron}
                  </div>
                )}
              </div>
            )}

            {/* Pillar 3 & 4: Meaning & Philosophical Import */}
            <div className="space-y-2 text-xs sm:text-[13px]">
              {isEn ? (
                <>
                  <div className="rounded-xl bg-sky-50/60 dark:bg-sky-950/25 border border-sky-200 dark:border-sky-900/50 p-3">
                    <div className="font-bold text-sky-900 dark:text-sky-300 mb-0.5">
                      English Translation &amp; Philosophical Significance:
                    </div>
                    <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                      &ldquo;{s.englishTranslation}&rdquo;
                    </p>
                    {cardImport && (
                      <p className="text-slate-700 dark:text-slate-300 mt-1.5 text-xs">
                        <strong>Exam Relevance:</strong> {cardImport}
                      </p>
                    )}
                    {s.scholarlyCommentary && (
                      <p className="text-slate-600 dark:text-slate-300 mt-1 text-xs italic">
                        {s.scholarlyCommentary}
                      </p>
                    )}
                  </div>

                  <div className="rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/40 p-2.5 text-xs">
                    <div className="font-bold text-emerald-900 dark:text-emerald-300 mb-0.5">
                      नेपाली भावार्थ (Nepali Meaning):
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      {s.nepaliMeaning}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/50 p-3">
                    <div className="font-bold text-emerald-900 dark:text-emerald-300 mb-0.5">
                      नेपाली भावार्थ र तात्पर्य :
                    </div>
                    <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                      {s.nepaliMeaning}
                    </p>
                    {s.philosophicalImport && (
                      <p className="text-slate-600 dark:text-slate-300 mt-1 text-xs">
                        {s.philosophicalImport}
                      </p>
                    )}
                  </div>

                  <div className="rounded-xl bg-sky-50/60 dark:bg-sky-950/25 border border-sky-200 dark:border-sky-900/50 p-3">
                    <div className="font-bold text-sky-900 dark:text-sky-300 mb-0.5">
                      English Translation &amp; Commentary:
                    </div>
                    <p className="text-slate-800 dark:text-slate-200 italic leading-relaxed">
                      &ldquo;{s.englishTranslation}&rdquo;
                    </p>
                    {s.scholarlyCommentary && (
                      <p className="text-slate-600 dark:text-slate-300 mt-1 text-xs">
                        {s.scholarlyCommentary}
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>
          </article>
          );
        })}
      </div>
    </div>
  );
}
