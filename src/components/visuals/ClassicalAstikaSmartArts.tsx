"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

interface InfoNode {
  id: string;
  title: string;
  badge: string;
  sutra?: string;
  nepali: string;
  english: string;
  href: string;
}

function InspectorBanner({ node, color = "amber" }: { node: InfoNode; color?: string }) {
  const palette: Record<string, string> = {
    amber: "border-amber-500 bg-amber-50/90 dark:bg-amber-950/40",
    emerald: "border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/40",
    cobalt: "border-blue-500 bg-blue-50/90 dark:bg-blue-950/40",
    rose: "border-rose-500 bg-rose-50/90 dark:bg-rose-950/40",
    purple: "border-purple-500 bg-purple-50/90 dark:bg-purple-950/40",
  };
  return (
    <div className={`mt-3 rounded-xl border-l-4 p-3.5 transition-all ${palette[color] || palette.amber}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
            {node.title}
          </span>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/80 dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
            {node.badge}
          </span>
        </div>
        <Link
          href={node.href}
          className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:underline"
        >
          सम्पूर्ण पाठमा जानुहोस् <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
      {node.sutra && (
        <div className="shloka-text text-xs font-bold text-amber-900 dark:text-amber-200 my-1">
          {node.sutra}
        </div>
      )}
      <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
        {node.nepali}
      </p>
      <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 mt-1 italic">
        English Term: {node.english}
      </p>
    </div>
  );
}

const SANKHYA_NODES: Record<string, InfoNode> = {
  purusha: {
    id: "purusha",
    title: "१. पुरुष (Purusha)",
    badge: "अनुभय (न प्रकृति न विकृति)",
    sutra: "साक्षित्वमस्य पुरुषस्य कैवल्यं माध्यस्थ्यं द्रष्टृत्वमकर्तृभावश्च ॥ (कारिका १९)",
    nepali: "शुद्ध चेतन, उदासीन, साक्षी, अकर्ता र त्रिगुणातीत आत्मा। साङ्ख्यले प्रत्येक देहअनुसार 'अनेक पुरुष' (पुरुषबहुत्व) मान्दछ।",
    english: "Pure Consciousness — Witness (Drashta), non-agent, plural across bodies.",
    href: "/courses/ep705#ep705-t-2",
  },
  prakriti: {
    id: "prakriti",
    title: "२. मूल प्रकृति (Mula Prakriti)",
    badge: "अविकृति (आदिकारणमात्र)",
    sutra: "मूलप्रकृतिरविकृतिः (कारिका ३) — सत्त्वरजस्तमसां साम्यावस्था प्रकृतिः",
    nepali: "सत्त्व, रज र तम तीन गुणको साम्यावस्था। प्रकृतिका १० गुण : अहेतुमत्, नित्य, व्यापि, अक्रिय, एक, अनाश्रित, अलिङ्ग, निरवयव, स्वतन्त्र र प्रसवधर्मी।",
    english: "Uncaused Primordial Matter — Eternal equilibrium of Sattva, Rajas, Tamas.",
    href: "/courses/ep705#ep705-t-19",
  },
  mahat: {
    id: "mahat",
    title: "३. महत् / बुद्धि (Intellect)",
    badge: "प्रकृति-विकृति #१",
    sutra: "अध्यवसायो बुद्धिः (कारिका २३)",
    nepali: "पुरुष-प्रकृति (पङ्गु-अन्धवत्) संयोगबाट उत्पन्न प्रथम तत्त्व। निश्चयात्मक निर्णय लिने शक्ति र विवेकख्यातिको मुख्य आधार।",
    english: "Cosmic Intellect — Faculty of decisive judgment and ascertainment (Adhyavasaya).",
    href: "/courses/ep705#ep705-t-10",
  },
  ahamkara: {
    id: "ahamkara",
    title: "४. अहङ्कार (Ego Principle)",
    badge: "प्रकृति-विकृति #२",
    sutra: "अभिमानोऽहङ्कारः (कारिका २४)",
    nepali: "'म' र 'मेरो' भन्ने अभिमान तत्त्व। यहाँबाट सृष्टि ३ धारामा बाँडिन्छ : सात्त्विक (वैकारिक), राजस (तैजस) र तामस (भूतादि)।",
    english: "Principle of Individuation (I-sense / Abhimana), branching into 3 gunic streams.",
    href: "/courses/ep705#ep705-t-16",
  },
  sattvika: {
    id: "sattvika",
    title: "५-१५. सात्त्विक (वैकारिक) ११ इन्द्रिय",
    badge: "केवल विकृति (११ तत्त्व)",
    sutra: "मन उभयात्मकम् + पञ्च बुद्धीन्द्रियाणि + पञ्च कर्मेन्द्रियाणि",
    nepali: "मन (सङ्कल्पक, उभयात्मक १६औँ), ५ ज्ञानेन्द्रिय (चक्षु, श्रोत्र, घ्राण, रसना, त्वक्) र ५ कर्मेन्द्रिय (वाक्, पाणि, पाद, पायु, उपस्थ)। राजसले यिनलाई सक्रिय ऊर्जा दिन्छ।",
    english: "Mind (Manas) + 5 Cognitive Senses (Jnanendriya) + 5 Motor Organs (Karmendriya).",
    href: "/courses/ep705#ep705-t-7",
  },
  tanmatra: {
    id: "tanmatra",
    title: "१६-२०. पञ्च तन्मात्रा (Subtle Essences)",
    badge: "प्रकृति-विकृति #३-७",
    sutra: "शब्द-स्पर्श-रूप-रस-गन्धाः तन्मात्राणि अविशेषाः",
    nepali: "तामस अहङ्कारबाट जन्मने ५ सूक्ष्म तत्त्व (इन्द्रियातीत / अविशेष), जसबाट पछि ५ स्थूल महाभूत उत्पन्न हुन्छन्।",
    english: "5 Subtle Atomic Essences: Sound, Touch, Form/Color, Taste, Smell.",
    href: "/courses/ep705#ep705-t-6",
  },
  mahabhuta: {
    id: "mahabhuta",
    title: "२१-२५. पञ्च महाभूत (Gross Elements)",
    badge: "केवल विकृति #१२-१६",
    sutra: "आकाश-वायु-तेज-जल-पृथिवी महाभूतानि विशेषाः",
    nepali: "तन्मात्राबाट क्रमशः आकाश, वायु, तेज (अग्नि), जल र पृथ्वी स्थूल महाभूत बन्छन् (सृष्टि विकासको अन्तिम सीढी — २४ जड तत्त्व पूरा)।",
    english: "5 Gross Elements: Space/Ether, Air, Fire, Water, Earth (material physical cosmos).",
    href: "/courses/ep705#ep705-t-55",
  },
};

const YOGA_NODES: Record<string, InfoNode> = {
  yama: {
    id: "yama",
    title: "१. यम (सामाजिक नैतिक अनुशासन)",
    badge: "बहिरङ्ग १ | सार्वभौम महाव्रत",
    sutra: "अहिंसासत्यास्तेयब्रह्मचर्यापरिग्रहा यमाः ॥ (योगसूत्र २.३०)",
    nepali: "अहिंसा (मूल आधार), सत्य, अस्तेय (चोरी नगर्नु), ब्रह्मचर्य (ऊर्जा संयम), अपरिग्रह (आवश्यकभन्दा बढी सञ्चय नगर्नु)।",
    english: "5 Social Restraints: Non-violence, Truthfulness, Non-stealing, Continence, Non-possessiveness.",
    href: "/courses/ep705#ep705-t-25",
  },
  niyama: {
    id: "niyama",
    title: "२. नियम (व्यक्तिगत अनुशासन)",
    badge: "बहिरङ्ग २",
    sutra: "शौचसन्तोषतपःस्वाध्यायेश्वरप्रणिधानानि नियमाः ॥ (२.३२)",
    nepali: "शौच (बाह्य-आन्तरिक शुद्धि), सन्तोष, तप (द्वन्द्व सहन), स्वाध्याय (सद्ग्रन्थ/ॐ जप), ईश्वरप्रणिधान (ईश्वरमा समर्पण)।",
    english: "5 Personal Observances: Purity, Contentment, Austerity, Self-study, Surrender to Ishvara.",
    href: "/courses/ep705#ep705-t-26",
  },
  asana_prana: {
    id: "asana_prana",
    title: "३-५. आसन, प्राणायाम र प्रत्याहार",
    badge: "बहिरङ्ग ३-५ (शरीर-इन्द्रिय नियमन)",
    sutra: "स्थिरसुखमासनम् (२.४६) | श्वासप्रश्वासयोर्गतिविच्छेदः प्राणायामः (२.४९)",
    nepali: "आसनले शरीर स्थिर (पद्मासन/सिद्धासन) गर्छ; प्राणायाम (पूरक-कुम्भक-रेचक) ले नाडी शुद्ध र तनाव कम गर्छ; प्रत्याहारले कछुवाझैँ इन्द्रिय भित्र तान्छ।",
    english: "Steady Posture (Asana), Breath Regulation (Pranayama), Sensory Withdrawal (Pratyahara).",
    href: "/courses/ep705#ep705-t-28",
  },
  samyama: {
    id: "samyama",
    title: "६-८. धारणा, ध्यान र समाधि ('संयम')",
    badge: "अन्तरङ्ग ३ | त्रयमेकत्र संयमः (३.४)",
    sutra: "देशबन्धश्चित्तस्य धारणा (३.१) | तत्र प्रत्ययैकतानता ध्यानम् (३.२) | तदेवार्थमात्रनिर्भासं... समाधिः (३.३)",
    nepali: "मनलाई एउटै बिन्दुमा बाँध्नु 'धारणा', तेलको धाराझैँ अखण्ड प्रवाह 'ध्यान', र ध्येय मात्र चम्किनु 'समाधि'। सबीज -> निर्बीज -> धर्ममेघ -> कैवल्य! (चेतावनी ३.३७: सिद्धि विघ्न हुन्)",
    english: "Three Internal Limbs forming Samyama: Concentration -> Meditation -> Absorption -> Kaivalya.",
    href: "/courses/ep705#ep705-t-22",
  },
  chakras: {
    id: "chakras",
    title: "सुषुम्ना नाडीका ७ चक्रहरू (Seven Chakras)",
    badge: "कुण्डलिनी ऊर्जा विज्ञान",
    sutra: "मूलाधार -> स्वाधिष्ठान -> मणिपुर -> अनाहत -> विशुद्धि -> आज्ञा -> सहस्रार",
    nepali: "१. मूलाधार (पृथ्वी/फेद), २. स्वाधिष्ठान (जल), ३. मणिपुर (अग्नि/नाभि), ४. अनाहत (वायु/हृदय), ५. विशुद्धि (आकाश/कण्ठ), ६. आज्ञा (भ्रूमध्य), ७. सहस्रार (तालु/समाधि केन्द्र)।",
    english: "7 Subtle Energy Centers along Sushumna Nadi rising from Earth base to Crown awareness.",
    href: "/courses/ep705#ep705-t-29",
  },
};

export function Ep705SmartArts() {
  const [skKey, setSkKey] = useState<string>("prakriti");
  const [ygKey, setYgKey] = useState<string>("samyama");

  return (
    <div className="space-y-6">
      {/* 1. Sankhya 25-Tattva Interactive Tree */}
      <div className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              EP 705 : साङ्ख्य २५ तत्त्व ब्रह्माण्डीय विकास वृक्ष (Interactive Evolution Tree)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              कुनै पनि बक्समा क्लिक गरी श्लोक, प्रकृति-विकृति वर्गीकरण र अङ्ग्रेजी शब्द हेर्नुहोस् :
            </p>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
            १ मूल + ७ प्र.वि. + १६ विकृति + १ पुरुष = २५ तत्त्व
          </span>
        </div>

        <div className="overflow-x-auto thin-scroll">
          <svg viewBox="0 0 700 315" className="w-full min-w-[560px] max-h-[380px]">
            <g className="cursor-pointer" onClick={() => setSkKey("purusha")}>
              <rect
                x="55"
                y="10"
                width="240"
                height="48"
                rx="10"
                fill={skKey === "purusha" ? "#d97706" : "#fef3c7"}
                stroke="#d97706"
                strokeWidth="2"
              />
              <text x="175" y="31" textAnchor="middle" fontSize="13" fontWeight="700" fill={skKey === "purusha" ? "#fff" : "#78350f"}>
                १. पुरुष (चेतन, अकर्ता, द्रष्टा)
              </text>
              <text x="175" y="48" textAnchor="middle" fontSize="10" fill={skKey === "purusha" ? "#fef3c7" : "#92400e"}>
                अनुभय | अनेक पुरुष (पुरुषबहुत्व)
              </text>
            </g>

            <g className="cursor-pointer" onClick={() => setSkKey("prakriti")}>
              <rect
                x="405"
                y="10"
                width="240"
                height="48"
                rx="10"
                fill={skKey === "prakriti" ? "#ea580c" : "#ffedd5"}
                stroke="#ea580c"
                strokeWidth="2"
              />
              <text x="525" y="31" textAnchor="middle" fontSize="13" fontWeight="700" fill={skKey === "prakriti" ? "#fff" : "#7c2d12"}>
                २. मूल प्रकृति (अव्यक्त, जड)
              </text>
              <text x="525" y="48" textAnchor="middle" fontSize="10" fill={skKey === "prakriti" ? "#ffedd5" : "#9a3412"}>
                त्रिगुण साम्यावस्था | १० गुण (अहेतुमत्..)
              </text>
            </g>

            <line x1="295" y1="34" x2="405" y2="34" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="5,3" />
            <rect x="307" y="21" width="86" height="24" rx="12" fill="#ea580c" />
            <text x="350" y="37" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
              पङ्गु-अन्धवत्
            </text>

            <line x1="350" y1="45" x2="350" y2="68" stroke="#9a3412" strokeWidth="2" />

            <g className="cursor-pointer" onClick={() => setSkKey("mahat")}>
              <rect
                x="210"
                y="68"
                width="280"
                height="36"
                rx="8"
                fill={skKey === "mahat" ? "#d97706" : "#fed7aa"}
                stroke="#c2410c"
                strokeWidth="1.8"
              />
              <text x="350" y="90" textAnchor="middle" fontSize="13" fontWeight="700" fill={skKey === "mahat" ? "#fff" : "#7c2d12"}>
                ३. महत् / बुद्धि (निश्चयात्मिका) [प्र.वि. १]
              </text>
            </g>

            <line x1="350" y1="104" x2="350" y2="120" stroke="#9a3412" strokeWidth="2" />

            <g className="cursor-pointer" onClick={() => setSkKey("ahamkara")}>
              <rect
                x="195"
                y="120"
                width="310"
                height="36"
                rx="8"
                fill={skKey === "ahamkara" ? "#c2410c" : "#fdba74"}
                stroke="#9a3412"
                strokeWidth="1.8"
              />
              <text x="350" y="142" textAnchor="middle" fontSize="13" fontWeight="700" fill={skKey === "ahamkara" ? "#fff" : "#431407"}>
                ४. अहङ्कार (अभिमान : म र मेरो भाव) [प्र.वि. २]
              </text>
            </g>

            <line x1="250" y1="156" x2="125" y2="180" stroke="#059669" strokeWidth="2" />
            <line x1="350" y1="156" x2="350" y2="180" stroke="#dc2626" strokeWidth="2" />
            <line x1="450" y1="156" x2="575" y2="180" stroke="#4f46e5" strokeWidth="2" />

            <g className="cursor-pointer" onClick={() => setSkKey("sattvika")}>
              <rect
                x="16"
                y="180"
                width="226"
                height="120"
                rx="10"
                fill={skKey === "sattvika" ? "#059669" : "#ecfdf5"}
                stroke="#059669"
                strokeWidth="2"
              />
              <text x="129" y="201" textAnchor="middle" fontSize="12" fontWeight="700" fill={skKey === "sattvika" ? "#fff" : "#065f46"}>
                सात्त्विक अहङ्कार : ११ विकृति
              </text>
              <text x="28" y="221" fontSize="10.5" fill={skKey === "sattvika" ? "#d1fae5" : "#064e3b"}>
                • ५. मन (उभयात्मक १६औँ)
              </text>
              <text x="28" y="239" fontSize="10.5" fill={skKey === "sattvika" ? "#d1fae5" : "#064e3b"}>
                • ६-१०. ५ ज्ञानेन्द्रिय (चक्षु-त्वक्)
              </text>
              <text x="28" y="257" fontSize="10.5" fill={skKey === "sattvika" ? "#d1fae5" : "#064e3b"}>
                • ११-१५. ५ कर्मेन्द्रिय (वाक्-उपस्थ)
              </text>
              <text x="129" y="282" textAnchor="middle" fontSize="10" fontWeight="700" fill={skKey === "sattvika" ? "#fff" : "#047857"}>
                [क्लिक गरी विस्तृत हेर्नुहोस्]
              </text>
            </g>

            <rect x="262" y="192" width="176" height="96" rx="10" fill="#fef2f2" stroke="#ef4444" strokeWidth="1.6" />
            <text x="350" y="216" textAnchor="middle" fontSize="12" fontWeight="700" fill="#991b1b">
              राजस (तैजस) अहङ्कार
            </text>
            <text x="350" y="236" textAnchor="middle" fontSize="10" fill="#7f1d1d">
              नयाँ तत्त्व नबनाए पनि
            </text>
            <text x="350" y="252" textAnchor="middle" fontSize="10" fill="#7f1d1d">
              सात्त्विक र तामस दुवैलाई
            </text>
            <text x="350" y="268" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b91c1c">
              गति र सक्रिय ऊर्जा दिन्छ!
            </text>

            <g className="cursor-pointer" onClick={() => setSkKey("tanmatra")}>
              <rect
                x="458"
                y="180"
                width="226"
                height="56"
                rx="9"
                fill={skKey === "tanmatra" ? "#4f46e5" : "#eef2ff"}
                stroke="#4f46e5"
                strokeWidth="2"
              />
              <text x="571" y="201" textAnchor="middle" fontSize="12" fontWeight="700" fill={skKey === "tanmatra" ? "#fff" : "#3730a3"}>
                तामस → ५ तन्मात्रा [प्र.वि.]
              </text>
              <text x="571" y="220" textAnchor="middle" fontSize="10" fill={skKey === "tanmatra" ? "#e0e7ff" : "#312e81"}>
                शब्द • स्पर्श • रूप • रस • गन्ध
              </text>
            </g>

            <g className="cursor-pointer" onClick={() => setSkKey("mahabhuta")}>
              <rect
                x="458"
                y="246"
                width="226"
                height="54"
                rx="9"
                fill={skKey === "mahabhuta" ? "#1d4ed8" : "#dbeafe"}
                stroke="#2563eb"
                strokeWidth="2"
              />
              <text x="571" y="267" textAnchor="middle" fontSize="12" fontWeight="700" fill={skKey === "mahabhuta" ? "#fff" : "#1e3a8a"}>
                २१-२५. ५ महाभूत [विकृति]
              </text>
              <text x="571" y="286" textAnchor="middle" fontSize="10" fill={skKey === "mahabhuta" ? "#dbeafe" : "#1e40af"}>
                आकाश • वायु • तेज • जल • पृथ्वी
              </text>
            </g>
          </svg>
        </div>
        <InspectorBanner node={SANKHYA_NODES[skKey]} color="amber" />
      </div>

      {/* 2. Yoga Ashtanga Staircase + 7 Chakras */}
      <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              EP 705 : अष्टाङ्ग योग आरोहण भर्याङ र सप्तचक्र विज्ञान (Interactive Ashtanga & Chakras)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              बहिरङ्ग, संयम (अन्तरङ्ग) वा ७ चक्र स्तम्भमा क्लिक गरी सूत्र र लाभ हेर्नुहोस् :
            </p>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
            योगसूत्र २.२९ : ५ बहिरङ्ग + ३ अन्तरङ्ग (संयम)
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 overflow-x-auto thin-scroll">
            <svg viewBox="0 0 460 230" className="w-full min-w-[390px]">
              <g className="cursor-pointer" onClick={() => setYgKey("yama")}>
                <rect x="6" y="192" width="210" height="28" rx="6" fill={ygKey === "yama" ? "#064e3b" : "#047857"} />
                <text x="111" y="210" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
                  १. यम : अहिंसा, सत्य, अस्तेय, ब्रह्मचर्य, अपरिग्रह
                </text>
              </g>
              <g className="cursor-pointer" onClick={() => setYgKey("niyama")}>
                <rect x="44" y="158" width="220" height="28" rx="6" fill={ygKey === "niyama" ? "#065f46" : "#059669"} />
                <text x="154" y="176" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
                  २. नियम : शौच, सन्तोष, तप, स्वाध्याय, ईश्वरप्रणिधान
                </text>
              </g>
              <g className="cursor-pointer" onClick={() => setYgKey("asana_prana")}>
                <rect x="90" y="124" width="215" height="28" rx="6" fill={ygKey === "asana_prana" ? "#047857" : "#10b981"} />
                <text x="197" y="142" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#fff">
                  ३-५. आसन -&gt; प्राणायाम -&gt; प्रत्याहार (कछुवा)
                </text>
              </g>
              <g className="cursor-pointer" onClick={() => setYgKey("samyama")}>
                <rect x="148" y="88" width="210" height="28" rx="6" fill={ygKey === "samyama" ? "#3730a3" : "#4f46e5"} />
                <text x="253" y="106" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#fff">
                  ६-७. धारणा (देशबन्ध) -&gt; ध्यान (तेलधारवत्)
                </text>
              </g>
              <g className="cursor-pointer" onClick={() => setYgKey("samyama")}>
                <rect x="215" y="42" width="235" height="38" rx="8" fill={ygKey === "samyama" ? "#b45309" : "#d97706"} stroke="#fbbf24" strokeWidth="2" />
                <text x="332" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">
                  ८. समाधि (सबीज -&gt; निर्बीज -&gt; धर्ममेघ)
                </text>
                <text x="332" y="73" textAnchor="middle" fontSize="9.5" fill="#fef3c7">
                  संयम (३.४) -&gt; ऋतम्भरा प्रज्ञा -&gt; कैवल्य!
                </text>
              </g>
              <rect x="6" y="14" width="160" height="62" rx="8" fill="#fef3c7" stroke="#f59e0b" />
              <text x="86" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">
                अभ्यास + वैराग्य (१.१२)
              </text>
              <text x="86" y="50" textAnchor="middle" fontSize="9.5" fill="#78350f">
                ५ वृत्ति निरोध -&gt; पञ्चक्लेश नाश
              </text>
              <text x="86" y="65" textAnchor="middle" fontSize="9.5" fill="#b45309">
                मैत्री-करुणा-मुदिता-उपेक्षा (१.३३)
              </text>
            </svg>
          </div>

          <div
            className="lg:col-span-5 cursor-pointer rounded-xl border border-purple-200 dark:border-purple-900/50 bg-purple-50/40 dark:bg-purple-950/20 p-3"
            onClick={() => setYgKey("chakras")}
          >
            <div className="text-xs font-bold text-purple-800 dark:text-purple-300 mb-2">
              सप्तचक्र (क्लिक गरी विस्तृत हेर्नुहोस्)
            </div>
            <div className="space-y-1.5 text-xs font-bold text-white">
              {[
                ["७. सहस्रार (तालु) : परम चेतना", "bg-purple-600"],
                ["६. आज्ञा (भ्रूमध्य) : विवेक केन्द्र", "bg-indigo-600"],
                ["५. विशुद्धि (कण्ठ) : आकाश तत्त्व", "bg-sky-600"],
                ["४. अनाहत (हृदय) : वायु/करुणा", "bg-emerald-600"],
                ["३. मणिपुर (नाभि) : अग्नि/इच्छा", "bg-amber-500 text-slate-950"],
                ["२. स्वाधिष्ठान (जल) : सिर्जनशीलता", "bg-orange-600"],
                ["१. मूलाधार (पृथ्वी) : कुण्डलिनी स्थान", "bg-red-600"],
              ].map(([lbl, cls]) => (
                <div key={lbl} className={`px-3 py-1 rounded-lg ${cls}`}>
                  {lbl}
                </div>
              ))}
            </div>
          </div>
        </div>
        <InspectorBanner node={YOGA_NODES[ygKey]} color="emerald" />
      </div>
    </div>
  );
}

const NV_NODES: Record<string, InfoNode> = {
  dravya: {
    id: "dravya",
    title: "१. द्रव्य (९) : गुण र कर्मको समवायि कारण",
    badge: "भाव पदार्थ #१",
    sutra: "क्रियागुणवत् समवायिकारणमिति द्रव्यलक्षणम् ॥ (वैशेषिकसूत्र १.१.१५)",
    nepali: "४ परमाणु द्रव्य (पृथ्वी, जल, तेज, वायु — परमाणुमा नित्य, कार्यमा अनित्य) + ५ विभु/अणु नित्य (आकाश, काल, दिक्, आत्मा [अनेक जीवात्मा + १ परमात्मा], मन [अणु])।",
    english: "9 Substances: Earth, Water, Fire, Air, Ether, Time, Space, Self (Atman), Mind (Manas).",
    href: "/courses/ep706#ep706-t-3",
  },
  guna_karma: {
    id: "guna_karma",
    title: "२. गुण (२४) र ३. कर्म (५)",
    badge: "भाव पदार्थ #२-३",
    nepali: "कणादका १७ + प्रशस्तपादका ७ = २४ गुण (रूप-रस-गन्ध-स्पर्श-शब्द आदि निष्क्रिय विशेषता)। कर्म ५ प्रकारका गति : उत्क्षेपण (माथि), अपक्षेपण (तल), आकुञ्चन (खुम्च्याउनु), प्रसारण (फैलाउनु), गमन।",
    english: "24 Static Qualities (Guna) & 5 Dynamic Motions (Karma): Upward, Downward, Contraction, Expansion, Locomotion.",
    href: "/courses/ep706#ep706-t-7",
  },
  samanya_vishesha_samavaya: {
    id: "samanya_vishesha_samavaya",
    title: "४. सामान्य, ५. विशेष र ६. समवाय",
    badge: "भाव पदार्थ #४-६",
    sutra: "विशेष = 'अन्त्यो नित्यद्रव्यवृत्तिः' (जसबाट दर्शनको नाम 'वैशेषिक' रह्यो!)",
    nepali: "सामान्य ('नित्यमेकमनेकानुगतम्' — पर सत्ता र अपर घटत्व); विशेष (परमाणु-आत्मा छुट्याउने अन्तिम भेदक); समवाय (नित्य नछुट्टिने सम्बन्ध : धागो-पट vs संयोग : टेबल-किताब)।",
    english: "Universal (Samanya), Ultimate Particularity (Vishesha), Eternal Inherence (Samavaya vs. Separable Samyoga).",
    href: "/courses/ep706#ep706-t-9",
  },
  abhava: {
    id: "abhava",
    title: "७. अभाव (४ प्रकार : प्राग-प्रध्वंस-अत्यन्त-अन्योन्य)",
    badge: "अभाव पदार्थ",
    nepali: "संसर्गाभाव ३ = प्रागभाव (बन्नुअघिको अभाव: अनादि तर सान्त), प्रध्वंसाभाव (फुटेपछिको: सादि तर अनन्त), अत्यन्ताभाव (हावामा रङ्ग नहुनु: त्रैकालिक); र ४) अन्योन्याभाव (घडो पट होइन)।",
    english: "4 Non-Existences: Antecedent, Cessation, Absolute, Mutual Exclusion.",
    href: "/courses/ep706#ep706-t-10",
  },
  panchavayava: {
    id: "panchavayava",
    title: "पञ्चावयव न्याय-अनुमान र ५ हेत्वाभास",
    badge: "न्याय तर्कशास्त्र (न्यायसूत्र १.१.३२)",
    sutra: "प्रतिज्ञाहेतूदाहरणोपनयनिगमनान्यवयवाः ॥",
    nepali: "१. प्रतिज्ञा (पर्वतमा आगो छ), २. हेतु (किनकि धुवाँ छ), ३. उदाहरण (जहाँ धुवाँ त्यहाँ आगो — चुल्हो), ४. उपनय (त्यस्तै धुवाँ यहाँ छ), ५. निगमन (अतः आगो छ)। ५ हेत्वाभास : सव्यभिचार, विरुद्ध, सत्प्रतिपक्ष, असिद्ध, बाधित।",
    english: "5-Member Syllogism (Pratijna -> Hetu -> Udaharana -> Upanaya -> Nigamana) + 5 Hetvabhasas.",
    href: "/courses/ep706#ep706-t-18",
  },
};

export function Ep706SmartArts() {
  const [nvKey, setNvKey] = useState<string>("dravya");
  const [pakaMode, setPakaMode] = useState<"pilu" | "pinda">("pilu");

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              EP 706 : वैशेषिक सप्त-पदार्थ वृक्ष, परमाणु र न्याय पञ्चावयव (Interactive Ontology & Logic)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              पदार्थ वा न्याय अनुमान चरणमा क्लिक गरी सूत्र र भेद हेर्नुहोस्; साथै पीलुपाक vs पिण्डपाक तुलना गर्नुहोस् :
            </p>
          </div>
          <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setPakaMode("pilu")}
              className={`px-3 py-1 rounded-lg transition-colors ${
                pakaMode === "pilu" ? "bg-emerald-600 text-white" : "text-slate-600 dark:text-slate-300"
              }`}
            >
              पीलुपाकवाद (वैशेषिक)
            </button>
            <button
              type="button"
              onClick={() => setPakaMode("pinda")}
              className={`px-3 py-1 rounded-lg transition-colors ${
                pakaMode === "pinda" ? "bg-blue-600 text-white" : "text-slate-600 dark:text-slate-300"
              }`}
            >
              पिण्डपाकवाद (न्याय)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 overflow-x-auto thin-scroll">
            <svg viewBox="0 0 520 225" className="w-full min-w-[440px]">
              <rect x="160" y="6" width="200" height="30" rx="8" fill="#065f46" />
              <text x="260" y="25" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">
                वैशेषिक ७ पदार्थ (६ भाव + १ अभाव)
              </text>
              <g className="cursor-pointer" onClick={() => setNvKey("dravya")}>
                <rect x="10" y="52" width="160" height="72" rx="8" fill={nvKey === "dravya" ? "#059669" : "#ecfdf5"} stroke="#059669" strokeWidth="2" />
                <text x="90" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={nvKey === "dravya" ? "#fff" : "#065f46"}>
                  १. द्रव्य (९)
                </text>
                <text x="90" y="90" textAnchor="middle" fontSize="9.8" fill={nvKey === "dravya" ? "#d1fae5" : "#064e3b"}>
                  ४ अणु (पृ-ज-ते-वा)
                </text>
                <text x="90" y="106" textAnchor="middle" fontSize="9.8" fill={nvKey === "dravya" ? "#d1fae5" : "#064e3b"}>
                  + आ-का-दि-आ-म (५)
                </text>
              </g>
              <g className="cursor-pointer" onClick={() => setNvKey("guna_karma")}>
                <rect x="180" y="52" width="160" height="72" rx="8" fill={nvKey === "guna_karma" ? "#0d9488" : "#f0fdfa"} stroke="#0d9488" strokeWidth="2" />
                <text x="260" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={nvKey === "guna_karma" ? "#fff" : "#0f766e"}>
                  २. गुण (२४) र ३. कर्म (५)
                </text>
                <text x="260" y="90" textAnchor="middle" fontSize="9.8" fill={nvKey === "guna_karma" ? "#ccfbf1" : "#134e4a"}>
                  कणाद १७ + प्रशस्तपाद ७
                </text>
                <text x="260" y="106" textAnchor="middle" fontSize="9.8" fill={nvKey === "guna_karma" ? "#ccfbf1" : "#134e4a"}>
                  उत्क्षेपण...गमन (५ गति)
                </text>
              </g>
              <g className="cursor-pointer" onClick={() => setNvKey("samanya_vishesha_samavaya")}>
                <rect x="350" y="52" width="160" height="72" rx="8" fill={nvKey === "samanya_vishesha_samavaya" ? "#0284c7" : "#eff6ff"} stroke="#0284c7" strokeWidth="2" />
                <text x="430" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill={nvKey === "samanya_vishesha_samavaya" ? "#fff" : "#0369a1"}>
                  ४. सामान्य • ५. विशेष • ६. समवाय
                </text>
                <text x="430" y="90" textAnchor="middle" fontSize="9.8" fill={nvKey === "samanya_vishesha_samavaya" ? "#e0f2fe" : "#1e3a8a"}>
                  अन्त्यो नित्यद्रव्यवृत्तिः (विशेष)
                </text>
                <text x="430" y="106" textAnchor="middle" fontSize="9.8" fill={nvKey === "samanya_vishesha_samavaya" ? "#e0f2fe" : "#1e3a8a"}>
                  अयुतसिद्ध सम्बन्ध (समवाय)
                </text>
              </g>
              <g className="cursor-pointer" onClick={() => setNvKey("abhava")}>
                <rect x="10" y="136" width="245" height="76" rx="8" fill={nvKey === "abhava" ? "#dc2626" : "#fef2f2"} stroke="#dc2626" strokeWidth="2" />
                <text x="132" y="156" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={nvKey === "abhava" ? "#fff" : "#991b1b"}>
                  ७. अभाव (४ प्रकार)
                </text>
                <text x="132" y="174" textAnchor="middle" fontSize="9.8" fill={nvKey === "abhava" ? "#fee2e2" : "#7f1d1d"}>
                  प्रागभाव • प्रध्वंसाभाव • अत्यन्ताभाव • अन्योन्याभाव
                </text>
                <text x="132" y="194" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={nvKey === "abhava" ? "#fff" : "#b91c1c"}>
                  न्याय १६ पदार्थ यिनै ७ मा अन्तर्भाव!
                </text>
              </g>
              <g className="cursor-pointer" onClick={() => setNvKey("panchavayava")}>
                <rect x="265" y="136" width="245" height="76" rx="8" fill={nvKey === "panchavayava" ? "#4338ca" : "#eef2ff"} stroke="#4f46e5" strokeWidth="2" />
                <text x="387" y="156" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={nvKey === "panchavayava" ? "#fff" : "#312e81"}>
                  न्याय पञ्चावयव र ४ प्रमाण
                </text>
                <text x="387" y="174" textAnchor="middle" fontSize="9.8" fill={nvKey === "panchavayava" ? "#e0e7ff" : "#3730a3"}>
                  प्रतिज्ञा -&gt; हेतु -&gt; उदाहरण -&gt; उपनय -&gt; निगमन
                </text>
                <text x="387" y="194" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={nvKey === "panchavayava" ? "#fff" : "#4338ca"}>
                  ५ हेत्वाभास + ३ कारण + १६ पदार्थ (१२ प्रमेय)
                </text>
              </g>
            </svg>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3.5 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                परमाणु र पाकज प्रक्रिया (Q13, Q14, Q26)
              </div>
              <div className="grid grid-cols-4 gap-1 text-center text-[10px] font-bold mb-3">
                <div className="p-1.5 rounded bg-amber-100 text-amber-900">१. परमाणु<br/>(नित्य)</div>
                <div className="p-1.5 rounded bg-amber-200 text-amber-900">२. द्वयणुक<br/>(२ अणु)</div>
                <div className="p-1.5 rounded bg-orange-200 text-orange-950">३. त्र्यसरेणु<br/>(धूलो-कण)</div>
                <div className="p-1.5 rounded bg-orange-600 text-white">४. स्थूल<br/>(घडा आदि)</div>
              </div>
              {pakaMode === "pilu" ? (
                <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3 text-xs text-slate-800 dark:text-slate-200 space-y-1">
                  <div className="font-bold text-emerald-800 dark:text-emerald-300">
                    वैशेषिक मत : पीलुपाकवाद (अणु-स्तरीय रासायनिक पाक)
                  </div>
                  <p>
                    काँचो कालो घडा आगोमा राख्दा तातोपनले पहिले अणु (पीलु) सम्म फुट्छन्, ती प्रत्येक अणुमा कालो रूप नष्ट भई रातो रूप आउँछ, अनि ईश्वर/अदृष्टले पुनः रातो घडा जोडिन्छ! (यसमा समय बढी ९ वा धेरै क्षण लाग्छ)।
                  </p>
                </div>
              ) : (
                <div className="rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 p-3 text-xs text-slate-800 dark:text-slate-200 space-y-1">
                  <div className="font-bold text-blue-800 dark:text-blue-300">
                    न्याय मत : पिण्डपाकवाद (सिङ्गो घडा नफुटी पाक्ने)
                  </div>
                  <p>
                    आगोको राप घडाको सूक्ष्म छिद्रबाट भित्र पसेर सिङ्गो पिण्ड (अवयवी घडा) नफुटीकनै भित्रका परमाणुहरू एकैसाथ पाकेर रातो बनाउँछ। (घडा फुटेमा उही आकार रहने थिएन भन्ने नैयायिक तर्क!)।
                  </p>
                </div>
              )}
            </div>
            <div className="mt-2 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
              समानतन्त्र जोडी : न्याय (तर्क/४ प्रमाण) + वैशेषिक (तत्त्व/७ पदार्थ)।
            </div>
          </div>
        </div>
        <InspectorBanner node={NV_NODES[nvKey]} color="emerald" />
      </div>
    </div>
  );
}

const VEDANTA_SCHOOLS: InfoNode[] = [
  {
    id: "advaita",
    title: "१. केवलाद्वैत वेदान्त (आदि शङ्कराचार्य)",
    badge: "अद्वैत • ब्रह्मसूत्रभाष्य",
    sutra: "ब्रह्म सत्यं जगन्मिथ्या जीवो ब्रह्मैव नापरः ॥",
    nepali: "एकमात्र निर्गुण निर्विशेष ब्रह्म पारमार्थिक सत्य; जगत् माया-अध्यासको विवर्त (व्यावहारिक सत्ता); जीव अविद्या-उपहित ब्रह्म। ज्ञान र 'तत्त्वमसि' बाट मोक्ष।",
    english: "Radical Non-dualism — Nirguna Brahman alone is ultimately real; world is Vivarta.",
    href: "/courses/ep707#ep707-t-18",
  },
  {
    id: "shuddhadvaita",
    title: "२. शुद्धाद्वैत वेदान्त (श्रीमद्बल्लभाचार्य)",
    badge: "अविकृत परिणाम • पुष्टिमार्ग",
    nepali: "मायारहित शुद्ध ब्रह्म (श्रीकृष्ण) नै अद्वैत तत्त्व; जगत् भ्रम होइन, सुनबाट बाला बनेझैँ ब्रह्मको 'अविकृत परिणाम' हो। भक्तिको मार्ग : ईश्वर अनुग्रह (पुष्टिमार्ग)।",
    english: "Pure Non-dualism rejecting Maya — Avikrita Parinamavada & Pushtimarga grace.",
    href: "/courses/ep707#ep707-t-16",
  },
  {
    id: "vishishtadvaita",
    title: "३. विशिष्टाद्वैत (रामानुजाचार्य)",
    badge: "तत्त्वत्रय • श्रीभाष्य",
    nepali: "सगुण-सविशेष ब्रह्म (श्रीमन्नारायण) सँग चित् (जीव) र अचित् (जड) शरीर-शरीरी भाव र अपृथक्सिद्धि सम्बन्धले जोडिएका छन्। सत्ख्याति; प्रपत्ति र भक्ति मुक्ति।",
    english: "Qualified Non-dualism — Chit, Achit, Ishvara united as body-soul (Aprithak-siddhi).",
    href: "/courses/ep707#ep707-t-12",
  },
  {
    id: "dvaitadvaita",
    title: "४. द्वैताद्वैत (निम्बार्काचार्य)",
    badge: "स्वाभाविक भेदाभेद • वेदान्तपारिजातसौरभ",
    nepali: "सूर्य र किरण वा समुद्र र छालझैँ जीव-जगत् ब्रह्मबाट स्वाभाविक रूपले भिन्न पनि र अभिन्न पनि छन्। राधा-कृष्ण युगल भक्ति मोक्ष साधन।",
    english: "Dualism-cum-Nondualism — Natural identity-in-difference (Bhedabheda).",
    href: "/courses/ep707#ep707-t-14",
  },
  {
    id: "dvaita",
    title: "५. द्वैत वेदान्त (श्रीमध्वाचार्य)",
    badge: "पञ्चभेद • पूर्णप्रज्ञभाष्य",
    nepali: "२ सत्ता : स्वतन्त्र (विष्णु) र परतन्त्र (जीव-जड)। ५ शाश्वत भेद (ई-जी, ई-ज, जी-जी, जी-ज, ज-ज)। मोक्षमा पनि जीवहरूमा आनन्द-तारतम्य रहन्छ।",
    english: "Unqualified Dualism — Independent Vishnu, Dependent cosmos, 5 Eternal Distinctions.",
    href: "/courses/ep707#ep707-t-15",
  },
];

const MAHABHUTAS = ["पृथ्वी (Earth)", "जल (Water)", "तेज/अग्नि (Fire)", "वायु (Air)", "आकाश (Space)"];

export function Ep707SmartArts() {
  const [vedIdx, setVedIdx] = useState(0);
  const [bhutaIdx, setBhutaIdx] = useState(0);
  const [mimTab, setMimTab] = useState<"bhatta" | "prabhakara">("bhatta");

  const selectedBhuta = MAHABHUTAS[bhutaIdx];
  const others = MAHABHUTAS.filter((_, idx) => idx !== bhutaIdx);

  return (
    <div className="space-y-6">
      {/* 1. Bhatta vs Prabhakara + Panchikarana */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              EP 707 : पूर्वमीमांसा (भाट्ट vs प्राभाकर तुलना स्विच)
            </h3>
            <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setMimTab("bhatta")}
                className={`px-3 py-1 rounded-lg ${mimTab === "bhatta" ? "bg-rose-600 text-white" : "text-slate-600 dark:text-slate-300"}`}
              >
                कुमारिल (भाट्ट)
              </button>
              <button
                type="button"
                onClick={() => setMimTab("prabhakara")}
                className={`px-3 py-1 rounded-lg ${mimTab === "prabhakara" ? "bg-purple-600 text-white" : "text-slate-600 dark:text-slate-300"}`}
              >
                प्रभाकर (गुरु मत)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs mb-3">
            <div className="rounded-xl p-3 bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/50">
              <div className="font-bold text-rose-800 dark:text-rose-300">ऐतिहासिक धारा</div>
              <div className="mt-1 text-slate-700 dark:text-slate-300">
                जैमिनि (मीमांसासूत्र) -&gt; शबरस्वामी -&gt; कुमारिल &amp; प्रभाकर -&gt; मुरारि मिश्र (&lsquo;मुरारेस्तृतीयः पन्थाः&rsquo;)
              </div>
            </div>
            <div className="rounded-xl p-3 bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50">
              <div className="font-bold text-amber-800 dark:text-amber-300">अपूर्व (४ तह)</div>
              <div className="mt-1 text-slate-700 dark:text-slate-300">
                उत्पत्त्यपूर्व -&gt; अङ्गापूर्व -&gt; प्रधानापूर्व -&gt; फलापूर्व (कर्म-फल जोड्ने पुल)
              </div>
            </div>
          </div>

          {mimTab === "bhatta" ? (
            <div className="rounded-xl border-l-4 border-rose-600 bg-rose-50/80 dark:bg-rose-950/40 p-3.5 text-xs sm:text-sm space-y-1.5 text-slate-800 dark:text-slate-200">
              <div className="font-bold text-rose-900 dark:text-rose-200">कुमारिल भट्ट (भाट्ट मत) मुख्य विशेषताहरू :</div>
              <p>• <b>६ प्रमाण :</b> प्रत्यक्ष, अनुमान, उपमान, शब्द, अर्थापत्ति (मोटो देवदत्त) र <b>अनुपलब्धि</b>।</p>
              <p>• <b>५ पदार्थ :</b> द्रव्य, गुण, कर्म, सामान्य र <b>अभाव (४ भेद)</b>; समवाय नमानी &lsquo;तादात्म्य&rsquo;।</p>
              <p>• <b>११ द्रव्य र २४ गुण :</b> न्यायका ९ द्रव्य + <b>तम (अँध्यारो) + शब्द (नित्य वर्ण)</b>; विशिष्ट गुण = <b>ज्ञाताता (प्राकट्य)</b>।</p>
              <p>• <b>वाक्यबोध :</b> <b>अभिहितान्वयवाद</b> (शब्दार्थ पहिले अलग, पछि वाक्यमा जोडिन्छ) र विपरीतख्याति।</p>
            </div>
          ) : (
            <div className="rounded-xl border-l-4 border-purple-600 bg-purple-50/80 dark:bg-purple-950/40 p-3.5 text-xs sm:text-sm space-y-1.5 text-slate-800 dark:text-slate-200">
              <div className="font-bold text-purple-900 dark:text-purple-200">प्रभाकर मिश्र (गुरु मत) मुख्य विशेषताहरू :</div>
              <p>• <b>५ प्रमाण :</b> प्रत्यक्ष, अनुमान, उपमान, शब्द, अर्थापत्ति (<b>अनुपलब्धि अस्वीकृत!</b>)।</p>
              <p>• <b>८ भाव पदार्थ :</b> द्रव्य, गुण, कर्म, सामान्य, समवाय + <b>शक्ति</b> (आगो-मणि उदाहरण), <b>सादृश्य, सङ्ख्या</b>।</p>
              <p>• <b>अभाव विवाद :</b> अभाव छुट्टै होइन, खाली भुइँको प्रत्यक्ष (<b>अधिकरणमात्रम्</b>) नै अभाव बोध हो!</p>
              <p>• <b>वाक्यबोध :</b> <b>अन्विताभिधानवाद</b> (क्रियासँग जोडिएरै शब्दले अर्थ दिन्छ) र अख्यातिवाद।</p>
            </div>
          )}
        </div>

        {/* Interactive Panchikarana Math Calculator + 3 Realities */}
        <div className="lg:col-span-6 rounded-2xl border border-teal-200 dark:border-teal-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
            अद्वैत पञ्चीकरण गणित सिम्युलेटर (१/२ + ४ × १/८) र त्रिसत्ता
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            कुनै स्थूल महाभूत छानी अद्वैत वेदान्तको पञ्चीकरण अनुपात (प्र. २४) प्रत्यक्ष हेर्नुहोस् :
          </p>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {MAHABHUTAS.map((m, idx) => (
              <button
                key={m}
                type="button"
                onClick={() => setBhutaIdx(idx)}
                className={`px-2.5 py-1 rounded-full text-xs font-bold transition-colors ${
                  bhutaIdx === idx
                    ? "bg-teal-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800 p-3 text-xs space-y-2">
            <div className="font-bold text-teal-900 dark:text-teal-200">
              स्थूल {selectedBhuta} को निर्माण सूत्र = १/२ (५०%) + ४ × १/८ (५०%) = १००%
            </div>
            <div className="h-6 rounded-full overflow-hidden flex text-[10px] font-bold text-white">
              <div className="bg-teal-600 w-1/2 flex items-center justify-center">
                १/२ स्वयं ({selectedBhuta.split(" ")[0]})
              </div>
              <div className="bg-sky-500 w-[12.5%] flex items-center justify-center border-l border-white/40">१/८</div>
              <div className="bg-indigo-500 w-[12.5%] flex items-center justify-center border-l border-white/40">१/८</div>
              <div className="bg-amber-500 w-[12.5%] flex items-center justify-center border-l border-white/40">१/८</div>
              <div className="bg-rose-500 w-[12.5%] flex items-center justify-center border-l border-white/40">१/८</div>
            </div>
            <div className="text-[11px] text-slate-700 dark:text-slate-300">
              बाँकी चार सूक्ष्म अंश : <b>१/८ {others[0]}</b> + <b>१/८ {others[1]}</b> + <b>१/८ {others[2]}</b> + <b>१/८ {others[3]}</b>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px]">
            <div className="rounded-lg p-2 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800">
              <div className="font-bold text-rose-800 dark:text-rose-300">१. प्रातिभासिक</div>
              <div className="text-slate-600 dark:text-slate-400">सपना, डोरीमा सर्प (तत्काल बाधित)</div>
            </div>
            <div className="rounded-lg p-2 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
              <div className="font-bold text-blue-800 dark:text-blue-300">२. व्यावहारिक</div>
              <div className="text-slate-600 dark:text-slate-400">जगत्, जीव, ईश्वर (ब्रह्मज्ञानपूर्व सत्य)</div>
            </div>
            <div className="rounded-lg p-2 bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-700">
              <div className="font-bold text-amber-800 dark:text-amber-300">३. पारमार्थिक</div>
              <div className="text-slate-600 dark:text-slate-400">अद्वैत ब्रह्म (त्रिकालाबाधित सत्य)</div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Interactive 5 Vedanta Schools Spectrum */}
      <div className="rounded-2xl border border-purple-200 dark:border-purple-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              EP 707 : प्रस्थानत्रयी र पञ्च-वेदान्त सम्प्रदाय स्पेक्ट्रम (अद्वैतदेखि द्वैतसम्म)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              प्रस्थानत्रयी (उपनिषद् + गीता + ब्रह्मसूत्र) का ५ प्रमुख आचार्यमा क्लिक गरी भेद हेर्नुहोस् :
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {VEDANTA_SCHOOLS.map((sc, i) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setVedIdx(i)}
              className={`p-3 rounded-xl border text-left transition-all ${
                vedIdx === i
                  ? "bg-purple-600 text-white border-purple-600 shadow-md"
                  : "bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-purple-50 dark:hover:bg-purple-950/30"
              }`}
            >
              <div className="text-xs font-extrabold">{sc.title.split("(")[0]}</div>
              <div className={`text-[10px] mt-0.5 ${vedIdx === i ? "text-purple-100" : "text-slate-500"}`}>
                {sc.badge}
              </div>
            </button>
          ))}
        </div>
        <InspectorBanner node={VEDANTA_SCHOOLS[vedIdx]} color="purple" />
      </div>
    </div>
  );
}
