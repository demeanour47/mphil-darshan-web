"use client";

import React, { useState } from "react";
import { Flame, ShieldCheck, Sparkles, Wind } from "lucide-react";
import { useSiteLanguage } from "@/lib/storage";

const CARVAKA_PILLARS = [
  {
    id: "bhuta",
    titleNe: "१. चतुर्भूतवाद (आकाश अस्वीकृत)",
    titleEn: "1. Four Elements Only (Space Rejected)",
    bodyNe: "पृथिवी, जल, तेज र वायु यी ४ दृश्य महाभूत मात्र सत्य द्रव्य हुन्; आकाश प्रत्यक्ष नदेखिने र अनुमान अमान्य भएकाले अस्वीकार गरिन्छ।",
    bodyEn: "Only four perceptible elements (Earth, Water, Fire, Air) are real substances; Space (Akasha) is rejected because it cannot be directly perceived and inference is rejected.",
  },
  {
    id: "pramana",
    titleNe: "२. प्रत्यक्षवाद (अनुमान खण्डन)",
    titleEn: "2. Perception Alone (Refutation of Inference)",
    bodyNe: "प्रत्यक्ष नै एकमात्र प्रमाण। अनुमानका लागि आवश्यक ‘व्याप्ति’ (अतीत–भविष्यत्–सर्वत्र सहचार) आँखाले कहिल्यै देख्न नसकिने हुँदा असम्भव छ!",
    bodyEn: "Direct perception (Pratyaksha) is the only valid proof. Universal invariable relation (Vyapti across past, future, and all places) can never be observed, so inference is unreliable.",
  },
  {
    id: "dehatma",
    titleNe: "३. देहात्मवाद र भूतचैतन्यवाद",
    titleEn: "3. Body-as-Self & Emergent Consciousness",
    bodyNe: "चैतन्ययुक्त शरीर नै आत्मा (‘चैतन्यविशिष्टः कायः पुरुषः’); जसरी पान–सुपारी–चुन र किण्व मिसाउँदा मदशक्ति निस्कन्छ, त्यस्तै ४ जड भूतको संयोगबाट चेतना उत्पन्न हुन्छ।",
    bodyEn: "The conscious physical body itself is the soul (Dehatmavada). Consciousness arises from the combination of four insentient elements, just as intoxication arises when betel, areca nut, lime, and yeast ferment together.",
  },
  {
    id: "niti",
    titleNe: "४. स्वभाववाद, ईश्वर-वेद निषेध र सुखवाद",
    titleEn: "4. Naturalism, Atheism & Ethical Hedonism",
    bodyNe: "काँडाको तीखोपन र मयूरको रङ स्वभावतः उत्पन्न हुन्छ (‘स्वभाववाद’); ईश्वर/मोक्ष र वैदिक पशुहिंसा अमान्य; वर्तमान इहलोकको सुख (‘यावज्जीवेत् सुखं जीवेत्’) र देहोच्छेद नै मोक्ष!",
    bodyEn: "Sharpness of thorns and colors of peacocks come from inherent nature (Svabhavavada). God, afterlife, and Vedic animal sacrifices are rejected; present earthly happiness and physical death itself is liberation!",
  },
];

