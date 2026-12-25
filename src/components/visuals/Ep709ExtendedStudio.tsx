"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, FileText, Globe2, Users } from "lucide-react";
import { useSiteLanguage } from "@/lib/storage";

const SEMINAR_STAGES = [
  {
    id: "problem",
    enTitle: "1. Problem & SMART Objectives",
    neTitle: "१. समस्या पहिचान र SMART उद्देश्य",
    en: "Recognize an academic/societal knowledge gap first; formulate SMART objectives (Specific, Measurable, Achievable, Relevant, Time-bound).",
    ne: "पहिले प्राज्ञिक वा सामाजिक शोध समस्या चिनेर स्पष्ट, मापनयोग्य र समयबद्ध (SMART) उद्देश्य तय गर्ने।",
  },
  {
    id: "theme",
    enTitle: "2. Theme & Subthemes (MECE)",
    neTitle: "२. मूल विषय र उपविषय",
    en: "Title must be concise & impactful; divide main theme into 4–6 non-overlapping subthemes for paper tracks.",
    ne: "आकर्षक मुख्य शीर्षक तय गरी कार्यपत्र आह्वानका लागि ४–६ वटा स्पष्ट उपविषय (Subthemes) विभाजन गर्ने।",
  },
  {
    id: "committees",
    enTitle: "3. Committees & Presenter vs Critique",
    neTitle: "३. समिति र प्रस्तोता–समालोचक",
    en: "Organizing Committee (logistics/budget), Convener (chief coordinator), Technical Committee (peer review/schedule); Presenter defends paper while Critique evaluates rigor constructively.",
    ne: "आयोजक समिति (व्यवस्थापन), संयोजक (मुख्य नेतृत्व) र प्राविधिक समिति (समीक्षा); प्रस्तोताले शोध राख्छन् र समालोचकले गुणदोष औँल्याउँछन्।",
  },
  {
    id: "grant_brochure",
    enTitle: "4. Grant Proposal & Seminar Brochure",
    neTitle: "४. अनुदान प्रस्ताव र सेमिनार ब्रोसर",
    en: "Grant Proposal requires concept note, justification & itemized budget (venue, keynote, printing); Brochure serves as public invitation with Dates, Fees & Registration!",
    ne: "अनुदान प्रस्तावमा औचित्य र बजेट विवरण (हल, अतिथि, प्रकाशन) हुन्छ; ब्रोसरमा मिति, उपविषय र दर्ता जानकारी राखिन्छ।",
  },
];

