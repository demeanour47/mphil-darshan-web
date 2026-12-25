"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import { MasterComparisonCharts } from "@/components/visuals/MasterComparisonCharts";
import {
  Ep705SmartArts,
  Ep706SmartArts,
  Ep707SmartArts,
} from "@/components/visuals/ClassicalAstikaSmartArts";
import {
  Ep708SmartArts,
  Ep709SmartArts,
} from "@/components/visuals/HeterodoxAndWritingSmartArts";

const TABS = [
  { id: "all", label: "सबै स्मार्ट-आर्ट (All)" },
  { id: "master", label: "नव-दर्शन महा-तुलना" },
  { id: "ep705", label: "EP 705 : साङ्ख्य-योग" },
  { id: "ep706", label: "EP 706 : न्याय-वैशेषिक" },
  { id: "ep707", label: "EP 707 : मीमांसा-वेदान्त" },
  { id: "ep708", label: "EP 708 : चार्वाक-जैन-बौद्ध-शैव-बोन" },
  { id: "ep709", label: "EP 709 : Writing & Pub." },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function VisualsStudioPage() {
  const [tab, setTab] = useState<TabId>("all");

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-rose-600 text-white p-5 sm:p-6 shadow-md">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-200 mb-1">
          <Sparkles className="w-4 h-4" /> Interactive SmartArt &amp; Diagram Studio
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold">
          सचित्र स्मार्ट-आर्ट, माइन्ड-म्याप र तुलनात्मक चार्ट स्टुडियो
        </h1>
        <p className="text-xs sm:text-sm text-indigo-100 mt-1 max-w-3xl">
          परीक्षा हल पस्नुअघि तत्त्व-वृक्ष, पञ्चावयव, पञ्चीकरण, द्वादश निदानचक्र, सप्तभङ्गी स्याद्वाद, ३६ शैव तत्त्व र IMRaD/CRAAP/JIF मा क्लिक गरी तुरुन्त पुनरावृत्ति गर्नुहोस्।
        </p>

        <div className="flex flex-wrap gap-1.5 mt-4">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                tab === t.id
                  ? "bg-white text-slate-900 shadow-sm"
                  : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {(tab === "all" || tab === "master") && <MasterComparisonCharts />}
      {(tab === "all" || tab === "ep705") && <Ep705SmartArts />}
      {(tab === "all" || tab === "ep706") && <Ep706SmartArts />}
      {(tab === "all" || tab === "ep707") && <Ep707SmartArts />}
      {(tab === "all" || tab === "ep708") && <Ep708SmartArts />}
      {(tab === "all" || tab === "ep709") && <Ep709SmartArts />}
    </div>
  );
}
