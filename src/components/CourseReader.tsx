"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Columns2,
  Eye,
  Flame,
  Globe,
  HelpCircle,
  Lightbulb,
  Printer,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import type {
  CourseCheatingCode,
  CourseData,
  CourseSyllabusData,
  ParagraphBlock,
  TopicItem,
  TopicKind,
} from "@/types/mphil";
import { useRibbonHidden, useSiteLanguage, useStudyProgress } from "@/lib/storage";
import { useMyNotes } from "@/lib/myNotes";
import { HighlightText } from "@/components/HighlightText";
import { SyllabusPane } from "@/components/SyllabusPane";
import { CheatingCodeView } from "@/components/CheatingCodeView";
import { TopicInfographicPoster } from "@/components/visuals/TopicInfographicPoster";
import { DualPaneWaterHourglass } from "@/components/WaterHourglass";
import {
  ReadingTimeCountdown,
  type ReadingPaneKey,
} from "@/components/ReadingTimeCountdown";

const COURSE_BANNER: Record<string, string> = {
  ep705: "from-amber-600 via-orange-600 to-red-600",
  ep706: "from-emerald-600 via-teal-600 to-cyan-700",
  ep707: "from-rose-600 via-pink-600 to-purple-700",
  ep708: "from-violet-600 via-indigo-600 to-blue-700",
  ep709: "from-sky-600 via-blue-600 to-indigo-700",
};

// Maps Syllabus Unit number to corresponding Exam Last-Hour section IDs
const UNIT_TO_SECTION_IDS: Record<string, Record<number, string[]>> = {
  ep705: {
    1: ["ep705-sec-1"],
    2: ["ep705-sec-2"],
    3: ["ep705-sec-3"],
  },
  ep706: {
    1: ["ep706-sec-1", "ep706-sec-2"],
    2: ["ep706-sec-1"],
    3: ["ep706-sec-2"],
  },
  ep707: {
    1: ["ep707-sec-3"],
    2: ["ep707-sec-4"],
    3: ["ep707-sec-3", "ep707-sec-4"],
  },
  ep708: {
    1: ["ep708-sec-1"],
    2: ["ep708-sec-2"],
    3: ["ep708-sec-3"],
    4: ["ep708-sec-4"],
  },
  ep709: {
    1: ["ep709-sec-1"],
    2: ["ep709-sec-2"],
    3: ["ep709-sec-3"],
  },
};

function renderFormattedParagraph(
  block: ParagraphBlock,
  idx: number,
  courseId: CourseData["id"],
  highlights: string[]
) {
  if (block.isShloka) {
    return (
      <div
        key={idx}
        className="shloka-text my-2.5 px-4 py-3 rounded-xl bg-amber-50/90 dark:bg-amber-950/35 border-l-4 border-amber-500 text-amber-950 dark:text-amber-100 font-semibold text-sm sm:text-base shadow-2xs"
      >
        <HighlightText text={block.text} phrases={highlights} courseId={courseId} />
      </div>
    );
  }
  return (
    <p
      key={idx}
      className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed my-2"
    >
      <HighlightText text={block.text} phrases={highlights} courseId={courseId} />
    </p>
  );
}

