"use client";

import React, { useId, useState } from "react";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Clock,
  Droplets,
  Pause,
  Play,
  RotateCcw,
  Trash2,
  X,
} from "lucide-react";
import {
  formatHMS,
  formatMS,
  HOUR_SECONDS,
  inferBucketFromPath,
  useReadingTimer,
  useReadingTimerRunner,
  type TrackedBucket,
} from "@/lib/readingTimer";
import { useSiteLanguage } from "@/lib/storage";

const BUCKET_LABELS: Record<TrackedBucket, { ne: string; en: string; bar: string }> = {
  ep705: { ne: "EP 705 साङ्ख्य-योग", en: "EP 705 Sankhya-Yoga", bar: "bg-amber-500" },
  ep706: { ne: "EP 706 न्याय-वैशेषिक", en: "EP 706 Nyaya-Vaisheshika", bar: "bg-emerald-500" },
  ep707: { ne: "EP 707 मीमांसा-वेदान्त", en: "EP 707 Mimamsa-Vedanta", bar: "bg-rose-500" },
  ep708: { ne: "EP 708 चार्वाक-बौद्ध-शैव", en: "EP 708 Heterodox & Shaiva", bar: "bg-violet-500" },
  ep709: { ne: "EP 709 लेखन र प्रकाशन", en: "EP 709 Writing & Pub.", bar: "bg-sky-500" },
  general: { ne: "शब्दकोश, श्लोक र अभ्यास", en: "Glossary, Shlokas & Practice", bar: "bg-indigo-500" },
};

/**
 * Crystal SVG Water Hourglass with realistic draining top chamber,
 * clearly visible animated falling water droplets, rising bottom pool,
 * and smooth 180-degree hourly flip.
 */