const JAINA_DRAVYAS = [
  { nameNe: "१. जीव (चेतन)", nameEn: "1. Jiva (Conscious Soul)", astiNe: "अस्तिकाय (असङ्ख्य प्रदेश)", astiEn: "Astikaya (Countless spaces)", detailNe: "उपयोगलक्षण (दर्शन + ज्ञान), अनन्त चतुष्टय (अनन्त दर्शन–ज्ञान–वीर्य–सुख); शरीर-परिमाण (‘प्रदीपवत् सङ्कोच–विकास’) ।", detailEn: "Characterized by consciousness (Upayoga: intuition + knowledge) and four infinities; co-extensive with body like a lamp illuminating a room." },
  { nameNe: "२. पुद्गल (भौतिक अजीव)", nameEn: "2. Pudgala (Matter)", astiNe: "अस्तिकाय (अणु र स्कन्ध)", astiEn: "Astikaya (Atoms & Aggregates)", detailNe: "स्पर्श–रस–गन्ध–वर्ण युक्त जड पदार्थ (शरीर, वाणी, मन र कर्म-पुद्गल सबै यसैबाट बन्छन्) ।", detailEn: "Insentient matter possessing touch, taste, smell, and color (forms physical body, speech, mind, and Karmic particles)." },
  { nameNe: "३. धर्म (गतिको आधार)", nameEn: "3. Dharma (Medium of Motion)", astiNe: "अस्तिकाय", astiEn: "Astikaya", detailNe: "माछालाई पानीले हिँड्न सघाएझैँ जीव र पुद्गललाई गतिशील हुन निष्क्रिय सहायता गर्ने द्रव्य ।", detailEn: "Passive cosmic medium assisting motion of souls and matter, just as water helps a fish swim." },
  { nameNe: "४. अधर्म (स्थितिको आधार)", nameEn: "4. Adharma (Medium of Rest)", astiNe: "अस्तिकाय", astiEn: "Astikaya", detailNe: "यात्रीलाई रुखको छहारीले अडिन सघाएझैँ वस्तुलाई रोकिने/स्थिर रहने आधार दिने द्रव्य ।", detailEn: "Passive cosmic medium enabling rest and stability, just as tree shade welcomes a tired traveler." },
  { nameNe: "५. आकाश (स्थान)", nameEn: "5. Akasha (Space)", astiNe: "अस्तिकाय (अनन्त)", astiEn: "Astikaya (Infinite)", detailNe: "सबै द्रव्यलाई स्थान (अवकाश) दिने — लोकाकाश र अलोकाकाश ।", detailEn: "Gives room/space to all substances — divided into inhabited cosmic space (Lokakasha) and infinite empty space beyond (Alokakasha)." },
  { nameNe: "६. काल (समय)", nameEn: "6. Kala (Time)", astiNe: "अनस्तिकाय (अप्रदेशी)!", astiEn: "Anastikaya (Non-extended)!", detailNe: "परिवर्तन र पर्याय-क्रम गराउने द्रव्य; बहुप्रदेश नभएकाले ‘काल’ बाहेक बाँकी ५ मात्र पञ्चास्तिकाय हुन्!", detailEn: "Makes change, duration, and sequential modes possible; unlike the other five, Time lacks spatial extension (not an Astikaya)." },
];

const KARMA_STAGES = [
  { kNe: "आस्रव", kEn: "Influx (Asrava)", labelNe: "कषाय खुलेको अवस्था", labelEn: "Passions Open", bar: 85, color: "bg-rose-600", msgNe: "क्रोध–मान–माया–लोभ (कषाय) ले आत्मारूपी डुङ्गामा प्वाल पार्दा कार्माण पुद्गल भित्र पस्दछन् (आस्रव → बन्ध)!", msgEn: "Passions (anger, pride, deceit, greed) punch holes in the soul-boat, letting karmic matter flow in and bind (Asrava -> Bandha)!" },
  { kNe: "संवर", kEn: "Stoppage (Samvara)", labelNe: "प्वाल टाल्ने (गुप्ति-समिति)", labelEn: "Sealing Leaks", bar: 40, color: "bg-amber-500", msgNe: "सम्यक् दर्शन–ज्ञान–चरित्र (त्रिरत्न) र पञ्चमहाव्रत (अहिंसा, सत्य, अस्तेय, ब्रह्मचर्य, अपरिग्रह) ले नयाँ कर्म प्रवेश रोक्नु संवर हो!", msgEn: "Right Faith, Right Knowledge, Right Conduct (Three Jewels) and Five Great Vows seal off any new inflow of karma (Samvara)!" },
  { kNe: "निर्जरा", kEn: "Shedding (Nirjara)", labelNe: "तप र ध्यानाग्नि (मोक्ष मार्ग)", labelEn: "Burning Karma", bar: 12, color: "bg-emerald-600", msgNe: "जम्मा भएको पुरानो कर्मलाई तप र योगले डढाएर निकाल्नु निर्जरा → सबै कर्म क्षय हुँदा जीव ऊर्ध्वगमन भई ‘सिद्धशिला’ (मोक्ष) पुग्छ!", msgEn: "Austere discipline and meditation burn away accumulated past karma (Nirjara); total exhaustion lifts the pure soul to Siddhashila (Moksha)!" },
];