function StudyBoxCard({
  box,
  titleLabel,
  isEnglishDefault,
  highlights,
  courseId,
}: {
  box: NonNullable<TopicItem["studyBox"]>;
  titleLabel?: string;
  isEnglishDefault: boolean;
  highlights?: string[];
  courseId?: CourseData["id"];
}) {
  return (
    <div className="my-3 rounded-2xl border border-amber-300/80 dark:border-amber-700/60 bg-gradient-to-br from-amber-50/90 via-yellow-50/70 to-orange-50/70 dark:from-amber-950/40 dark:via-slate-900 dark:to-orange-950/30 p-3.5 sm:p-4 space-y-2">
      <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-amber-900 dark:text-amber-300">
        <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
        {titleLabel ||
          (isEnglishDefault
            ? "Study Box & Memory Cues"
            : "अध्ययन पेटिका (Study Box / Memory Cues)")}
      </div>

      {box.rememberingCues && (
        <div className="text-xs sm:text-[13px] text-slate-800 dark:text-slate-100 leading-relaxed">
          <span className="font-bold text-orange-800 dark:text-amber-300">
            {isEnglishDefault && !titleLabel ? "⚡ Remembering Cues: " : "⚡ स्मरणीय सङ्केत : "}
          </span>
          <HighlightText text={box.rememberingCues} phrases={highlights} courseId={courseId} />
        </div>
      )}

      {box.thingsToRemember && (
        <div className="text-xs sm:text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed">
          <span className="font-bold text-emerald-800 dark:text-emerald-300">
            {isEnglishDefault && !titleLabel
              ? "📌 Things to Remember: "
              : "📌 सम्झनैपर्ने मुख्य बुँदा : "}
          </span>
          <HighlightText text={box.thingsToRemember} phrases={highlights} courseId={courseId} />
        </div>
      )}

      {box.backgroundInfo && (
        <div className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
          <span className="font-bold text-indigo-800 dark:text-indigo-300">
            {isEnglishDefault && !titleLabel
              ? "📚 Background & Additional Info: "
              : "📚 पृष्ठभूमि तथा थप जानकारी : "}
          </span>
          <HighlightText text={box.backgroundInfo} phrases={highlights} courseId={courseId} />
        </div>
      )}

      {box.englishExplanation && (
        <div className="text-xs text-slate-700 dark:text-slate-300 pt-1.5 border-t border-amber-200/80 dark:border-amber-800/50 italic">
          <span className="not-italic font-bold text-sky-800 dark:text-sky-300">
            🇬🇧 English Concept Note:{" "}
          </span>
          <HighlightText text={box.englishExplanation} phrases={highlights} courseId={courseId} />
        </div>
      )}
    </div>
  );
}

type ViewMode = "side-by-side" | "syllabus" | "last-hour" | "cheat";

