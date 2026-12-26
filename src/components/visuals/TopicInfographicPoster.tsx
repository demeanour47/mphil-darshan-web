"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Brain,
  Eye,
  EyeOff,
  Layers,
  Maximize2,
  Sparkles,
  X,
} from "lucide-react";
import type { CourseId, StudyBox } from "@/types/mphil";
import { getUnitInfographic } from "@/data/syllabus_infographics";
import { NotebookMindMap, type MindMapNode } from "@/components/visuals/NotebookMindMap";
import { TopicImageNotesBar } from "@/components/TopicImageNotesBar";

export interface TopicPosterProps {
  id: string;
  courseId: CourseId;
  unitNumber?: number;
  sectionId?: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  sutra?: string;
  calloutText?: string;
  studyBox?: StudyBox;
  marks?: number;
  variant: "syllabus" | "qa";
  isEn: boolean;
}

interface VisualPillar {
  label: string;
  body: string;
}

const COURSE_THEME: Record<
  CourseId,
  {
    border: string;
    headerBg: string;
    cardBg: string;
    chipBg: string;
    accentText: string;
    numBg: string;
  }
> = {
  ep705: {
    border: "border-amber-300/80 dark:border-amber-800/70",
    headerBg: "from-amber-600 via-orange-600 to-rose-600",
    cardBg: "from-amber-50/90 via-orange-50/40 to-white dark:from-amber-950/35 dark:via-slate-900 dark:to-slate-900",
    chipBg: "bg-amber-100 text-amber-950 dark:bg-amber-500/20 dark:text-amber-200 border-amber-300/70 dark:border-amber-700/60",
    accentText: "text-amber-800 dark:text-amber-300",
    numBg: "bg-amber-600 text-white",
  },
  ep706: {
    border: "border-emerald-300/80 dark:border-emerald-800/70",
    headerBg: "from-emerald-600 via-teal-600 to-cyan-700",
    cardBg: "from-emerald-50/90 via-teal-50/40 to-white dark:from-emerald-950/35 dark:via-slate-900 dark:to-slate-900",
    chipBg: "bg-emerald-100 text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-200 border-emerald-300/70 dark:border-emerald-700/60",
    accentText: "text-emerald-800 dark:text-emerald-300",
    numBg: "bg-emerald-600 text-white",
  },
  ep707: {
    border: "border-rose-300/80 dark:border-rose-800/70",
    headerBg: "from-rose-600 via-pink-600 to-purple-700",
    cardBg: "from-rose-50/90 via-pink-50/40 to-white dark:from-rose-950/35 dark:via-slate-900 dark:to-slate-900",
    chipBg: "bg-rose-100 text-rose-950 dark:bg-rose-500/20 dark:text-rose-200 border-rose-300/70 dark:border-rose-700/60",
    accentText: "text-rose-800 dark:text-rose-300",
    numBg: "bg-rose-600 text-white",
  },
  ep708: {
    border: "border-violet-300/80 dark:border-violet-800/70",
    headerBg: "from-violet-600 via-indigo-600 to-purple-700",
    cardBg: "from-violet-50/90 via-indigo-50/40 to-white dark:from-violet-950/35 dark:via-slate-900 dark:to-slate-900",
    chipBg: "bg-violet-100 text-violet-950 dark:bg-violet-500/20 dark:text-violet-200 border-violet-300/70 dark:border-violet-700/60",
    accentText: "text-violet-800 dark:text-violet-300",
    numBg: "bg-violet-600 text-white",
  },
  ep709: {
    border: "border-sky-300/80 dark:border-sky-800/70",
    headerBg: "from-sky-600 via-blue-600 to-indigo-700",
    cardBg: "from-sky-50/90 via-blue-50/40 to-white dark:from-sky-950/35 dark:via-slate-900 dark:to-slate-900",
    chipBg: "bg-sky-100 text-sky-950 dark:bg-sky-500/20 dark:text-sky-200 border-sky-300/70 dark:border-sky-700/60",
    accentText: "text-sky-800 dark:text-sky-300",
    numBg: "bg-sky-600 text-white",
  },
};

