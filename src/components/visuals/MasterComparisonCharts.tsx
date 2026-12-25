"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, Compass, Filter } from "lucide-react";
import {
  CAUSALITY_NODES,
  NINE_SCHOOLS_MATRIX,
  type SchoolSummaryRow,
} from "@/data/diagrams_data";

export function MasterComparisonCharts() {
  const [selectedSchool, setSelectedSchool] = useState<SchoolSummaryRow>(
    NINE_SCHOOLS_MATRIX[3] // Sankhya default
  );
  const [selectedCause, setSelectedCause] = useState(CAUSALITY_NODES[0]);
  const [catFilter, setCatFilter] = useState<"सबै" | "आस्तिक" | "नास्तिक" | "तान्त्रिक/हिमाली">("सबै");

  const filteredRows =
    catFilter === "सबै"
      ? NINE_SCHOOLS_MATRIX
      : NINE_SCHOOLS_MATRIX.filter((r) => r.category === catFilter);

  return (
    <div className="space-y-6">
      {/* Row 1: Pramana Chart + Causality Compass */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Interactive Horizontal Pramana Bar Chart */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                नव-दर्शन प्रमाण सङ्ख्या चार्ट (१ देखि ६ प्रमाण)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                कुनै पनि दर्शनको बारमा क्लिक गरी तत्त्व, ईश्वर र मोक्ष सूत्र हेर्नुहोस्
              </p>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              स्मरण सूत्र : चा-वै-सा-न्या-प्र-भा (१-२-३-४-५-६)
            </span>
          </div>

          <div className="space-y-2">
            {NINE_SCHOOLS_MATRIX.slice(0, 10).map((row) => {
              const active = selectedSchool.id === row.id;
              const widthPct = Math.round((row.pramanaCount / 6) * 100);
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => setSelectedSchool(row)}
                  className={`w-full text-left p-1.5 rounded-xl transition-all flex items-center gap-2 sm:gap-3 ${
                    active
                      ? "bg-indigo-50/90 dark:bg-indigo-950/50 ring-2 ring-indigo-500"
                      : "hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  }`}
                >
                  <div className="w-28 sm:w-40 shrink-0 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 truncate">
                    {row.nameNp}
                  </div>
                  <div className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-full h-6 p-0.5 overflow-hidden flex items-center">
                    <div
                      className="h-full rounded-full transition-all duration-300 flex items-center px-2.5 text-[11px] font-bold text-white whitespace-nowrap shadow-xs"
                      style={{
                        width: `${Math.max(widthPct, 20)}%`,
                        backgroundColor: row.colorHex,
                      }}
                    >
                      {row.pramanaCount} प्रमाण
                    </div>
                  </div>
                  <div className="hidden sm:block w-36 text-right text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {row.pramanaLabel}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active School Inspector Card */}
          <div
            className="mt-4 rounded-xl border-l-4 p-3.5 bg-slate-50 dark:bg-slate-800/70"
            style={{ borderLeftColor: selectedSchool.colorHex }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                {selectedSchool.nameNp} ({selectedSchool.nameEn}) — {selectedSchool.founder}
              </div>
              <Link
                href={`/courses/${selectedSchool.courseId}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                पूरा पाठ पढ्नुहोस् <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-2 text-xs text-slate-700 dark:text-slate-300">
              <div><b>प्रमाण :</b> {selectedSchool.pramanaLabel}</div>
              <div><b>तत्त्व/पदार्थ :</b> {selectedSchool.ontologyCount}</div>
              <div><b>ईश्वर मत :</b> {selectedSchool.godView}</div>
              <div><b>मोक्ष :</b> {selectedSchool.moksha}</div>
            </div>
            <div className="mt-2 text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-100/70 dark:bg-amber-900/30 rounded-lg px-2.5 py-1.5">
              ⚡ स्मरण कुञ्जी : {selectedSchool.mnemonic}
            </div>
          </div>
        </div>

        {/* Causality Compass */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
              <Compass className="w-5 h-5 text-amber-500" />
              कार्य-कारण सिद्धान्त कम्पास (Causality Compass)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              सृष्टि र कार्यको उत्पत्ति कसरी हुन्छ? कुनै सिद्धान्त छान्नुहोस् :
            </p>

            <div className="space-y-2">
              {CAUSALITY_NODES.map((node) => {
                const isSelected = selectedCause.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedCause(node)}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all ${
                      isSelected
                        ? "border-amber-500 bg-amber-50/90 dark:bg-amber-950/40 shadow-xs"
                        : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {node.label}
                      </span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                        {node.sublabel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/30 border border-amber-200 dark:border-amber-800/60 p-3.5">
            {selectedCause.sanskrit && (
              <div className="shloka-text text-xs font-bold text-amber-900 dark:text-amber-200 mb-1.5">
                {selectedCause.sanskrit}
              </div>
            )}
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              {selectedCause.nepaliExplanation}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 mt-2 pt-2 border-t border-amber-200/70 dark:border-amber-800/40">
              <span className="text-[11px] font-medium text-amber-800 dark:text-amber-300">
                {selectedCause.englishGloss}
              </span>
              {selectedCause.topicHash && (
                <Link
                  href={`/courses/${selectedCause.courseId}#${selectedCause.topicHash}`}
                  className="text-xs font-bold text-orange-700 dark:text-orange-300 hover:underline inline-flex items-center gap-1"
                >
                  विस्तृत उत्तर <ArrowRight className="w-3 h-3" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Full Filterable 11-Tradition Matrix */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              समग्र पूर्वीय दर्शन तुलनात्मक महा-तालिका (Master Comparison Matrix)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              परीक्षापूर्व एकै नजरमा सम्पूर्ण सम्प्रदायका प्रवर्तक, प्रमाण, तत्त्व, ख्यातिवाद र मोक्ष तुलना
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400 mr-1" />
            {(["सबै", "आस्तिक", "नास्तिक", "तान्त्रिक/हिमाली"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                  catFilter === cat
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                    : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto thin-scroll">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-slate-900 text-white dark:bg-slate-800 text-xs">
                <th className="p-2.5 rounded-tl-lg">दर्शन र वर्ग</th>
                <th className="p-2.5">प्रवर्तक र मूल ग्रन्थ</th>
                <th className="p-2.5">प्रमाण</th>
                <th className="p-2.5">मूल तत्त्व / पदार्थ</th>
                <th className="p-2.5">ईश्वर दृष्टिकोण</th>
                <th className="p-2.5">कार्यकारण र ख्यातिवाद</th>
                <th className="p-2.5 rounded-tr-lg">मोक्ष स्वरूप</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
              {filteredRows.map((r) => (
                <tr
                  key={r.id}
                  onClick={() => setSelectedSchool(r)}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
                >
                  <td className="p-2.5 font-bold text-slate-900 dark:text-white">
                    <span
                      className="inline-block w-2.5 h-2.5 rounded-full mr-1.5"
                      style={{ backgroundColor: r.colorHex }}
                    />
                    {r.nameNp}
                    <div className="text-[10px] font-medium text-slate-500">{r.category}</div>
                  </td>
                  <td className="p-2.5 text-slate-700 dark:text-slate-300">
                    <div className="font-semibold">{r.founder}</div>
                    <div className="text-[11px] text-slate-500">{r.text}</div>
                  </td>
                  <td className="p-2.5 font-semibold text-indigo-700 dark:text-indigo-300">
                    {r.pramanaLabel}
                  </td>
                  <td className="p-2.5 text-slate-700 dark:text-slate-300">{r.ontologyCount}</td>
                  <td className="p-2.5 text-slate-700 dark:text-slate-300">{r.godView}</td>
                  <td className="p-2.5 text-slate-700 dark:text-slate-300">
                    <div>{r.causality}</div>
                    <div className="text-[11px] text-slate-500">{r.khyati}</div>
                  </td>
                  <td className="p-2.5 font-medium text-emerald-700 dark:text-emerald-300">
                    {r.moksha}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