export function CourseReader({
  course: neCourse,
  syllabus: neSyllabus,
  cheatingCode: neCheatingCode,
}: {
  course: CourseData;
  syllabus: CourseSyllabusData;
  cheatingCode: CourseCheatingCode;
}) {
  const { isEn } = useSiteLanguage();
  const { progress, toggleMastered, toggleBookmark } = useStudyProgress();
  const { ribbonHidden } = useRibbonHidden();
  const { notes } = useMyNotes();

  const courseHighlights = useMemo(
    () =>
      notes
        .filter((n) => n.courseId === neCourse.id || n.courseId === "general")
        .map((n) => n.text),
    [notes, neCourse.id]
  );

  const isEp709 = neCourse.id === "ep709";
  const [enBundle, setEnBundle] = useState<{
    courseEn: CourseData;
    syllabusEn: CourseSyllabusData;
    cheatingCodeEn: CourseCheatingCode;
  } | null>(null);

  // Lazy-fetch English bundle only when EN mode is active (cuts course page payload in half!)
  useEffect(() => {
    if (!isEn || isEp709 || enBundle) return;
    let cancelled = false;
    fetch(`/api/course-en/${neCourse.id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.courseEn && data?.syllabusEn && data?.cheatingCodeEn) {
          setEnBundle(data);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [isEn, isEp709, neCourse.id, enBundle]);

  const course = isEn && !isEp709 && enBundle ? enBundle.courseEn : neCourse;
  const syllabus = isEn && !isEp709 && enBundle ? enBundle.syllabusEn : neSyllabus;
  const cheatingCode = isEn && !isEp709 && enBundle ? enBundle.cheatingCodeEn : neCheatingCode;

  const [viewMode, setViewMode] = useState<ViewMode>("side-by-side");
  const [activeReadingPane, setActiveReadingPane] = useState<ReadingPaneKey>("main");
  const [selectedUnit, setSelectedUnit] = useState<number | "all">("all");
  const [syncUnitFilter, setSyncUnitFilter] = useState(true);
  const [dualScrollLock, setDualScrollLock] = useState(true);
  const [showInfographics, setShowInfographics] = useState(true);
  const [toolbarPopupOpen, setToolbarPopupOpen] = useState(false);

  const readingFocusMode = ribbonHidden;

  const [sectionFilter, setSectionFilter] = useState<string>("all");
  const [kindFilter, setKindFilter] = useState<"all" | TopicKind>("all");
  const [marksFilter, setMarksFilter] = useState<"all" | 2 | 8 | 12>("all");
  const [cramMode, setCramMode] = useState(false);
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [localSearch, setLocalSearch] = useState("");
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});
  const [ep709Override, setEp709Override] = useState<"en" | "ne" | "dual" | null>(null);
  const ep709Lang: "en" | "ne" | "dual" = ep709Override ?? (isEn ? "en" : "en");
  const setEp709Lang = (mode: "en" | "ne" | "dual") => setEp709Override(mode);

  const showEnChrome = isEn || (isEp709 && ep709Lang === "en");

  // Keep active countdown pane synced when user switches to a single-pane view
  useEffect(() => {
    if (viewMode === "syllabus") setActiveReadingPane("main");
    else if (viewMode === "last-hour") setActiveReadingPane("last-hour");
  }, [viewMode]);

  const syncedSectionIds = useMemo(() => {
    if (!syncUnitFilter || selectedUnit === "all") return null;
    return UNIT_TO_SECTION_IDS[course.id]?.[selectedUnit] || null;
  }, [syncUnitFilter, selectedUnit, course.id]);

  const filteredTopics = useMemo(() => {
    const q = localSearch.trim().toLowerCase();
    return course.topics.filter((t) => {
      if (sectionFilter !== "all" && t.sectionId !== sectionFilter) return false;
      if (
        syncedSectionIds &&
        t.kind !== "question_bank_2082" &&
        !syncedSectionIds.includes(t.sectionId)
      ) {
        return false;
      }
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
    syncedSectionIds,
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

  // Renders the Exam Last-Hour Reading Column (used in both Side-by-Side and Last-Hour Only modes)
  const renderLastHourStream = (compactSideMode: boolean) => (
    <div className="space-y-4">
      {compactSideMode && (
        <div className="rounded-2xl border border-amber-200 dark:border-amber-800/70 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 dark:from-amber-950/35 dark:via-slate-900 dark:to-slate-900 p-4 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-900 dark:text-amber-300">
              <Eye className="w-4 h-4 text-amber-600" />
              {showEnChrome
                ? "Exam Last-Hour Reading & 2082 Solved Bank"
                : "परीक्षा अन्तिम घण्टा (Q&A + Study Boxes + २०८२ हल)"}
            </div>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-600 text-white">
              {filteredTopics.length} {showEnChrome ? "Topics / Q&As" : "शीर्षक / प्रश्न"}
            </span>
          </div>
          {isEp709 && (
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              {ep709Lang === "en"
                ? "Quick Study Boxes for all 31 syllabus modules + full 13 Solved 2082 Question Paper items (toggle 'Cram Mode' above for full prose)."
                : "सबै ३१ एकाइका Study Box स्मरण सूत्र + २०८२ सालका १३ वटै हल गरिएका प्रश्नोत्तर।"}
            </p>
          )}
        </div>
      )}

      {filteredTopics.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center text-sm text-slate-500">
          {showEnChrome
            ? "No topics match the selected filters."
            : "चयन गरिएको फिल्टरमा कुनै विषय फेला परेन।"}
        </div>
      ) : (
        filteredTopics.map((topic) => {
          const isDone = progress.masteredIds.includes(topic.id);
          const isStar = progress.bookmarkedIds.includes(topic.id);
          const isCollapsed = Boolean(collapsedIds[topic.id]);
          // In EP 709 Side-by-Side, show StudyBox + Solved 2082 Paper full answers without repeating full unit prose unless Cram is unchecked?
          // Keep user-controlled cramMode + allow expanding any EP 709 topic on click; show full answer on 2082 QB automatically!
          const hideBodyForCompactEp709 =
            compactSideMode &&
            isEp709 &&
            topic.kind !== "question_bank_2082" &&
            !cramMode &&
            collapsedIds[topic.id] !== false;

          return (
            <article
              key={topic.id}
              id={topic.id}
              className={`scroll-mt-44 rounded-2xl border transition-all bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-2xs ${
                isDone
                  ? "border-emerald-300 dark:border-emerald-800/70"
                  : "border-slate-200 dark:border-slate-800"
              }`}
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-start justify-between gap-2.5">
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      #{topic.order}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 truncate max-w-[230px]">
                      {topic.sectionTitle}
                    </span>
                    {topic.marks && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
                        {topic.marks} {showEnChrome ? "Marks" : "अङ्क"}
                      </span>
                    )}
                    {topic.kind === "question_bank_2082" && (
                      <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300">
                        {showEnChrome ? "2082 Question Bank" : "२०८२ प्रश्नबैंक"}
                      </span>
                    )}
                  </div>

                  <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                    {isEp709 && ep709Lang === "ne" && topic.neTitle
                      ? topic.neTitle
                      : topic.title}
                  </h2>

                  {isEp709 && ep709Lang === "dual" && topic.neTitle && (
                    <div className="text-xs sm:text-sm font-bold text-sky-700 dark:text-sky-300">
                      नेपाली : {topic.neTitle}
                    </div>
                  )}
                </div>

                {/* Action buttons */}
                <div className="no-print flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleMastered(topic.id)}
                    className={`px-2 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 border transition-colors ${
                      isDone
                        ? "bg-emerald-600 text-white border-emerald-600"
                        : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-emerald-50"
                    }`}
                    title={showEnChrome ? "Mark as Mastered" : "पढेँ / Mastered भनी चिन्ह लगाउनुहोस्"}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Circle className="w-3.5 h-3.5" />
                    )}
                    <span className="hidden xl:inline">
                      {showEnChrome ? (isDone ? "Done" : "Mark") : isDone ? "पढियो" : "चिन्ह"}
                    </span>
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
                      onClick={() =>
                        setCollapsedIds((prev) => ({
                          ...prev,
                          [topic.id]: hideBodyForCompactEp709 ? false : !isCollapsed,
                        }))
                      }
                      className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      aria-label={isCollapsed || hideBodyForCompactEp709 ? "Expand" : "Collapse"}
                    >
                      {isCollapsed || hideBodyForCompactEp709 ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronUp className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Study Box Always Visible */}
              {topic.studyBox && (!isEp709 || ep709Lang !== "ne") && (
                <StudyBoxCard
                  box={topic.studyBox}
                  isEnglishDefault={showEnChrome}
                  highlights={courseHighlights}
                  courseId={course.id}
                />
              )}

              {isEp709 &&
                (ep709Lang === "ne" || ep709Lang === "dual") &&
                topic.neStudyBox && (
                  <StudyBoxCard
                    box={topic.neStudyBox}
                    titleLabel="अध्ययन पेटिका (नेपाली स्मरणीय सङ्केत)"
                    isEnglishDefault={false}
                    highlights={courseHighlights}
                    courseId={course.id}
                  />
                )}

              {/* Full Narrative Body + Tables */}
              {!cramMode && !isCollapsed && !hideBodyForCompactEp709 && (
                <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {isEp709 && ep709Lang === "dual" && topic.neParagraphs ? (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400 mb-1">
                          Original Academic English
                        </div>
                        {topic.paragraphs.map((p, idx) =>
                          renderFormattedParagraph(p, idx, course.id, courseHighlights)
                        )}
                      </div>
                      <div className="rounded-xl bg-sky-50/50 dark:bg-sky-950/20 border border-sky-200/70 dark:border-sky-800/40 p-3">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300 mb-1">
                          सरल नेपाली व्याख्या (Nepali Companion)
                        </div>
                        {topic.neParagraphs.map((npText, i) => (
                          <p
                            key={i}
                            className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed my-2"
                          >
                            <HighlightText
                              text={npText}
                              phrases={courseHighlights}
                              courseId={course.id}
                            />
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
                          <HighlightText
                            text={npText}
                            phrases={courseHighlights}
                            courseId={course.id}
                          />
                        </p>
                      ))}
                    </div>
                  ) : (
                    <div>
                      {topic.paragraphs.map((p, idx) =>
                        renderFormattedParagraph(p, idx, course.id, courseHighlights)
                      )}
                    </div>
                  )}

                  {topic.tables.map((tbl, tIdx) => (
                    <div
                      key={tIdx}
                      className="my-4 overflow-x-auto thin-scroll rounded-xl border border-slate-200 dark:border-slate-700"
                    >
                      <table className="w-full text-left border-collapse min-w-[420px]">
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
                                  <HighlightText
                                    text={cell}
                                    phrases={courseHighlights}
                                    courseId={course.id}
                                  />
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

              {hideBodyForCompactEp709 && (
                <button
                  type="button"
                  onClick={() => setCollapsedIds((prev) => ({ ...prev, [topic.id]: false }))}
                  className="mt-2 text-xs font-bold text-sky-700 dark:text-sky-300 hover:underline"
                >
                  {showEnChrome
                    ? "+ Expand full explanation here (Syllabus notes are on the left)"
                    : "+ पूर्ण व्याख्या पनि यहीँ खोल्नुहोस् (बायाँपट्टि पाठ्यक्रम नोट्स छ)"}
                </button>
              )}

              {/* NotebookLM-Style Mixed Image + Text Q&A Infographic */}
              {showInfographics && !isCollapsed && (
                <TopicInfographicPoster
                  id={topic.id}
                  courseId={course.id}
                  sectionId={topic.sectionId}
                  title={
                    isEp709 && ep709Lang === "ne" && topic.neTitle
                      ? topic.neTitle
                      : topic.title
                  }
                  paragraphs={
                    isEp709 && ep709Lang === "ne" && topic.neParagraphs?.length
                      ? topic.neParagraphs
                      : topic.paragraphs.map((p) => p.text)
                  }
                  sutra={topic.paragraphs.find((p) => p.isShloka)?.text}
                  studyBox={
                    isEp709 && ep709Lang === "ne" && topic.neStudyBox
                      ? topic.neStudyBox
                      : topic.studyBox
                  }
                  marks={topic.marks}
                  variant="qa"
                  isEn={showEnChrome}
                />
              )}
            </article>
          );
        })
      )}

      {/* References Section */}
      {course.references.length > 0 && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white mb-3">
            {showEnChrome
              ? "References (APA 7th Edition)"
              : "प्रमुख सन्दर्भ ग्रन्थसूची (References - APA 7th)"}
          </h2>
          <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            {course.references.map((ref, idx) => (
              <li key={idx}>{ref}</li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );

  return (
    <div className={`max-w-[1440px] mx-auto px-3 sm:px-6 ${readingFocusMode ? "py-2" : "py-4 sm:py-6"} transition-all`}>
      {/* Course Banner (auto-collapses cleanly when scrolling reading; 1 click brings it back) */}
      {!readingFocusMode && (
        <div
          className={`rounded-2xl bg-gradient-to-r ${
            COURSE_BANNER[course.id] || COURSE_BANNER.ep705
          } text-white p-5 sm:p-6 shadow-md mb-4`}
        >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="px-2.5 py-0.5 rounded-full bg-white/20">
                {course.code} ({course.codeNp})
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-black/20">
                {course.credits}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-black/20">
                {showEnChrome
                  ? `Syllabus Notes: ${syllabus.totalTopics} Subtopics`
                  : `पाठ्यक्रम मुख्य: ${syllabus.totalTopics} उपविषय`}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-black/20">
                {showEnChrome
                  ? `Last-Hour: ${course.topics.length} Q&As`
                  : `अन्तिम घण्टा: ${course.topics.length} प्रश्न-शीर्षक`}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold leading-snug">
              {showEnChrome
                ? `${course.titleEn} (${course.titleNp})`
                : `${course.titleNp} — ${course.titleEn}`}
            </h1>
            <p className="text-xs sm:text-sm text-white/90">{course.subtitle}</p>
            <div className="text-[11px] sm:text-xs text-white/80">
              {course.professor} • {course.hoursBreakdown}
            </div>
          </div>

          {/* Progress Box */}
          <div className="bg-black/25 backdrop-blur-xs rounded-2xl p-3.5 min-w-[165px] text-center">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-white/80">
              {showEnChrome ? "Study Mastery" : "अध्ययन प्रगति (Mastery)"}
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
            <div className="text-[10px] mt-1 text-amber-200 font-bold">
              {pct}% {showEnChrome ? "Completed" : "सम्पन्न"}
            </div>
          </div>
        </div>
        </div>
      )}

      {/* One-Click Floating Filter Pill when Ribbon is Collapsed */}
      {readingFocusMode && (
        <div className="no-print fixed top-0 left-4 z-50 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setToolbarPopupOpen((v) => !v)}
            className={`px-3 py-1 rounded-b-xl text-[11px] font-extrabold shadow-md border border-t-0 backdrop-blur-md inline-flex items-center gap-1.5 transition-colors ${
              toolbarPopupOpen
                ? "bg-slate-900 text-white border-slate-700 dark:bg-white dark:text-slate-950"
                : "bg-indigo-600/95 text-white border-indigo-400/50 hover:bg-indigo-700"
            }`}
            aria-label={showEnChrome ? "Toggle tabs and filters" : "ट्याब र फिल्टर खोल्नुहोस्"}
          >
            {toolbarPopupOpen ? (
              <>
                <X className="w-3.5 h-3.5" />
                <span>{showEnChrome ? "Close" : "बन्द"}</span>
              </>
            ) : (
              <>
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{showEnChrome ? "Tabs & Filters" : "मोड र फिल्टर"}</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Primary 4-Mode Workspace Switcher + Toolbar (Auto-hides while reading; pops open in 1 click on both laptop & mobile) */}
      {(!readingFocusMode || toolbarPopupOpen) && (
      <div
        className={`no-print bg-white/95 dark:bg-slate-950/95 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-slate-800 p-3 sm:p-4 shadow-sm mb-5 space-y-3 ${
          readingFocusMode && toolbarPopupOpen
            ? "fixed top-12 inset-x-3 lg:inset-x-6 max-w-[1440px] mx-auto z-50 max-h-[78vh] overflow-y-auto shadow-2xl ring-2 ring-indigo-500/30"
            : ""
        }`}
      >
        {/* Top Mode Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                {
                  id: "side-by-side",
                  icon: <Columns2 className="w-3.5 h-3.5" />,
                  label: showEnChrome
                    ? "Side-by-Side (Main + Last-Hour)"
                    : "Side-by-Side (मुख्य + अन्तिम घण्टा)",
                  activeCls: "bg-indigo-600 text-white shadow-sm",
                },
                {
                  id: "syllabus",
                  icon: <BookMarked className="w-3.5 h-3.5" />,
                  label: showEnChrome
                    ? `Syllabus Main Notes (${syllabus.totalTopics})`
                    : `पाठ्यक्रम मुख्य नोट्स (${syllabus.totalTopics})`,
                  activeCls: "bg-teal-700 text-white shadow-sm",
                },
                {
                  id: "last-hour",
                  icon: <Eye className="w-3.5 h-3.5" />,
                  label: showEnChrome
                    ? `Exam Last-Hour (${course.topics.length})`
                    : `परीक्षा अन्तिम घण्टा (${course.topics.length})`,
                  activeCls: "bg-amber-600 text-white shadow-sm",
                },
                {
                  id: "cheat",
                  icon: <Flame className="w-3.5 h-3.5" />,
                  label: showEnChrome
                    ? "🔥 Cheating Code (Exam Hacks)"
                    : "🔥 Cheating Code (चिटिङ कोड)",
                  activeCls: "bg-gradient-to-r from-orange-600 to-rose-600 text-white shadow-sm",
                },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setViewMode(m.id);
                  setToolbarPopupOpen(false);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition ${
                  viewMode === m.id
                    ? m.activeCls
                    : "bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700"
                }`}
              >
                {m.icon}
                <span>{m.label}</span>
              </button>
            ))}
          </div>

          {/* EP 709 Bilingual Toggle */}
          {isEp709 && (
            <div className="flex items-center gap-1 bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 rounded-xl p-1 text-xs font-bold">
              <Globe className="w-3.5 h-3.5 text-sky-600 ml-1.5" />
              {(
                [
                  ["en", "English"],
                  ["dual", "Dual (EN + ने)"],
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

        {/* Sub-filters (hidden in Cheat Code mode) */}
        {viewMode !== "cheat" && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowInfographics((v) => !v)}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border ${
                  showInfographics
                    ? "bg-purple-600 text-white border-purple-600 shadow-2xs"
                    : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                }`}
              >
                {showInfographics
                  ? showEnChrome
                    ? "🖼️ Infographics ON"
                    : "🖼️ इन्फोग्राफिक ON"
                  : showEnChrome
                    ? "🖼️ Infographics OFF"
                    : "🖼️ इन्फोग्राफिक OFF"}
              </button>

              {(viewMode === "side-by-side" || viewMode === "last-hour") && (
                <>
                  <button
                    type="button"
                    onClick={() => setCramMode((v) => !v)}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-bold flex items-center gap-1 transition-all ${
                      cramMode
                        ? "bg-amber-500 text-slate-950 shadow-sm"
                        : "bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
                    }`}
                  >
                    <Eye className="w-3 h-3" />
                    {cramMode
                      ? showEnChrome
                        ? "Show Full Answers"
                        : "पूर्ण उत्तर देखाउनुहोस्"
                      : "Study Boxes Only"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setOnlyUnmastered((v) => !v)}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border ${
                      onlyUnmastered
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 border-transparent"
                        : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {showEnChrome ? "Unmastered" : "पढ्न बाँकी"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setOnlyBookmarked((v) => !v)}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-bold flex items-center gap-1 border ${
                      onlyBookmarked
                        ? "bg-rose-600 text-white border-rose-600"
                        : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <Bookmark className="w-3 h-3" /> {showEnChrome ? "Bookmarks" : "बुकमार्क"}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setKindFilter((k) => (k === "question_bank_2082" ? "all" : "question_bank_2082"))
                    }
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-bold ${
                      kindFilter === "question_bank_2082"
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {showEnChrome ? "2082 Question Bank" : "२०८२ प्रश्नबैंक"}
                  </button>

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
                      {m} {showEnChrome ? "Marks" : "अङ्क"}
                    </button>
                  ))}
                </>
              )}

              {viewMode === "side-by-side" && (
                <>
                  <button
                    type="button"
                    onClick={() => setSyncUnitFilter((s) => !s)}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border ${
                      syncUnitFilter
                        ? "bg-teal-600 text-white border-teal-600"
                        : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {syncUnitFilter
                      ? showEnChrome
                        ? "🔗 Unit Sync ON"
                        : "🔗 एकाइ सिङ्क ON"
                      : showEnChrome
                        ? "Unit Sync OFF"
                        : "एकाइ सिङ्क OFF"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDualScrollLock((s) => !s)}
                    className="hidden lg:inline-flex px-2.5 py-1 rounded-xl text-[11px] font-bold border bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                  >
                    {dualScrollLock ? "⇕ Dual Pane Scroll" : "⇕ Full Page Scroll"}
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              {(viewMode === "last-hour" || (viewMode === "side-by-side" && !syncUnitFilter)) && (
                <select
                  value={sectionFilter}
                  onChange={(e) => setSectionFilter(e.target.value)}
                  aria-label="Filter Last-Hour Section"
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100 max-w-[210px]"
                >
                  <option value="all">
                    {showEnChrome
                      ? `All Sections (${course.topics.length})`
                      : `सबै खण्ड (${course.topics.length})`}
                  </option>
                  {course.sections.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title} ({s.topicIds.length})
                    </option>
                  ))}
                </select>
              )}

              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder={showEnChrome ? "Search both panes..." : "दुवै प्यानमा खोज्नुहोस्..."}
                className="flex-1 sm:w-52 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400"
              />

              <button
                type="button"
                onClick={() => window.print()}
                className="hidden sm:inline-flex px-2.5 py-1.5 rounded-xl text-xs font-bold items-center gap-1 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
              >
                <Printer className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
      )}

      {/* BODY BY ACTIVE MODE */}
      {viewMode === "cheat" && (
        <CheatingCodeView
          data={cheatingCode}
          langMode={isEp709 ? ep709Lang : isEn ? "en" : "ne"}
        />
      )}

      {viewMode === "side-by-side" && (
        <div className="space-y-4">
          {/* Mobile Quick Switch Notice & Jump Anchor */}
          <div className="lg:hidden flex items-center justify-between gap-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 px-3 py-2 text-xs font-bold text-indigo-900 dark:text-indigo-200">
            <span>
              {showEnChrome
                ? "📘 Syllabus notes below, Last-Hour Q&As follow:"
                : "📘 पाठ्यक्रम नोट्स तल, अन्तिम घण्टा त्यसपछि:"}
            </span>
            <a
              href="#exam-last-hour-pane"
              className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white shrink-0"
            >
              {showEnChrome ? "⚡ Last-Hour ↓" : "⚡ अन्तिम घण्टा ↓"}
            </a>
          </div>

          <div className="flex flex-col lg:flex-row gap-2.5 items-start">
            {/* LEFT PANE: Official Syllabus Main Notes */}
            <div
              onMouseEnter={() => setActiveReadingPane("main")}
              onScroll={() => setActiveReadingPane("main")}
              onClick={() => setActiveReadingPane("main")}
              onTouchStart={() => setActiveReadingPane("main")}
              className={`w-full lg:flex-1 min-w-0 transition-all ${
                dualScrollLock
                  ? readingFocusMode
                    ? "lg:max-h-[calc(100vh-2.25rem)] lg:overflow-y-auto lg:pr-1.5 thin-scroll"
                    : "lg:max-h-[78vh] lg:overflow-y-auto lg:pr-1.5 thin-scroll"
                  : ""
              }`}
            >
              <SyllabusPane
                syllabus={syllabus}
                selectedUnitNumber={selectedUnit}
                onSelectUnitNumber={setSelectedUnit}
                searchQuery={localSearch}
                ep709Lang={ep709Lang}
                showTopicInfographics={showInfographics}
              />
            </div>

            {/* STATIC CENTER SPINE: Live Water Hourglass (never scrolls with left/right reading panes) */}
            <DualPaneWaterHourglass />

            {/* RIGHT PANE: Exam Last-Hour Reading */}
            <div
              id="exam-last-hour-pane"
              onMouseEnter={() => setActiveReadingPane("last-hour")}
              onScroll={() => setActiveReadingPane("last-hour")}
              onClick={() => setActiveReadingPane("last-hour")}
              onTouchStart={() => setActiveReadingPane("last-hour")}
              className={`w-full lg:flex-1 min-w-0 scroll-mt-44 transition-all ${
                dualScrollLock
                  ? readingFocusMode
                    ? "lg:max-h-[calc(100vh-2.25rem)] lg:overflow-y-auto lg:pr-1.5 thin-scroll"
                    : "lg:max-h-[78vh] lg:overflow-y-auto lg:pr-1.5 thin-scroll"
                  : ""
              }`}
            >
              {renderLastHourStream(true)}
            </div>
          </div>
        </div>
      )}

      {viewMode === "syllabus" && (
        <div className="max-w-5xl mx-auto">
          <SyllabusPane
            syllabus={syllabus}
            selectedUnitNumber={selectedUnit}
            onSelectUnitNumber={setSelectedUnit}
            searchQuery={localSearch}
            ep709Lang={ep709Lang}
            showTopicInfographics={showInfographics}
          />
        </div>
      )}

      {viewMode === "last-hour" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="no-print hidden lg:block lg:col-span-3 sticky top-48 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 max-h-[72vh] overflow-y-auto thin-scroll">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />{" "}
              {showEnChrome
                ? `Last-Hour Contents (${filteredTopics.length})`
                : `अन्तिम घण्टा विषयसूची (${filteredTopics.length})`}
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
                            {t.order}.{" "}
                            {isEp709 && ep709Lang === "ne" && t.neTitle ? t.neTitle : t.title}
                          </a>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <button
                type="button"
                onClick={() => setViewMode("cheat")}
                className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-orange-600 to-rose-600 text-white text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Flame className="w-3.5 h-3.5" />{" "}
                {showEnChrome ? "Open Cheating Code" : "Cheating Code हेर्नुहोस्"}
              </button>
              <Link
                href={`/visuals#${course.id}`}
                className="w-full py-2 px-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />{" "}
                {showEnChrome ? "Interactive SmartArt" : "सचित्र स्मार्ट-आर्ट"}
              </Link>
              <Link
                href="/practice"
                className="w-full py-2 px-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <HelpCircle className="w-3.5 h-3.5" />{" "}
                {showEnChrome ? "Flashcards & Practice" : "फ्ल्याशकार्ड र अभ्यास"}
              </Link>
            </div>
          </aside>

          <div className="lg:col-span-9">{renderLastHourStream(false)}</div>
        </div>
      )}

      {/* Always-Visible Floating Estimated Reading Time Countdown (HH:MM:SS for Both Panes) */}
      <ReadingTimeCountdown
        course={course}
        syllabus={syllabus}
        activePane={activeReadingPane}
        onSelectPane={setActiveReadingPane}
        isEn={showEnChrome}
      />
    </div>
  );
}
