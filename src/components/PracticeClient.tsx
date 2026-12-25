"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  GraduationCap,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import type { CourseData, CourseId } from "@/types/mphil";
import { useSiteLanguage, useStudyProgress } from "@/lib/storage";

interface QuizQuestion {
  id: string;
  course: string;
  question: string;
  questionEn: string;
  options: string[];
  optionsEn: string[];
  answerIdx: number;
  rationale: string;
  rationaleEn: string;
}

const RAPID_QUIZ: QuizQuestion[] = [
  {
    id: "q1",
    course: "EP 705",
    question: "साङ्ख्य दर्शनमा 'केवल प्रकृति', 'प्रकृति-विकृति' र 'केवल विकृति' तत्त्वहरूको सटीक सङ्ख्या क्रमशः कति हो?",
    questionEn: "In Sankhya philosophy, what are the exact counts of 'Root Nature only', 'Cause-and-Effect', and 'Effect only' principles?",
    options: ["१, ७, १६ (+१ पुरुष)", "१, ८, १५ (+१ पुरुष)", "२, ७, १५ (+१ ईश्वर)", "५, ५, १४ (+१ मन)"],
    optionsEn: ["1, 7, 16 (+1 Purusha)", "1, 8, 15 (+1 Purusha)", "2, 7, 15 (+1 Ishvara)", "5, 5, 14 (+1 Mind)"],
    answerIdx: 0,
    rationale: "साङ्ख्यकारिका ३ अनुसार: मूल प्रकृति (१) अविकृति, महदादि ७ प्रकृति-विकृति (महत्, अहङ्कार, ५ तन्मात्रा), १६ केवल विकार (मन + १० इन्द्रिय + ५ महाभूत) र अनुभय पुरुष (१) = २५ तत्त्व!",
    rationaleEn: "Per Sankhya Karika 3: Uncaused Prakriti (1), 7 Cause-Effects (Intellect, Ego, 5 Tanmatras), 16 Pure Evolutes (Mind + 10 organs + 5 gross elements), and non-causal Purusha (1) = 25 Tattvas!",
  },
  {
    id: "q2",
    course: "EP 705",
    question: "योगसूत्र (३.४) अनुसार 'संयम' भन्नाले कुन तीन अन्तरङ्ग अङ्गको समष्टि बुझिन्छ?",
    questionEn: "According to Yoga Sutra (3.4), 'Samyama' refers to the integrated combination of which three internal limbs?",
    options: [
      "यम, नियम र आसन",
      "धारणा, ध्यान र समाधि",
      "प्राणायाम, प्रत्याहार र धारणा",
      "सबीज, निर्बीज र धर्ममेघ",
    ],
    optionsEn: [
      "Yama, Niyama, and Asana",
      "Dharana (Concentration), Dhyana (Meditation), and Samadhi (Absorption)",
      "Pranayama, Pratyahara, and Dharana",
      "Sabija, Nirbija, and Dharmamegha",
    ],
    answerIdx: 1,
    rationale: "'त्रयमेकत्र संयमः' (योगसूत्र ३.४) — धारणा, ध्यान र समाधि एउटै विषयमा केन्द्रित हुँदा संयम बन्दछ, जबकि सिद्धि (३.३७) समाधिमा बाधक हुन्।",
    rationaleEn: "'Trayam ekatra samyamah' (YS 3.4) — when Concentration, Meditation, and Absorption focus on one object together they form Samyama, whereas miraculous Siddhis (3.37) are obstacles to Liberation.",
  },
  {
    id: "q3",
    course: "EP 706",
    question: "पाकज प्रक्रियामा 'पूरै घडा नफुटी अणु-छिद्रबाट आगो पसी एकसाथ पाक्छ' भन्ने मत कुन दर्शनको हो?",
    questionEn: "Which school holds that during baking, heat enters a pot's tiny pores and transforms it all at once without breaking it into loose atoms?",
    options: [
      "वैशेषिकको पीलुपाकवाद",
      "न्यायको पिण्डपाकवाद",
      "मीमांसाको अभिहितान्वयवाद",
      "साङ्ख्यको परिणामवाद",
    ],
    optionsEn: [
      "Vaisheshika's Pilupakavada (Atomic Baking)",
      "Nyaya's Pindapakavada (Whole-Pot Baking)",
      "Mimamsa's Abhihitanvayavada",
      "Sankhya's Parinamavada",
    ],
    answerIdx: 1,
    rationale: "न्याय दर्शनले पिण्डपाकवाद (पूरै पिण्डमा एकैसाथ पाक) र वैशेषिकले पीलुपाकवाद (अणुमा फुटेर पाकी फेरि जोडिने) मान्दछ।",
    rationaleEn: "Nyaya teaches Pindapakavada (baking the whole pot via pores), whereas Vaisheshika teaches Pilupakavada (atoms disintegrate, bake separately, and recombine).",
  },
  {
    id: "q4",
    course: "EP 706",
    question: "न्याय र वैशेषिक दर्शनले क्रमशः कति-कति प्रमाण र कति-कति पदार्थ मान्दछन्?",
    questionEn: "How many Means of Knowledge (Pramanas) and Categories (Padarthas) do Nyaya and Vaisheshika accept respectively?",
    options: [
      "न्याय: ४ प्रमाण, १६ पदार्थ | वैशेषिक: २ प्रमाण, ७ पदार्थ",
      "न्याय: ३ प्रमाण, ७ पदार्थ | वैशेषिक: ४ प्रमाण, १६ पदार्थ",
      "न्याय: ६ प्रमाण, २४ पदार्थ | वैशेषिक: १ प्रमाण, ४ पदार्थ",
      "दुवैले ४ प्रमाण र ९ पदार्थ",
    ],
    optionsEn: [
      "Nyaya: 4 Pramanas, 16 Padarthas | Vaisheshika: 2 Pramanas, 7 Padarthas",
      "Nyaya: 3 Pramanas, 7 Padarthas | Vaisheshika: 4 Pramanas, 16 Padarthas",
      "Nyaya: 6 Pramanas, 24 Padarthas | Vaisheshika: 1 Pramana, 4 Padarthas",
      "Both accept 4 Pramanas and 9 Padarthas",
    ],
    answerIdx: 0,
    rationale: "न्यायले ४ प्रमाण (+ उपमान र शब्द) तथा १६ पदार्थ मान्दछ; वैशेषिकले २ प्रमाण (प्रत्यक्ष-अनुमान) र ७ पदार्थ (६ भाव + अभाव) मान्दछ।",
    rationaleEn: "Nyaya accepts 4 Pramanas (adding Comparison & Testimony) and 16 logical categories; Vaisheshika accepts 2 Pramanas (Perception & Inference) and 7 ontological categories (6 positive + Non-existence).",
  },
  {
    id: "q5",
    course: "EP 707",
    question: "पूर्वमीमांसामा 'अभावलाई स्वतन्त्र पदार्थ अस्वीकार गरी अधिकरणमात्रम्' मान्ने र 'शक्तिलाई आठौँ पदार्थ' मान्ने सम्प्रदाय कुन हो?",
    questionEn: "Which Mimamsa sub-school rejects Non-existence (Abhava) as merely the bare locus (Adhikaranamatram) and adds Potency (Shakti) as a category?",
    options: [
      "भाट्ट सम्प्रदाय (कुमारिल भट्ट)",
      "प्राभाकर / गुरु सम्प्रदाय (प्रभाकर मिश्र)",
      "द्वैत वेदान्त (मध्वाचार्य)",
      "विशिष्टाद्वैत (रामानुजाचार्य)",
    ],
    optionsEn: [
      "Bhatta School (Kumarila Bhatta)",
      "Prabhakara / Guru School (Prabhakara Mishra)",
      "Dvaita Vedanta (Madhvacharya)",
      "Vishishtadvaita (Ramanujacharya)",
    ],
    answerIdx: 1,
    rationale: "प्रभाकर मिश्रले अभाव अस्वीकार गरी ८ भाव पदार्थ (शक्ति, सादृश्य, सङ्ख्या थप) माने, जबकि कुमारिल भट्टले ६ प्रमाण (अनुपलब्धि थप) र ११ द्रव्य (+ तम, शब्द) माने।",
    rationaleEn: "Prabhakara rejected separate Abhava and accepted 8 positive categories (adding Potency, Similarity, Number), whereas Kumarila added Anupalabdhi (6th Pramana) and Darkness/Sound (11 Substances).",
  },
  {
    id: "q6",
    course: "EP 707",
    question: "'अविकृत परिणामवाद' (सुन-गहना दृष्टान्त) र 'पुष्टिमार्ग' कुन वेदान्त आचार्यसँग सम्बन्धित छ?",
    questionEn: "'Unmodified Transformation' (Avikrita Parinamavada: gold-to-jewelry analogy) and the 'Path of Grace' (Pushtimarga) belong to which Vedanta master?",
    options: [
      "रामानुजाचार्य (विशिष्टाद्वैत)",
      "मध्वाचार्य (द्वैत)",
      "बल्लभाचार्य (शुद्धाद्वैत)",
      "निम्बार्काचार्य (द्वैताद्वैत)",
    ],
    optionsEn: [
      "Ramanujacharya (Vishishtadvaita)",
      "Madhvacharya (Dvaita)",
      "Vallabhacharya (Shuddhadvaita)",
      "Nimbarkacharya (Dvaitadvaita)",
    ],
    answerIdx: 2,
    rationale: "मायारहित शुद्ध ब्रह्म मान्ने बल्लभाचार्यले अविकृत परिणामवाद र अनुग्रहको पुष्टिमार्ग प्रतिपादन गर्नुभयो।",
    rationaleEn: "Rejecting Maya, Vallabhacharya (Pure Non-dualism / Shuddhadvaita) taught Avikrita Parinamavada and salvation through Krishna's grace (Pushtimarga).",
  },
  {
    id: "q7",
    course: "EP 708",
    question: "बौद्ध दर्शनको कुन शाखाले ७५ धर्म घटाई ४३ संस्कृत धर्म मात्र मान्यो र बाह्य वस्तुको ज्ञान 'अनुमान' बाट हुन्छ (बाह्यानुमेयवाद) भन्यो?",
    questionEn: "Which Buddhist philosophical school reduced the 75 Dharmas to 43 conditioned dharmas and held external objects are known only by Inference (Bahyanumeyavada)?",
    options: [
      "वैभाषिक (सर्वास्तिवाद)",
      "सौत्रान्तिक दर्शन",
      "योगाचार (विज्ञानवाद)",
      "माध्यमिक (शून्यवाद)",
    ],
    optionsEn: [
      "Vaibhashika (Sarvastivada)",
      "Sautrantika School",
      "Yogacara (Vijnanavada / Mind-Only)",
      "Madhyamika (Shunyavada / Emptiness)",
    ],
    answerIdx: 1,
    rationale: "सौत्रान्तिक (कुमारलात, श्रीलात, दिङ्नाग-धर्मकीर्ति परम्परा) ले बाह्यानुमेयवाद र ४३ संस्कृत धर्म मान्दै वैभाषिकको त्रैकालिक ७५ धर्म खण्डन गर्यो (२०८२ प्र. १क)।",
    rationaleEn: "Sautrantika (Kumaralata, Shrilata, Dignaga-Dharmakirti tradition) taught Representationalism (Bahyanumeyavada) and 43 conditioned dharmas, refuting Vaibhashika's eternalist 75 dharmas (2082 Q1a).",
  },
  {
    id: "q8",
    course: "EP 708",
    question: "काश्मीर शैव दर्शनमा ३६ तत्त्वमध्ये ६ देखि १२ नं. सम्मको 'शुद्धाशुद्ध अध्व' मा के-के पर्दछन्?",
    questionEn: "In Kashmiri Shaivism's 36 Principles (Tattvas), what comprises items 6 to 12 in the 'Pure-Impure Course' (Shuddhashuddha Adhva)?",
    options: [
      "शिव, शक्ति, सदाशिव, ईश्वर, सद्विद्या",
      "माया + पञ्चकञ्चुक (कला, विद्या, राग, काल, नियति) + पुरुष",
      "प्रकृतिदेखि पञ्चमहाभूतसम्मका २४ तत्त्व",
      "आणव, मायीय र कार्म ३ मल मात्र",
    ],
    optionsEn: [
      "Shiva, Shakti, Sadashiva, Ishvara, Sadvidya",
      "Maya + Five Sheaths/Contractions (Kala, Vidya, Raga, Kala, Niyati) + Purusha",
      "All 24 material principles from Prakriti to Earth",
      "Only the 3 impurities (Anava, Mayiya, Karma Mala)",
    ],
    answerIdx: 1,
    rationale: "शैव ३६ तत्त्व = ५ शुद्ध (शिव-सद्विद्या) + ७ शुद्धाशुद्ध (माया + ५ कञ्चुक + पुरुष) + २४ अशुद्ध (साङ्ख्यवत् प्रकृति-पृथ्वी)।",
    rationaleEn: "Shaiva 36 Tattvas = 5 Pure (Shiva to Sadvidya) + 7 Pure-Impure (Maya + 5 Kancukas + Purusha) + 24 Impure (Sankhya's Prakriti to Earth).",
  },
  {
    id: "q9",
    course: "EP 708",
    question: "तिब्बती र हिमाली बोन दर्शनमा 'क दग्', 'ल्हुन् ग्रुब्' र ''जा-लुस् (Jalus)' ले क्रमशः के जनाउँछन्?",
    questionEn: "In Tibetan and Himalayan Bon philosophy, what do 'Ka-dag', 'Lhun-drub', and ''Jalus' signify respectively?",
    options: [
      "कर्म, पुनर्जन्म र नरक",
      "आदिम विशुद्धि, स्वतःस्फूर्त प्रकाश र मृत्युमा पञ्चभूत विलय हुने इन्द्रेणी देह (Rainbow Body)",
      "चार आर्यसत्य, अष्टाङ्गिक मार्ग र अर्हत् पद",
      "स्याद्वाद, पञ्चमहाव्रत र केवलज्ञान",
    ],
    optionsEn: [
      "Karma, rebirth, and hell",
      "Primordial purity, spontaneous presence, and the Rainbow Body dissolving physical elements at realization",
      "Four Noble Truths, Eightfold Path, and Arhatship",
      "Syadvada, Five Great Vows, and Kevala-Jnana",
    ],
    answerIdx: 1,
    rationale: "बोनको सर्वोच्च जोङ्चेन ज्ञानमीमांसामा ऋग्पा (शुद्ध बोध) का पक्ष क दग् (विशुद्धि) र ल्हुन् ग्रुब् (प्रभा) हुन् र सर्वोच्च सिद्धि इन्द्रेणी देह ('जा-लुस्) हो।",
    rationaleEn: "In Bon's supreme Dzogchen tradition, Rigpa (pure awareness) has the twin aspects of Ka-dag (primordial purity) and Lhun-drub (spontaneous clarity), culminating in the Rainbow Body ('Jalus).",
  },
  {
    id: "q10",
    course: "EP 709",
    question: "Which bibliometric indicator applies a 3-year prestige-weighted Scopus algorithm and assigns Q1–Q4 quartiles?",
    questionEn: "Which bibliometric indicator applies a 3-year prestige-weighted Scopus algorithm and assigns Q1–Q4 quartiles?",
    options: [
      "Journal Impact Factor (JIF)",
      "SCImago Journal Rank (SJR)",
      "Article Influence Score (AIS)",
      "H-Index",
    ],
    optionsEn: [
      "Journal Impact Factor (JIF)",
      "SCImago Journal Rank (SJR)",
      "Article Influence Score (AIS)",
      "H-Index",
    ],
    answerIdx: 1,
    rationale: "JIF = 2-yr Clarivate WoS (unweighted); SJR = 3-yr Scopus (prestige-weighted, Q1–Q4); AIS = 5-yr WoS (baseline 1.00); H-Index = h papers cited ≥ h times.",
    rationaleEn: "JIF = 2-yr Clarivate WoS (unweighted); SJR = 3-yr Scopus (prestige-weighted, Q1–Q4); AIS = 5-yr WoS (baseline 1.00); H-Index = h papers cited ≥ h times.",
  },
  {
    id: "q11",
    course: "EP 709",
    question: "In Swales's CARS model for writing an Introduction, what are the 3 sequential rhetorical moves?",
    questionEn: "In Swales's CARS model for writing an Introduction, what are the 3 sequential rhetorical moves?",
    options: [
      "Topic -> Explanation -> Evidence",
      "Currency -> Authority -> Purpose",
      "Establish Territory -> Establish a Niche (Gap) -> Occupy the Niche",
      "Skim -> Highlight -> Paraphrase",
    ],
    optionsEn: [
      "Topic -> Explanation -> Evidence",
      "Currency -> Authority -> Purpose",
      "Establish Territory -> Establish a Niche (Gap) -> Occupy the Niche",
      "Skim -> Highlight -> Paraphrase",
    ],
    answerIdx: 2,
    rationale: "Swales's CARS (Create a Research Space) funnel establishes the research field, identifies a knowledge gap, and states objectives/thesis to fill it.",
    rationaleEn: "Swales's CARS (Create a Research Space) funnel establishes the research field, identifies a knowledge gap, and states objectives/thesis to fill it.",
  },
  {
    id: "q12",
    course: "EP 709",
    question: "Which combination correctly pairs a Seminar vs. Symposium vs. Conference?",
    questionEn: "Which combination correctly pairs a Seminar vs. Symposium vs. Conference?",
    options: [
      "Seminar: large multi-track; Symposium: 15-50 open debate; Conference: expert panel",
      "Seminar: small interactive 2-way dialogue; Symposium: formal panel speeches on 1 theme; Conference: multi-day parallel tracks",
      "Seminar: online only; Symposium: print only; Conference: departmental only",
      "All three are identical in duration and participant size",
    ],
    optionsEn: [
      "Seminar: large multi-track; Symposium: 15-50 open debate; Conference: expert panel",
      "Seminar: small interactive 2-way dialogue; Symposium: formal panel speeches on 1 theme; Conference: multi-day parallel tracks",
      "Seminar: online only; Symposium: print only; Conference: departmental only",
      "All three are identical in duration and participant size",
    ],
    answerIdx: 1,
    rationale: "Seminar = small interactive dialogue (15–50); Symposium = formal specialist panel speeches + brief Q&A; Conference = multi-day, multi-track disciplinary community.",
    rationaleEn: "Seminar = small interactive dialogue (15–50); Symposium = formal specialist panel speeches + brief Q&A; Conference = multi-day, multi-track disciplinary community.",
  },
];