const BUDDHA_TEACHINGS = [
  {
    id: "aryasatya",
    tabNe: "४ आर्यसत्य र अष्टाङ्गिक मार्ग",
    tabEn: "4 Noble Truths & Eightfold Path",
    itemsNe: [
      "१. दुःख आर्यसत्य (जन्म–जरा–मरण), २. दुःखसमुदाय (तृष्णा र द्वादश निदान), ३. दुःखनिरोध (निर्वाण), ४. मार्ग = अष्टाङ्गिक मार्ग!",
      "प्रज्ञा (सम्यक् दृष्टि, सङ्कल्प) + शील (वाक्, कर्मान्त, आजीव) + समाधि (व्यायाम, स्मृति, समाधि) — यही मध्यम मार्ग हो।",
    ],
    itemsEn: [
      "1. Truth of Suffering (Dukkha), 2. Origin (Craving / Trishna & 12 Nidanas), 3. Cessation (Nirvana), 4. Path (Noble Eightfold Path)!",
      "Wisdom (Right View, Right Resolve) + Ethics (Right Speech, Action, Livelihood) + Meditation (Right Effort, Mindfulness, Concentration) = Middle Path.",
    ],
  },
  {
    id: "skandha",
    tabNe: "पञ्चस्कन्ध र अनात्मवाद",
    tabEn: "5 Aggregates & No-Self (Anatmavada)",
    itemsNe: [
      "स्थायी नित्य आत्मा छैन (अनात्मवाद); व्यक्ति केवल ५ गतिशील स्कन्धको प्रवाह हो : रूप (भौतिक), वेदना (अनुभूति), संज्ञा (नाम-चिह्न), संस्कार (कर्म-चेतना), विज्ञान (चेतना)।",
      "रथ र पाङ्ग्रा–धुरी उपमा (मिलिन्दपञ्ह) + क्षणिकवाद (‘सत् = अर्थक्रियाकारित्वम्’ — कार्य गर्न सक्नु नै सत्ता हो)!",
    ],
    itemsEn: [
      "No permanent unchanging soul (Anatmavada); a person is a dynamic stream of 5 Aggregates (Skandhas): Form (Rupa), Feeling (Vedana), Perception (Samjna), Volitions (Samskara), Consciousness (Vijnana).",
      "Chariot analogy (Milindapanha: chariot is merely a name for assembled parts) + Momentariness (Sat = causal efficiency / Arthakriyakaritva)!",
    ],
  },
  {
    id: "avyakrita",
    tabNe: "१० अव्याकृत (बुद्धको मौन)",
    tabEn: "10 Unanswered Questions (Buddha's Silence)",
    itemsNe: [
      "जगत् नित्य/अनित्य? सान्त/अनन्त? जीव र शरीर एक/फरक? मृत्युपछि तथागत हुन्छन्/हुँदैनन्? यी १० प्रश्नमा बुद्ध मौन रहनुभयो।",
      "माळुङ्क्योपुत्त र ‘विषालु वाण (शल्यविद्ध पुरुष)’ दृष्टान्त : वाण कसले हान्यो भनी सोध्नुभन्दा पहिले जीवन बचाउने वाण झिक्नुपर्छ (व्यवहारिक करुणा र अविद्या निवारण)!",
    ],
    itemsEn: [
      "Is the cosmos eternal or finite? Is soul identical with or different from body? Does a Tathagata exist after death? The Buddha refused speculative debate on these 10 metaphysical traps.",
      "Parable of the Poisoned Arrow (to Malunkyaputta): pull out the arrow of suffering first rather than wasting life asking who crafted the bow!",
    ],
  },
  {
    id: "catuskoti",
    tabNe: "नागार्जुनको चतुष्कोटि द्वन्द्ववाद",
    tabEn: "Nagarjuna's Fourfold Negation (Catuskoti)",
    itemsNe: [
      "प्रत्येक वस्तु स्वभावशून्य छ: १. न सत् (स्वभावतः छ), २. न असत् (छैन), ३. न सदसत् (दुवै), ४. न असदसत् (दुवै होइन)!",
      "द्विसत्य (संवृति र परमार्थ) द्वारा संसार र निर्वाणबीच रत्तिभर भेद नभएको अद्वय मध्यम दर्शन।",
    ],
    itemsEn: [
      "Every phenomenon lacks independent self-essence (Svabhava-shunya): 1. Not existent, 2. Not non-existent, 3. Not both, 4. Not neither!",
      "Two Truths (Conventional / Samvriti vs. Ultimate / Paramartha): realizing absolute interdependence heals the gulf between Samsara and Nirvana.",
    ],
  },
];

