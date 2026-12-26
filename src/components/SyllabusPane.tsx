"use client";

import React, { useMemo, useState } from "react";
import {
  BookMarked,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  MessageSquareWarning,
  ScrollText,
  Sparkles,
} from "lucide-react";
import type { CourseSyllabusData, SyllabusCalloutBlock } from "@/types/mphil";
import { RichTextInline } from "@/components/RichTextInline";
import { useSiteLanguage } from "@/lib/storage";
import { useMyNotes } from "@/lib/myNotes";
import { getUnitInfographic } from "@/data/syllabus_infographics";
import { UnitInfographicCard } from "@/components/visuals/SyllabusInfographicStudio";
import { TopicInfographicPoster } from "@/components/visuals/TopicInfographicPoster";

type Ep709Lang = "en" | "dual" | "ne";

function CalloutCard({
  c,
  highlights,
  courseId,
}: {
  c: SyllabusCalloutBlock;
  highlights?: string[];
  courseId?: CourseSyllabusData["courseId"];
}) {
  const styles: Record<
    SyllabusCalloutBlock["kind"],
    { wrap: string; title: string; icon: React.ReactNode }
  > = {
    mnemonic: {
      wrap: "border-orange-300 dark:border-orange-800/70 bg-gradient-to-br from-orange-50/90 to-amber-50/70 dark:from-orange-950/35 dark:to-amber-950/20",
      title: "text-orange-900 dark:text-amber-300",
      icon: <Lightbulb className="w-4 h-4 text-orange-600 shrink-0" />,
    },
    debate: {
      wrap: "border-rose-300 dark:border-rose-800/70 bg-rose-50/80 dark:bg-rose-950/30",
      title: "text-rose-900 dark:text-rose-300",
      icon: <MessageSquareWarning className="w-4 h-4 text-rose-600 shrink-0" />,
    },
    concept: {
      wrap: "border-sky-300 dark:border-sky-800/70 bg-sky-50/80 dark:bg-sky-950/30",
      title: "text-sky-900 dark:text-sky-300",
      icon: <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />,
    },
    citation: {
      wrap: "border-indigo-300 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/30",
      title: "text-indigo-900 dark:text-indigo-300",
      icon: <ScrollText className="w-4 h-4 text-indigo-600 shrink-0" />,
    },
  };
  const st = styles[c.kind] || styles.concept;
  return (
    <div className={`my-2.5 rounded-xl border p-3.5 space-y-1.5 ${st.wrap}`}>
      <div className={`flex items-center gap-1.5 text-xs font-extrabold ${st.title}`}>
        {st.icon}
        <span>{c.title}</span>
      </div>
      <div className="text-xs sm:text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
        <RichTextInline text={c.body} highlights={highlights} courseId={courseId} />
      </div>
    </div>
  );
}

