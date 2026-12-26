"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Clock,
  Pause,
  Play,
  RotateCcw,
  X,
  Zap,
} from "lucide-react";
import type { CourseData, CourseId, CourseSyllabusData } from "@/types/mphil";

export type ReadingPaneKey = "main" | "last-hour";

interface SavedCourseTimer {
  mainRem: number;
  mainTotal: number;
  lastRem: number;
  lastTotal: number;
}

const STORAGE_KEY = "mphil_reading_countdown_v1";

function countWords(text?: string | null): number {
  if (!text) return 0;
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function estimateSyllabusSeconds(syllabus: CourseSyllabusData): number {
  let words = 0;
  for (const u of syllabus.units) {
    words += countWords(u.title);
    for (const ch of u.chapters) {
      words += countWords(ch.title);
      for (const t of ch.topics) {
        words += countWords(t.title);
        for (const p of t.paragraphs) words += countWords(p);
        for (const b of t.bullets) words += countWords(b);
        for (const s of t.sutras) {
          words += countWords(s.verse) + countWords(s.meaning);
        }
        for (const c of t.callouts) {
          words += countWords(c.title) + countWords(c.body);
        }
        for (const tbl of t.tables) {
          for (const h of tbl.headers) words += countWords(h);
          for (const row of tbl.rows) {
            for (const cell of row) words += countWords(cell);
          }
        }
      }
    }
  }
  // Academic reading speed: ~145 WPM for scholarly Nepali/Sanskrit, ~175 WPM for EP 709 English
  const wpm = syllabus.courseId === "ep709" ? 175 : 145;
  return Math.max(60, Math.round((words / wpm) * 60));
}

export function estimateLastHourSeconds(course: CourseData): number {
  let words = 0;
  for (const t of course.topics) {
    words += countWords(t.title);
    if (t.studyBox) {
      words +=
        countWords(t.studyBox.rememberingCues) +
        countWords(t.studyBox.thingsToRemember) +
        countWords(t.studyBox.backgroundInfo) +
        countWords(t.studyBox.englishExplanation);
    }
    for (const p of t.paragraphs) words += countWords(p.text);
    for (const tbl of t.tables) {
      for (const h of tbl.headers) words += countWords(h);
      for (const row of tbl.rows) {
        for (const cell of row) words += countWords(cell);
      }
    }
  }
  const wpm = course.id === "ep709" ? 175 : 145;
  return Math.max(60, Math.round((words / wpm) * 60));
}

export function formatHMS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function loadSaved(courseId: CourseId): SavedCourseTimer | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const all = JSON.parse(raw) as Record<string, SavedCourseTimer>;
    return all?.[courseId] || null;
  } catch {
    return null;
  }
}

function saveTimer(courseId: CourseId, data: SavedCourseTimer) {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const all = raw ? (JSON.parse(raw) as Record<string, SavedCourseTimer>) : {};
    all[courseId] = data;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {}
}

