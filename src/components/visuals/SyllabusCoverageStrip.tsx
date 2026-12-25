"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { useSiteLanguage } from "@/lib/storage";

export interface SyllabusMapItem {
  label: string;
  targetId: string;
}

export interface SyllabusUnitMap {
  unitTitle: string;
  hours: string;
  items: SyllabusMapItem[];
}

export function SyllabusCoverageStrip({
  courseId,
  courseCode,
  headline,
  units,
  tone = "indigo",
}: {
  courseId: string;
  courseCode: string;
  headline: string;
  units: SyllabusUnitMap[];
  tone?: "amber" | "emerald" | "rose" | "violet" | "sky" | "indigo";
}) {
  const { isEn } = useSiteLanguage();
  const toneCls: Record<string, string> = {
    amber: "border-amber-300 dark:border-amber-800/70 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 dark:from-amber-950/35 dark:via-slate-900 dark:to-slate-900",
    emerald: "border-emerald-300 dark:border-emerald-800/70 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 dark:from-emerald-950/35 dark:via-slate-900 dark:to-slate-900",
    rose: "border-rose-300 dark:border-rose-800/70 bg-gradient-to-br from-rose-50/90 via-white to-pink-50/70 dark:from-rose-950/35 dark:via-slate-900 dark:to-slate-900",
    violet: "border-violet-300 dark:border-violet-800/70 bg-gradient-to-br from-violet-50/90 via-white to-indigo-50/70 dark:from-violet-950/35 dark:via-slate-900 dark:to-slate-900",
    sky: "border-sky-300 dark:border-sky-800/70 bg-gradient-to-br from-sky-50/90 via-white to-blue-50/70 dark:from-sky-950/35 dark:via-slate-900 dark:to-slate-900",
    indigo: "border-indigo-300 dark:border-indigo-800/70 bg-gradient-to-br from-indigo-50/90 via-white to-purple-50/70 dark:from-indigo-950/35 dark:via-slate-900 dark:to-slate-900",
  };

  const pillCls: Record<string, string> = {
    amber: "bg-amber-600 text-white",
    emerald: "bg-emerald-600 text-white",
    rose: "bg-rose-600 text-white",
    violet: "bg-violet-600 text-white",
    sky: "bg-sky-600 text-white",
    indigo: "bg-indigo-600 text-white",
  };

  const totalItems = units.reduce((acc, u) => acc + u.items.length, 0);

  return (
    <div className={`rounded-2xl border p-4 sm:p-5 shadow-xs ${toneCls[tone] || toneCls.indigo}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>{courseCode} • Syllabus-Aligned Interactive Diagram Studio</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${pillCls[tone]}`}>
              {totalItems} Syllabus Diagrams
            </span>
          </div>
          <h2 className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
            {headline}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/courses/${courseId}`}
            className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-100 inline-flex items-center gap-1"
          >
            {isEn ? "Side-by-Side Notes" : "Side-by-Side नोट्स"} <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href={`/cheating-codes#${courseId}`}
            className="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-bold inline-flex items-center gap-1"
          >
            {isEn ? "Cheat Code" : "Cheating Code"}
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2.5">
        {units.map((u) => (
          <div
            key={u.unitTitle}
            className="rounded-xl bg-white/85 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 p-3 space-y-1.5"
          >
            <div className="flex items-center justify-between gap-1 text-[11px] font-extrabold text-slate-900 dark:text-white">
              <span>{u.unitTitle}</span>
              <span className="text-[10px] font-bold text-slate-500">{u.hours}</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {u.items.map((it) => (
                <a
                  key={`${u.unitTitle}-${it.label}`}
                  href={`#${it.targetId}`}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-950/60 text-[10.5px] font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                >
                  <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                  <span>{it.label}</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
