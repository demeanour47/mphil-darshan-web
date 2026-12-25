"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  GraduationCap,
  Layers,
  Sparkles,
  Zap,
} from "lucide-react";
import type { CourseData, DatasetManifest } from "@/types/mphil";
import { useStudyProgress } from "@/lib/storage";
import { MasterComparisonCharts } from "@/components/visuals/MasterComparisonCharts";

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
  courses: CourseData[];
  manifest: DatasetManifest;
}) {
  const { progress, resetAll } = useStudyProgress();

  const totalMastered = progress.masteredIds.length;
  const totalPct = Math.round((totalMastered / Math.max(1, manifest.totalTopics)) * 100);
  const cardsKnown = Object.values(progress.flashcardStatus).filter((v) => v === "know").length;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 shadow-xl border border-indigo-500/30">
        <div className="max-w-4xl space-y-3">
          <div className="inline-flex flex-wrap items-center gap-2 text-[11px] font-bold px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-200">
            <span>राजर्षि जनक विश्वविद्यालय • मानविकी तथा न्याय सङ्काय</span>
            <span>•</span>
            <span>दर्शनशास्त्र केन्द्रीय विभाग (M.Phil. द्वितीयार्ध सत्र)</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            अन्तिम घण्टाको दृश्यात्मक पुनरावृत्ति र परीक्षा तैयारी पोर्टल
          </h1>

          <p className="text-xs sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            पाँचै विषय (<b>EP 705 – EP 709</b>) का पाठ्यक्रमअनुसार <b>मुख्य अध्ययन ग्रन्थ (Side-by-Side)</b>, <b>परीक्षा अन्तिम घण्टा र Study Boxes</b>, <b>🔥 Cheating Codes</b>, <b>{manifest.totalShlokas}</b> संस्कृत श्लोक, अन्तर्क्रियात्मक <b>SmartArts</b> र <b>{manifest.total2082Questions}</b> समाधानसहितका २०८२ परीक्षा प्रश्न एउटै मोबाइल-मैत्री वेबसाइटमा।
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <Link
              href="/cheating-codes"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-400 hover:to-rose-400 text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Zap className="w-4 h-4" /> 🔥 Cheating Codes (५ विषय)
            </Link>
            <Link
              href="/visuals"
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Sparkles className="w-4 h-4" /> सचित्र स्मार्ट-आर्ट स्टुडियो
            </Link>
            <Link
              href="/practice"
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <GraduationCap className="w-4 h-4" /> फ्ल्याशकार्ड र १८०-मि. घडी
            </Link>
            <Link
              href="/shlokas"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 border border-white/20 transition-colors"
            >
              <Flame className="w-4 h-4 text-amber-300" /> {manifest.totalShlokas} संस्कृत श्लोक भण्डार
            </Link>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/10">
          <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-xs">
            <div className="text-[11px] text-slate-300 font-semibold">पढिएको प्रगति (Mastery)</div>
            <div className="text-xl sm:text-2xl font-black text-amber-300">
              {totalMastered} / {manifest.totalTopics} <span className="text-xs font-bold">({totalPct}%)</span>
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-xs">
            <div className="text-[11px] text-slate-300 font-semibold">फ्ल्याशकार्ड याद भएको</div>
            <div className="text-xl sm:text-2xl font-black text-emerald-300">
              {cardsKnown} / {manifest.totalTopics}
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-xs">
            <div className="text-[11px] text-slate-300 font-semibold">सचित्र श्लोक र सूत्र</div>
            <div className="text-xl sm:text-2xl font-black text-sky-300">
              {manifest.totalShlokas} पाठ
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-xs flex items-center justify-between gap-2">
            <div>
              <div className="text-[11px] text-slate-300 font-semibold">२०८२ प्रश्न समाधान</div>
              <div className="text-xl sm:text-2xl font-black text-rose-300">
                {manifest.total2082Questions} हल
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

      {/* 5 Courses Launch Grid */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              पाँचै पाठ्यक्रम र पूर्ण अध्ययन सामग्री (EP 705 – EP 709)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              कुनै पनि विषय खोली पूर्ण उत्तर, अध्ययन पेटिका र २०८२ प्रश्नबैंक पढ्नुहोस् (EP 709 मा English + नेपाली Toggle उपलब्ध छ)
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((c) => {
            const doneCount = c.topics.filter((t) => progress.masteredIds.includes(t.id)).length;
            const cPct = Math.round((doneCount / Math.max(1, c.topics.length)) * 100);
            const qbCount = manifest.courses[c.id]?.qb2082Count ?? 0;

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
                      {c.code} • {c.codeNp}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      {c.topics.length} शीर्षक • {qbCount} २०८२ हल
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                      {c.titleNp}
                    </h3>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {c.titleEn}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {c.subtitle}
                  </p>

                  <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300 pt-1">
                    {c.keyHighlights.map((h) => (
                      <li key={h} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                    <span>प्रगति : {doneCount}/{c.topics.length}</span>
                    <span>{cPct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${c.badgeGradient}`}
                      style={{ width: `${cPct}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/courses/${c.id}`}
                      className={`flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r ${c.badgeGradient} text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs hover:opacity-95 transition-opacity`}
                    >
                      Side-by-Side अध्ययन <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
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
                  ६०-अङ्क परीक्षा ढाँचा
                </span>
                <Clock className="w-4 h-4 text-amber-600" />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                ३-घण्टे RJU परीक्षा हल कार्ययोजना
              </h3>
              <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
                <div className="flex justify-between p-1.5 rounded-lg bg-white/80 dark:bg-slate-800/80">
                  <span><b>प्र. १</b> (१×१२ = १२ अङ्क)</span>
                  <span className="font-bold text-orange-700 dark:text-amber-300">३२ मिनेट</span>
                </div>
                <div className="flex justify-between p-1.5 rounded-lg bg-white/80 dark:bg-slate-800/80">
                  <span><b>प्र. २</b> (४×८ = ३२ अङ्क)</span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-300">८४ मि. (२१×४)</span>
                </div>
                <div className="flex justify-between p-1.5 rounded-lg bg-white/80 dark:bg-slate-800/80">
                  <span><b>प्र. ३</b> (१×८ = ८ अङ्क)</span>
                  <span className="font-bold text-violet-700 dark:text-violet-300">२२ मिनेट</span>
                </div>
                <div className="flex justify-between p-1.5 rounded-lg bg-white/80 dark:bg-slate-800/80">
                  <span><b>प्र. ४</b> (४×२ = ८ अङ्क)</span>
                  <span className="font-bold text-sky-700 dark:text-sky-300">२४ मि. (६×४)</span>
                </div>
                <div className="flex justify-between p-1.5 rounded-lg bg-white/80 dark:bg-slate-800/80">
                  <span><b>अन्तिम जाँच र Underline</b></span>
                  <span className="font-bold text-amber-700 dark:text-amber-300">१८ मिनेट</span>
                </div>
              </div>
            </div>
            <Link
              href="/practice"
              className="mt-4 w-full py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              <Layers className="w-4 h-4" /> सिम्युलेटर र फ्ल्याशकार्ड खोल्नुहोस्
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
