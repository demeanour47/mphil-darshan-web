"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookA,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  GraduationCap,
  Layers,
  NotebookPen,
  Sparkles,
  Zap,
} from "lucide-react";
import type { DatasetManifest } from "@/types/mphil";
import type { CourseSummary } from "@/lib/data";
import { useSiteLanguage, useStudyProgress } from "@/lib/storage";
import { NOTE_CATEGORIES, NOTE_TAGS, openMyNotesDrawer, useMyNotes } from "@/lib/myNotes";
import { MasterComparisonCharts } from "@/components/visuals/MasterComparisonCharts";
import metaCoursesEnRaw from "@/data/en/meta_courses.json";

interface CourseMetaEnEntry {
  shortName: string;
  subtitle: string;
  professor: string;
  credits: string;
  hoursBreakdown: string;
  keyHighlights: string[];
}

const META_EN = metaCoursesEnRaw as Record<string, CourseMetaEnEntry>;

const ACCENT_RING: Record<string, string> = {
  ep705: "border-t-amber-500 hover:border-amber-400",
  ep706: "border-t-emerald-500 hover:border-emerald-400",
  ep707: "border-t-rose-500 hover:border-rose-400",
  ep708: "border-t-violet-500 hover:border-violet-400",
  ep709: "border-t-sky-500 hover:border-sky-400",
};

const ACCENT_BADGE: Record<string, string> = {
  ep705: "bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300",
  ep706: "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-300",
  ep707: "bg-rose-100 text-rose-900 dark:bg-rose-500/20 dark:text-rose-300",
  ep708: "bg-violet-100 text-violet-900 dark:bg-violet-500/20 dark:text-violet-300",
  ep709: "bg-sky-100 text-sky-900 dark:bg-sky-500/20 dark:text-sky-300",
};