const EXAM_BLOCKS = [
  { labelNe: "प्र. १ (सैद्धान्तिक : १×१२ अङ्क)", labelEn: "Q1 (Theoretical Essay: 1x12 = 12 Marks)", mins: 32, targetNe: "४–५ पाना | परिचय + सूत्र + तुलना", targetEn: "4–5 pages | Intro + Sutra + Compare", tone: "bg-orange-600" },
  { labelNe: "प्र. २ (मध्यम : ४×८ = ३२ अङ्क)", labelEn: "Q2 (Medium Analytical: 4x8 = 32 Marks)", mins: 84, targetNe: "२१ मि. × ४ | फ्लोचार्ट/तालिका सहित", targetEn: "21 min x 4 | With Chart/Table", tone: "bg-emerald-600" },
  { labelNe: "प्र. ३ (प्रयोगात्मक : १×८ अङ्क)", labelEn: "Q3 (Applied Problem-Solving: 1x8 = 8 Marks)", mins: 22, targetNe: "२.५ पाना | समस्या-समाधान/ब्रोशर", targetEn: "2.5 pages | Applied Case / Brochure", tone: "bg-violet-600" },
  { labelNe: "प्र. ४ (छोटो बोध : ४×२ = ८ अङ्क)", labelEn: "Q4 (Short Comprehension: 4x2 = 8 Marks)", mins: 24, targetNe: "६ मि. × ४ | सटीक ५–६ पङ्क्ति", targetEn: "6 min x 4 | Crisp 5–6 lines", tone: "bg-sky-600" },
  { labelNe: "अन्तिम जाँच र रेखांकन (Review)", labelEn: "Final Check & Key Term Underlining", mins: 18, targetNe: "Underline, प्रश्न नं. र शुद्धता जाँच", targetEn: "Underline terms, check Q numbers", tone: "bg-amber-600" },
];

