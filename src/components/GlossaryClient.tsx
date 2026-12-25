"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookA,
  Brain,
  Eye,
  EyeOff,
  GitCompare,
  Lightbulb,
  Search,
  Sparkles,
} from "lucide-react";
import type { CourseId, GlossaryEntry } from "@/types/mphil";
import { useSiteLanguage } from "@/lib/storage";

const COURSE_META: Record<
  CourseId,
  {
    code: string;
    labelNe: string;
    labelEn: string;
    badge: string;
    accent: string;
    border: string;
    stepBg: string;
  }
> = {
  ep705: {
    code: "EP 705",
    labelNe: "EP 705 : साङ्ख्य-योग",
    labelEn: "EP 705: Sankhya & Yoga",
    badge: "bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300",
    accent: "from-amber-600 via-orange-600 to-rose-600",
    border: "border-amber-200 dark:border-amber-800/70",
    stepBg: "bg-amber-600 text-white",
  },
  ep706: {
    code: "EP 706",
    labelNe: "EP 706 : न्याय-वैशेषिक",
    labelEn: "EP 706: Nyaya & Vaisheshika",
    badge: "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-300",
    accent: "from-emerald-600 via-teal-600 to-cyan-700",
    border: "border-emerald-200 dark:border-emerald-800/70",
    stepBg: "bg-emerald-600 text-white",
  },
  ep707: {
    code: "EP 707",
    labelNe: "EP 707 : मीमांसा-वेदान्त",
    labelEn: "EP 707: Mimamsa & Vedanta",
    badge: "bg-rose-100 text-rose-900 dark:bg-rose-500/20 dark:text-rose-300",
    accent: "from-rose-600 via-pink-600 to-purple-700",
    border: "border-rose-200 dark:border-rose-800/70",
    stepBg: "bg-rose-600 text-white",
  },
  ep708: {
    code: "EP 708",
    labelNe: "EP 708 : चार्वाक-जैन-बौद्ध-शैव-बोन",
    labelEn: "EP 708: Heterodox, Shaiva, Shakta & Bon",
    badge: "bg-violet-100 text-violet-900 dark:bg-violet-500/20 dark:text-violet-300",
    accent: "from-violet-600 via-indigo-600 to-purple-700",
    border: "border-violet-200 dark:border-violet-800/70",
    stepBg: "bg-violet-600 text-white",
  },
  ep709: {
    code: "EP 709",
    labelNe: "EP 709 : सेमिनार, लेखन र प्रकाशन",
    labelEn: "EP 709: Seminar, Writing & Publication",
    badge: "bg-sky-100 text-sky-900 dark:bg-sky-500/20 dark:text-sky-300",
    accent: "from-sky-600 via-blue-600 to-indigo-700",
    border: "border-sky-200 dark:border-sky-800/70",
    stepBg: "bg-sky-600 text-white",
  },
};