export function WaterHourglassSvg({
  progress,
  isRunning,
  isFlipping,
  size = "md",
}: {
  progress: number; // 0..1 within the 60-minute hour
  isRunning: boolean;
  isFlipping: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const uid = useId().replace(/:/g, "");
  const clamped = Math.max(0.02, Math.min(0.98, progress));
  // Top chamber: y = 18..96 (height 78). Water top moves DOWN as progress increases.
  const topHeight = 76 * (1 - clamped);
  const topY = 96 - topHeight;
  // Bottom chamber: y = 104..182 (height 78). Water surface moves UP as progress increases.
  const bottomHeight = 76 * clamped;
  const bottomY = 182 - bottomHeight;

  const dimCls =
    size === "sm"
      ? "w-5 h-8"
      : size === "lg"
      ? "w-24 h-44"
      : "w-[34px] h-[132px]";

  return (
    <svg
      viewBox="0 0 110 200"
      preserveAspectRatio={size === "md" ? "none" : "xMidYMid meet"}
      className={`${dimCls} transition-transform duration-1000 ease-in-out select-none ${
        isFlipping ? "rotate-180 scale-105" : "rotate-0"
      }`}
      aria-hidden="true"
    >
      <defs>
        {/* Top & Bottom chamber clip paths matching the glass interior */}
        <clipPath id={`top-bulb-${uid}`}>
          <path d="M 18 18 L 92 18 C 92 58 62 84 57 96 L 53 96 C 48 84 18 58 18 18 Z" />
        </clipPath>
        <clipPath id={`bot-bulb-${uid}`}>
          <path d="M 53 104 L 57 104 C 62 116 92 142 92 182 L 18 182 C 18 142 48 116 53 104 Z" />
        </clipPath>

        {/* Rich luminous aqua-blue water gradient */}
        <linearGradient id={`water-grad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>

        {/* Warm brass/gold frame gradient */}
        <linearGradient id={`frame-grad-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>

        {/* Glass reflection gradient */}
        <linearGradient id={`glass-shine-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="30%" stopColor="#e0f2fe" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Outer decorative pillars */}
      <line x1="12" y1="14" x2="12" y2="186" stroke={`url(#frame-grad-${uid})`} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="98" y1="14" x2="98" y2="186" stroke={`url(#frame-grad-${uid})`} strokeWidth="3.2" strokeLinecap="round" />

      {/* Glass Interior Backdrop */}
      <path
        d="M 18 18 L 92 18 C 92 58 62 84 57 96 L 57 104 C 62 116 92 142 92 182 L 18 182 C 18 142 48 116 53 104 L 53 96 C 48 84 18 58 18 18 Z"
        fill={`url(#glass-shine-${uid})`}
        stroke="#7dd3fc"
        strokeWidth="2.2"
      />

      {/* UPPER WATER CHAMBER (draining) */}
      <g clipPath={`url(#top-bulb-${uid})`}>
        <rect
          x="14"
          y={topY}
          width="82"
          height={topHeight + 4}
          fill={`url(#water-grad-${uid})`}
          opacity="0.92"
        />
        {/* Meniscus surface highlight */}
        <ellipse
          cx="55"
          cy={topY}
          rx="34"
          ry="3.5"
          fill="#bae6fd"
          opacity="0.85"
        />
      </g>

      {/* LOWER WATER CHAMBER (filling) */}
      <g clipPath={`url(#bot-bulb-${uid})`}>
        <rect
          x="14"
          y={bottomY}
          width="82"
          height={bottomHeight + 4}
          fill={`url(#water-grad-${uid})`}
          opacity="0.95"
        />
        {/* Surface highlight + animated ripple where drops land */}
        <ellipse
          cx="55"
          cy={bottomY}
          rx="34"
          ry="3.5"
          fill="#7dd3fc"
          opacity="0.9"
        />
        {isRunning && (
          <ellipse
            cx="55"
            cy={bottomY}
            rx="14"
            ry="2.5"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="1.8"
            className="water-ripple"
          />
        )}
      </g>

      {/* VISIBLE FALLING WATER DROPLETS (3 staggered glowing teardrops) */}
      {isRunning && (
        <g>
          {/* Thin crystal trickle filament at the neck */}
          <line
            x1="55"
            y1="95"
            x2="55"
            y2="108"
            stroke="#38bdf8"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M 55 103 C 58.2 108 59 112 55 114 C 51 112 51.8 108 55 103 Z"
            fill="#0ea5e9"
            stroke="#e0f2fe"
            strokeWidth="0.9"
            className="water-drop-1"
          />
          <path
            d="M 55 103 C 58.2 108 59 112 55 114 C 51 112 51.8 108 55 103 Z"
            fill="#38bdf8"
            stroke="#ffffff"
            strokeWidth="0.9"
            className="water-drop-2"
          />
          <path
            d="M 55 103 C 58.2 108 59 112 55 114 C 51 112 51.8 108 55 103 Z"
            fill="#0284c7"
            stroke="#bae6fd"
            strokeWidth="0.9"
            className="water-drop-3"
          />
        </g>
      )}

      {/* Specular Glass Glare Highlights */}
      <path
        d="M 27 28 C 28 48 39 68 47 84"
        stroke="#ffffff"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.55"
        fill="none"
      />
      <path
        d="M 27 172 C 28 152 39 132 47 116"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.45"
        fill="none"
      />

      {/* Top & Bottom Brass Caps */}
      <rect x="6" y="7" width="98" height="10" rx="5" fill={`url(#frame-grad-${uid})`} stroke="#78350f" strokeWidth="1.2" />
      <rect x="6" y="183" width="98" height="10" rx="5" fill={`url(#frame-grad-${uid})`} stroke="#78350f" strokeWidth="1.2" />
    </svg>
  );
}

/**
 * Full Reading Analytics & Completed Laps Modal
 */
function ReadingLogModal({ onClose }: { onClose: () => void }) {
  const { isEn } = useSiteLanguage();
  const pathname = usePathname();
  const { state, isRunning, toggleManualPause, resetReadingStats, triggerManualLap } =
    useReadingTimer();
  const activeBucket = inferBucketFromPath(pathname);
  const progress = state.lapSeconds / HOUR_SECONDS;
  const remainingSec = HOUR_SECONDS - state.lapSeconds;
  const maxCourseSec = Math.max(
    1,
    ...Object.values(state.perCourseSeconds)
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="max-w-xl w-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-sky-700 via-blue-700 to-indigo-800 text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Droplets className="w-5 h-5 text-sky-200" />
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-sky-200">
                {isEn ? "Water Hourglass Reading Tracker" : "जल-घटी अध्ययन समय ट्र्याकर"}
              </div>
              <h3 className="text-base font-extrabold">
                {isEn ? "Live Session, Laps & Total Reading Time" : "प्रत्यक्ष पठन समय, ल्याप र कुल अध्ययन अभिलेख"}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-black/25 hover:bg-black/40 text-white"
            aria-label="Close reading log"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[78vh] overflow-y-auto thin-scroll">
          {/* Centerpiece Live Water Glass + Key Metrics */}
          <div className="flex flex-col sm:flex-row items-center gap-5 rounded-2xl border border-sky-200/80 dark:border-sky-800/60 bg-gradient-to-br from-sky-50/90 via-white to-indigo-50/50 dark:from-sky-950/35 dark:via-slate-900 dark:to-indigo-950/30 p-4">
            <div className="shrink-0 flex flex-col items-center">
              <WaterHourglassSvg
                progress={progress}
                isRunning={isRunning}
                isFlipping={state.isFlipping}
                size="lg"
              />
              <span className="mt-1 text-[10px] font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                {isRunning
                  ? isEn
                    ? "● Dripping Live"
                    : "● प्रत्यक्ष बग्दैछ"
                  : state.manualPaused
                  ? isEn
                    ? "⏸ Paused"
                    : "⏸ रोकिएको"
                  : isEn
                  ? "⏸ Idle Paused"
                  : "⏸ निष्क्रिय"}
              </span>
            </div>

            <div className="flex-1 w-full space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-3">
                  <div className="text-[10px] font-bold uppercase text-slate-500">
                    {isEn ? "Current Hour Glass" : "चालु १-घण्टे घटी"}
                  </div>
                  <div className="text-xl font-black text-sky-700 dark:text-sky-300 font-mono">
                    {formatMS(state.lapSeconds)}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {isEn ? `${formatMS(remainingSec)} to flip` : `पल्टिन ${formatMS(remainingSec)} बाँकी`}
                  </div>
                </div>

                <div className="rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-3">
                  <div className="text-[10px] font-bold uppercase text-slate-500">
                    {isEn ? "Completed Laps" : "पूर्ण ल्याप (घण्टा)"}
                  </div>
                  <div className="text-xl font-black text-amber-600 dark:text-amber-300">
                    {state.laps.length}{" "}
                    <span className="text-xs font-bold text-slate-500">
                      {isEn ? "laps" : "ल्याप"}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {isEn ? "Auto-flips every 60m" : "हरेक ६० मि. मा पल्टिन्छ"}
                  </div>
                </div>

                <div className="rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-3">
                  <div className="text-[10px] font-bold uppercase text-slate-500">
                    {isEn ? "Today's Reading" : "आजको कुल पठन"}
                  </div>
                  <div className="text-base font-black text-emerald-700 dark:text-emerald-300 font-mono">
                    {formatHMS(state.todaySeconds)}
                  </div>
                </div>

                <div className="rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-3">
                  <div className="text-[10px] font-bold uppercase text-slate-500">
                    {isEn ? "All-Time Total" : "जम्मा अध्ययन समय"}
                  </div>
                  <div className="text-base font-black text-indigo-700 dark:text-indigo-300 font-mono">
                    {formatHMS(state.totalSeconds)}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={toggleManualPause}
                  className={`flex-1 py-2 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition ${
                    isRunning
                      ? "bg-amber-500 hover:bg-amber-600 text-slate-950"
                      : "bg-emerald-600 hover:bg-emerald-700 text-white"
                  }`}
                >
                  {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>
                    {isRunning
                      ? isEn
                        ? "Pause Timer"
                        : "रोक्नुहोस्"
                      : isEn
                      ? "Resume Timer"
                      : "सुचारु गर्नुहोस्"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => triggerManualLap(activeBucket)}
                  disabled={state.lapSeconds < 10}
                  className="py-2 px-3 rounded-xl border border-sky-300 dark:border-sky-700 bg-sky-50 dark:bg-sky-950/50 hover:bg-sky-100 text-sky-900 dark:text-sky-200 disabled:opacity-40 text-xs font-extrabold inline-flex items-center gap-1.5"
                  title={isEn ? "Record current session as a lap and flip glass" : "अहिलेको समयलाई ल्याप रेकर्ड गरी घटी पल्टाउनुहोस्"}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isEn ? "Flip & Lap" : "पल्टाउनुहोस्"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Per-Subject Reading Breakdown */}
          <div className="space-y-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>{isEn ? "Time Spent by Subject" : "विषयगत अध्ययन समय विवरण"}</span>
            </div>
            <div className="space-y-2">
              {(Object.keys(BUCKET_LABELS) as TrackedBucket[]).map((key) => {
                const sec = state.perCourseSeconds[key] || 0;
                const pct = Math.round((sec / maxCourseSec) * 100);
                const info = BUCKET_LABELS[key];
                return (
                  <div key={key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-700 dark:text-slate-200">
                        {isEn ? info.en : info.ne}
                      </span>
                      <span className="font-mono text-slate-600 dark:text-slate-300">
                        {formatHMS(sec)}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${info.bar} transition-all duration-300`}
                        style={{ width: `${sec > 0 ? Math.max(4, pct) : 0}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Completed Laps History */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {isEn
                    ? `Recorded Laps (${state.laps.length})`
                    : `दर्ता भएका ल्यापहरू (${state.laps.length})`}
                </span>
              </div>
              {state.totalSeconds > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    if (
                      window.confirm(
                        isEn
                          ? "Reset all saved reading time & lap history?"
                          : "सबै सुरक्षित अध्ययन समय र ल्याप इतिहास मेटाउने हो?"
                      )
                    ) {
                      resetReadingStats();
                    }
                  }}
                  className="text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline inline-flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  {isEn ? "Reset Log" : "रिसेट"}
                </button>
              )}
            </div>

            {state.laps.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-4 text-center text-xs text-slate-500">
                {isEn
                  ? "Every 60 minutes of reading automatically flips the glass and records a completed Lap here (or click Flip & Lap anytime)."
                  : "हरेक ६० मिनेटको पठन पूरा हुनासाथ जल-घटी स्वतः पल्टिएर यहाँ ल्याप दर्ता हुन्छ (वा 'पल्टाउनुहोस्' बाट तुरुन्त ल्याप दर्ता गर्न सकिन्छ)।"}
              </div>
            ) : (
              <div className="max-h-40 overflow-y-auto thin-scroll divide-y divide-slate-100 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                {[...state.laps].reverse().map((lap) => {
                  const dt = new Date(lap.completedAtISO);
                  const bInfo = BUCKET_LABELS[lap.courseId] || BUCKET_LABELS.general;
                  return (
                    <div
                      key={`${lap.lapNumber}-${lap.completedAtISO}`}
                      className="px-3 py-2 flex items-center justify-between gap-2 text-xs bg-white dark:bg-slate-900"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300 font-extrabold text-[10px] shrink-0">
                          Lap #{lap.lapNumber}
                        </span>
                        <span className="font-semibold text-slate-700 dark:text-slate-200 truncate">
                          {isEn ? bInfo.en : bInfo.ne}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-mono font-bold text-sky-700 dark:text-sky-300 mr-2">
                          {formatHMS(lap.durationSeconds)}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {dt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * STATIC CENTER SPINE WATER HOURGLASS — placed directly between the Dual Panes
 * in Side-by-Side mode on laptop/desktop. Never scrolls when reading either pane!
 */
export function DualPaneWaterHourglass() {
  const { isEn } = useSiteLanguage();
  const { state, isRunning, toggleManualPause } = useReadingTimer();
  const [logOpen, setLogOpen] = useState(false);

  const progress = state.lapSeconds / HOUR_SECONDS;
  const pct = Math.round(progress * 100);

  return (
    <>
      <aside
        aria-label={isEn ? "Live Water Hourglass Reading Timer" : "प्रत्यक्ष जल-घटी अध्ययन समय"}
        className="no-print hidden lg:flex flex-col items-center justify-center shrink-0 w-[44px] self-stretch select-none"
      >
        <div className="sticky top-1/2 -translate-y-1/2 w-full rounded-xl border border-sky-200/90 dark:border-sky-800/70 bg-gradient-to-b from-sky-50/95 via-white to-indigo-50/90 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/50 py-1.5 px-1 shadow-sm flex flex-col items-center gap-1">
          {/* Compact Lap Badge */}
          <button
            type="button"
            onClick={() => setLogOpen(true)}
            className="w-full py-0.5 rounded-md bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300 text-[9px] font-black text-center hover:bg-amber-200 dark:hover:bg-amber-500/30 transition"
            title={isEn ? `Lap ${state.laps.length + 1} • Total ${formatHMS(state.totalSeconds)} — Click for Reading Log` : `ल्याप ${state.laps.length + 1} • कुल ${formatHMS(state.totalSeconds)} — पूर्ण अभिलेख हेर्न क्लिक गर्नुहोस्`}
          >
            L{state.laps.length + 1}
          </button>

          {/* Tall & Thin Animated Crystal Water Hourglass */}
          <button
            type="button"
            onClick={() => setLogOpen(true)}
            className="group focus:outline-none hover:scale-[1.04] transition-transform"
            title={
              isEn
                ? `Hourglass ${pct}% • Total ${formatHMS(state.totalSeconds)} — Click for Reading Log`
                : `जल-घटी ${pct}% • कुल ${formatHMS(state.totalSeconds)} — विवरणका लागि क्लिक गर्नुहोस्`
            }
          >
            <WaterHourglassSvg
              progress={progress}
              isRunning={isRunning}
              isFlipping={state.isFlipping}
              size="md"
            />
          </button>

          {/* Compact MM:SS */}
          <button
            type="button"
            onClick={() => setLogOpen(true)}
            className="text-[9.5px] font-black font-mono text-sky-800 dark:text-sky-300 tracking-tighter leading-none"
            title={isEn ? `Total reading: ${formatHMS(state.totalSeconds)}` : `कुल अध्ययन: ${formatHMS(state.totalSeconds)}`}
          >
            {formatMS(state.lapSeconds)}
          </button>

          {/* Slim Stacked Pause/Play + Log Buttons */}
          <button
            type="button"
            onClick={toggleManualPause}
            className={`w-full py-1 rounded-md flex items-center justify-center transition ${
              isRunning
                ? "bg-sky-600 hover:bg-sky-700 text-white"
                : "bg-amber-500 hover:bg-amber-600 text-slate-950"
            }`}
            aria-label={isRunning ? "Pause reading timer" : "Resume reading timer"}
            title={isRunning ? (isEn ? "Pause" : "रोक्नुहोस्") : isEn ? "Resume" : "सुचारु"}
          >
            {isRunning ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}
          </button>
          <button
            type="button"
            onClick={() => setLogOpen(true)}
            className="w-full py-1 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center transition"
            aria-label="Open Reading Log"
            title={isEn ? "Reading Log & Laps" : "अध्ययन अभिलेख र ल्याप"}
          >
            <BarChart3 className="w-2.5 h-2.5" />
          </button>
        </div>
      </aside>

      {logOpen && <ReadingLogModal onClose={() => setLogOpen(false)} />}
    </>
  );
}

/**
 * Global Runner + Compact Floating Mini Water-Glass Pill (visible on Mobile & non-course pages;
 * positioned bottom-left cleanly opposite the AI Tutor button on bottom-right).
 */
export function GlobalWaterHourglassWidget() {
  useReadingTimerRunner();
  const pathname = usePathname();
  const { isEn } = useSiteLanguage();
  const { state, isRunning } = useReadingTimer();
  const [logOpen, setLogOpen] = useState(false);

  const isCoursePage = Boolean(pathname?.startsWith("/courses/"));
  const progress = state.lapSeconds / HOUR_SECONDS;

  return (
    <div className="no-print">
      {/* On desktop course pages, the full static DualPaneWaterHourglass sits between the panes;
          on mobile (< lg) and all other pages, show this sleek compact Water-Glass pill */}
      <button
        type="button"
        onClick={() => setLogOpen(true)}
        className={`${
          isCoursePage ? "lg:hidden" : ""
        } fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-5 left-3 sm:left-5 z-50 pl-2 pr-3 py-1.5 rounded-full bg-white/95 dark:bg-slate-900/95 border border-sky-300 dark:border-sky-700/80 shadow-xl backdrop-blur-md flex items-center gap-2 hover:scale-[1.03] active:scale-95 touch-manipulation transition-all`}
        aria-label={isEn ? "Open Water Hourglass Reading Log" : "जल-घटी अध्ययन समय खोल्नुहोस्"}
        title={isEn ? "Live Reading Water-Glass — Click for Laps & Total" : "प्रत्यक्ष जल-घटी समय — ल्याप र कुल समय हेर्न क्लिक गर्नुहोस्"}
      >
        <WaterHourglassSvg
          progress={progress}
          isRunning={isRunning}
          isFlipping={state.isFlipping}
          size="sm"
        />
        <div className="text-left leading-tight">
          <div className="text-[11px] font-black font-mono text-sky-800 dark:text-sky-300 flex items-center gap-1">
            <span>{formatMS(state.lapSeconds)}</span>
            <span className="px-1.5 py-0.2 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300 text-[9px] font-extrabold">
              L{state.laps.length + 1}
            </span>
          </div>
          <div className="text-[9px] font-bold text-slate-500 dark:text-slate-400">
            {isEn ? "Total" : "कुल"} {formatHMS(state.totalSeconds)}
          </div>
        </div>
      </button>

      {logOpen && <ReadingLogModal onClose={() => setLogOpen(false)} />}
    </div>
  );
}
