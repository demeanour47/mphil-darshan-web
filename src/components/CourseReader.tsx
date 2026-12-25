"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Eye,
  Filter,
  Globe,
  HelpCircle,
  Lightbulb,
  Printer,
  Sparkles,
} from "lucide-react";
import type { CourseData, ParagraphBlock, TopicItem, TopicKind } from "@/types/mphil";
import { useStudyProgress } from "@/lib/storage";

const COURSE_BANNER: Record<string, string> = {
  ep705: "from-amber-600 via-orange-600 to-red-600",
  ep706: "from-emerald-600 via-teal-600 to-cyan-700",
  ep707: "from-rose-600 via-pink-600 to-purple-700",
  ep708: "from-violet-600 via-indigo-600 to-blue-700",
  ep709: "from-sky-600 via-blue-600 to-indigo-700",
};

function renderFormattedParagraph(block: ParagraphBlock, idx: number) {
  if (block.isShloka) {
    return (
      <div
        key={idx}
        className="shloka-text my-2.5 px-4 py-3 rounded-xl bg-amber-50/90 dark:bg-amber-950/35 border-l-4 border-amber-500 text-amber-950 dark:text-amber-100 font-semibold text-sm sm:text-base shadow-2xs"
      >
        {block.text}
      </div>
    );
  }
  return (
    <p
      key={idx}
      className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed my-2"
    >
      {block.text}
    </p>
  );
}

function StudyBoxCard({
  box,
  titleLabel,
  isEnglishDefault,
}: {
  box: NonNullable<TopicItem["studyBox"]>;
  titleLabel?: string;
  isEnglishDefault: boolean;
}) {
  return (
    <div className="my-3 rounded-2xl border border-amber-300/80 dark:border-amber-700/60 bg-gradient-to-br from-amber-50/90 via-yellow-50/70 to-orange-50/70 dark:from-amber-950/40 dark:via-slate-900 dark:to-orange-950/30 p-3.5 sm:p-4 space-y-2">
      <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-amber-900 dark:text-amber-300">
        <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
        {titleLabel || (isEnglishDefault ? "Study Box & Memory Cues" : "अध्ययन पेटिका (Study Box / Memory Cues)")}
      </div>

      {box.rememberingCues && (
        <div className="text-xs sm:text-[13px] text-slate-800 dark:text-slate-100 leading-relaxed">
          <span className="font-bold text-orange-800 dark:text-amber-300">
            {isEnglishDefault && !titleLabel ? "⚡ Remembering Cues: " : "⚡ स्मरणीय सङ्केत : "}
          </span>
          {box.rememberingCues}
        </div>
      )}

      {box.thingsToRemember && (
        <div className="text-xs sm:text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed">
          <span className="font-bold text-emerald-800 dark:text-emerald-300">
            {isEnglishDefault && !titleLabel ? "📌 Things to Remember: " : "📌 सम्झनैपर्ने मुख्य बुँदा : "}
          </span>
          {box.thingsToRemember}
        </div>
      )}

      {box.backgroundInfo && (
        <div className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
          <span className="font-bold text-indigo-800 dark:text-indigo-300">
            {isEnglishDefault && !titleLabel ? "📚 Background & Additional Info: " : "📚 पृष्ठभूमि तथा थप जानकारी : "}
          </span>
          {box.backgroundInfo}
        </div>
      )}

      {box.englishExplanation && (
        <div className="text-xs text-slate-700 dark:text-slate-300 pt-1.5 border-t border-amber-200/80 dark:border-amber-800/50 italic">
          <span className="not-italic font-bold text-sky-800 dark:text-sky-300">
            🇬🇧 English Concept Note:{" "}
          </span>
          {box.englishExplanation}
        </div>
      )}
    </div>
  );
}