export function GlossaryClient({ entries }: { entries: GlossaryEntry[] }) {
  const { isEn } = useSiteLanguage();
  const [courseFilter, setCourseFilter] = useState<"all" | CourseId>("all");
  const [schoolFilter, setSchoolFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [recallMode, setRecallMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const availableSchools = useMemo(() => {
    const base =
      courseFilter === "all"
        ? entries
        : entries.filter((e) => e.courseId === courseFilter);
    return Array.from(new Set(base.map((e) => e.school)));
  }, [entries, courseFilter]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((e) => {
      if (courseFilter !== "all" && e.courseId !== courseFilter) return false;
      if (schoolFilter !== "all" && e.school !== schoolFilter) return false;
      if (q) {
        const hay = [
          e.termNe,
          e.termRoman,
          e.termEn,
          e.school,
          e.courseId,
          e.explanationNe,
          e.explanationEn,
          e.exampleNe,
          e.exampleEn,
          e.infographic.memoryHookNe,
          e.infographic.memoryHookEn,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [entries, courseFilter, schoolFilter, query]);

  const groupedByCourse = useMemo(() => {
    const order: CourseId[] = ["ep705", "ep706", "ep707", "ep708", "ep709"];
    return order
      .map((cid) => ({
        courseId: cid,
        items: filtered.filter((e) => e.courseId === cid),
      }))
      .filter((g) => g.items.length > 0);
  }, [filtered]);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-6">
      {/* Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-amber-900 text-white p-5 sm:p-7 shadow-lg border border-indigo-500/30">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
              <BookA className="w-4 h-4" />
              {isEn
                ? "Eastern Philosophy & Academic Writing Glossary"
                : "पूर्वीय दर्शन र प्राज्ञिक लेखन पारिभाषिक शब्दकोश (Glossary)"}
            </div>
            <h1 className="text-xl sm:text-3xl font-extrabold leading-tight">
              {isEn
                ? `${entries.length} Core Philosophical Terms with Examples & Textual Infographics`
                : `${entries.length} प्रमुख दार्शनिक पारिभाषिक शब्द — उदाहरण र टेक्स्टुअल इन्फोग्राफिकसहित`}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {isEn
                ? "Subject-wise glossary covering Satkaryavada, Vivartavada, Pratyaksha, Anupalabdhi, Syadvada, Pratityasamutpada, Pratyabhijna, Rigpa, IMRAD & more — each with cohesive paragraph explanations, concrete examples, and 5-second textual infographics."
                : "सत्कार्यवाद, विवर्तवाद, प्रत्यक्ष, अनुपलब्धि, स्याद्वाद, प्रतीत्यसमुत्पाद, प्रत्यभिज्ञा, ऋग्पा लगायत पाँचै विषयका मूल पारिभाषिक शब्दहरूको अनुच्छेदात्मक व्याख्या, सजीव उदाहरण र स्मरणीय टेक्स्टुअल इन्फोग्राफिक।"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setRecallMode((v) => !v);
              setRevealedIds({});
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border transition ${
              recallMode
                ? "bg-amber-400 text-slate-950 border-amber-300 shadow-sm"
                : "bg-white/10 hover:bg-white/20 text-white border-white/25"
            }`}
          >
            {recallMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            <span>
              {isEn
                ? recallMode
                  ? "Flash Recall ON"
                  : "Test Recall Mode"
                : recallMode
                  ? "स्मरण परीक्षण ON"
                  : "स्मरण परीक्षण मोड"}
            </span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4 shadow-2xs space-y-3">
        {/* Subject Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setCourseFilter("all");
              setSchoolFilter("all");
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
              courseFilter === "all"
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            {isEn ? `All Subjects (${entries.length})` : `सबै विषय (${entries.length})`}
          </button>
          {(["ep705", "ep706", "ep707", "ep708", "ep709"] as CourseId[]).map((cid) => {
            const count = entries.filter((e) => e.courseId === cid).length;
            const meta = COURSE_META[cid];
            return (
              <button
                key={cid}
                type="button"
                onClick={() => {
                  setCourseFilter(cid);
                  setSchoolFilter("all");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
                  courseFilter === cid
                    ? `bg-gradient-to-r ${meta.accent} text-white shadow-sm`
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {meta.code} ({count})
              </button>
            );
          })}
        </div>

        {/* School Pills + Search */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSchoolFilter("all")}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                schoolFilter === "all"
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
              }`}
            >
              {isEn ? "All Schools" : "सबै धारा"}
            </button>
            {availableSchools.map((sch) => (
              <button
                key={sch}
                type="button"
                onClick={() => setSchoolFilter(sch === schoolFilter ? "all" : sch)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  schoolFilter === sch
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                }`}
              >
                {sch}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isEn
                  ? "Search Vivartavada, Satkaryavada, Pratyaksha..."
                  : "विवर्तवाद, सत्कार्यवाद, प्रत्यक्ष, अनुपलब्धि खोज्नुहोस्..."
              }
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      {/* Grouped Subject Sections */}
      {groupedByCourse.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center text-sm text-slate-500">
          {isEn
            ? "No matching glossary terms found."
            : "खोजिएको पारिभाषिक शब्द फेला परेन।"}
        </div>
      ) : (
        <div className="space-y-8">
          {groupedByCourse.map(({ courseId, items }) => {
            const meta = COURSE_META[courseId];
            return (
              <section key={courseId} id={`cat-${courseId}`} className="space-y-4">
                <div
                  className={`rounded-2xl bg-gradient-to-r ${meta.accent} text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 shadow-sm`}
                >
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-white/85">
                      {meta.code} • {items.length} {isEn ? "Terms" : "पारिभाषिक शब्द"}
                    </div>
                    <h2 className="text-base sm:text-lg font-extrabold">
                      {isEn ? meta.labelEn : meta.labelNe}
                    </h2>
                  </div>
                  <Link
                    href={`/courses/${courseId}`}
                    className="px-3 py-1.5 rounded-xl bg-black/25 hover:bg-black/35 text-xs font-bold inline-flex items-center gap-1"
                  >
                    {isEn ? "Open Course" : "पाठ्यक्रम खोल्नुहोस्"}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {items.map((entry) => {
                    const isHidden = recallMode && !revealedIds[entry.id];
                    const flowSteps = isEn
                      ? entry.infographic.flowStepsEn
                      : entry.infographic.flowStepsNe;

                    return (
                      <article
                        key={entry.id}
                        id={entry.id}
                        className={`scroll-mt-24 rounded-2xl border ${meta.border} bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-2xs flex flex-col justify-between gap-3.5`}
                      >
                        <div className="space-y-3">
                          {/* Term Header */}
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-extrabold">
                              <span className={`px-2 py-0.5 rounded-full ${meta.badge}`}>
                                {meta.code}
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                                {entry.school}
                              </span>
                            </div>
                            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                              {isEn ? (
                                <>
                                  {entry.termRoman}{" "}
                                  <span className="text-slate-500 dark:text-slate-400 font-bold text-sm">
                                    ({entry.termNe})
                                  </span>
                                </>
                              ) : (
                                <>
                                  {entry.termNe}{" "}
                                  <span className="text-slate-500 dark:text-slate-400 font-bold text-sm">
                                    ({entry.termRoman})
                                  </span>
                                </>
                              )}
                            </h3>
                            <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                              {entry.termEn}
                            </div>
                          </div>

                          {/* Paragraphic Explanation */}
                          <div
                            onClick={() =>
                              isHidden &&
                              setRevealedIds((p) => ({ ...p, [entry.id]: true }))
                            }
                            className={`space-y-2 text-xs sm:text-[14px] text-slate-700 dark:text-slate-200 leading-relaxed transition ${
                              isHidden ? "blur-[5px] select-none cursor-pointer" : ""
                            }`}
                          >
                            {(isEn ? entry.explanationEn : entry.explanationNe)
                              .split(/\n+/)
                              .filter(Boolean)
                              .map((para, pi) => (
                                <p key={pi}>{para}</p>
                              ))}
                          </div>

                          {/* Concrete Classical & Practical Example */}
                          <div
                            onClick={() =>
                              isHidden &&
                              setRevealedIds((p) => ({ ...p, [entry.id]: true }))
                            }
                            className={`rounded-xl border border-emerald-200/80 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-3 text-xs sm:text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed transition ${
                              isHidden ? "blur-[5px] select-none cursor-pointer" : ""
                            }`}
                          >
                            <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-800 dark:text-emerald-300 mb-1">
                              <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                              <span>{isEn ? "Example & Illustration" : "सजीव उदाहरण (Example)"}</span>
                            </div>
                            <p>{isEn ? entry.exampleEn : entry.exampleNe}</p>
                          </div>
                        </div>

                        {/* Textual Infographic Card */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-gradient-to-br from-slate-50 via-white to-indigo-50/50 dark:from-slate-800/70 dark:via-slate-900 dark:to-indigo-950/30 p-3.5 space-y-2.5">
                          <div className="flex items-center justify-between gap-2 text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                            <span className="inline-flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5" />
                              {isEn ? "Textual Infographic" : "टेक्स्टुअल इन्फोग्राफिक (Visual Card)"}
                            </span>
                            {isHidden && (
                              <button
                                type="button"
                                onClick={() =>
                                  setRevealedIds((p) => ({ ...p, [entry.id]: true }))
                                }
                                className="text-amber-600 dark:text-amber-400 normal-case underline"
                              >
                                {isEn ? "Tap to Reveal" : "हेर्न क्लिक गर्नुहोस्"}
                              </button>
                            )}
                          </div>

                          {/* Formula / Etymology */}
                          <div className="px-2.5 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/60 text-[11.5px] font-bold text-amber-950 dark:text-amber-200">
                            📐{" "}
                            {isEn
                              ? entry.infographic.etymologyOrFormulaEn
                              : entry.infographic.etymologyOrFormulaNe}
                          </div>

                          {/* 3-Step Visual Flow Strip */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            {flowSteps.map((step, sIdx) => (
                              <React.Fragment key={sIdx}>
                                <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-800 dark:text-slate-100 shadow-2xs">
                                  <span
                                    className={`w-4 h-4 rounded text-[9.5px] font-black inline-flex items-center justify-center shrink-0 ${meta.stepBg}`}
                                  >
                                    {sIdx + 1}
                                  </span>
                                  <span>{step}</span>
                                </span>
                                {sIdx < flowSteps.length - 1 && (
                                  <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
                                )}
                              </React.Fragment>
                            ))}
                          </div>

                          {/* Contrast / Opposite */}
                          <div className="flex items-start gap-1.5 text-[11.5px] text-slate-700 dark:text-slate-300">
                            <GitCompare className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-rose-700 dark:text-rose-300">
                                {isEn ? "Contrast: " : "तुलना / विपरीत : "}
                              </strong>
                              {isEn
                                ? entry.infographic.contrastEn
                                : entry.infographic.contrastNe}
                            </span>
                          </div>

                          {/* 1-Line Exam Memory Hook */}
                          <div className="rounded-lg bg-slate-900 dark:bg-slate-950 text-white px-3 py-2 flex items-start gap-2 text-[11.5px]">
                            <Brain className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                            <span
                              onClick={() =>
                                isHidden &&
                                setRevealedIds((p) => ({ ...p, [entry.id]: true }))
                              }
                              className={`leading-snug ${
                                isHidden ? "blur-[4px] select-none cursor-pointer" : ""
                              }`}
                            >
                              <strong className="text-amber-300 mr-1">
                                {isEn ? "Hook:" : "स्मरण:"}
                              </strong>
                              {isEn
                                ? entry.infographic.memoryHookEn
                                : entry.infographic.memoryHookNe}
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
