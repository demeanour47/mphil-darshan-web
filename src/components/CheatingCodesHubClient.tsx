"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Flame, Globe, Sparkles } from "lucide-react";
import type { CourseCheatingCode, CourseData, CourseId } from "@/types/mphil";
import { CheatingCodeView } from "@/components/CheatingCodeView";
import { useSiteLanguage } from "@/lib/storage";
import { CHEATING_CODES_EN } from "@/data/en/cheating_codes_en";
import metaCoursesEnRaw from "@/data/en/meta_courses.json";

const META_EN = metaCoursesEnRaw as Record<string, { shortName: string }>;

const COURSE_TAB_STYLES: Record<CourseId, string> = {
  ep705: "from-amber-600 to-orange-600",
  ep706: "from-emerald-600 to-teal-700",
  ep707: "from-rose-600 to-purple-700",
  ep708: "from-violet-600 to-indigo-700",
  ep709: "from-sky-600 to-blue-700",
};

function getHashCourse(): CourseId {
  if (typeof window === "undefined") return "ep705";
  const h = window.location.hash.replace("#", "") as CourseId;
  return h in COURSE_TAB_STYLES ? h : "ep705";
}

function subscribeHash(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("hashchange", cb);
  window.addEventListener("mphil-cheat-hash", cb);
  return () => {
    window.removeEventListener("hashchange", cb);
    window.removeEventListener("mphil-cheat-hash", cb);
  };
}

export function CheatingCodesHubClient({
  courses,
  cheats,
}: {
  courses: CourseData[];
  cheats: CourseCheatingCode[];
}) {
  const { isEn } = useSiteLanguage();
  const activeId = useSyncExternalStore(
    subscribeHash,
    getHashCourse,
    () => "ep705" as CourseId
  );
  const [ep709Override, setEp709Override] = useState<"en" | "dual" | "ne" | null>(null);
  const ep709Lang = ep709Override ?? (isEn ? "en" : "dual");

  const setActiveId = (id: CourseId) => {
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
      window.dispatchEvent(new Event("mphil-cheat-hash"));
    }
  };

  const activeCourse = courses.find((c) => c.id === activeId) || courses[0];
  const activeCheat = isEn
    ? CHEATING_CODES_EN[activeId]
    : cheats.find((c) => c.courseId === activeId) || cheats[0];

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-6">
      {/* Top Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 text-white p-5 sm:p-7 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/25 text-xs font-extrabold uppercase tracking-wider text-amber-200">
              <Flame className="w-3.5 h-3.5" /> RJU M.Phil. Semester II • Pre-Exam Cheat Console
            </div>
            <h1 className="text-2xl sm:text-3xl font-black">
              {isEn
                ? "Exam Hall Cheating Codes (All 5 Papers)"
                : "परीक्षा चिटिङ कोड (Subject-Wise Exam Cheat Codes)"}
            </h1>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
              {isEn
                ? "Phonetic acronyms, one-number matrices, twin-concept trap breakers, drop-in Sanskrit/English power quotes, and 12/8/2 mark diagram blueprints for EP 705–709."
                : "पाँचवटै विषय (EP 705–709) का स्मृति–कोड, अङ्क–जाल, झुक्किने जोडी छुट्याउने मन्त्र, सिधै उत्तरमा हाल्ने संस्कृत/अङ्ग्रेजी सूत्र र १२/८/२ अङ्कका पेन–आरेख ब्लुप्रिन्ट।"}
            </p>
          </div>
          <Link
            href={`/courses/${activeCourse.id}`}
            className="px-4 py-2.5 rounded-2xl bg-white text-slate-900 font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow hover:bg-amber-50 transition"
          >
            <BookOpen className="w-4 h-4 text-orange-600" />
            {isEn
              ? `Open ${activeCourse.code} Side-by-Side Notes`
              : `${activeCourse.code} साइड–बाइ–साइड नोट्स खोल्नुहोस्`}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Course Switcher Pills */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-2">
          {courses.map((c) => {
            const isSelected = c.id === activeId;
            return (
              <button
                key={c.id}
                type="button"
                id={c.id}
                onClick={() => setActiveId(c.id)}
                className={`text-left p-3 rounded-2xl transition border ${
                  isSelected
                    ? "bg-white text-slate-950 border-white shadow-md scale-[1.01]"
                    : "bg-black/20 text-white border-white/15 hover:bg-black/30"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-[11px] font-black px-2 py-0.5 rounded-md ${
                      isSelected
                        ? `bg-gradient-to-r ${COURSE_TAB_STYLES[c.id]} text-white`
                        : "bg-white/20 text-white"
                    }`}
                  >
                    {c.code}
                  </span>
                  <Sparkles className="w-3.5 h-3.5 opacity-80" />
                </div>
                <div className="mt-1.5 text-xs font-extrabold leading-tight line-clamp-1">
                  {isEn ? META_EN[c.id]?.shortName || c.titleEn : c.shortName}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* EP 709 Language Switcher Bar if EP 709 selected */}
      {activeId === "ep709" && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-200 dark:border-sky-800 bg-sky-50/80 dark:bg-sky-950/30 p-3.5">
          <div className="text-xs sm:text-sm font-bold text-sky-900 dark:text-sky-200">
            EP 709 Cheating Code Language Mode:
          </div>
          <div className="flex items-center gap-1 bg-white dark:bg-slate-900 border border-sky-200 dark:border-sky-800 rounded-xl p-1 text-xs font-bold">
            <Globe className="w-3.5 h-3.5 text-sky-600 ml-1.5" />
            {(
              [
                ["en", "English"],
                ["dual", "Side-by-Side (EN + ने)"],
                ["ne", "सरल नेपाली"],
              ] as const
            ).map(([m, lbl]) => (
              <button
                key={m}
                type="button"
                onClick={() => setEp709Override(m)}
                className={`px-2.5 py-1 rounded-lg transition ${
                  ep709Lang === m
                    ? "bg-sky-600 text-white"
                    : "text-slate-700 dark:text-slate-200"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Active Course Cheating Code Display */}
      <CheatingCodeView
        data={activeCheat}
        langMode={activeId === "ep709" ? ep709Lang : isEn ? "en" : "ne"}
      />
    </div>
  );
}