const GENRE_TABLES = [
  {
    id: "prp",
    tabEn: "Proposal vs Report vs Paper",
    tabNe: "प्रस्ताव vs प्रतिवेदन vs शोधपत्र",
    headersEn: ["Criterion", "Research Proposal", "Research Report / Dissertation", "Research Paper"],
    headersNe: ["आधार", "अनुसन्धान प्रस्ताव", "अनुसन्धान प्रतिवेदन", "शोध पत्र (Paper)"],
    rowsEn: [
      ["Timing / Tense", "Pre-study / Future tense", "Post-study / Past tense archive", "Post-study / Focused publication"],
      ["Audience", "Funding agency or Ethics board", "Degree committee / Institution", "Peer reviewers & global scholars"],
      ["Length", "5–15 pages (Roadmap)", "50–250+ pages (Exhaustive chapters)", "4,000–8,000 words (Tight IMRaD)"],
    ],
    rowsNe: [
      ["समय / काल", "अध्ययनपूर्व / भविष्यत् काल", "अध्ययनपछि / भूतकाल पूर्ण अभिलेख", "अध्ययनपछि / प्रकाशन केन्द्रित"],
      ["लक्षित पाठक", "अनुदान दाता वा शोध समिति", "परीक्षक समिति / विश्वविद्यालय", "जर्नल समीक्षक र विश्व विद्वान्"],
      ["आकार", "५–१५ पृष्ठ (योजना)", "५०–२५०+ पृष्ठ (विस्तृत)", "४–८ हजार शब्द (सटिक IMRaD)"],
    ],
  },
  {
    id: "rps",
    tabEn: "Review vs Research vs Seminar Paper",
    tabNe: "समीक्षा vs शोध vs गोष्ठी पत्र",
    headersEn: ["Feature", "Review Article", "Research Article", "Seminar Paper"],
    headersNe: ["विशेषता", "समीक्षा लेख", "अनुसन्धान लेख", "गोष्ठी कार्यपत्र"],
    rowsEn: [
      ["Data Source", "Published literature only (Secondary)", "Original empirical/textual data (Primary)", "Focused synthesis or preliminary findings"],
      ["Goal", "Synthesize debates & map future gaps", "Test hypothesis / prove original claim", "Spark 15-min live oral peer feedback"],
    ],
    rowsNe: [
      ["स्रोत", "पहिले प्रकाशित साहित्य मात्र (द्वितीयक)", "मौलिक डेटा वा पाठ विश्लेषण (प्राथमिक)", "सङ्क्षिप्त अवधारणा वा प्रारम्भिक नतिजा"],
      ["उद्देश्य", "विद्यमान विमर्श जोडी शोध रिक्तता देखाउने", "नयाँ दाबी र नतिजा प्रमाणित गर्ने", "गोष्ठीमा प्रत्यक्ष बहस र सुझाव लिने"],
    ],
  },
  {
    id: "style",
    tabEn: "APA 7th vs MLA 9th vs Chicago",
    tabNe: "APA 7th vs MLA vs Chicago शैली",
    headersEn: ["Rule", "APA 7th (Social/RJU Default)", "MLA 9th (Humanities/Lit)", "Chicago (Notes-Bib / Hist)"],
    headersNe: ["नियम", "APA 7th (RJU मानक)", "MLA 9th (साहित्य)", "Chicago (इतिहास/दर्शन)"],
    rowsEn: [
      ["In-Text Cite", "(Author, Year, p. 12)", "(Author 12) — No year/comma", "Superscript footnote¹"],
      ["Reference Title", "References", "Works Cited", "Bibliography"],
      ["Title Case", "Sentence case for articles", "Title Case (Headline)", "Headline style in Bib"],
    ],
    rowsNe: [
      ["पाठ-उद्धरण", "(Author, Year, p. 12)", "(Author 12) — वर्ष नराखिने", "पादाटिप्पणी सङ्ख्या¹"],
      ["अन्तिम सूची नाम", "References", "Works Cited", "Bibliography"],
      ["शीर्षक शैली", "लेखको Sentence case", "Title Case (सबै मुख्य ठूलो)", "Headline शैली"],
    ],
  },
];

const ERROR_SAMPLES = [
  {
    bad: "Research shows that Kant was completely right and every Eastern philosopher agrees without doubt.",
    flawEn: "Overgeneralization + Unhedged Absolute Claim + Missing Citation",
    flawNe: "अतिशयोक्तिपूर्ण सामान्यीकरण, असन्तुलित दाबी र स्रोत-सन्दर्भ अभाव",
    fixEn: "Comparative scholarship suggests partial convergence between Kantian deontology and Nishkama Karma ethics, though ontological premises diverge (Author, Year).",
    fixNe: "तुलनात्मक अध्ययनले कान्टको कर्तव्यवाद र निष्काम कर्मबीच आंशिक समानता देखाए पनि तात्त्विक आधार भिन्न रहेको सङ्केत गर्छ (लेखक, वर्ष)।",
  },
  {
    bad: "I analyzed the Gita texts, moreover, the Upanishads were studied. So we got great results!!",
    flawEn: "Shift in Voice + Informal Contraction/Tone + Weak Connector + Punctuation",
    flawNe: "असङ्गत वाच्य (Active/Passive मिश्रण), अनौपचारिक भाषा र कमजोर संयोजक",
    fixEn: "The analysis examines both the Bhagavad Gita and the Principal Upanishads; consequently, three thematic patterns emerge.",
    fixNe: "यस विश्लेषणले भगवद्गीता र प्रमुख उपनिषद् दुवैको परीक्षण गर्दछ; परिणामस्वरूप तीनवटा मुख्य विषयगत प्रवृत्तिहरू स्पष्ट हुन्छन्।",
  },
  {
    bad: "According to wikipedia.org, Sankhya philosophy is 10000 years old and proves quantum physics.",
    flawEn: "Unvetted Internet Source (Fails CRAAP Authority/Accuracy) + Anachronism",
    flawNe: "अप्रमाणित इन्टरनेट स्रोत (CRAAP विफल) र अप्रामाणिक अतिरञ्जित दाबी",
    fixEn: "Classical Sankhya systematized its 25-tattva framework in Isvarakrishna's Sankhyakarika (c. 4th–5th century CE; Larson, 1979).",
    fixNe: "शास्त्रीय साङ्ख्यले ईश्वरकृष्णको साङ्ख्यकारिका (चौथो–पाँचौँ शताब्दी) मार्फत २५-तत्त्व प्रणाली व्यवस्थित गरेको हो (Larson, 1979)।",
  },
];