function stripMarkdown(s: string): string {
  return s.replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
}

function truncateText(s: string, maxLen: number): string {
  const clean = stripMarkdown(s);
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > maxLen * 0.6 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function resolveUnitNumber(
  courseId: CourseId,
  unitNumber?: number,
  sectionId?: string
): number {
  if (unitNumber && unitNumber >= 1) return unitNumber;
  if (sectionId) {
    const m = sectionId.match(/sec-(\d+)/);
    if (m) {
      const n = Number(m[1]);
      if (courseId === "ep708") return Math.min(4, Math.max(1, n));
      return Math.min(3, Math.max(1, n));
    }
  }
  return 1;
}

function extractKeyTerms(sourceText: string): string[] {
  const seen = new Set<string>();
  const terms: string[] = [];

  // Extract terms in parentheses or quotes (e.g. "सत्कार्यवाद", "(Enumeration)")
  const parenMatches = sourceText.match(/\(([^()]{3,34})\)/g) || [];
  for (const m of parenMatches) {
    const inner = m.slice(1, -1).trim();
    if (
      inner.length >= 3 &&
      inner.length <= 32 &&
      !/^\d+$/.test(inner) &&
      !seen.has(inner.toLowerCase())
    ) {
      seen.add(inner.toLowerCase());
      terms.push(inner);
      if (terms.length >= 5) return terms;
    }
  }

  const quoteMatches = sourceText.match(/['‘“"]([^'’”"]{3,30})['’”"]/g) || [];
  for (const m of quoteMatches) {
    const inner = m.slice(1, -1).trim();
    if (inner.length >= 3 && !seen.has(inner.toLowerCase())) {
      seen.add(inner.toLowerCase());
      terms.push(inner);
      if (terms.length >= 5) return terms;
    }
  }

  return terms;
}

function splitSentenceList(text: string): string[] {
  return stripMarkdown(text)
    .split(/(?<=[।.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 18);
}

function buildPillars(props: TopicPosterProps): {
  pillars: VisualPillar[];
  takeaway: string;
  keyTerms: string[];
} {
  const { bullets = [], paragraphs, studyBox, calloutText, isEn } = props;
  const pillars: VisualPillar[] = [];

  if (props.variant === "qa" && studyBox) {
    if (studyBox.rememberingCues) {
      pillars.push({
        label: isEn ? "Core Memory Formula" : "मुख्य स्मरण सूत्र",
        body: truncateText(studyBox.rememberingCues, 165),
      });
    }
    if (studyBox.thingsToRemember) {
      pillars.push({
        label: isEn ? "Must-Write Exam Points" : "परीक्षामा लेख्नैपर्ने सार",
        body: truncateText(studyBox.thingsToRemember, 165),
      });
    }
    if (studyBox.backgroundInfo) {
      pillars.push({
        label: isEn ? "Textual & Philosophical Context" : "शास्त्रीय पृष्ठभूमि र प्रमाण",
        body: truncateText(studyBox.backgroundInfo, 165),
      });
    }
    if (pillars.length < 3 && paragraphs.length > 0) {
      const sents = splitSentenceList(paragraphs.join(" "));
      for (const s of sents) {
        if (pillars.length >= 3) break;
        pillars.push({
          label: isEn ? "Analytical Insight" : "विश्लेषणात्मक निष्कर्ष",
          body: truncateText(s, 155),
        });
      }
    }
    const takeaway = studyBox.englishExplanation
      ? truncateText(studyBox.englishExplanation, 190)
      : truncateText(
          studyBox.rememberingCues || studyBox.thingsToRemember || paragraphs[0] || props.title,
          170
        );
    const keyTerms = extractKeyTerms(
      [
        props.title,
        studyBox.rememberingCues,
        studyBox.thingsToRemember,
        studyBox.backgroundInfo,
        paragraphs.slice(0, 2).join(" "),
      ].join(" ")
    );
    return { pillars: pillars.slice(0, 4), takeaway, keyTerms };
  }

  // Syllabus concept mode: prefer structured bullets first
  if (bullets.length >= 2) {
    for (const b of bullets.slice(0, 4)) {
      const clean = stripMarkdown(b).replace(/^[०-९\d]+[.)]\s*/, "");
      const colonIdx = clean.indexOf(":");
      const devColonIdx = clean.indexOf(" :");
      const splitIdx =
        colonIdx > 2 && colonIdx < 58
          ? colonIdx
          : devColonIdx > 2 && devColonIdx < 58
          ? devColonIdx
          : -1;
      if (splitIdx > 0) {
        pillars.push({
          label: clean.slice(0, splitIdx).trim(),
          body: truncateText(clean.slice(splitIdx + 1).replace(/^[:–—-]\s*/, ""), 145),
        });
      } else {
        pillars.push({
          label: isEn ? `Key Pillar ${pillars.length + 1}` : `मुख्य बुँदा ${pillars.length + 1}`,
          body: truncateText(clean, 145),
        });
      }
    }
  } else {
    // Extract 2–3 distinct cohesive conceptual pillars from paragraphs
    const validParas = paragraphs.map(stripMarkdown).filter((p) => p.length > 25);
    const defaultLabels = isEn
      ? ["Core Concept & Definition", "Philosophical Mechanism", "Exam & Doctrinal Significance"]
      : ["मूल अवधारणा र परिचय", "दार्शनिक प्रक्रिया र तर्क", "परीक्षा र सिद्धान्तगत महत्त्व"];

    if (validParas.length >= 2) {
      validParas.slice(0, 3).forEach((p, idx) => {
        const sents = splitSentenceList(p);
        pillars.push({
          label: defaultLabels[idx] || (isEn ? `Key Point ${idx + 1}` : `मुख्य पक्ष ${idx + 1}`),
          body: truncateText(sents.slice(0, 2).join(" ") || p, 160),
        });
      });
    } else if (validParas.length === 1) {
      const sents = splitSentenceList(validParas[0]);
      sents.slice(0, 3).forEach((s, idx) => {
        pillars.push({
          label: defaultLabels[idx] || (isEn ? `Key Point ${idx + 1}` : `मुख्य पक्ष ${idx + 1}`),
          body: truncateText(s, 155),
        });
      });
    }
  }

  const takeaway = calloutText
    ? truncateText(calloutText, 185)
    : paragraphs.length > 0
    ? truncateText(
        splitSentenceList(paragraphs[paragraphs.length - 1]).slice(-1)[0] ||
          paragraphs[0],
        175
      )
    : truncateText(props.title, 140);

  const keyTerms = extractKeyTerms(
    [props.title, ...paragraphs.slice(0, 3), ...bullets.slice(0, 4)].join(" ")
  );

  return { pillars: pillars.slice(0, 4), takeaway, keyTerms };
}

export function TopicInfographicPoster(props: TopicPosterProps) {
  const { courseId, title, marks, sutra, variant, isEn } = props;
  const [quizBlur, setQuizBlur] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const unitNum = resolveUnitNumber(courseId, props.unitNumber, props.sectionId);
  const unitInfo = getUnitInfographic(courseId, unitNum);
  const imagePath = unitInfo?.imagePath || `/images/infographics/${courseId}-u1.jpg`;
  const theme = COURSE_THEME[courseId] || COURSE_THEME.ep705;

  const { pillars, takeaway, keyTerms } = useMemo(
    () => buildPillars(props),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [props.id, props.title, props.isEn, props.paragraphs.length, props.bullets?.length]
  );

  const mindMapRoot: MindMapNode = useMemo(() => {
    const children: MindMapNode[] = pillars.map((p, idx) => ({
      id: `${props.id}-mm-p${idx}`,
      label: p.label,
      detail: p.body,
      children: [
        {
          id: `${props.id}-mm-p${idx}-leaf`,
          label: truncateText(p.body, 72),
          detail: p.body,
        },
      ],
    }));

    if (sutra) {
      children.push({
        id: `${props.id}-mm-sutra`,
        label: isEn ? "Primary Sutra / Verse" : "मूल सूत्र / श्लोक",
        detail: sutra,
        children: [
          {
            id: `${props.id}-mm-sutra-leaf`,
            label: truncateText(sutra, 68),
            detail: sutra,
          },
        ],
      });
    }

    if (keyTerms.length > 0) {
      children.push({
        id: `${props.id}-mm-terms`,
        label: isEn ? "Key Exam Terms" : "प्रमुख पारिभाषिक पद",
        detail: keyTerms.join(" • "),
        children: keyTerms.slice(0, 4).map((kt, ki) => ({
          id: `${props.id}-mm-term-${ki}`,
          label: kt,
          detail: takeaway,
        })),
      });
    }

    return {
      id: `${props.id}-mm-root`,
      label: truncateText(title, 56),
      detail: takeaway,
      children,
    };
  }, [props.id, title, pillars, sutra, keyTerms, takeaway, isEn]);

  if (pillars.length === 0) return null;

  const renderPosterBody = (inModal: boolean) => (
    <div
      className={`rounded-2xl border ${theme.border} bg-gradient-to-br ${theme.cardBg} overflow-hidden shadow-sm`}
    >
      {/* Poster Top Editorial Bar */}
      <div
        className={`bg-gradient-to-r ${theme.headerBg} text-white px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2`}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <Sparkles className="w-3.5 h-3.5 text-amber-200 shrink-0" />
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-white/95 truncate">
            {variant === "qa"
              ? isEn
                ? "Visual Exam Infographic"
                : "परीक्षा स्मरण इन्फोग्राफिक (Visual Q&A)"
              : isEn
              ? "Visual Concept Infographic"
              : "अवधारणा स्मरण इन्फोग्राफिक (Visual Map)"}
          </span>
          {marks && (
            <span className="px-1.5 py-0.5 rounded bg-black/25 text-[10px] font-extrabold shrink-0">
              {marks} {isEn ? "Marks" : "अङ्क"}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setQuizBlur((v) => !v)}
            className={`px-2 py-0.5 rounded-lg text-[10px] font-bold inline-flex items-center gap-1 transition ${
              quizBlur
                ? "bg-amber-300 text-slate-950"
                : "bg-black/25 hover:bg-black/35 text-white"
            }`}
            title={
              isEn
                ? "Blur details to test visual recall"
                : "विवरण लुकाएर स्मरण परीक्षण गर्नुहोस्"
            }
          >
            {quizBlur ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            <span>{isEn ? (quizBlur ? "Reveal" : "Recall") : quizBlur ? "हेर्नुहोस्" : "परीक्षण"}</span>
          </button>

          {!inModal ? (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="px-2 py-0.5 rounded-lg bg-black/25 hover:bg-black/35 text-white text-[10px] font-bold inline-flex items-center gap-1"
              title={isEn ? "Open full infographic poster" : "पूर्ण इन्फोग्राफिक पोस्टर खोल्नुहोस्"}
            >
              <Maximize2 className="w-3 h-3" />
              <span className="hidden sm:inline">{isEn ? "Poster" : "ठूलो"}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="p-1 rounded-lg bg-black/30 hover:bg-black/50 text-white"
              aria-label="Close poster"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Mixed Image + Text Poster Canvas */}
      <div className={`p-3.5 sm:p-4 space-y-3 ${inModal ? "sm:p-6 space-y-4" : ""}`}>
        {/* Hero Split: AI Visual Plate + Concept Title & Quick Anchor */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          <div className="sm:col-span-4 relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 aspect-video sm:aspect-[16/10] bg-slate-950 shadow-2xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imagePath}
              alt={title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent px-2.5 py-1.5">
              <div className="text-[9.5px] font-extrabold uppercase tracking-wider text-amber-300">
                {courseId.toUpperCase()} • {isEn ? `Unit ${unitNum}` : `एकाइ ${unitNum}`}
              </div>
            </div>
          </div>

          <div className="sm:col-span-8 space-y-2">
            <h5
              className={`font-extrabold text-slate-900 dark:text-white leading-snug ${
                inModal ? "text-base sm:text-lg" : "text-xs sm:text-sm"
              }`}
            >
              {title}
            </h5>

            {sutra && (
              <div className="shloka-text px-2.5 py-1.5 rounded-lg bg-amber-100/80 dark:bg-amber-950/50 border-l-3 border-amber-500 text-[11px] sm:text-xs font-bold text-amber-950 dark:text-amber-100">
                {truncateText(sutra, 130)}
              </div>
            )}

            {keyTerms.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {keyTerms.map((term, i) => (
                  <span
                    key={i}
                    className={`px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${theme.chipBg}`}
                  >
                    {term}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Visual Flow / Pillar Cards Grid */}
        <div
          className={`grid grid-cols-1 ${
            pillars.length === 2
              ? "sm:grid-cols-2"
              : pillars.length === 3
              ? "sm:grid-cols-3"
              : "sm:grid-cols-2"
          } gap-2.5`}
        >
          {pillars.map((p, idx) => (
            <div
              key={idx}
              className="relative rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/95 p-3 shadow-2xs flex flex-col gap-1.5"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`w-5 h-5 rounded-md text-[10px] font-black inline-flex items-center justify-center shrink-0 ${theme.numBg}`}
                >
                  {idx + 1}
                </span>
                <div className={`text-[11px] sm:text-xs font-extrabold leading-snug ${theme.accentText}`}>
                  {p.label}
                </div>
              </div>

              <p
                onClick={() => quizBlur && setQuizBlur(false)}
                className={`text-[11px] sm:text-xs text-slate-700 dark:text-slate-200 leading-relaxed transition ${
                  quizBlur ? "blur-[5px] select-none cursor-pointer" : ""
                }`}
              >
                {p.body}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom 1-Glance Memory Strip */}
        <div className="rounded-xl bg-slate-900 dark:bg-slate-950 text-white px-3.5 py-2.5 flex items-start gap-2.5 border border-slate-700">
          <Brain className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
          <div className="min-w-0 text-[11px] sm:text-xs leading-relaxed">
            <span className="font-extrabold text-amber-300 mr-1.5">
              {isEn ? "LAST-MINUTE RECALL:" : "अन्तिम क्षणको स्मरण सार:"}
            </span>
            <span
              onClick={() => quizBlur && setQuizBlur(false)}
              className={`text-slate-100 transition ${
                quizBlur ? "blur-[5px] select-none cursor-pointer" : ""
              }`}
            >
              {takeaway}
            </span>
          </div>
          {pillars.length > 1 && (
            <div className="hidden md:flex items-center gap-0.5 text-[10px] font-bold text-slate-400 shrink-0 ml-auto">
              <Layers className="w-3 h-3" />
              <span>{pillars.length}</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="mt-3.5 space-y-3">
      {/* Personal Photo / Screenshot / SVG Notes Uploader directly ABOVE Mind Map & Infographic */}
      <TopicImageNotesBar targetId={props.id} courseId={courseId} isEn={isEn} />

      {/* Clickable NotebookLM-Style Mind Map placed directly ABOVE the Infographic */}
      <NotebookMindMap
        root={mindMapRoot}
        isEn={isEn}
        defaultExpandDepth={0}
        compact
        headerLabel={
          variant === "qa"
            ? isEn
              ? "Clickable Mind Map (Q&A Structure)"
              : "अन्तर्क्रियात्मक माइन्ड म्याप (प्रश्नोत्तर संरचना)"
            : isEn
            ? "Clickable Mind Map (Concept Tree)"
            : "अन्तर्क्रियात्मक माइन्ड म्याप (अवधारणा वृक्ष)"
        }
      />

      {renderPosterBody(false)}

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="max-w-4xl w-full my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {renderPosterBody(true)}
          </div>
        </div>
      )}
    </div>
  );
}