export function ReadingTimeCountdown({
  course,
  syllabus,
  activePane,
  onSelectPane,
  isEn,
}: {
  course: CourseData;
  syllabus: CourseSyllabusData;
  activePane: ReadingPaneKey;
  onSelectPane: (pane: ReadingPaneKey) => void;
  isEn: boolean;
}) {
  const mainTotal = useMemo(() => estimateSyllabusSeconds(syllabus), [syllabus]);
  const lastTotal = useMemo(() => estimateLastHourSeconds(course), [course]);

  const [mainRem, setMainRem] = useState<number>(mainTotal);
  const [lastRem, setLastRem] = useState<number>(lastTotal);
  const [paused, setPaused] = useState<boolean>(false);
  const [expanded, setExpanded] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);

  const lastActivityRef = useRef<number>(Date.now());
  const latestRef = useRef({ mainRem: mainTotal, lastRem: lastTotal });

  // Hydrate saved countdowns for this course
  useEffect(() => {
    const saved = loadSaved(course.id);
    if (saved && saved.mainTotal > 0 && saved.lastTotal > 0) {
      const m = Math.min(mainTotal, Math.max(0, saved.mainRem));
      const l = Math.min(lastTotal, Math.max(0, saved.lastRem));
      setMainRem(m);
      setLastRem(l);
      latestRef.current = { mainRem: m, lastRem: l };
    } else {
      setMainRem(mainTotal);
      setLastRem(lastTotal);
      latestRef.current = { mainRem: mainTotal, lastRem: lastTotal };
    }
    setHydrated(true);
  }, [course.id, mainTotal, lastTotal]);

  // Track active reading interaction so countdown auto-pauses when completely idle (>120s)
  useEffect(() => {
    const bump = () => {
      lastActivityRef.current = Date.now();
    };
    window.addEventListener("scroll", bump, { passive: true, capture: true });
    window.addEventListener("mousemove", bump, { passive: true });
    window.addEventListener("touchstart", bump, { passive: true });
    window.addEventListener("keydown", bump, { passive: true });
    window.addEventListener("click", bump, { passive: true });
    return () => {
      window.removeEventListener("scroll", bump, true);
      window.removeEventListener("mousemove", bump);
      window.removeEventListener("touchstart", bump);
      window.removeEventListener("keydown", bump);
      window.removeEventListener("click", bump);
    };
  }, []);

  // Deduct 1 second every second from the currently active reading pane
  useEffect(() => {
    if (!hydrated || paused) return;

    let ticks = 0;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      if (Date.now() - lastActivityRef.current > 120_000) return;

      ticks += 1;
      if (activePane === "main") {
        setMainRem((prev) => {
          const next = Math.max(0, prev - 1);
          latestRef.current.mainRem = next;
          return next;
        });
      } else {
        setLastRem((prev) => {
          const next = Math.max(0, prev - 1);
          latestRef.current.lastRem = next;
          return next;
        });
      }

      // Persist every 5 seconds to avoid heavy localStorage writes
      if (ticks % 5 === 0) {
        saveTimer(course.id, {
          mainRem: latestRef.current.mainRem,
          mainTotal,
          lastRem: latestRef.current.lastRem,
          lastTotal,
        });
      }
    }, 1000);

    return () => {
      window.clearInterval(id);
      saveTimer(course.id, {
        mainRem: latestRef.current.mainRem,
        mainTotal,
        lastRem: latestRef.current.lastRem,
        lastTotal,
      });
    };
  }, [hydrated, paused, activePane, course.id, mainTotal, lastTotal]);

  const resetPane = (pane: ReadingPaneKey) => {
    if (pane === "main") {
      setMainRem(mainTotal);
      latestRef.current.mainRem = mainTotal;
    } else {
      setLastRem(lastTotal);
      latestRef.current.lastRem = lastTotal;
    }
    saveTimer(course.id, {
      mainRem: latestRef.current.mainRem,
      mainTotal,
      lastRem: latestRef.current.lastRem,
      lastTotal,
    });
  };

  const mainPct = Math.min(100, Math.round(((mainTotal - mainRem) / Math.max(1, mainTotal)) * 100));
  const lastPct = Math.min(100, Math.round(((lastTotal - lastRem) / Math.max(1, lastTotal)) * 100));

  return (
    <div
      className="no-print fixed bottom-[calc(7.65rem+env(safe-area-inset-bottom))] left-3 md:bottom-5 md:left-1/2 md:-translate-x-1/2 z-40 flex flex-col items-start md:items-center"
      data-mynotes-ignore="true"
    >
      {/* Expanded Detail Popover (opens above the floating pill without touching reading layout) */}
      {expanded && (
        <div className="mb-2 w-[290px] sm:w-[320px] rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-2xl p-3.5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white">
              <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>
                {isEn
                  ? `Estimated Reading Time (${course.id.toUpperCase()})`
                  : `अनुमानित अध्ययन समय (${course.id.toUpperCase()})`}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className={`px-2 py-1 rounded-lg text-[10.5px] font-extrabold inline-flex items-center gap-1 ${
                  paused
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                }`}
                title={paused ? "Resume countdown" : "Pause countdown"}
              >
                {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                <span>{paused ? (isEn ? "Resume" : "सुरु") : isEn ? "Pause" : "पज"}</span>
              </button>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close reading time details"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Main Reading Pane Row */}
          <div
            onClick={() => onSelectPane("main")}
            className={`cursor-pointer rounded-xl border p-2.5 space-y-1.5 transition ${
              activePane === "main"
                ? "border-teal-400 dark:border-teal-600 bg-teal-50/70 dark:bg-teal-950/35"
                : "border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-teal-800 dark:text-teal-300">
                <span
                  className={`w-2 h-2 rounded-full ${
                    activePane === "main" && !paused
                      ? "bg-emerald-500 animate-pulse"
                      : "bg-slate-300 dark:bg-slate-600"
                  }`}
                />
                <BookOpen className="w-3.5 h-3.5" />
                <span>{isEn ? "Main Reading" : "मुख्य पाठ्यक्रम"}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-xs font-black text-slate-900 dark:text-white tabular-nums">
                  {formatHMS(mainRem)}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    resetPane("main");
                  }}
                  className="p-0.5 rounded text-slate-400 hover:text-teal-600"
                  title={isEn ? "Reset Main Reading timer" : "मुख्य समय रिसेट गर्नुहोस्"}
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              </div>
            </div>
            <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-500"
                style={{ width: `${mainPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
              <span>
                {isEn ? "Est. total:" : "कुल अनुमान:"} {formatHMS(mainTotal)}
              </span>
              <span className="font-bold text-teal-700 dark:text-teal-400">{mainPct}%</span>
            </div>
          </div>

          {/* Last-Hour Reading Pane Row */}
          <div
            onClick={() => onSelectPane("last-hour")}
            className={`cursor-pointer rounded-xl border p-2.5 space-y-1.5 transition ${
              activePane === "last-hour"
                ? "border-amber-400 dark:border-amber-600 bg-amber-50/70 dark:bg-amber-950/35"
                : "border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-amber-800 dark:text-amber-300">
                <span
                  className={`w-2 h-2 rounded-full ${
                    activePane === "last-hour" && !paused
                      ? "bg-amber-500 animate-pulse"
                      : "bg-slate-300 dark:bg-slate-600"
                  }`}
                />
                <Zap className="w-3.5 h-3.5" />
                <span>{isEn ? "Last-Hour Reading" : "अन्तिम घण्टा"}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-xs font-black text-slate-900 dark:text-white tabular-nums">
                  {formatHMS(lastRem)}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    resetPane("last-hour");
                  }}
                  className="p-0.5 rounded text-slate-400 hover:text-amber-600"
                  title={isEn ? "Reset Last-Hour timer" : "अन्तिम घण्टा समय रिसेट गर्नुहोस्"}
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              </div>
            </div>
            <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500"
                style={{ width: `${lastPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
              <span>
                {isEn ? "Est. total:" : "कुल अनुमान:"} {formatHMS(lastTotal)}
              </span>
              <span className="font-bold text-amber-700 dark:text-amber-400">{lastPct}%</span>
            </div>
          </div>

          <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-snug">
            {isEn
              ? "Auto-deducts from whichever pane you scroll or click. Saved automatically."
              : "तपाईँ जुन प्यानल पढ्दै/स्क्रोल गर्दै हुनुहुन्छ, त्यसको समय स्वतः घट्दै र सेभ हुँदै जान्छ।"}
          </p>
        </div>
      )}

      {/* Always-Visible Compact Floating Pill (Zero Space Impact) */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="group rounded-full border border-slate-300/90 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-xl px-2.5 py-1.5 flex items-center gap-2 hover:scale-[1.02] active:scale-95 transition-all touch-manipulation"
        title={
          isEn
            ? "Estimated Remaining Reading Time (Main | Last-Hour) — Click to manage"
            : "अनुमानित बाँकी अध्ययन समय (मुख्य | अन्तिम घण्टा) — विस्तृत हेर्न क्लिक गर्नुहोस्"
        }
      >
        <Clock
          className={`w-3.5 h-3.5 shrink-0 ${
            paused ? "text-slate-400" : "text-indigo-600 dark:text-indigo-400"
          }`}
        />

        {/* Main Reading Countdown */}
        <span
          className={`inline-flex items-center gap-1 font-mono text-[11px] font-extrabold tabular-nums ${
            activePane === "main" && !paused
              ? "text-teal-700 dark:text-teal-300"
              : "text-slate-600 dark:text-slate-400"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              activePane === "main" && !paused
                ? "bg-emerald-500 animate-pulse"
                : "bg-slate-300 dark:bg-slate-600"
            }`}
          />
          <span className="font-sans text-[10px] font-bold opacity-80">
            {isEn ? "Main" : "मुख्य"}
          </span>
          <span>{formatHMS(mainRem)}</span>
        </span>

        <span className="text-slate-300 dark:text-slate-700 text-xs select-none">|</span>

        {/* Last-Hour Reading Countdown */}
        <span
          className={`inline-flex items-center gap-1 font-mono text-[11px] font-extrabold tabular-nums ${
            activePane === "last-hour" && !paused
              ? "text-amber-700 dark:text-amber-300"
              : "text-slate-600 dark:text-slate-400"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              activePane === "last-hour" && !paused
                ? "bg-amber-500 animate-pulse"
                : "bg-slate-300 dark:bg-slate-600"
            }`}
          />
          <span className="font-sans text-[10px] font-bold opacity-80">
            {isEn ? "Exam" : "अन्तिम"}
          </span>
          <span>{formatHMS(lastRem)}</span>
        </span>
      </button>
    </div>
  );
}