export function HomeDashboardClient({
  courses,
  manifest,
}: {
  courses: CourseSummary[];
  manifest: DatasetManifest;
}) {
  const { progress, resetAll } = useStudyProgress();
  const { isEn, toggleLang } = useSiteLanguage();
  const { notes } = useMyNotes();

  const totalMastered = progress.masteredIds.length;
  const totalPct = Math.round((totalMastered / Math.max(1, manifest.totalTopics)) * 100);
  const cardsKnown = Object.values(progress.flashcardStatus).filter((v) => v === "know").length;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 shadow-xl border border-indigo-500/30">
        <div className="max-w-4xl space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex flex-wrap items-center gap-2 text-[11px] font-bold px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-200">
              <span>
                {isEn
                  ? "Rajarshi Janak University • Faculty of Humanities & Law"
                  : "राजर्षि जनक विश्वविद्यालय • मानविकी तथा न्याय सङ्काय"}
              </span>
              <span>•</span>
              <span>
                {isEn
                  ? "Central Dept. of Philosophy (M.Phil. Semester II)"
                  : "दर्शनशास्त्र केन्द्रीय विभाग (M.Phil. द्वितीयार्ध सत्र)"}
              </span>
            </div>
            <button
              type="button"
              onClick={toggleLang}
              className="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-extrabold text-amber-200 transition"
            >
              {isEn ? "🌐 Switch to नेपाली" : "🌐 Switch to Simple English"}
            </button>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {isEn
              ? "Last-Hour Visual Revision & Complete M.Phil. Study Portal"
              : "अन्तिम घण्टाको दृश्यात्मक पुनरावृत्ति र परीक्षा तैयारी पोर्टल"}
          </h1>

          <p className="text-xs sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            {isEn ? (
              <>
                All five courses (<b>EP 705 – EP 709</b>) in Simple English &amp; Nepali: <b>Syllabus-Aligned Main Notes (Side-by-Side)</b>, <b>Last-Hour Q&amp;A &amp; Study Boxes</b>, <b>🔥 Cheating Codes</b>, <b>{manifest.totalShlokas}</b> Sanskrit Shlokas, interactive <b>SmartArts</b>, and <b>{manifest.total2082Questions}</b> solved 2082 exam questions in one mobile-friendly portal.
              </>
            ) : (
              <>
                पाँचै विषय (<b>EP 705 – EP 709</b>) का पाठ्यक्रमअनुसार <b>मुख्य अध्ययन ग्रन्थ (Side-by-Side)</b>, <b>परीक्षा अन्तिम घण्टा र Study Boxes</b>, <b>🔥 Cheating Codes</b>, <b>{manifest.totalShlokas}</b> संस्कृत श्लोक, अन्तर्क्रियात्मक <b>SmartArts</b> र <b>{manifest.total2082Questions}</b> समाधानसहितका २०८२ परीक्षा प्रश्न एउटै मोबाइल-मैत्री वेबसाइटमा।
              </>
            )}
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <Link prefetch={false}
              href="/cheating-codes"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-400 hover:to-rose-400 text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Zap className="w-4 h-4" />{" "}
              {isEn ? "🔥 Cheating Codes (5 Papers)" : "🔥 Cheating Codes (५ विषय)"}
            </Link>
            <Link prefetch={false}
              href="/visuals"
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Sparkles className="w-4 h-4" />{" "}
              {isEn ? "Interactive Diagram Studio" : "सचित्र स्मार्ट-आर्ट स्टुडियो"}
            </Link>
            <Link prefetch={false}
              href="/practice"
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <GraduationCap className="w-4 h-4" />{" "}
              {isEn ? "Flashcards & 180-Min Clock" : "फ्ल्याशकार्ड र १८०-मि. घडी"}
            </Link>
            <Link prefetch={false}
              href="/glossary"
              className="px-4 py-2.5 rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <BookA className="w-4 h-4" />{" "}
              {isEn ? "Glossary (100 Terms)" : "पारिभाषिक शब्दकोश (१०० शब्द)"}
            </Link>
            <Link prefetch={false}
              href="/notes"
              className="px-4 py-2.5 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-950 font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <NotebookPen className="w-4 h-4" />{" "}
              {isEn
                ? `My Notes (${notes.length})`
                : `मेरा नोट्स (${notes.length})`}
            </Link>
            <Link prefetch={false}
              href="/shlokas"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 border border-white/20 transition-colors"
            >
              <Flame className="w-4 h-4 text-amber-300" />{" "}
              {isEn
                ? `${manifest.totalShlokas} Sanskrit Shlokas Vault`
                : `${manifest.totalShlokas} संस्कृत श्लोक भण्डार`}
            </Link>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/10">
          <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-xs">
            <div className="text-[11px] text-slate-300 font-semibold">
              {isEn ? "Study Progress (Mastery)" : "पढिएको प्रगति (Mastery)"}
            </div>
            <div className="text-xl sm:text-2xl font-black text-amber-300">
              {totalMastered} / {manifest.totalTopics} <span className="text-xs font-bold">({totalPct}%)</span>
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-xs">
            <div className="text-[11px] text-slate-300 font-semibold">
              {isEn ? "Flashcards Mastered" : "फ्ल्याशकार्ड याद भएको"}
            </div>
            <div className="text-xl sm:text-2xl font-black text-emerald-300">
              {cardsKnown} / {manifest.totalTopics}
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-xs">
            <div className="text-[11px] text-slate-300 font-semibold">
              {isEn ? "Shlokas & Sutras Vault" : "सचित्र श्लोक र सूत्र"}
            </div>
            <div className="text-xl sm:text-2xl font-black text-sky-300">
              {isEn ? `${manifest.totalShlokas} Verses` : `${manifest.totalShlokas} पाठ`}
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-xs flex items-center justify-between gap-2">
            <div>
              <div className="text-[11px] text-slate-300 font-semibold">
                {isEn ? "2082 Solved Bank" : "२०८२ प्रश्न समाधान"}
              </div>
              <div className="text-xl sm:text-2xl font-black text-rose-300">
                {isEn ? `${manifest.total2082Questions} Solved` : `${manifest.total2082Questions} हल`}
              </div>
            </div>
            {totalMastered > 0 && (
              <button
                type="button"
                onClick={resetAll}
                className="text-[10px] underline text-slate-300 hover:text-white"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Auto-Displayed Saved "My Notes" Section (appears automatically whenever user has saved local notes) */}
      {notes.length > 0 && (
        <section className="rounded-3xl border border-amber-300/80 dark:border-amber-800/70 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/60 dark:from-amber-950/30 dark:via-slate-900 dark:to-slate-900 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                <NotebookPen className="w-4 h-4" />
                {isEn ? "Automatically Loaded from This Device" : "यस डिभाइसबाट स्वतः लोड भएका नोट्स"}
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                {isEn
                  ? `My Notes (${notes.length} Saved Highlights)`
                  : `मेरा नोट्स — My Notes (${notes.length} सुरक्षित)`}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openMyNotesDrawer}
                className="px-3 py-1.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-800 text-xs font-extrabold text-amber-900 dark:text-amber-200 hover:bg-amber-50"
              >
                {isEn ? "Quick Panel" : "साइड प्यानल"}
              </button>
              <Link
                prefetch={false}
                href="/notes"
                className="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold inline-flex items-center gap-1"
              >
                <span>{isEn ? "Open All My Notes" : "सबै नोट्स हेर्नुहोस्"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {notes.slice(0, 6).map((n) => {
              const cat = NOTE_CATEGORIES[n.courseId] || NOTE_CATEGORIES.general;
              const tagInfo = NOTE_TAGS[n.tag] || NOTE_TAGS.general;
              return (
                <Link
                  key={n.id}
                  prefetch={false}
                  href={n.sourcePath}
                  className={`rounded-2xl border ${cat.border} bg-white dark:bg-slate-900 p-3.5 shadow-2xs hover:shadow-md transition flex flex-col justify-between gap-2`}
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${cat.badge}`}>
                        {cat.code}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${tagInfo.pill}`}>
                        {isEn ? tagInfo.labelEn : tagInfo.labelNe}
                      </span>
                    </div>
                    <p className="text-xs text-slate-800 dark:text-slate-100 leading-relaxed line-clamp-3 font-medium">
                      “{n.text}”
                    </p>
                    {n.comment && (
                      <p className="text-[11px] text-amber-800 dark:text-amber-300 line-clamp-1">
                        💡 {n.comment}
                      </p>
                    )}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate pt-1 border-t border-slate-100 dark:border-slate-800">
                    {n.sourceTitle || cat.code}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 5 Courses Launch Grid */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              {isEn
                ? "All Five Courses & Complete Study Material (EP 705 – EP 709)"
                : "पाँचै पाठ्यक्रम र पूर्ण अध्ययन सामग्री (EP 705 – EP 709)"}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEn
                ? "Open any course for Side-by-Side Syllabus Notes, Last-Hour Q&A, Study Boxes, Cheat Codes, and 2082 Exam Solutions"
                : "कुनै पनि विषय खोली पूर्ण उत्तर, अध्ययन पेटिका र २०८२ प्रश्नबैंक पढ्नुहोस् (माथिबाट भाषा छान्न सकिन्छ)"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((c) => {
            const doneCount = c.topicIds.filter((tid) => progress.masteredIds.includes(tid)).length;
            const cPct = Math.round((doneCount / Math.max(1, c.topicIds.length)) * 100);
            const qbCount = manifest.courses[c.id]?.qb2082Count ?? 0;
            const enMeta = META_EN[c.id];
            const subtitle = isEn && enMeta ? enMeta.subtitle : c.subtitle;
            const highlights = isEn && enMeta ? enMeta.keyHighlights : c.keyHighlights;

            return (
              <div
                key={c.id}
                className={`rounded-2xl border border-slate-200 dark:border-slate-800 border-t-4 ${
                  ACCENT_RING[c.id] || ""
                } bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs flex flex-col justify-between transition-all hover:shadow-md`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${ACCENT_BADGE[c.id]}`}>
                      {isEn ? c.code : `${c.code} • ${c.codeNp}`}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      {isEn
                        ? `${c.topicIds.length} Topics • ${qbCount} Solved`
                        : `${c.topicIds.length} शीर्षक • ${qbCount} २०८२ हल`}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                      {isEn ? c.titleEn : c.titleNp}
                    </h3>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {isEn ? c.titleNp : c.titleEn}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {subtitle}
                  </p>

                  <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300 pt-1">
                    {highlights.map((h) => (
                      <li key={h} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                    <span>{isEn ? `Progress: ${doneCount}/${c.topicIds.length}` : `प्रगति : ${doneCount}/${c.topicIds.length}`}</span>
                    <span>{cPct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${c.badgeGradient}`}
                      style={{ width: `${cPct}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Link prefetch={false}
                      href={`/courses/${c.id}`}
                      className={`flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r ${c.badgeGradient} text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs hover:opacity-95 transition-opacity`}
                    >
                      {isEn ? "Side-by-Side Study" : "Side-by-Side अध्ययन"} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link prefetch={false}
                      href={`/cheating-codes#${c.id}`}
                      className="py-2.5 px-3 rounded-xl bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800/70 font-extrabold text-xs inline-flex items-center gap-1 hover:bg-orange-100 transition"
                      title="Exam Cheating Code"
                    >
                      <Zap className="w-3.5 h-3.5" /> Code
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}

          {/* 6th Grid Card: Exam Hall Blueprint */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 border-t-4 border-t-amber-500 bg-gradient-to-br from-amber-50/70 to-orange-50/70 dark:from-amber-950/30 dark:to-slate-900 p-4 sm:p-5 flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-slate-900 text-amber-300 dark:bg-amber-500 dark:text-slate-950">
                  {isEn ? "60-Mark Exam Pattern" : "६०-अङ्क परीक्षा ढाँचा"}
                </span>
                <Clock className="w-4 h-4 text-amber-600" />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                {isEn ? "3-Hour RJU Exam Hall Action Plan" : "३-घण्टे RJU परीक्षा हल कार्ययोजना"}
              </h3>
              <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
                <div className="flex justify-between p-1.5 rounded-lg bg-white/80 dark:bg-slate-800/80">
                  <span>{isEn ? <><b>Q1</b> (1×12 = 12 Marks)</> : <><b>प्र. १</b> (१×१२ = १२ अङ्क)</>}</span>
                  <span className="font-bold text-orange-700 dark:text-amber-300">{isEn ? "32 min" : "३२ मिनेट"}</span>
                </div>
                <div className="flex justify-between p-1.5 rounded-lg bg-white/80 dark:bg-slate-800/80">
                  <span>{isEn ? <><b>Q2</b> (4×8 = 32 Marks)</> : <><b>प्र. २</b> (४×८ = ३२ अङ्क)</>}</span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-300">{isEn ? "84 min (21×4)" : "८४ मि. (२१×४)"}</span>
                </div>
                <div className="flex justify-between p-1.5 rounded-lg bg-white/80 dark:bg-slate-800/80">
                  <span>{isEn ? <><b>Q3</b> (1×8 = 8 Marks)</> : <><b>प्र. ३</b> (१×८ = ८ अङ्क)</>}</span>
                  <span className="font-bold text-violet-700 dark:text-violet-300">{isEn ? "22 min" : "२२ मिनेट"}</span>
                </div>
                <div className="flex justify-between p-1.5 rounded-lg bg-white/80 dark:bg-slate-800/80">
                  <span>{isEn ? <><b>Q4</b> (4×2 = 8 Marks)</> : <><b>प्र. ४</b> (४×२ = ८ अङ्क)</>}</span>
                  <span className="font-bold text-sky-700 dark:text-sky-300">{isEn ? "24 min (6×4)" : "२४ मि. (६×४)"}</span>
                </div>
                <div className="flex justify-between p-1.5 rounded-lg bg-white/80 dark:bg-slate-800/80">
                  <span>{isEn ? <b>Final Check &amp; Underlining</b> : <b>अन्तिम जाँच र Underline</b>}</span>
                  <span className="font-bold text-amber-700 dark:text-amber-300">{isEn ? "18 min" : "१८ मिनेट"}</span>
                </div>
              </div>
            </div>
            <Link prefetch={false}
              href="/practice"
              className="mt-4 w-full py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              <Layers className="w-4 h-4" />{" "}
              {isEn ? "Open Simulator & Flashcards" : "सिम्युलेटर र फ्ल्याशकार्ड खोल्नुहोस्"}
            </Link>
          </div>
        </div>
      </section>

      {/* Master Interactive Comparison Charts on Home Page */}
      <section>
        <MasterComparisonCharts />
      </section>
    </div>
  );
}
