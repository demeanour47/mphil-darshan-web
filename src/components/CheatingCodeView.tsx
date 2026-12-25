"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  Award,
  Check,
  Copy,
  Flame,
  Hash,
  KeyRound,
  LayoutTemplate,
  Quote,
  Sparkles,
  Zap,
} from "lucide-react";
import type { CourseCheatingCode } from "@/types/mphil";

type LangMode = "en" | "dual" | "ne";

export function CheatingCodeView({
  data,
  langMode = "ne",
}: {
  data: CourseCheatingCode;
  langMode?: LangMode;
}) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<
    "all" | "acronyms" | "numbers" | "traps" | "quotes" | "blueprints"
  >("all");

  const isEp709 = data.courseId === "ep709";
  const showEn = !isEp709 ? false : langMode === "en" || langMode === "dual";
  const showNe = !isEp709 ? true : langMode === "ne" || langMode === "dual";

  const copyText = (key: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
      setCopiedCode(key);
      setTimeout(() => setCopiedCode(null), 1600);
    }
  };

  return (
    <div className="space-y-6">
      {/* High-Impact Cheat War-Room Header */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 text-white p-5 sm:p-6 shadow-lg border border-amber-500/30">
        <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
          <Flame className="w-4 h-4 text-amber-400" />
          Exam Hall Cheating Code • 5-Minute Cognitive Recall Hack
        </div>
        <h2 className="mt-2 text-lg sm:text-2xl font-extrabold leading-snug">
          {showEn && data.headline}
          {showEn && showNe && <span className="block text-sm sm:text-base font-bold text-amber-200 mt-1">{data.neHeadline}</span>}
          {!showEn && (data.neHeadline || data.headline)}
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
          {showEn ? data.subheadline : data.neSubheadline || data.subheadline}
        </p>

        <div className="mt-4 rounded-2xl bg-amber-500/15 border border-amber-400/30 p-3.5 text-xs sm:text-sm text-amber-100 leading-relaxed">
          <span className="font-extrabold text-amber-300 inline-flex items-center gap-1.5 mr-1.5">
            <Zap className="w-4 h-4" />
            {isEp709 && langMode === "en" ? "Examiner Secret Strategy:" : "परीक्षक रणनीति (Golden Rule):"}
          </span>
          {showEn && data.examStrategyNote}
          {showEn && showNe && data.neExamStrategyNote && (
            <span className="block mt-1 text-amber-200/90">{data.neExamStrategyNote}</span>
          )}
          {!showEn && (data.neExamStrategyNote || data.examStrategyNote)}
        </div>

        {/* Sub-filter Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {[
            { id: "all", label: isEp709 && langMode === "en" ? "All Cheat Sections" : "सबै कोडहरू" },
            { id: "acronyms", label: isEp709 && langMode === "en" ? "1. Acronyms" : "१. स्मृति–कोड" },
            { id: "numbers", label: isEp709 && langMode === "en" ? "2. Numbers Matrix" : "२. अङ्क–जाल" },
            { id: "traps", label: isEp709 && langMode === "en" ? "3. Trap Breakers" : "३. झुक्किने जोडी" },
            { id: "quotes", label: isEp709 && langMode === "en" ? "4. Drop-In Quotes" : "४. तुरूप सूत्र" },
            { id: "blueprints", label: isEp709 && langMode === "en" ? "5. Answer Blueprints" : "५. लेखन ब्लुप्रिन्ट" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                activeTab === tab.id
                  ? "bg-amber-400 text-slate-950 shadow"
                  : "bg-white/10 text-slate-200 hover:bg-white/20"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. ACRONYM & PHONETIC CHEAT STRINGS */}
      {(activeTab === "all" || activeTab === "acronyms") && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
            <KeyRound className="w-5 h-5 text-amber-600" />
            {isEp709 && langMode === "en"
              ? "1. Phonetic Mnemonics & Cheat Strings"
              : "१. गोप्य अक्षर–सूत्र र स्मृति कोड (Acronyms & Hacks)"}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {data.acronyms.map((item, idx) => {
              const titleTxt = showEn
                ? item.title + (showNe && item.neTitle ? ` (${item.neTitle})` : "")
                : item.neTitle || item.title;
              const expTxt = showEn
                ? item.expansion
                : item.neExpansion || item.expansion;
              const copyPayload = `${item.code}: ${titleTxt} -> ${expTxt}`;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/60 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/20 p-4 shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-block px-3 py-1 rounded-xl bg-amber-600 text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-2xs">
                        {item.code}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText(`ac-${idx}`, copyPayload)}
                        title="Copy cheat string"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-amber-700 hover:bg-amber-100 dark:hover:bg-slate-800 transition"
                      >
                        {copiedCode === `ac-${idx}` ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    <h3 className="mt-2.5 text-sm font-extrabold text-slate-900 dark:text-white">
                      {titleTxt}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
                      {expTxt}
                    </p>
                    {showEn && showNe && item.neExpansion && (
                      <p className="mt-1.5 pt-1.5 border-t border-amber-200/60 dark:border-slate-800 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                        {item.neExpansion}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 2. ONE-NUMBER CLASSIFICATION MATRIX */}
      {(activeTab === "all" || activeTab === "numbers") && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
            <Hash className="w-5 h-5 text-indigo-600" />
            {isEp709 && langMode === "en"
              ? '2. The "One-Number" Cheat Table'
              : "२. अङ्क–सङ्केत जाल (सङ्ख्या कहिल्यै नबिर्सिने तालिका)"}
          </div>
          <div className="overflow-hidden rounded-2xl border border-indigo-200 dark:border-indigo-800/60 bg-white dark:bg-slate-900 shadow-2xs">
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {data.numberMatrix.map((row, idx) => (
                <div
                  key={idx}
                  className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-start gap-2.5 sm:gap-4"
                >
                  <div className="shrink-0 inline-flex items-center justify-center min-w-[72px] px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-extrabold text-sm">
                    {row.number}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {showEn
                        ? row.category + (showNe && row.neCategory ? ` • ${row.neCategory}` : "")
                        : row.neCategory || row.category}
                    </div>
                    <p className="mt-1 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
                      {showEn ? row.breakdown : row.neBreakdown || row.breakdown}
                    </p>
                    {showEn && showNe && row.neBreakdown && (
                      <p className="mt-1 text-xs text-indigo-700 dark:text-indigo-300 leading-relaxed">
                        {row.neBreakdown}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. TWIN-CONCEPT TRAP BREAKERS */}
      {(activeTab === "all" || activeTab === "traps") && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
            <AlertTriangle className="w-5 h-5 text-rose-600" />
            {isEp709 && langMode === "en"
              ? "3. Twin-Concept Trap Breakers (Never Confuse These)"
              : "३. झुक्किने जोडीहरू — गल्ती नहुने अचूक मन्त्र (Trap Breakers)"}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            {data.twinTraps.map((trap, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-slate-900 p-4 shadow-2xs space-y-2.5"
              >
                <div className="text-sm font-extrabold text-rose-700 dark:text-rose-300">
                  ⚡ {showEn ? trap.pairTitle : trap.nePairTitle || trap.pairTitle}
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl bg-slate-100 dark:bg-slate-800 px-2.5 py-2 font-bold text-slate-800 dark:text-slate-200">
                    🅰 {trap.leftSchool}
                  </div>
                  <div className="rounded-xl bg-slate-100 dark:bg-slate-800 px-2.5 py-2 font-bold text-slate-800 dark:text-slate-200">
                    🅱 {trap.rightSchool}
                  </div>
                </div>
                <p className="text-xs text-rose-800 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/40 rounded-xl px-3 py-2 font-medium">
                  <strong>Trap: </strong>
                  {showEn ? trap.confusionTrap : trap.neConfusionTrap || trap.confusionTrap}
                </p>
                <p className="text-xs sm:text-[13px] text-emerald-900 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl px-3 py-2 font-semibold leading-relaxed">
                  <strong>✓ Cheat Fix: </strong>
                  {showEn ? trap.memoryRule : trap.neMemoryRule || trap.memoryRule}
                  {showEn && showNe && trap.neMemoryRule && (
                    <span className="block mt-1 font-normal text-emerald-800 dark:text-emerald-300">
                      {trap.neMemoryRule}
                    </span>
                  )}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. DROP-IN POWER QUOTES & TRIGGERS */}
      {(activeTab === "all" || activeTab === "quotes") && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
            <Quote className="w-5 h-5 text-emerald-600" />
            {isEp709 && langMode === "en"
              ? "4. Drop-In Power Quotes & Trigger Phrases"
              : "४. प्रश्न देख्नेबित्तिकै पहिलो अनुच्छेदमा हाल्ने 'तुरूप' सूत्र र वाक्य"}
          </div>
          <div className="space-y-3">
            {data.powerQuotes.map((pq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-emerald-200 dark:border-emerald-800/60 bg-white dark:bg-slate-900 p-4 shadow-2xs space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full">
                    🎯 Trigger:{" "}
                    {showEn
                      ? pq.trigger
                      : pq.neTrigger || pq.trigger}
                  </span>
                  <span className="text-[11px] font-bold text-slate-500">{pq.source}</span>
                </div>
                <div className="shloka-text rounded-xl bg-amber-50/90 dark:bg-amber-950/35 border-l-4 border-amber-500 px-3.5 py-2.5 text-sm sm:text-base font-bold text-amber-950 dark:text-amber-100">
                  {pq.quote}
                </div>
                <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong>💡 Impact Tip: </strong>
                  {showEn ? pq.impactLine : pq.neImpactLine || pq.impactLine}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. 12/8/2 MARKS ANSWER BLUEPRINTS */}
      {(activeTab === "all" || activeTab === "blueprints") && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
            <LayoutTemplate className="w-5 h-5 text-sky-600" />
            {isEp709 && langMode === "en"
              ? "5. RJU 60-Mark Exam Architecture & Diagram Recipes"
              : "५. १२, ८ र २ अङ्कमा पूरा नम्बर तान्ने उत्तर–ब्लुप्रिन्ट र आरेख ट्रिक"}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {data.blueprints.map((bp, idx) => {
              const steps = showEn ? bp.steps : bp.neSteps || bp.steps;
              const diagram = showEn ? bp.diagramTip : bp.neDiagramTip || bp.diagramTip;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-sky-200 dark:border-sky-800/60 bg-white dark:bg-slate-900 p-4 shadow-2xs space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-extrabold">
                      {bp.marks}
                    </span>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      ⏱ {bp.timeBudget}
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
                    {steps.map((st, si) => (
                      <li key={si}>{st}</li>
                    ))}
                  </ul>
                  <div className="rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200/80 dark:border-sky-800/50 px-3 py-2 text-xs text-sky-900 dark:text-sky-200 font-semibold">
                    ✏️ Pen Diagram Trick: {diagram}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 6. EXAMINER BUZZWORD RADAR */}
      <section className="rounded-2xl border border-purple-200 dark:border-purple-800/60 bg-gradient-to-r from-purple-50 via-white to-pink-50 dark:from-slate-900 dark:via-slate-900 dark:to-purple-950/20 p-4 sm:p-5">
        <div className="flex items-center gap-2 text-sm font-extrabold text-purple-900 dark:text-purple-200">
          <Award className="w-4 h-4 text-purple-600" />
          {isEp709 && langMode === "en"
            ? "6. Examiner Buzzword Radar (Must-Underline Terms)"
            : "६. उत्तरपुस्तिकामा अनिवार्य अन्डरलाइन गर्नुपर्ने 'सुपर किवर्ड्स'"}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {(showEn ? data.buzzwords : data.neBuzzwords || data.buzzwords).map((kw, ki) => (
            <span
              key={ki}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-white dark:bg-slate-800 border border-purple-200 dark:border-purple-700/60 text-purple-900 dark:text-purple-200 shadow-2xs"
            >
              <Sparkles className="w-3 h-3 text-purple-500" />
              {kw}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