export function PracticeClient({
  courses,
  coursesEn,
}: {
  courses: CourseData[];
  coursesEn?: CourseData[];
}) {
  const { isEn } = useSiteLanguage();
  const { progress, setFlashcardResult } = useStudyProgress();
  const [activeTab, setActiveTab] = useState<"flashcards" | "quiz" | "simulator">("flashcards");
  const activeCourses = isEn && coursesEn ? coursesEn : courses;

  // Flashcards state
  const [fcCourse, setFcCourse] = useState<"all" | CourseId>("all");
  const [fcOnlyReview, setFcOnlyReview] = useState(false);
  const [fcIndex, setFcIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});

  // Timer state (180 mins = 10800 seconds)
  const [secondsLeft, setSecondsLeft] = useState(180 * 60);
  const [running, setRunning] = useState(false);

  // QB Filter
  const [qbCourseFilter, setQbCourseFilter] = useState<CourseId>("ep705");

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const allCards = useMemo(() => {
    const cards = activeCourses.flatMap((c) =>
      c.topics.filter((t) => Boolean(t.studyBox))
    );
    return cards.filter((t) => {
      if (fcCourse !== "all" && t.courseId !== fcCourse) return false;
      if (fcOnlyReview && progress.flashcardStatus[t.id] === "know") return false;
      return true;
    });
  }, [activeCourses, fcCourse, fcOnlyReview, progress.flashcardStatus]);

  const safeIdx = allCards.length > 0 ? fcIndex % allCards.length : 0;
  const currentCard = allCards[safeIdx];

  const quizCorrect = RAPID_QUIZ.filter(
    (q) => answers[q.id] === q.answerIdx
  ).length;
  const quizAnswered = Object.keys(answers).length;

  const hrs = Math.floor(secondsLeft / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;
  const fmtClock = `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  const qbCourse = activeCourses.find((c) => c.id === qbCourseFilter) || activeCourses[0];
  const qbTopics = qbCourse.topics.filter((t) => t.kind === "question_bank_2082");

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-700 text-white p-5 sm:p-6 shadow-md">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-100 mb-1">
          <GraduationCap className="w-4 h-4" /> Exam Recall, Quiz &amp; 180-Min Simulator
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold">
          {isEn
            ? "Practice Flashcards, Rapid Quiz & 60-Mark 2082 Exam Simulator"
            : "अभ्यास, फ्ल्याशकार्ड र ६०-अङ्क २०८२ परीक्षा सिम्युलेटर"}
        </h1>
        <p className="text-xs sm:text-sm text-emerald-50 mt-1">
          {isEn
            ? "Auto-generated flashcards from all 221 Study Boxes, high-yield quiz, and all 67 solved 2082 exam questions across all 5 subjects."
            : "२२१ अध्ययन पेटिकाबाट स्वचालित फ्ल्याशकार्ड, उच्च-महत्त्व क्विज, तथा पाँचै विषयका ६७ समाधानसहितका २०८२ परीक्षा प्रश्नहरू।"}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {(
            [
              ["flashcards", isEn ? "Flashcards (221 Cards)" : "फ्ल्याशकार्ड (२२१ कार्ड)", Layers],
              ["quiz", isEn ? "Rapid Exam Quiz (12)" : "द्रुत परीक्षा क्विज (१२)", Sparkles],
              ["simulator", isEn ? "180-Min Clock & 2082 Papers (67)" : "१८०-मि. घडी र २०८२ प्रश्नपत्र (६७)", Clock],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                activeTab === id
                  ? "bg-white text-slate-950 shadow-sm"
                  : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              <Icon className="w-4 h-4" /> {label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: FLASHCARDS */}
      {activeTab === "flashcards" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 sm:p-4">
            <div className="flex flex-wrap gap-1.5">
              {(["all", "ep705", "ep706", "ep707", "ep708", "ep709"] as const).map((cid) => (
                <button
                  key={cid}
                  type="button"
                  onClick={() => {
                    setFcCourse(cid);
                    setFcIndex(0);
                    setFlipped(false);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                    fcCourse === cid
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {cid === "all" ? (isEn ? "All" : "सबै") : cid.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setFcOnlyReview((v) => !v);
                setFcIndex(0);
                setFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                fcOnlyReview
                  ? "bg-amber-600 text-white border-amber-600"
                  : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
              }`}
            >
              {isEn
                ? fcOnlyReview
                  ? "Show All Cards"
                  : "Due / Review Only"
                : fcOnlyReview
                  ? "सबै कार्ड देखाउनुहोस्"
                  : "बाँकी / दोहोर्‍याउनुपर्ने मात्र"}
            </button>
          </div>

          {currentCard ? (
            <div className="max-w-3xl mx-auto space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 px-1">
                <span>
                  {isEn
                    ? `Card ${safeIdx + 1} / ${allCards.length} (${currentCard.courseId.toUpperCase()})`
                    : `कार्ड ${safeIdx + 1} / ${allCards.length} (${currentCard.courseId.toUpperCase()})`}
                </span>
                <span>
                  {isEn ? "Status: " : "अवस्था : "}
                  {progress.flashcardStatus[currentCard.id] === "know"
                    ? isEn
                      ? "✓ Mastered"
                      : "✓ याद भयो"
                    : progress.flashcardStatus[currentCard.id] === "review"
                    ? isEn
                      ? "↻ Needs Review"
                      : "↻ दोहोर्‍याउने"
                    : isEn
                    ? "Unseen"
                    : "नहेरेको"}
                </span>
              </div>

              <div
                onClick={() => setFlipped((f) => !f)}
                className="cursor-pointer rounded-3xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-md min-h-[280px] flex flex-col justify-between transition-all hover:border-indigo-400"
              >
                {!flipped ? (
                  <div className="my-auto text-center space-y-3">
                    <div className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300">
                      {currentCard.courseId.toUpperCase()} • {currentCard.sectionTitle}
                    </div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
                      {currentCard.title}
                    </h2>
                    {!isEn && currentCard.neTitle && (
                      <div className="text-sm font-bold text-sky-700 dark:text-sky-300">
                        {currentCard.neTitle}
                      </div>
                    )}
                    <p className="text-xs text-slate-500 pt-4">
                      {isEn
                        ? "👆 Tap / click card to reveal answer & memory cues"
                        : "👆 उत्तर र स्मरणीय सङ्केत हेर्न कार्डमा ट्याप/क्लिक गर्नुहोस्"}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 text-xs sm:text-sm">
                    <div className="text-xs font-bold text-amber-700 dark:text-amber-300 uppercase">
                      {isEn ? "⚡ Memory Cues" : "⚡ स्मरणीय सङ्केत (Memory Cues)"}
                    </div>
                    <p className="font-semibold text-slate-900 dark:text-white leading-relaxed">
                      {currentCard.studyBox?.rememberingCues}
                    </p>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      <b>{isEn ? "Key Points:" : "मुख्य बुँदा :"}</b> {currentCard.studyBox?.thingsToRemember}
                    </p>
                    {currentCard.studyBox?.englishExplanation && (
                      <p className="text-xs text-sky-800 dark:text-sky-300 italic pt-2 border-t border-slate-200 dark:border-slate-800">
                        {currentCard.studyBox.englishExplanation}
                      </p>
                    )}
                    {!isEn && currentCard.neStudyBox && (
                      <p className="text-xs text-emerald-800 dark:text-emerald-300 pt-2 border-t border-slate-200 dark:border-slate-800">
                        <b>नेपाली सार :</b> {currentCard.neStudyBox.rememberingCues}
                      </p>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <Link
                    href={`/courses/${currentCard.courseId}#${currentCard.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
                  >
                    {isEn ? "Open full answer" : "पूर्ण उत्तर खोल्नुहोस्"} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <span className="text-slate-400">
                    {isEn
                      ? flipped
                        ? "Back (Answer)"
                        : "Front (Prompt)"
                      : flipped
                        ? "पछाडि (Answer)"
                        : "अगाडि (Prompt)"}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFcIndex((i) => (i - 1 + allCards.length) % allCards.length);
                      setFlipped(false);
                    }}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold"
                  >
                    {isEn ? "← Previous" : "← अघिल्लो"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFcIndex((i) => (i + 1) % allCards.length);
                      setFlipped(false);
                    }}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold"
                  >
                    {isEn ? "Next →" : "अर्को →"}
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFlashcardResult(currentCard.id, "review");
                      setFcIndex((i) => (i + 1) % allCards.length);
                      setFlipped(false);
                    }}
                    className="px-4 py-2 rounded-xl bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200 text-xs font-bold"
                  >
                    {isEn ? "↻ Review Again" : "↻ पुनः दोहोर्‍याउने"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFlashcardResult(currentCard.id, "know");
                      setFcIndex((i) => (i + 1) % allCards.length);
                      setFlipped(false);
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-4 h-4" /> {isEn ? "Got It!" : "याद भयो!"}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-10 text-center text-sm text-slate-500 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              {isEn
                ? "All cards in this filter are marked 'Mastered'! Clear the filter above to review all again."
                : "सबै कार्ड ‘याद भयो’ मार्क गरिएका छन्! सबै पुनः हेर्न माथिको फिल्टर हटाउनुहोस्।"}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: QUIZ */}
      {activeTab === "quiz" && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {isEn
                  ? `Live Score: ${quizCorrect} / ${RAPID_QUIZ.length} (Answered: ${quizAnswered})`
                  : `प्राप्ताङ्क (Live Score) : ${quizCorrect} / ${RAPID_QUIZ.length} (उत्तर दिइएका : ${quizAnswered})`}
              </div>
              <div className="text-xs text-slate-500">
                {isEn
                  ? "Click an answer choice on each question to verify rationale and primary sutras."
                  : "प्रत्येक प्रश्नमा क्लिक गरी सही कारण र सूत्र जाँच्नुहोस्।"}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200"
            >
              {isEn ? "Reset Quiz" : "पुनः प्रयास (Reset Quiz)"}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {RAPID_QUIZ.map((q, idx) => {
              const picked = answers[q.id];
              const answered = picked !== undefined;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3"
                >
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300">
                      {q.course}
                    </span>
                    <span className="text-slate-500">
                      {isEn ? `Question ${idx + 1}` : `प्रश्न ${idx + 1}`}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {isEn ? q.questionEn : q.question}
                  </h3>
                  <div className="space-y-1.5">
                    {(isEn ? q.optionsEn : q.options).map((opt, oIdx) => {
                      let cls =
                        "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800";
                      if (answered) {
                        if (oIdx === q.answerIdx) {
                          cls = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-bold";
                        } else if (oIdx === picked) {
                          cls = "border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200";
                        }
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => setAnswers((p) => ({ ...p, [q.id]: oIdx }))}
                          className={`w-full text-left px-3 py-2 rounded-xl border text-xs sm:text-sm transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-3 text-xs text-slate-800 dark:text-slate-200">
                      <b>{isEn ? "Explanation:" : "स्पष्टीकरण :"}</b>{" "}
                      {isEn ? q.rationaleEn : q.rationale}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: 180-MIN EXAM SIMULATOR & 2082 SOLVED PAPERS */}
      {activeTab === "simulator" && (
        <div className="space-y-6">
          {/* Timer + 5-Block Time Division */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-white p-5 flex flex-col justify-between shadow-md">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  {isEn
                    ? "RJU 3-Hour Final Exam Timer (60 Full Marks | Pass 30)"
                    : "RJU 3-Hour Final Exam Timer (६० अङ्क | उत्तीर्ण ३०)"}
                </div>
                <div className="text-4xl sm:text-5xl font-black font-mono tracking-tight my-4 text-center py-4 rounded-2xl bg-slate-800 border border-slate-700">
                  {fmtClock}
                </div>
              </div>
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs flex items-center gap-1.5"
                >
                  {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {isEn
                    ? running
                      ? "Pause"
                      : "Start Timer"
                    : running
                      ? "रोक्नुहोस्"
                      : "सुरु गर्नुहोस्"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setSecondsLeft(180 * 60);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" /> {isEn ? "Reset 180 Min" : "१८० मिनेट रिसेट"}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {isEn
                  ? "180-Minute Time Budget & Answer Action Plan (32 + 84 + 22 + 24 + 18 = 180 min)"
                  : "१८०-मिनेट समय-विभाजन र उत्तर लेखन कार्ययोजना (३२ + ८४ + २२ + २४ + १८ = १८० मि.)"}
              </h3>
              <div className="space-y-2">
                {EXAM_BLOCKS.map((b) => (
                  <div key={b.labelEn} className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs">
                    <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                      <span className={`px-2 py-0.5 rounded-md text-white ${b.tone}`}>
                        {isEn ? `${b.mins}m` : `${b.mins} मि.`}
                      </span>
                      {isEn ? b.labelEn : b.labelNe}
                    </div>
                    <span className="text-slate-600 dark:text-slate-300">{isEn ? b.targetEn : b.targetNe}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Browse All 67 Solved 2082 Questions */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {isEn
                    ? "2082 Final Examination: All 67 Solved Questions Across 5 Courses"
                    : "सत्रान्त परीक्षा २०८२ : पाँचै विषयका ६७ समाधानसहितका प्रश्नहरू"}
                </h3>
                <p className="text-xs text-slate-500">
                  {isEn
                    ? "Choose a course to open complete 12, 8, and 2 mark model solutions:"
                    : "विषय छानी प्रत्येक १२, ८ र २ अङ्कका प्रश्नको पूर्ण उत्तर खोल्नुहोस् :"}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {courses.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setQbCourseFilter(c.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                      qbCourseFilter === c.id
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {c.code}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {qbTopics.map((qt) => (
                <Link
                  key={qt.id}
                  href={`/courses/${qt.courseId}#${qt.id}`}
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500 bg-slate-50/70 dark:bg-slate-800/50 transition-all block"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
                      {isEn
                        ? qt.marks
                          ? `${qt.marks} Marks`
                          : "2082 Exam Q"
                        : qt.marks
                          ? `${qt.marks} अङ्क`
                          : "२०८२ प्रश्न"}
                    </span>
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      {isEn ? "Full Solution ->" : "पूर्ण समाधान ->"}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {qt.title}
                  </div>
                  {!isEn && qt.neTitle && (
                    <div className="text-xs text-sky-700 dark:text-sky-300 mt-0.5">
                      {qt.neTitle}
                    </div>
                  )}
                  {qt.studyBox && (
                    <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2">
                      ⚡ {qt.studyBox.rememberingCues}
                    </div>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