export function CourseReader({ course }: { course: CourseData }) {
  const { progress, toggleMastered, toggleBookmark } = useStudyProgress();

  const [sectionFilter, setSectionFilter] = useState<string>("all");
  const [kindFilter, setKindFilter] = useState<"all" | TopicKind>("all");
  const [marksFilter, setMarksFilter] = useState<"all" | 2 | 8 | 12>("all");
  const [cramMode, setCramMode] = useState(false); // Last-Hour Memory Boxes Only
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [localSearch, setLocalSearch] = useState("");
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});
  const [ep709Lang, setEp709Lang] = useState<"en" | "ne" | "dual">("en");

  const isEp709 = course.id === "ep709";

  const filteredTopics = useMemo(() => {
    const q = localSearch.trim().toLowerCase();
    return course.topics.filter((t) => {
      if (sectionFilter !== "all" && t.sectionId !== sectionFilter) return false;
      if (kindFilter !== "all" && t.kind !== kindFilter) return false;
      if (marksFilter !== "all" && t.marks !== marksFilter) return false;
      if (onlyUnmastered && progress.masteredIds.includes(t.id)) return false;
      if (onlyBookmarked && !progress.bookmarkedIds.includes(t.id)) return false;
      if (q) {
        const hay = `${t.title} ${t.neTitle || ""} ${t.studyBox?.rememberingCues || ""} ${
          t.studyBox?.englishExplanation || ""
        } ${t.paragraphs.map((p) => p.text).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    course.topics,
    sectionFilter,
    kindFilter,
    marksFilter,
    onlyUnmastered,
    onlyBookmarked,
    localSearch,
    progress.masteredIds,
    progress.bookmarkedIds,
  ]);

  const masteredInCourse = course.topics.filter((t) =>
    progress.masteredIds.includes(t.id)
  ).length;
  const pct = Math.round((masteredInCourse / Math.max(1, course.topics.length)) * 100);

  const toggleCollapse = (id: string) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-7">
      {/* Course Banner */}
      <div
        className={`rounded-2xl bg-gradient-to-r ${
          COURSE_BANNER[course.id] || COURSE_BANNER.ep705
        } text-white p-5 sm:p-6 shadow-md mb-5`}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="px-2.5 py-0.5 rounded-full bg-white/20">
                {course.code} ({course.codeNp})
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-black/20">
                {course.credits}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-black/20">
                {course.topics.length} सम्पूर्ण शीर्षक / प्रश्न
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold leading-snug">
              {course.titleNp} — {course.titleEn}
            </h1>
            <p className="text-xs sm:text-sm text-white/90">{course.subtitle}</p>
            <div className="text-[11px] sm:text-xs text-white/80">
              {course.professor} • {course.hoursBreakdown}
            </div>
          </div>

          {/* Progress Circle / Stat */}
          <div className="bg-black/25 backdrop-blur-xs rounded-2xl p-3.5 min-w-[165px] text-center">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-white/80">
              अध्ययन प्रगति (Mastery)
            </div>
            <div className="text-2xl font-black mt-0.5">
              {masteredInCourse} / {course.topics.length}
            </div>
            <div className="w-full h-2 rounded-full bg-white/20 mt-1.5 overflow-hidden">
              <div
                className="h-full bg-amber-300 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="text-[10px] mt-1 text-amber-200 font-bold">{pct}% सम्पन्न</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-4">
          {course.keyHighlights.map((hl) => (
            <span
              key={hl}
              className="text-[11px] bg-white/15 px-2.5 py-1 rounded-lg backdrop-blur-xs"
            >
              ✓ {hl}
            </span>
          ))}
        </div>
      </div>

      {/* Controls & Sticky Toolbar */}
      <div className="no-print sticky top-14 z-30 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-slate-800 p-3 sm:p-4 shadow-sm mb-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCramMode((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                cramMode
                  ? "bg-amber-500 text-slate-950 shadow-sm"
                  : "bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              {cramMode ? "पूर्ण उत्तर देखाउनुहोस्" : "अन्तिम घण्टा मोड (Study Boxes Only)"}
            </button>

            <button
              type="button"
              onClick={() => setOnlyUnmastered((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors border ${
                onlyUnmastered
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 border-transparent"
                  : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
              }`}
            >
              पढ्न बाँकी मात्र
            </button>

            <button
              type="button"
              onClick={() => setOnlyBookmarked((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 border ${
                onlyBookmarked
                  ? "bg-rose-600 text-white border-rose-600"
                  : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" /> बुकमार्क
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex px-3 py-1.5 rounded-xl text-xs font-bold items-center gap-1 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100"
            >
              <Printer className="w-3.5 h-3.5" /> Print
            </button>
          </div>

          {/* EP 709 Bilingual Toggle */}
          {isEp709 && (
            <div className="flex items-center gap-1 bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 rounded-xl p-1 text-xs font-bold">
              <Globe className="w-3.5 h-3.5 text-sky-600 ml-1.5" />
              {(
                [
                  ["en", "English"],
                  ["dual", "Side-by-Side (EN + ने)"],
                  ["ne", "सरल नेपाली"],
                ] as const
              ).map(([mode, lbl]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setEp709Lang(mode)}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    ep709Lang === mode
                      ? "bg-sky-600 text-white shadow-xs"
                      : "text-sky-900 dark:text-sky-200 hover:bg-sky-100 dark:hover:bg-sky-900/50"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Section + Marks + Filter Input */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
          <div className="md:col-span-5">
            <select
              value={sectionFilter}
              onChange={(e) => setSectionFilter(e.target.value)}
              aria-label="Filter by section"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100"
            >
              <option value="all">सबै खण्ड ({course.topics.length} विषय)</option>
              {course.sections.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title} ({s.topicIds.length})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4 flex flex-wrap items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-slate-400 mr-0.5" />
            {(
              [
                ["all", "सबै"],
                ["question_bank_2082", "२०८२ प्रश्नबैंक"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setKindFilter(k)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  kindFilter === k
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                }`}
              >
                {label}
              </button>
            ))}
            {([12, 8, 2] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMarksFilter((cur) => (cur === m ? "all" : m))}
                className={`px-2 py-1 rounded-lg text-[11px] font-bold ${
                  marksFilter === m
                    ? "bg-amber-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                }`}
              >
                {m} अङ्क
              </button>
            ))}
          </div>

          <div className="md:col-span-3">
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="यो विषयभित्र खोज्नुहोस्..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      {/* Main Content + Desktop Quick Section Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar TOC on lg+ */}
        <aside className="no-print hidden lg:block lg:col-span-3 sticky top-44 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 max-h-[72vh] overflow-y-auto thin-scroll">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" /> विषयसूची ({filteredTopics.length})
          </div>
          <div className="space-y-2.5">
            {course.sections.map((sec) => (
              <div key={sec.id}>
                <button
                  type="button"
                  onClick={() => setSectionFilter(sec.id === sectionFilter ? "all" : sec.id)}
                  className="text-left text-xs font-bold text-slate-800 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 mb-1"
                >
                  {sec.title}
                </button>
                <div className="pl-2 border-l border-slate-200 dark:border-slate-700 space-y-1">
                  {course.topics
                    .filter((t) => t.sectionId === sec.id)
                    .map((t) => {
                      const done = progress.masteredIds.includes(t.id);
                      return (
                        <a
                          key={t.id}
                          href={`#${t.id}`}
                          className={`block text-[11px] leading-snug py-0.5 hover:underline ${
                            done
                              ? "text-emerald-700 dark:text-emerald-400 font-semibold"
                              : "text-slate-600 dark:text-slate-400"
                          }`}
                        >
                          {done ? "✓ " : ""}
                          {t.order}. {isEp709 && ep709Lang === "ne" && t.neTitle ? t.neTitle : t.title}
                        </a>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <Link
              href="/visuals"
              className="w-full py-2 px-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" /> सचित्र स्मार्ट-आर्ट हेर्नुहोस्
            </Link>
            <Link
              href="/practice"
              className="w-full py-2 px-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <HelpCircle className="w-3.5 h-3.5" /> फ्ल्याशकार्ड र अभ्यास
            </Link>
          </div>
        </aside>

        {/* Topics Stream */}
        <div className="lg:col-span-9 space-y-4">
          {filteredTopics.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center text-sm text-slate-500">
              चयन गरिएको फिल्टरमा कुनै विषय फेला परेन।
            </div>
          ) : (
            filteredTopics.map((topic) => {
              const isDone = progress.masteredIds.includes(topic.id);
              const isStar = progress.bookmarkedIds.includes(topic.id);
              const isCollapsed = Boolean(collapsedIds[topic.id]);

              return (
                <article
                  key={topic.id}
                  id={topic.id}
                  className={`scroll-mt-44 rounded-2xl border transition-all bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs ${
                    isDone
                      ? "border-emerald-300 dark:border-emerald-800/70"
                      : "border-slate-200 dark:border-slate-800"
                  }`}
                >
                  {/* Card Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          #{topic.order}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400 truncate max-w-xs sm:max-w-md">
                          {topic.sectionTitle}
                        </span>
                        {topic.marks && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
                            {topic.marks} अङ्क
                          </span>
                        )}
                        {topic.kind === "question_bank_2082" && (
                          <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300">
                            २०८२ प्रश्नबैंक
                          </span>
                        )}
                      </div>

                      <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                        {isEp709 && ep709Lang === "ne" && topic.neTitle
                          ? topic.neTitle
                          : topic.title}
                      </h2>

                      {isEp709 && ep709Lang === "dual" && topic.neTitle && (
                        <div className="text-sm font-bold text-sky-700 dark:text-sky-300">
                          नेपाली : {topic.neTitle}
                        </div>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div className="no-print flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleMastered(topic.id)}
                        className={`px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 border transition-colors ${
                          isDone
                            ? "bg-emerald-600 text-white border-emerald-600"
                            : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-emerald-50"
                        }`}
                        title="पढेँ / Mastered भनी चिन्ह लगाउनुहोस्"
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <Circle className="w-3.5 h-3.5" />
                        )}
                        <span className="hidden sm:inline">{isDone ? "पढियो" : "चिन्ह"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleBookmark(topic.id)}
                        className={`p-1.5 rounded-xl border transition-colors ${
                          isStar
                            ? "bg-rose-500 text-white border-rose-500"
                            : "bg-slate-50 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700"
                        }`}
                        aria-label="Bookmark topic"
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>

                      {!cramMode && (
                        <button
                          type="button"
                          onClick={() => toggleCollapse(topic.id)}
                          className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                          aria-label={isCollapsed ? "Expand" : "Collapse"}
                        >
                          {isCollapsed ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronUp className="w-4 h-4" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Study Box Always Visible (unless explicitly collapsed) */}
                  {topic.studyBox && (!isEp709 || ep709Lang !== "ne") && (
                    <StudyBoxCard box={topic.studyBox} isEnglishDefault={isEp709} />
                  )}

                  {isEp709 &&
                    (ep709Lang === "ne" || ep709Lang === "dual") &&
                    topic.neStudyBox && (
                      <StudyBoxCard
                        box={topic.neStudyBox}
                        titleLabel="अध्ययन पेटिका (नेपाली स्मरणीय सङ्केत)"
                        isEnglishDefault={false}
                      />
                    )}

                  {/* Full Narrative Body + Tables */}
                  {!cramMode && !isCollapsed && (
                    <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                      {isEp709 && ep709Lang === "dual" && topic.neParagraphs ? (
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                          <div>
                            <div className="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400 mb-1">
                              Original Academic English
                            </div>
                            {topic.paragraphs.map((p, idx) => renderFormattedParagraph(p, idx))}
                          </div>
                          <div className="rounded-xl bg-sky-50/50 dark:bg-sky-950/20 border border-sky-200/70 dark:border-sky-800/40 p-3.5">
                            <div className="text-[11px] font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300 mb-1">
                              सरल नेपाली व्याख्या (Nepali Companion)
                            </div>
                            {topic.neParagraphs.map((npText, i) => (
                              <p
                                key={i}
                                className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed my-2"
                              >
                                {npText}
                              </p>
                            ))}
                          </div>
                        </div>
                      ) : isEp709 && ep709Lang === "ne" && topic.neParagraphs ? (
                        <div>
                          {topic.neParagraphs.map((npText, i) => (
                            <p
                              key={i}
                              className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed my-2"
                            >
                              {npText}
                            </p>
                          ))}
                        </div>
                      ) : (
                        <div>
                          {topic.paragraphs.map((p, idx) => renderFormattedParagraph(p, idx))}
                        </div>
                      )}

                      {/* Data Tables (e.g. EP 709 Comparisons, Grant Proposal, Seminar Brochure) */}
                      {topic.tables.map((tbl, tIdx) => (
                        <div
                          key={tIdx}
                          className="my-4 overflow-x-auto thin-scroll rounded-xl border border-slate-200 dark:border-slate-700"
                        >
                          <table className="w-full text-left border-collapse min-w-[520px]">
                            <thead>
                              <tr className="bg-slate-900 text-white dark:bg-slate-800 text-xs">
                                {tbl.headers.map((h, hIdx) => (
                                  <th key={hIdx} className="p-2.5 font-bold whitespace-pre-line">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-xs sm:text-[13px]">
                              {tbl.rows.map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className="odd:bg-white even:bg-slate-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-800/40"
                                >
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className="p-2.5 text-slate-700 dark:text-slate-200 whitespace-pre-line align-top"
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              );
            })
          )}

          {/* References Section */}
          {course.references.length > 0 && (
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mb-3">
                {isEp709 ? "References (APA 7th Edition)" : "प्रमुख सन्दर्भ ग्रन्थसूची (References - APA 7th)"}
              </h2>
              <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {course.references.map((ref, idx) => (
                  <li key={idx}>{ref}</li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
