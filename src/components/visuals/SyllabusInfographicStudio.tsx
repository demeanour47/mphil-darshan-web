"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Brain,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Maximize2,
  Sparkles,
  X,
} from "lucide-react";
import type { CourseId } from "@/types/mphil";
import {
  SYLLABUS_INFOGRAPHICS,
  type UnitInfographic,
} from "@/data/syllabus_infographics";
import { useSiteLanguage } from "@/lib/storage";
import { NotebookMindMap, type MindMapNode } from "@/components/visuals/NotebookMindMap";
import { TopicImageNotesBar } from "@/components/TopicImageNotesBar";

export function UnitInfographicCard({
  item,
  compact = false,
  forceLang,
}: {
  item: UnitInfographic;
  compact?: boolean;
  forceLang?: "ne" | "en";
}) {
  const { isEn: globalEn } = useSiteLanguage();
  const isEn = forceLang ? forceLang === "en" : globalEn;

  const [expanded, setExpanded] = useState(!compact);
  const [activeNodeId, setActiveNodeId] = useState<string>(item.nodes[0]?.id || "");
  const [recallMode, setRecallMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeNode =
    item.nodes.find((n) => n.id === activeNodeId) || item.nodes[0];

  const keyNumbers = isEn ? item.keyNumbersEn : item.keyNumbersNe;
  const flowSteps = isEn ? item.flowStepsEn : item.flowStepsNe;

  const unitMindMap: MindMapNode = {
    id: `${item.id}-umm-root`,
    label: isEn ? item.titleEn : item.titleNe,
    detail: isEn ? item.memoryHookEn : item.memoryHookNe,
    children: [
      ...item.nodes.map((n) => ({
        id: `${item.id}-umm-${n.id}`,
        label: isEn ? n.titleEn : n.titleNe,
        detail: isEn ? n.summaryEn : n.summaryNe,
        children: [
          {
            id: `${item.id}-umm-${n.id}-sum`,
            label: (isEn ? n.summaryEn : n.summaryNe).slice(0, 68) + "…",
            detail: isEn ? n.summaryEn : n.summaryNe,
          },
          {
            id: `${item.id}-umm-${n.id}-hook`,
            label: `⚡ ${isEn ? n.examHookEn : n.examHookNe}`,
            detail: isEn ? n.examHookEn : n.examHookNe,
          },
        ],
      })),
      {
        id: `${item.id}-umm-nums`,
        label: isEn ? "Key Exam Numbers" : "प्रमुख अङ्कसूत्र",
        detail: keyNumbers.join(" • "),
        children: keyNumbers.map((kn, i) => ({
          id: `${item.id}-umm-num-${i}`,
          label: kn,
          detail: isEn ? item.memoryHookEn : item.memoryHookNe,
        })),
      },
    ],
  };

  const handleNodeClick = (id: string) => {
    setActiveNodeId(id);
    if (recallMode) {
      setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
      {/* Header Bar */}
      <div
        className={`bg-gradient-to-r ${item.accentGradient} text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2`}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white/85">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>
              {item.courseId.toUpperCase()} •{" "}
              {isEn
                ? `Unit ${item.unitNumber} Interactive Infographic`
                : `एकाइ ${item.unitNumber} अन्तर्क्रियात्मक इन्फोग्राफिक`}
            </span>
          </div>
          <h4 className="text-sm sm:text-base font-extrabold leading-snug mt-0.5">
            {isEn ? item.titleEn : item.titleNe}
          </h4>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setRecallMode((v) => !v);
              setRevealedIds({});
            }}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition ${
              recallMode
                ? "bg-amber-300 text-slate-950"
                : "bg-black/25 hover:bg-black/35 text-white"
            }`}
            title={
              isEn
                ? "Hide explanations and click cards to test your memory"
                : "उत्तर लुकाएर स्मरण परीक्षण गर्नुहोस्"
            }
          >
            {recallMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{isEn ? (recallMode ? "Quiz ON" : "Memory Test") : recallMode ? "परीक्षण ON" : "स्मरण टेस्ट"}</span>
          </button>

          {compact && (
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              className="p-1.5 rounded-lg bg-black/25 hover:bg-black/35 text-white"
              aria-label={expanded ? "Collapse infographic" : "Expand infographic"}
            >
              {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>

      {expanded && (
        <div className="p-4 space-y-4">
          {/* Personal Photo / Screenshot / SVG Notes Uploader directly ABOVE Mind Map & Infographic */}
          <TopicImageNotesBar targetId={item.id} courseId={item.courseId} isEn={isEn} />

          {/* Live Clickable NotebookLM-Style Unit Mind Map directly ABOVE the Infographic */}
          <NotebookMindMap
            root={unitMindMap}
            isEn={isEn}
            defaultExpandDepth={0}
            headerLabel={
              isEn
                ? `Live Mind Map — ${item.courseId.toUpperCase()} Unit ${item.unitNumber}`
                : `प्रत्यक्ष माइन्ड म्याप — ${item.courseId.toUpperCase()} एकाइ ${item.unitNumber}`
            }
          />

          {/* AI Visual Plate + Key Numbers */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-6 relative group rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-950 aspect-video">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.imagePath}
                alt={isEn ? item.titleEn : item.titleNe}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-slate-950/80 hover:bg-slate-950 text-white text-[11px] font-bold inline-flex items-center gap-1 backdrop-blur-xs border border-white/20"
              >
                <Maximize2 className="w-3 h-3" />
                {isEn ? "Zoom Art" : "ठूलो हेर्नुहोस्"}
              </button>
            </div>

            <div className="md:col-span-6 space-y-3">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {isEn ? item.subtitleEn : item.subtitleNe}
              </p>

              {/* Key Numbers Strip */}
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  {isEn ? "Key Exam Numbers" : "परीक्षाका प्रमुख अङ्कसूत्र"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {keyNumbers.map((num, i) => (
                    <span
                      key={i}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${item.badgeColor}`}
                    >
                      {num}
                    </span>
                  ))}
                </div>
              </div>

              {/* 10-Second Visual Memory Hook */}
              <div className="rounded-xl border border-amber-300/80 dark:border-amber-700/60 bg-amber-50/90 dark:bg-amber-950/35 p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-amber-900 dark:text-amber-300 mb-0.5">
                  <Brain className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>{isEn ? "10-Second Memory Hook" : "१०-सेकेन्ड स्मरण सूत्र"}</span>
                </div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-relaxed">
                  {isEn ? item.memoryHookEn : item.memoryHookNe}
                </p>
              </div>
            </div>
          </div>

          {/* Visual Flow Chain */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 p-3">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              {isEn ? "Conceptual Architecture Flow" : "अवधारणात्मक क्रम-प्रवाह (Flow Map)"}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {flowSteps.map((step, idx) => (
                <React.Fragment key={idx}>
                  <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100 shadow-2xs">
                    <span className="text-indigo-600 dark:text-indigo-400 mr-1">{idx + 1}.</span>
                    {step}
                  </span>
                  {idx < flowSteps.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Interactive Concept Pillars */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <span>
                {isEn
                  ? "Interactive Syllabus Pillars (Click to Inspect)"
                  : "अन्तर्क्रियात्मक पाठ्यक्रम स्तम्भ (क्लिक गरी विस्तृत हेर्नुहोस्)"}
              </span>
              {recallMode && (
                <span className="text-amber-600 dark:text-amber-400 normal-case">
                  {isEn ? "Tap a pillar to reveal answer" : "उत्तर हेर्न स्तम्भमा क्लिक गर्नुहोस्"}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {item.nodes.map((node) => {
                const isSelected = activeNode?.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => handleNodeClick(node.id)}
                    className={`text-left p-3 rounded-xl border transition-all ${
                      isSelected
                        ? "border-indigo-500 bg-indigo-50/90 dark:bg-indigo-950/50 ring-2 ring-indigo-500/25 shadow-2xs"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-300 dark:hover:border-indigo-700"
                    }`}
                  >
                    <span className="inline-block px-2 py-0.5 rounded-md bg-slate-900 text-white dark:bg-slate-700 text-[10px] font-extrabold mb-1">
                      {node.badge}
                    </span>
                    <div className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug">
                      {isEn ? node.titleEn : node.titleNe}
                    </div>
                  </button>
                );
              })}
            </div>

            {activeNode && (
              <div className="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-gradient-to-br from-indigo-50/70 via-white to-slate-50 dark:from-indigo-950/40 dark:via-slate-900 dark:to-slate-900 p-3.5 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs sm:text-sm font-extrabold text-indigo-900 dark:text-indigo-200">
                    {isEn ? activeNode.titleEn : activeNode.titleNe}
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-bold">
                    {activeNode.badge}
                  </span>
                </div>

                {recallMode && !revealedIds[activeNode.id] ? (
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedIds((prev) => ({ ...prev, [activeNode.id]: true }))
                    }
                    className="w-full py-4 rounded-lg border-2 border-dashed border-amber-400 dark:border-amber-600 bg-amber-50/60 dark:bg-amber-950/30 text-xs font-extrabold text-amber-900 dark:text-amber-200 hover:bg-amber-100/70 transition"
                  >
                    {isEn
                      ? "🧠 Recall the key concept & citation in your mind — Click to Reveal!"
                      : "🧠 मनमनै मुख्य सिद्धान्त र सूत्र सम्झनुहोस् — उत्तर हेर्न क्लिक गर्नुहोस्!"}
                  </button>
                ) : (
                  <>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {isEn ? activeNode.summaryEn : activeNode.summaryNe}
                    </p>
                    <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 pt-1.5 border-t border-indigo-100 dark:border-indigo-900/60">
                      ⚡ {isEn ? activeNode.examHookEn : activeNode.examHookNe}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="max-w-5xl w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 text-white">
              <div className="text-xs sm:text-sm font-extrabold truncate pr-4">
                {isEn ? item.titleEn : item.titleNe}
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white"
                aria-label="Close zoom"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.imagePath}
              alt={isEn ? item.titleEn : item.titleNe}
              className="w-full max-h-[75vh] object-contain bg-slate-950"
            />
            <div className="px-4 py-3 bg-slate-900 text-xs text-amber-200 font-semibold border-t border-slate-800">
              💡 {isEn ? item.memoryHookEn : item.memoryHookNe}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function SyllabusInfographicGallery() {
  const { isEn } = useSiteLanguage();
  const [courseFilter, setCourseFilter] = useState<"all" | CourseId>("all");

  const visibleItems =
    courseFilter === "all"
      ? SYLLABUS_INFOGRAPHICS
      : SYLLABUS_INFOGRAPHICS.filter((item) => item.courseId === courseFilter);

  const courseOrder: CourseId[] = ["ep705", "ep706", "ep707", "ep708", "ep709"];
  const courseNames: Record<CourseId, { ne: string; en: string }> = {
    ep705: { ne: "EP 705 : साङ्ख्य र योग दर्शन", en: "EP 705: Sankhya & Yoga" },
    ep706: { ne: "EP 706 : न्याय र वैशेषिक दर्शन", en: "EP 706: Nyaya & Vaisheshika" },
    ep707: { ne: "EP 707 : पूर्वमीमांसा र वेदान्त", en: "EP 707: Mimamsa & Vedanta" },
    ep708: { ne: "EP 708 : चार्वाक, जैन, बौद्ध, शैव, बोन", en: "EP 708: Heterodox, Shaiva & Bon" },
    ep709: { ne: "EP 709 : सेमिनार, लेखन र प्रकाशन", en: "EP 709: Seminar, Writing & Pub." },
  };

  const masterMindMap: MindMapNode = {
    id: "master-mm-root",
    label: isEn ? "M.Phil. Eastern Philosophy (EP 705–709)" : "पूर्वीय दर्शन M.Phil. (EP 705–709)",
    detail: isEn
      ? "Click any circular > button to expand courses, units, and core doctrines."
      : "कुनै पनि विषय, एकाइ वा सिद्धान्त खोल्न छेउको > बटनमा क्लिक गर्नुहोस्।",
    children: (courseFilter === "all" ? courseOrder : [courseFilter]).map((cid) => {
      const units = SYLLABUS_INFOGRAPHICS.filter((u) => u.courseId === cid);
      return {
        id: `master-mm-${cid}`,
        label: isEn ? courseNames[cid].en : courseNames[cid].ne,
        detail: units.map((u) => (isEn ? u.titleEn : u.titleNe)).join(" | "),
        children: units.map((u) => ({
          id: `master-mm-${u.id}`,
          label: isEn ? u.titleEn : u.titleNe,
          detail: isEn ? u.memoryHookEn : u.memoryHookNe,
          children: u.nodes.map((n) => ({
            id: `master-mm-${n.id}`,
            label: isEn ? n.titleEn : n.titleNe,
            detail: `${isEn ? n.summaryEn : n.summaryNe} ⚡ ${isEn ? n.examHookEn : n.examHookNe}`,
          })),
        })),
      };
    }),
  };

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-indigo-200 dark:border-indigo-800/70 bg-gradient-to-br from-indigo-50/90 via-white to-amber-50/60 dark:from-indigo-950/40 dark:via-slate-900 dark:to-slate-900 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              <Sparkles className="w-4 h-4" />
              {isEn
                ? "AI-Illustrated Syllabus Infographics (All 16 Units)"
                : "AI-सचित्र पाठ्यक्रम इन्फोग्राफिक स्टुडियो (सबै १६ एकाइ)"}
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
              {isEn
                ? "Interactive Visual Memory Boards for Every Syllabus Unit"
                : "प्रत्येक विषय र एकाइको अन्तर्क्रियात्मक दृश्यात्मक स्मरण बोर्ड"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              {isEn
                ? "Click any concept pillar to inspect formulas & exam citations, zoom into AI artwork, or toggle Memory Test mode to drill yourself before the exam."
                : "प्रत्येक एकाइको चित्र ठूलो पारेर हेर्नुहोस्, स्तम्भमा क्लिक गरी सूत्र र परीक्षा सन्दर्भ पढ्नुहोस्, वा 'स्मरण टेस्ट' अन गरी आत्मपरीक्षण गर्नुहोस्।"}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["all", isEn ? "All (16)" : "सबै (१६)"],
                ["ep705", "EP 705"],
                ["ep706", "EP 706"],
                ["ep707", "EP 707"],
                ["ep708", "EP 708"],
                ["ep709", "EP 709"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setCourseFilter(id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
                  courseFilter === id
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Master NotebookLM-Style Interactive Mind Map ABOVE all Infographics */}
      <NotebookMindMap
        root={masterMindMap}
        isEn={isEn}
        defaultExpandDepth={1}
        headerLabel={
          isEn
            ? "Master Clickable Mind Map (All Subjects & Syllabus Units)"
            : "महा-माइन्ड म्याप — सबै विषय र १६ एकाइको जीवन्त वृक्ष"
        }
      />

      <div className="space-y-5">
        {visibleItems.map((item) => (
          <UnitInfographicCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