const INDEXING_DBS = [
  { name: "Clarivate Web of Science (WoS)", scope: "Gold-standard AHCI / SSCI / ESCI; publishes JIF & Article Influence." },
  { name: "Elsevier Scopus", scope: "Largest curated abstract/citation database; powers SJR & CiteScore quartiles (Q1–Q4)." },
  { name: "DOAJ (Directory of Open Access Journals)", scope: "Strict peer-review verification for legitimate diamond/gold Open Access journals." },
  { name: "NepJOL (Nepal Journals Online)", scope: "Essential index for Nepali university, humanities, and Eastern Philosophy journals!" },
];

export function Ep709ExtendedStudio() {
  const { lang: siteLang } = useSiteLanguage();
  const [langOverride, setLangOverride] = useState<"en" | "ne" | null>(null);
  const lang = langOverride ?? siteLang;
  const [semIdx, setSemIdx] = useState(0);
  const [genreIdx, setGenreIdx] = useState(0);
  const [errIdx, setErrIdx] = useState(0);
  const [dbIdx, setDbIdx] = useState(3);
  const [checkedFlags, setCheckedFlags] = useState<number[]>([0, 2]);

  const RED_FLAGS = [
    "Promises acceptance within 48 hours",
    "Fake metrics ('Global Impact Factor / SJIF')",
    "Asks APC fee only after vague email invite",
    "Zero verifiable ISSN in Scopus / DOAJ / NepJOL",
  ];

  const toggleFlag = (idx: number) => {
    setCheckedFlags((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
    );
  };

  const g = GENRE_TABLES[genreIdx];
  const err = ERROR_SAMPLES[errIdx];

  return (
    <div className="space-y-6 mt-6">
      {/* Row 1: Unit 1 Interactive Seminar Organizer Lab */}
      <div id="ep709-seminar-lab" className="scroll-mt-32 rounded-2xl border border-sky-200 dark:border-sky-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-sky-600" />
              Unit I Interactive Lab : Seminar Planning, Committees, Grant &amp; Brochure
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === "en"
                ? "Click each planning stage to inspect exact syllabus details & exam tips:"
                : "सेमिनार आयोजनाका प्रत्येक चरणमा क्लिक गरी पाठ्यक्रम विवरण हेर्नुहोस् :"}
            </p>
          </div>
          <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setLangOverride("en")}
              className={`px-2.5 py-1 rounded-lg flex items-center gap-1 ${lang === "en" ? "bg-sky-600 text-white" : "text-slate-600 dark:text-slate-300"}`}
            >
              <Globe2 className="w-3 h-3" /> EN
            </button>
            <button
              type="button"
              onClick={() => setLangOverride("ne")}
              className={`px-2.5 py-1 rounded-lg ${lang === "ne" ? "bg-sky-600 text-white" : "text-slate-600 dark:text-slate-300"}`}
            >
              नेपाली
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
          {SEMINAR_STAGES.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setSemIdx(idx)}
              className={`p-3 rounded-xl border text-left transition ${
                semIdx === idx
                  ? "bg-sky-600 text-white border-sky-600 shadow-xs"
                  : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
              }`}
            >
              <div className="text-xs font-extrabold leading-snug">
                {lang === "en" ? st.enTitle : st.neTitle}
              </div>
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-sky-50/80 dark:bg-sky-950/35 border-l-4 border-sky-600 p-3.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
          <div className="font-extrabold text-sky-900 dark:text-sky-200 mb-1">
            {lang === "en" ? SEMINAR_STAGES[semIdx].enTitle : SEMINAR_STAGES[semIdx].neTitle}
          </div>
          <p>{lang === "en" ? SEMINAR_STAGES[semIdx].en : SEMINAR_STAGES[semIdx].ne}</p>
        </div>
      </div>

      {/* Row 2: Unit 2 Interactive Genre Matrix + Proofreading Diagnostic Lab */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div id="ep709-genres-lab" className="scroll-mt-32 lg:col-span-6 rounded-2xl border border-indigo-200 dark:border-indigo-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-600" />
            Unit II Interactive Comparator : Documents &amp; Style Guidelines
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {GENRE_TABLES.map((tbl, idx) => (
              <button
                key={tbl.id}
                type="button"
                onClick={() => setGenreIdx(idx)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  genreIdx === idx
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                }`}
              >
                {lang === "en" ? tbl.tabEn : tbl.tabNe}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto thin-scroll rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs border-collapse min-w-[440px]">
              <thead>
                <tr className="bg-indigo-950 text-white">
                  {(lang === "en" ? g.headersEn : g.headersNe).map((h) => (
                    <th key={h} className="p-2 font-bold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {(lang === "en" ? g.rowsEn : g.rowsNe).map((r, ri) => (
                  <tr key={ri} className="odd:bg-white even:bg-slate-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-800/40">
                    {r.map((cell, ci) => (
                      <td key={ci} className={`p-2 ${ci === 0 ? "font-bold text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-200"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 text-xs text-slate-700 dark:text-slate-300">
            <b>{lang === "en" ? "5-Stage Summarizing Flow:" : "सारांश लेखनका ५ चरण :"}</b>{" "}
            {lang === "en"
              ? "1. Read deeply -> 2. Spot main thesis -> 3. Note key evidence -> 4. Paraphrase in own voice -> 5. Verify accuracy & cite!"
              : "१. गहिरिएर पढ्ने → २. मूल विचार चिन्ने → ३. मुख्य प्रमाण टिप्ने → ४. आफ्नै शब्दमा लेख्ने → ५. सन्दर्भ सहित प्रमाणित गर्ने!"}
          </div>
        </div>

        {/* Proofreading Error Diagnostic + Predatory Risk Checker */}
        <div id="ep709-diagnostic-lab" className="scroll-mt-32 lg:col-span-6 rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Proofreading &amp; Error Spotter (Common Student Mistakes Lab)
            </h3>
            <div className="flex gap-1.5 my-2">
              {ERROR_SAMPLES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setErrIdx(i)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                    errIdx === i
                      ? "bg-amber-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  Case #{i + 1}
                </button>
              ))}
            </div>
            <div className="rounded-xl bg-rose-50/80 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800 p-2.5 text-xs space-y-1">
              <div className="font-bold text-rose-800 dark:text-rose-300">❌ Flawed Student Draft:</div>
              <div className="italic text-slate-800 dark:text-slate-200">“{err.bad}”</div>
              <div className="text-[11px] font-bold text-rose-700 dark:text-rose-300">
                Diagnosis: {lang === "en" ? err.flawEn : err.flawNe}
              </div>
            </div>
            <div className="mt-2 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800 p-2.5 text-xs">
              <div className="font-bold text-emerald-800 dark:text-emerald-300">✓ Proofread Academic Rewrite:</div>
              <p className="mt-0.5 text-slate-800 dark:text-slate-200">
                “{lang === "en" ? err.fixEn : err.fixNe}”
              </p>
            </div>
          </div>

          {/* Indexing + Predatory Checklist */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <div className="text-xs font-extrabold text-slate-900 dark:text-white">
              Unit III Indexing Databases &amp; Predatory Red-Flag Simulator
            </div>
            <div className="flex flex-wrap gap-1.5">
              {INDEXING_DBS.map((d, i) => (
                <button
                  key={d.name}
                  type="button"
                  onClick={() => setDbIdx(i)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold ${
                    dbIdx === i
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {d.name.split(" (")[0]}
                </button>
              ))}
            </div>
            <div className="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 p-2 text-xs text-slate-800 dark:text-slate-200">
              <b>{INDEXING_DBS[dbIdx].name}:</b> {INDEXING_DBS[dbIdx].scope}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
              {RED_FLAGS.map((rf, idx) => {
                const on = checkedFlags.includes(idx);
                return (
                  <button
                    key={rf}
                    type="button"
                    onClick={() => toggleFlag(idx)}
                    className={`p-2 rounded-lg text-[11px] font-semibold text-left border flex items-center gap-1.5 ${
                      on
                        ? "bg-rose-100 dark:bg-rose-950/50 border-rose-400 text-rose-900 dark:text-rose-200"
                        : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {on ? (
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    )}
                    <span>{rf}</span>
                  </button>
                );
              })}
            </div>
            <div className="text-[11px] font-bold text-right text-rose-700 dark:text-rose-300">
              Detected Red Flags: {checkedFlags.length}/4 →{" "}
              {checkedFlags.length >= 2
                ? "⚠️ HIGH PREDATORY RISK — DO NOT SUBMIT!"
                : "✓ Safe if ISSN verified in Scopus / DOAJ"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