export function Ep708ExtendedStudio() {
  const { isEn } = useSiteLanguage();
  const [carIdx, setCarIdx] = useState(0);
  const [dravIdx, setDravIdx] = useState(5); // Kala highlighted
  const [karmaIdx, setKarmaIdx] = useState(1);
  const [budIdx, setBudIdx] = useState(0);
  const [unit4Tab, setUnit4Tab] = useState<"shaiva" | "shakta" | "bon">("shaiva");

  const ks = KARMA_STAGES[karmaIdx];

  return (
    <div className="space-y-6 mt-6">
      {/* Row 1: Unit 1 Carvaka + Unit 2 Jaina 6 Dravyas & Karma Valve */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Carvaka Interactive Blueprint */}
        <div id="ep708-carvaka-lab" className="scroll-mt-32 lg:col-span-5 rounded-2xl border border-red-200 dark:border-red-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Flame className="w-4 h-4 text-red-600" />
              {isEn ? "Unit 1: Carvaka (Lokayata) 4 Core Pillars" : "एकाइ १ : चार्वाक (लोकायत) दर्शन ४-स्तम्भ"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEn
                ? "Cunning vs. Educated Carvaka, 4 Elements, Naturalism & Ethics:"
                : "धूर्त vs सुशिक्षित चार्वाक, चतुर्भूत, स्वभाव र आचारमीमांसा :"}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {CARVAKA_PILLARS.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCarIdx(idx)}
                className={`p-2 rounded-xl border text-left text-xs font-bold transition ${
                  carIdx === idx
                    ? "bg-red-600 text-white border-red-600 shadow-xs"
                    : "bg-red-50/60 dark:bg-red-950/25 border-red-200 dark:border-red-800/60 text-red-950 dark:text-red-200"
                }`}
              >
                {isEn ? c.titleEn : c.titleNe}
              </button>
            ))}
          </div>
          <div className="rounded-xl bg-red-50/90 dark:bg-red-950/35 border-l-4 border-red-600 p-3 text-xs text-slate-800 dark:text-slate-200 space-y-1">
            <div className="font-extrabold text-red-900 dark:text-red-200">
              {isEn ? CARVAKA_PILLARS[carIdx].titleEn : CARVAKA_PILLARS[carIdx].titleNe}
            </div>
            <p className="leading-relaxed">
              {isEn ? CARVAKA_PILLARS[carIdx].bodyEn : CARVAKA_PILLARS[carIdx].bodyNe}
            </p>
          </div>
        </div>

        {/* Jaina 6 Dravyas + Karma Boat Valve */}
        <div id="ep708-jaina-dravyas-lab" className="scroll-mt-32 lg:col-span-7 rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              {isEn
                ? "Unit 2: Jaina 6 Substances (Panchastikaya + Kala) & Karma Valve Simulator"
                : "एकाइ २ : जैन ६ द्रव्य (पञ्चास्तिकाय + काल) र संवर–निर्जरा भल्भ सिम्युलेटर"}
            </h3>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {JAINA_DRAVYAS.map((d, i) => (
                <button
                  key={d.nameNe}
                  type="button"
                  onClick={() => setDravIdx(i)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                    dravIdx === i
                      ? "bg-amber-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {isEn ? d.nameEn : d.nameNe}
                </button>
              ))}
            </div>
            <div className="mt-2 rounded-xl bg-amber-50/80 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 p-3 text-xs">
              <div className="flex items-center justify-between gap-2 font-extrabold text-amber-900 dark:text-amber-200">
                <span>{isEn ? JAINA_DRAVYAS[dravIdx].nameEn : JAINA_DRAVYAS[dravIdx].nameNe}</span>
                <span className="text-[10.5px] px-2 py-0.5 rounded bg-amber-200/80 dark:bg-amber-800/60">
                  {isEn ? JAINA_DRAVYAS[dravIdx].astiEn : JAINA_DRAVYAS[dravIdx].astiNe}
                </span>
              </div>
              <p className="mt-1 text-slate-800 dark:text-slate-200">
                {isEn ? JAINA_DRAVYAS[dravIdx].detailEn : JAINA_DRAVYAS[dravIdx].detailNe}
              </p>
            </div>
          </div>

          {/* Karma Liberation Valve */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                {isEn
                  ? "Asrava-Bandha-Samvara-Nirjara Liberation Simulator:"
                  : "आस्रव–बन्ध–संवर–निर्जरा मोक्ष सिम्युलेटर :"}
              </span>
              <div className="flex gap-1.5">
                {KARMA_STAGES.map((st, idx) => (
                  <button
                    key={st.kNe}
                    type="button"
                    onClick={() => setKarmaIdx(idx)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                      karmaIdx === idx
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                    }`}
                  >
                    {isEn ? st.kEn : st.kNe}
                  </button>
                ))}
              </div>
            </div>
            <div className="text-[11px] font-semibold flex justify-between text-slate-600 dark:text-slate-300">
              <span>{isEn ? `Karmic Load (${ks.labelEn})` : `कार्माण भार (${ks.labelNe})`}</span>
              <span>{isEn ? `${ks.bar}% Karmic Burden` : `${ks.bar}% कर्म बोझ`}</span>
            </div>
            <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div className={`h-full ${ks.color} transition-all duration-300`} style={{ width: `${ks.bar}%` }} />
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300">{isEn ? ks.msgEn : ks.msgNe}</p>
          </div>
        </div>
      </div>

      {/* Row 2: Unit 3 Buddha Teachings & Dialectics + Unit 4 Shaiva/Shakta/Bon Deep Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div id="ep708-buddha-core-lab" className="scroll-mt-32 lg:col-span-6 rounded-2xl border border-teal-200 dark:border-teal-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-teal-600" />
            {isEn
              ? "Unit 3: Buddha's Core Teachings (4 Truths, 5 Skandhas, 10 Avyakrita, Catuskoti)"
              : "एकाइ ३ : बुद्धका मूल उपदेश (४ आर्यसत्य, ५ स्कन्ध, १० अव्याकृत, चतुष्कोटि)"}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {BUDDHA_TEACHINGS.map((b, i) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBudIdx(i)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  budIdx === i
                    ? "bg-teal-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                }`}
              >
                {isEn ? b.tabEn : b.tabNe}
              </button>
            ))}
          </div>
          <div className="space-y-2">
            {(isEn ? BUDDHA_TEACHINGS[budIdx].itemsEn : BUDDHA_TEACHINGS[budIdx].itemsNe).map((txt, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200/80 dark:border-teal-800/50 p-3 text-xs text-slate-800 dark:text-slate-200 leading-relaxed"
              >
                {txt}
              </div>
            ))}
          </div>
        </div>

        {/* Unit 4 Detailed Shaiva-Shakta-Bon Explorer */}
        <div id="ep708-shaiva-shakta-bon-lab" className="scroll-mt-32 lg:col-span-6 rounded-2xl border border-indigo-200 dark:border-indigo-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Wind className="w-4 h-4 text-indigo-600" />
              {isEn
                ? "Unit 4: Shaiva, Shakta & Bon Tri-Panel (Epistemology-Ontology-Ethics)"
                : "एकाइ ४ : शैव, शाक्त र बोन दर्शन (ज्ञान–तत्त्व–आचार त्रि-फलक)"}
            </h3>
            <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold">
              {[
                ["shaiva", isEn ? "Shaiva" : "शैव दर्शन"],
                ["shakta", isEn ? "Shakta & Kundalini" : "शाक्त र कुण्डलिनी"],
                ["bon", isEn ? "Bon (9 Yanas & Dzogchen)" : "बोन (९ यान र जोङ्चेन)"],
              ].map(([id, lbl]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setUnit4Tab(id as typeof unit4Tab)}
                  className={`px-2.5 py-1 rounded-lg ${
                    unit4Tab === id
                      ? "bg-indigo-600 text-white"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          {unit4Tab === "shaiva" && (
            <div className="space-y-2 text-xs">
              <div className="rounded-xl bg-indigo-50/80 dark:bg-indigo-950/35 p-3 border border-indigo-200 dark:border-indigo-800">
                <b>{isEn ? "Shaiva Ontology & Epistemology:" : "शैव तत्त्व र ज्ञानमीमांसा :"}</b>{" "}
                {isEn
                  ? "Pashupata (5 Tattvas), Shaiva Siddhanta (Pati-Pashu-Pasha), Kashmiri Trika / Pratyabhijna (36 Tattvas, Abhasavada / Prakasha-Vimarsha). 3 Pramanas (Perception, Inference, Agama)."
                  : "पाशुपत (५ तत्त्व), शैवसिद्धान्त (पति–पशु–पाश), काश्मीर त्रिक/प्रत्यभिज्ञा (३६ तत्त्व र आभासवाद / प्रकाश–विमर्श)। ३ प्रमाण (प्रत्यक्ष, अनुमान, आगम)।"}
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3">
                <b>{isEn ? "Ethics, 3 Impurities (Malas) & 4 Upayas:" : "आचार र ३ मल / ४ उपाय :"}</b>{" "}
                {isEn
                  ? "Anava Mala (sense of limitation), Mayiya Mala (duality), Karma Mala (moral merit/demerit). Liberation path: Anupaya -> Shambhava (Will) -> Shakta (Knowledge) -> Anava (Action)!"
                  : "आणव मल (अपूर्णता), मायीय मल (भेदबुद्धि), कार्म मल (पाप–पुण्य)। मोक्ष मार्ग = अनुपाय → शाम्भव (इच्छा) → शाक्त (ज्ञान) → आणव (क्रिया)!"}
              </div>
            </div>
          )}

          {unit4Tab === "shakta" && (
            <div className="space-y-2 text-xs">
              <div className="rounded-xl bg-rose-50/80 dark:bg-rose-950/35 p-3 border border-rose-200 dark:border-rose-800">
                <b>{isEn ? "Shakta Metaphysics:" : "शाक्त तत्त्वमीमांसा :"}</b>{" "}
                {isEn
                  ? "Supreme Consciousness-Power (Parasamvit / Adyashakti) is root cause; Shiva without Shakti is powerless (like 'Shava' / corpse). Shakti-Parinamavada, Matrika phonemic energy & Bindu-Nada."
                  : "परासंवित्/आद्यशक्ति नै मूल कारण; शिवबिना शक्ति अक्रिय र शक्तिबिना शिव ‘शव’ सरह! शक्तिपरिणामवाद, मातृका-वर्ण विज्ञान र बिन्दु–नाद।"}
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3">
                <b>{isEn ? "Practice & Kundalini Yoga:" : "आचार र कुण्डलिनी :"}</b>{" "}
                {isEn
                  ? "3 Paths (Dakshinacara, Vamacara, Kaulacara); 3 Tools (Mantra, Yantra / Shri-Yantra, Tantra); awakening dormant Kundalini at Muladhara pierces 6 Chakras to unite with Shiva at Sahasrara!"
                  : "३ आचार (दक्षिणाचार, वामाचार, कौलाचार); ३ साधना सूत्र (मन्त्र, यन्त्र/श्रीयन्त्र, तन्त्र); मूलाधार सुप्त कुण्डलिनी ६ चक्र भेद गर्दै सहस्रारमा शिवसँग सामरस्य!"}
              </div>
            </div>
          )}

          {unit4Tab === "bon" && (
            <div className="space-y-2 text-xs">
              <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/35 p-3 border border-emerald-200 dark:border-emerald-800">
                <b>{isEn ? "Bon Metaphysics (Thekpa Rimgu — 9 Vehicles):" : "बोन तत्त्वमीमांसा (थेकपा रिम्गु — ९ यान) :"}</b>{" "}
                {isEn
                  ? "First 4 Causal Vehicles (Cha-shen, Nang-shen, Trul-shen, Si-shen — harmony of Lha-Nyen-Klu and nature) + 4 Fruition Vehicles + 9th Supreme Great Perfection (Dzogchen)!"
                  : "प्रथम ४ हेतु-यान (चा-शेन, नाङ-शेन, ठुल-शेन, सिद-शेन — प्रकृति र ल्हा-न्येन-क्लु सन्तुलन) + माथिल्ला ४ फल-यान (गे-न्येन, टङ्-स्रोङ, आ-कार, ये-शेन) + सर्वोच्च ९औँ महासन्धि (जोङ्चेन)!"}
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3">
                <b>{isEn ? "Epistemology & Rainbow Body:" : "ज्ञान र मोक्ष :"}</b>{" "}
                {isEn
                  ? "Ka-dag (primordial purity) + Lhun-drub (spontaneous presence) = Rigpa (pure awareness); 3 Ethical Pillars (Non-violence, Compassion / Bodhicitta, Ecological harmony) -> dissolving into 'Jalus (Rainbow Body)!"
                  : "क दग् (आदिम विशुद्धि) + ल्हुन् ग्रुब् (सहज प्रकाश) = ऋग्पा (शुद्ध बोध) चिन्नु; ३ आचार सूत्र (अहिंसा, करुणा/बोधिचित्त, प्रकृति–पर्यावरण रक्षा) र जीवनको अन्त्यमा ‘जा लुस् (इन्द्रेणी देह)!"}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