export function SyllabusPane({
  syllabus,
  selectedUnitNumber,
  onSelectUnitNumber,
  searchQuery,
  ep709Lang = "en",
  showTopicInfographics = true,
}: {
  syllabus: CourseSyllabusData;
  selectedUnitNumber: number | "all";
  onSelectUnitNumber: (u: number | "all") => void;
  searchQuery: string;
  ep709Lang?: Ep709Lang;
  showTopicInfographics?: boolean;
}) {
  const isEp709 = syllabus.courseId === "ep709";
  const { isEn: globalEn } = useSiteLanguage();
  const { notes } = useMyNotes();
  const showEnChrome = isEp709 ? ep709Lang === "en" : globalEn;
  const [collapsedChaps, setCollapsedChaps] = useState<Record<string, boolean>>({});

  const courseHighlights = useMemo(
    () =>
      notes
        .filter((n) => n.courseId === syllabus.courseId || n.courseId === "general")
        .map((n) => n.text),
    [notes, syllabus.courseId]
  );

  const visibleUnits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return syllabus.units
      .filter((u) => selectedUnitNumber === "all" || u.unitNumber === selectedUnitNumber)
      .map((u) => {
        if (!q) return u;
        const filteredChapters = u.chapters
          .map((ch) => ({
            ...ch,
            topics: ch.topics.filter((t) => {
              const hay = [
                ch.title,
                t.title,
                t.neTitle || "",
                ...t.paragraphs,
                ...(t.neParagraphs || []),
                ...t.bullets,
                ...t.sutras.map((s) => `${s.verse} ${s.meaning || ""}`),
                ...t.callouts.map((c) => `${c.title} ${c.body}`),
              ]
                .join(" ")
                .toLowerCase();
              return hay.includes(q);
            }),
          }))
          .filter((ch) => ch.topics.length > 0);
        return { ...u, chapters: filteredChapters };
      })
      .filter((u) => u.chapters.length > 0);
  }, [syllabus.units, selectedUnitNumber, searchQuery]);

  const toggleChap = (id: string) => {
    setCollapsedChaps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-4">
      {/* Syllabus Header & Unit Switcher */}
      <div className="rounded-2xl border border-teal-200 dark:border-teal-800/70 bg-gradient-to-br from-teal-50/90 via-white to-emerald-50/70 dark:from-teal-950/35 dark:via-slate-900 dark:to-slate-900 p-4 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-teal-800 dark:text-teal-300">
            <BookMarked className="w-4 h-4 text-teal-600" />
            {showEnChrome
              ? "Official Syllabus Main Notes (Unit-Aligned)"
              : "पाठ्यक्रमानुसार मुख्य अध्ययन (Syllabus-Aligned Main Notes)"}
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-600 text-white">
            {showEnChrome
              ? `${syllabus.totalChapters} Chapters • ${syllabus.totalTopics} Subtopics`
              : `${syllabus.totalChapters} अध्याय • ${syllabus.totalTopics} उपविषय`}
          </span>
        </div>

        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          {isEp709 && ep709Lang === "ne" && syllabus.neSourceSummary
            ? syllabus.neSourceSummary
            : syllabus.sourceSummary}
        </p>

        {/* Unit Filter Tabs */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onSelectUnitNumber("all")}
            className={`px-2.5 py-1 rounded-xl text-xs font-bold transition ${
              selectedUnitNumber === "all"
                ? "bg-teal-700 text-white shadow-2xs"
                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
            }`}
          >
            {showEnChrome ? "All Units" : "सबै एकाइ"}
          </button>
          {syllabus.units.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => onSelectUnitNumber(u.unitNumber)}
              className={`px-2.5 py-1 rounded-xl text-xs font-bold transition ${
                selectedUnitNumber === u.unitNumber
                  ? "bg-teal-700 text-white shadow-2xs"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
              }`}
            >
              {showEnChrome ? `Unit ${u.unitNumber}` : `एकाइ ${u.unitNumber}`}
            </button>
          ))}
        </div>
      </div>

      {/* Units & Official Syllabus Checklists */}
      {visibleUnits.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">
          {showEnChrome
            ? "No matching keyword found inside main syllabus notes."
            : "मुख्य पाठ्यक्रम नोट्समा खोजिएको शब्द फेला परेन।"}
        </div>
      ) : (
        visibleUnits.map((unit) => {
          const unitTitle =
            isEp709 && ep709Lang === "ne" && unit.neTitle
              ? unit.neTitle
              : unit.title;
          const unitHours =
            isEp709 && ep709Lang === "ne" && unit.neHoursLabel
              ? unit.neHoursLabel
              : unit.hoursLabel;
          const bullets =
            isEp709 && ep709Lang === "ne" && unit.neOfficialSyllabusBullets
              ? unit.neOfficialSyllabusBullets
              : unit.officialSyllabusBullets;

          return (
            <section key={unit.id} id={unit.id} className="space-y-3">
              {/* Unit Official Syllabus Card */}
              <div className="rounded-2xl border-l-4 border-teal-600 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-extrabold text-teal-900 dark:text-teal-200">
                    {unitTitle}
                  </h3>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                    {unitHours}
                  </span>
                </div>
                {isEp709 && ep709Lang === "dual" && unit.neTitle && (
                  <div className="text-xs font-bold text-sky-700 dark:text-sky-300 mt-0.5">
                    {unit.neTitle}
                  </div>
                )}

                <div className="mt-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-800">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1">
                    <CheckSquare className="w-3.5 h-3.5 text-teal-600" />
                    {showEnChrome
                      ? "Official Syllabus Topics Covered:"
                      : "आधिकारिक पाठ्यक्रम अनुसार समेटिएका विषयहरू :"}
                  </div>
                  <ul className="grid grid-cols-1 gap-1 text-xs text-slate-700 dark:text-slate-300">
                    {bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-1.5 leading-relaxed">
                        <span className="text-teal-600 font-bold mt-0.5">•</span>
                        <span>
                          {b}
                          {isEp709 &&
                            ep709Lang === "dual" &&
                            unit.neOfficialSyllabusBullets?.[bi] && (
                              <span className="block text-[11px] text-sky-700 dark:text-sky-300">
                                {unit.neOfficialSyllabusBullets[bi]}
                              </span>
                            )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* AI-Illustrated Interactive Unit Infographic */}
              {(() => {
                const info = getUnitInfographic(syllabus.courseId, unit.unitNumber);
                if (!info) return null;
                return (
                  <UnitInfographicCard
                    item={info}
                    compact
                    forceLang={showEnChrome ? "en" : "ne"}
                  />
                );
              })()}

              {/* Chapters inside Unit */}
              {unit.chapters.map((chap, cIdx) => {
                // Keep first chapter of first unit open cleanly; allow all expandable
                const defaultCollapsed = false;
                const isCollapsed =
                  chap.id in collapsedChaps ? collapsedChaps[chap.id] : defaultCollapsed;
                const chapTitle =
                  isEp709 && ep709Lang === "ne" && chap.neTitle
                    ? chap.neTitle
                    : chap.title;

                return (
                  <div
                    key={chap.id}
                    id={chap.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-2xs"
                  >
                    <button
                      type="button"
                      onClick={() => toggleChap(chap.id)}
                      className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left bg-slate-50/80 dark:bg-slate-800/60 hover:bg-teal-50/70 dark:hover:bg-slate-800 transition"
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-300 mr-2">
                          {showEnChrome ? `Chapter ${cIdx + 1}` : `अध्याय ${cIdx + 1}`}
                        </span>
                        <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {chapTitle}
                        </span>
                        <span className="ml-2 text-[11px] font-semibold text-slate-500">
                          ({chap.topics.length})
                        </span>
                      </div>
                      {isCollapsed ? (
                        <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                      ) : (
                        <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                      )}
                    </button>

                    {!isCollapsed && (
                      <div className="divide-y divide-slate-100 dark:divide-slate-800">
                        {chap.topics.map((topic) => (
                          <div
                            key={topic.id}
                            id={topic.id}
                            className="scroll-mt-44 p-4 sm:p-5 space-y-2.5"
                          >
                            <h4 className="text-sm sm:text-[15px] font-extrabold text-slate-900 dark:text-white leading-snug">
                              <RichTextInline
                                text={
                                  isEp709 && ep709Lang === "ne" && topic.neTitle
                                    ? topic.neTitle
                                    : topic.title
                                }
                                highlights={courseHighlights}
                                courseId={syllabus.courseId}
                              />
                            </h4>
                            {isEp709 && ep709Lang === "dual" && topic.neTitle && (
                              <div className="text-xs font-bold text-sky-700 dark:text-sky-300">
                                नेपाली : {topic.neTitle}
                              </div>
                            )}

                            {/* Sutras / Shlokas */}
                            {topic.sutras.map((su, si) => (
                              <div
                                key={si}
                                className="shloka-text rounded-xl bg-amber-50/90 dark:bg-amber-950/35 border-l-4 border-amber-500 px-3.5 py-2.5 text-sm font-bold text-amber-950 dark:text-amber-100 space-y-1"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span>
                                    <RichTextInline
                                      text={su.verse}
                                      highlights={courseHighlights}
                                      courseId={syllabus.courseId}
                                    />
                                  </span>
                                  {su.ref && (
                                    <span className="text-[11px] px-2 py-0.5 rounded bg-amber-200/80 dark:bg-amber-800/60 text-amber-900 dark:text-amber-200">
                                      {su.ref}
                                    </span>
                                  )}
                                </div>
                                {su.meaning && (
                                  <div className="font-normal text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                                    <strong>{showEnChrome ? "Meaning: " : "भावार्थ : "}</strong>
                                    <RichTextInline
                                      text={su.meaning}
                                      highlights={courseHighlights}
                                      courseId={syllabus.courseId}
                                    />
                                  </div>
                                )}
                              </div>
                            ))}

                            {/* Main Narrative Paragraphs */}
                            {isEp709 &&
                            ep709Lang === "dual" &&
                            topic.neParagraphs &&
                            topic.neParagraphs.length > 0 ? (
                              <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
                                <div className="space-y-1.5">
                                  {topic.paragraphs.map((p, pi) => (
                                    <p
                                      key={pi}
                                      className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
                                    >
                                      <RichTextInline
                                        text={p}
                                        highlights={courseHighlights}
                                        courseId={syllabus.courseId}
                                      />
                                    </p>
                                  ))}
                                </div>
                                <div className="rounded-xl bg-sky-50/60 dark:bg-sky-950/20 border border-sky-200/70 dark:border-sky-800/40 p-3 space-y-1.5">
                                  {topic.neParagraphs.map((np, npi) => (
                                    <p
                                      key={npi}
                                      className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed"
                                    >
                                      <RichTextInline
                                        text={np}
                                        highlights={courseHighlights}
                                        courseId={syllabus.courseId}
                                      />
                                    </p>
                                  ))}
                                </div>
                              </div>
                            ) : isEp709 &&
                              ep709Lang === "ne" &&
                              topic.neParagraphs &&
                              topic.neParagraphs.length > 0 ? (
                              <div className="space-y-1.5">
                                {topic.neParagraphs.map((np, npi) => (
                                  <p
                                    key={npi}
                                    className="text-xs sm:text-[14px] text-slate-700 dark:text-slate-200 leading-relaxed"
                                  >
                                    <RichTextInline
                                      text={np}
                                      highlights={courseHighlights}
                                      courseId={syllabus.courseId}
                                    />
                                  </p>
                                ))}
                              </div>
                            ) : (
                              <div className="space-y-1.5">
                                {topic.paragraphs.map((p, pi) => (
                                  <p
                                    key={pi}
                                    className="text-xs sm:text-[14px] text-slate-700 dark:text-slate-200 leading-relaxed"
                                  >
                                    <RichTextInline
                                      text={p}
                                      highlights={courseHighlights}
                                      courseId={syllabus.courseId}
                                    />
                                  </p>
                                ))}
                              </div>
                            )}

                            {/* Bullet Lists */}
                            {(() => {
                              const activeBullets =
                                isEp709 && ep709Lang === "ne" && topic.neBullets?.length
                                  ? topic.neBullets
                                  : topic.bullets;
                              return activeBullets.length > 0 ? (
                                <ul className="space-y-1 pl-3 border-l-2 border-teal-200 dark:border-teal-800">
                                  {activeBullets.map((b, bi) => (
                                    <li
                                      key={bi}
                                      className="text-xs sm:text-[13.5px] text-slate-700 dark:text-slate-200 leading-relaxed"
                                    >
                                      •{" "}
                                      <RichTextInline
                                        text={b}
                                        highlights={courseHighlights}
                                        courseId={syllabus.courseId}
                                      />
                                    </li>
                                  ))}
                                </ul>
                              ) : null;
                            })()}

                            {/* Callouts */}
                            {topic.callouts.map((c, ci) => (
                              <CalloutCard
                                key={ci}
                                c={c}
                                highlights={courseHighlights}
                                courseId={syllabus.courseId}
                              />
                            ))}

                            {/* Structured Tables */}
                            {topic.tables.map((tbl, ti) => (
                              <div
                                key={ti}
                                className="my-3 overflow-x-auto thin-scroll rounded-xl border border-slate-200 dark:border-slate-700"
                              >
                                <table className="w-full text-left border-collapse min-w-[440px]">
                                  <thead>
                                    <tr className="bg-teal-900 text-white dark:bg-teal-950 text-xs">
                                      {tbl.headers.map((h, hi) => (
                                        <th key={hi} className="p-2 font-bold whitespace-pre-line">
                                          {h}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-xs">
                                    {tbl.rows.map((row, ri) => (
                                      <tr
                                        key={ri}
                                        className="odd:bg-white even:bg-slate-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-800/40"
                                      >
                                        {row.map((cell, ci) => (
                                          <td
                                            key={ci}
                                            className="p-2 text-slate-700 dark:text-slate-200 whitespace-pre-line align-top"
                                          >
                                            <RichTextInline
                                              text={cell}
                                              highlights={courseHighlights}
                                              courseId={syllabus.courseId}
                                            />
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            ))}

                            {/* NotebookLM-Style Mixed Image + Text Concept Infographic */}
                            {showTopicInfographics && (
                              <TopicInfographicPoster
                                id={topic.id}
                                courseId={syllabus.courseId}
                                unitNumber={unit.unitNumber}
                                title={
                                  isEp709 && ep709Lang === "ne" && topic.neTitle
                                    ? topic.neTitle
                                    : topic.title
                                }
                                paragraphs={
                                  isEp709 && ep709Lang === "ne" && topic.neParagraphs?.length
                                    ? topic.neParagraphs
                                    : topic.paragraphs
                                }
                                bullets={
                                  isEp709 && ep709Lang === "ne" && topic.neBullets?.length
                                    ? topic.neBullets
                                    : topic.bullets
                                }
                                sutra={topic.sutras[0]?.verse}
                                calloutText={topic.callouts[0]?.body}
                                variant="syllabus"
                                isEn={showEnChrome}
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </section>
          );
        })
      )}
    </div>
  );
}
