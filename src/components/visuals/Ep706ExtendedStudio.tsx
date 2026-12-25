"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, GitCompare, ShieldAlert, Sparkles } from "lucide-react";
import { useSiteLanguage } from "@/lib/storage";

const SANNIKARSHA_STEPS = [
  { numNe: "१", numEn: "1", nameNe: "संयोग (Conjunction)", nameEn: "Samyoga (Conjunction)", exNe: "आँखाले सिधै घैँटो (द्रव्य) देख्नु।", exEn: "Eyes directly see a substance (e.g., clay pot).", relNe: "द्रव्य – इन्द्रिय सीधा मिलन", relEn: "Sense–Substance contact" },
  { numNe: "२", numEn: "2", nameNe: "संयुक्त समवाय", nameEn: "Samyukta-Samavaya", exNe: "आँखाले घैँटोमा रहेको नीलो रङ (गुण) वा घटत्व देख्नु।", exEn: "Eyes perceive blue color or 'potness' inhering in the pot.", relNe: "इन्द्रिय→द्रव्य→समवेत गुण/कर्म", relEn: "Sense->Pot->Inherent Quality" },
  { numNe: "३", numEn: "3", nameNe: "संयुक्त समवेत समवाय", nameEn: "Samyukta-Samaveta-Samavaya", exNe: "घैँटोको रङमा रहने ‘नीलत्व’ (जाति) देख्नु।", exEn: "Eyes perceive the universal 'blueness' inhering in the pot's blue color.", relNe: "तीन तहको समवायिक श्रृंखला", relEn: "3-tier Inherence chain" },
  { numNe: "४", numEn: "4", nameNe: "समवाय (Inherence)", nameEn: "Samavaya (Inherence)", exNe: "कान (आकाश अंश) ले शब्द सुन्नु।", exEn: "Ear (bounded Ether/Space) directly hears Sound inhering in Ether.", relNe: "शब्द आकाशको समवेत गुण", relEn: "Sound inheres in Ether" },
  { numNe: "५", numEn: "5", nameNe: "समवेत समवाय", nameEn: "Samaveta-Samavaya", exNe: "कानले शब्दमा रहेको ‘शब्दत्व’ जाति सुन्नु।", exEn: "Ear perceives 'soundness' universal inhering in the sound.", relNe: "आकाश→शब्द→शब्दत्व", relEn: "Ear->Sound->Soundness" },
  { numNe: "६", numEn: "6", nameNe: "विशेषण–विशेष्यभाव", nameEn: "Visheshana-Visheshya", exNe: "आँखाले खाली भुइँमा घैँटोको अभाव (घटाभाव) देख्नु।", exEn: "Eyes perceive non-existence (absence of a pot) as a qualifier of the empty floor.", relNe: "अभाव प्रत्यक्षको आधार", relEn: "Basis for Absence perception" },
];

const HETU_RULES = [
  {
    id: "paksha",
    ruleNe: "१. पक्षधर्मत्व",
    ruleEn: "1. Pakshadharmata",
    descNe: "हेतु पक्षमा रहनुपर्छ (पर्वतमा धुवाँ हुनुपर्छ)।",
    descEn: "Middle term (smoke) must actually exist in the subject (hill).",
    faultNameNe: "असिद्ध हेत्वाभास (आश्रयासिद्ध / स्वरूपासिद्ध / व्याप्यत्वासिद्ध)",
    faultNameEn: "Asiddha Hetvabhasa (Unproved Reason: Ashraya / Svarupa / Vyapyatva)",
    faultExNe: "‘आकाशको कमल सुगन्धित छ, कमल हुनाले’ (आश्रय असिद्ध) वा ‘शब्द गुण हो, आँखाले देखिने हुनाले’ (स्वरूपासिद्ध)।",
    faultExEn: "'The sky-lotus is fragrant because it is a lotus' (Ashrayasiddha — unreal locus!) or 'Sound is a quality because it is visible' (Svarupasiddha!).",
  },
  {
    id: "sapaksha",
    ruleNe: "२. सपक्षसत्त्व + विपक्षाद्व्यावृत्ति",
    ruleEn: "2. Sapaksha & Vipaksha exclusion",
    descNe: "हेतु मिल्ने उदाहरण (भान्सा) मा होस् तर साध्य नहुने (तलाउ) मा नजाओस्।",
    descEn: "Reason must appear in positive examples (kitchen) and strictly stay absent where fire is absent (lake).",
    faultNameNe: "सव्यभिचार (अनौकान्तिक : साधारण / असाधारण / अनुपसंहारी)",
    faultNameEn: "Savyabhicara / Irregular Reason (Sadharana / Asadharana / Anupasamhari)",
    faultExNe: "‘पर्वतमा आगो छ, ज्ञेय हुनाले’ — ज्ञेय त आगो नभएको तलाउमा पनि छ (साधारण सव्यभिचार)! अथवा ‘शब्द नित्य छ, श्रव्य हुनाले’ (असाधारण)।",
    faultExEn: "'The hill has fire because it is knowable' — 'knowable' is too wide (present in a fireless lake too: Sadharana)! Or 'Sound is eternal because audible' (Asadharana).",
  },
  {
    id: "viruddha",
    ruleNe: "३. असाध्य-विरोध अभाव",
    ruleEn: "3. Non-contradiction",
    descNe: "हेतुले साध्यको ठीक विपरीत कुरा सिद्ध नगरोस्।",
    descEn: "Reason must not prove the exact opposite of the thesis.",
    faultNameNe: "विरुद्ध हेत्वाभास",
    faultNameEn: "Viruddha (Contradictory Reason)",
    faultExNe: "‘शब्द नित्य छ, कार्य/उत्पन्न हुने हुनाले’ — उत्पन्न हुने त अनित्य पो हुन्छ!",
    faultExEn: "'Sound is eternal because it is produced' — being produced proves impermanence, the exact opposite!",
  },
  {
    id: "abadhita",
    ruleNe: "४. अबाधितविषयत्व",
    ruleEn: "4. Non-sublation",
    descNe: "साध्य प्रत्यक्ष आदि प्रबल प्रमाणले पहिल्यै खण्डित नभएको होस्।",
    descEn: "Thesis must not already be refuted by a stronger proof like direct perception.",
    faultNameNe: "बाधित (कालातीत) हेत्वाभास",
    faultNameEn: "Badhita (Sublated / Contradicted by Perception)",
    faultExNe: "‘आगो चिसो छ, द्रव्य हुनाले’ — आगो तातो हुन्छ भनी स्पर्श प्रत्यक्षले पहिल्यै बाधित गरिसक्यो!",
    faultExEn: "'Fire is cold because it is a substance' — directly refuted by tactile perception of heat!",
  },
  {
    id: "asatpratipaksha",
    ruleNe: "५. असत्प्रतिपक्षत्व",
    ruleEn: "5. No equal counter-reason",
    descNe: "विरोधी साध्य सिद्ध गर्ने बराबर बलको प्रति-हेतु नहोस्।",
    descEn: "There must be no equally strong counter-argument proving the contrary.",
    faultNameNe: "सत्प्रतिपक्ष (प्रकरणसम) हेत्वाभास",
    faultNameEn: "Satpratipaksha (Counter-balanced Reason)",
    faultExNe: "‘शब्द नित्य छ (श्रव्य हुनाले)’ विरुद्ध ‘शब्द अनित्य छ (कार्य हुनाले)’ — दुवैको समान टकराव!",
    faultExEn: "'Sound is eternal (audible)' vs 'Sound is non-eternal (produced)' — two equally matched arguments!",
  },
];

const LAKSHANA_TESTS = [
  {
    id: "ativyapti",
    defNe: "“सिङ हुनु गाईको लक्षण हो”",
    defEn: "'Having horns is the definition of a cow'",
    verdictNe: "अतिव्याप्ति दोष (Over-coverage)",
    verdictEn: "Ativyapti (Too Wide / Over-extension)",
    reasonNe: "सिङ भैँसी, बाख्रा र जरायोमा पनि पाइने हुँदा अलक्ष्यमा फैलियो (लक्ष्यवृत्तित्वे सति अलक्ष्यवृत्तित्वम्)।",
    reasonEn: "Horns also belong to buffaloes, goats, and deer — definition spills outside cows!",
    ok: false,
  },
  {
    id: "avyapti",
    defNe: "“सेतो रङ हुनु गाईको लक्षण हो”",
    defEn: "'Being white-colored is the definition of a cow'",
    verdictNe: "अव्याप्ति दोष (Under-coverage)",
    verdictEn: "Avyapti (Too Narrow / Under-coverage)",
    reasonNe: "काला, राता र कैला गाईहरू छुट्ने भएकाले लक्ष्यकै भागमा परेन (लक्ष्यैकदेशावृत्तित्वम्)।",
    reasonEn: "Excludes black, brown, and spotted cows — fails to cover all members of target class!",
    ok: false,
  },
  {
    id: "asambhava",
    defNe: "“एउटै मात्र खुर हुनु गाईको लक्षण हो”",
    defEn: "'Having a single undivided hoof is a cow'",
    verdictNe: "असम्भव दोष (Impossibility)",
    verdictEn: "Asambhava (Non-applicable / Impossible)",
    reasonNe: "एउटा खुर भएको गाई संसारमा कतै नहुने हुँदा लक्ष्यमा लेशमात्र पनि छैन (लक्ष्यमात्रावृत्तित्वम्)।",
    reasonEn: "Zero cows have a single undivided hoof (cows are cloven-hoofed) — absent from 100% of targets!",
    ok: false,
  },
  {
    id: "valid",
    defNe: "“घाँटीमुनि गलकम्बल (सास्ना) हुनु गाईको लक्षण हो”",
    defEn: "'Possessing a dewlap (Sasna) defines a cow'",
    verdictNe: "निर्दोष सद्लक्षण (Valid Definition!)",
    verdictEn: "Faultless Valid Definition (Sadlakshana ✓)",
    reasonNe: "सबै गाईमा पाइन्छ र गाईभन्दा बाहिर कतै नजाने हुँदा उद्देश–लक्षण–परीक्षा उत्तीर्ण!",
    reasonEn: "Present in all cows and absent in all non-cows — passes every logical criterion!",
    ok: true,
  },
];

const SHABDA_SENTENCES = [
  {
    labelNe: "गाई, घोडा, मान्छे, हात्ती (गौरश्वः पुरुषो हस्ती)",
    labelEn: "'Cow, horse, person, elephant'",
    statusNe: "शाब्दबोध असफल ❌ (आकाङ्क्षा अभाव)",
    statusEn: "Meaning Fails ❌ (Lacks Akanksha / Expectancy)",
    noteNe: "क्रियापद नहुँदा शब्दहरूबीच पारस्परिक जिज्ञासा (आकाङ्क्षा) नै अधुरो छ।",
    noteEn: "Without a verb, words lack mutual syntactic expectancy to form one complete thought.",
  },
  {
    labelNe: "आगोले बिरुवा सिँचाइ गर (अग्निना सिञ्चेत्)",
    labelEn: "'Water the plant with fire'",
    statusNe: "शाब्दबोध असफल ❌ (योग्यता अभाव)",
    statusEn: "Meaning Fails ❌ (Lacks Yogyata / Compatibility)",
    noteNe: "आगोमा भिजाउने वा सिँचाइ गर्ने तार्किक योग्यता (Compatibility) नै छैन!",
    noteEn: "Fire logically lacks the physical compatibility to sprinkle or moisten anything!",
  },
  {
    labelNe: "आज ‘गाई’... भोलि ‘ल्याऊ’ बोल्नु",
    labelEn: "Say 'Cow' today ... 'Bring' tomorrow",
    statusNe: "शाब्दबोध असफल ❌ (सन्निधि अभाव)",
    statusEn: "Meaning Fails ❌ (Lacks Sannidhi / Proximity)",
    noteNe: "शब्दहरूबिच समयको सन्निकटता (सन्निधि) नहुँदा वाक्य अर्थ जोडिँदैन।",
    noteEn: "Words separated by long gaps fail to unite in memory as one sentence.",
  },
  {
    labelNe: "यतिखेर घोडा / नुन ल्याऊ (‘सैन्धवमानय’)",
    labelEn: "'Bring Saindhava' (salt at lunch vs horse at war)",
    statusNe: "शाब्दबोध सफल ✓ (तात्पर्य ज्ञानले निश्चित!)",
    statusEn: "Meaning Succeeds ✓ (Resolved by Tatparya / Speaker's Intent)",
    noteNe: "भोजनको समयमा ‘सैन्धव’ को अर्थ नुन र यात्रा समयमा घोडा — वक्ताको अभिप्राय (तात्पर्य) ले स्पष्ट पार्छ!",
    noteEn: "'Saindhava' means rock-salt during dinner or a Sindhi horse before travel — resolved by context/intent!",
  },
];

export function Ep706ExtendedStudio() {
  const { isEn } = useSiteLanguage();
  const [sanIdx, setSanIdx] = useState(0);
  const [hetuIdx, setHetuIdx] = useState(0);
  const [hetuBroken, setHetuBroken] = useState(true);
  const [lakIdx, setLakIdx] = useState(3);
  const [shabIdx, setShabIdx] = useState(1);
  const [nyPadTab, setNyPadTab] = useState<"katha" | "cause" | "compare">("katha");

  return (
    <div className="space-y-6 mt-6">
      {/* 1. 6 Sannikarsha + Hetvabhasa Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 6 Sannikarsha Staircase */}
        <div id="ep706-sannikarsha-lab" className="scroll-mt-32 lg:col-span-6 rounded-2xl border border-blue-200 dark:border-blue-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600" />
              {isEn
                ? "Nyaya 6-Fold Sensory Contact (Sannikarsha) & Extra-ordinary Perception"
                : "न्याय ६-तले सन्निकर्ष भर्याङ र अलौकिक प्रत्यक्ष (न्या.सू. १.१.४)"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEn
                ? "Click each contact level to see how the pot, qualities, universals, sound, and absence are perceived:"
                : "छवटै लौकिक सन्निकर्ष तहमा क्लिक गरी घैँटो र शब्दको प्रत्यक्ष कसरी हुन्छ हेर्नुहोस् :"}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {SANNIKARSHA_STEPS.map((st, idx) => (
              <button
                key={st.numEn}
                type="button"
                onClick={() => setSanIdx(idx)}
                className={`p-2 rounded-xl border text-left transition ${
                  sanIdx === idx
                    ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                    : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                }`}
              >
                <div className="text-[11px] font-extrabold">
                  {isEn ? `${st.numEn}. ${st.nameEn.split("(")[0]}` : `${st.numNe}. ${st.nameNe.split("(")[0]}`}
                </div>
                <div className={`text-[10px] ${sanIdx === idx ? "text-blue-100" : "text-slate-500"}`}>
                  {isEn ? st.relEn : st.relNe}
                </div>
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-blue-50/80 dark:bg-blue-950/35 border-l-4 border-blue-600 p-3 text-xs space-y-1">
            <div className="font-extrabold text-blue-900 dark:text-blue-200">
              {isEn ? SANNIKARSHA_STEPS[sanIdx].nameEn : SANNIKARSHA_STEPS[sanIdx].nameNe}
            </div>
            <p className="text-slate-800 dark:text-slate-200">
              {isEn ? SANNIKARSHA_STEPS[sanIdx].exEn : SANNIKARSHA_STEPS[sanIdx].exNe}
            </p>
            <div className="pt-1 text-[11px] text-indigo-700 dark:text-indigo-300 font-semibold">
              {isEn
                ? "+ 3 Extraordinary Perceptions: Samanyalakshana (universal cow-ness) • Jnanalakshana (seeing 'cold' ice) • Yogaja (yogic past/future direct vision)"
                : "+ अलौकिक प्रत्यक्ष ३ : सामान्यलक्षण (गोत्व) • ज्ञानलक्षण (टाढाबाट चिसो बरफ) • योगज (योगीको त्रैकालिक प्रत्यक्ष)"}
            </div>
          </div>
        </div>

        {/* Interactive Hetu & Hetvabhasa Simulator */}
        <div id="ep706-hetvabhasa-lab" className="scroll-mt-32 lg:col-span-6 rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                {isEn
                  ? "Valid Reason (Sadhetu 5) vs Fallacy (Hetvabhasa 5) Simulator"
                  : "सद्हेतु (५) ↔ हेत्वाभास (५) फल्ट सिम्युलेटर"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? "Break any single rule of valid inference to test which fallacy results:"
                  : "कुनै १ हेतु नियम भङ्ग गरेर कुन हेत्वाभास जन्मन्छ प्रत्यक्ष परीक्षण गर्नुहोस् :"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setHetuBroken((b) => !b)}
              className={`px-3 py-1 rounded-xl text-xs font-extrabold transition ${
                hetuBroken
                  ? "bg-rose-600 text-white"
                  : "bg-emerald-600 text-white"
              }`}
            >
              {isEn
                ? hetuBroken
                  ? "Broken Rule Mode (Fallacy ❌)"
                  : "Rule Obeyed Mode (Valid ✓)"
                : hetuBroken
                  ? "नियम भङ्ग मोड (हेत्वाभास ❌)"
                  : "नियम पालन मोड (सद्हेतु ✓)"}
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {HETU_RULES.map((h, i) => (
              <button
                key={h.id}
                type="button"
                onClick={() => setHetuIdx(i)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                  hetuIdx === i
                    ? hetuBroken
                      ? "bg-rose-600 text-white"
                      : "bg-emerald-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                }`}
              >
                {isEn ? h.ruleEn : h.ruleNe}
              </button>
            ))}
          </div>

          {hetuBroken ? (
            <div className="rounded-xl bg-rose-50/90 dark:bg-rose-950/35 border-l-4 border-rose-600 p-3 text-xs space-y-1">
              <div className="font-extrabold text-rose-900 dark:text-rose-200 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {isEn ? `Fallacy Triggered: ${HETU_RULES[hetuIdx].faultNameEn}` : `दोष उत्पन्न : ${HETU_RULES[hetuIdx].faultNameNe}`}
              </div>
              <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                {isEn ? HETU_RULES[hetuIdx].faultExEn : HETU_RULES[hetuIdx].faultExNe}
              </p>
            </div>
          ) : (
            <div className="rounded-xl bg-emerald-50/90 dark:bg-emerald-950/35 border-l-4 border-emerald-600 p-3 text-xs space-y-1">
              <div className="font-extrabold text-emerald-900 dark:text-emerald-200 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {isEn ? `Valid Reason Satisfied: ${HETU_RULES[hetuIdx].ruleEn}` : `सद्हेतु लक्षण सन्तुष्ट : ${HETU_RULES[hetuIdx].ruleNe}`}
              </div>
              <p className="text-slate-800 dark:text-slate-200">
                {isEn
                  ? `${HETU_RULES[hetuIdx].descEn} All 5 rules being met, the 5-membered inference yields certain knowledge.`
                  : `${HETU_RULES[hetuIdx].descNe} पाँचै अङ्ग ठीक भएकाले व्याप्तिविशिष्ट पञ्चावयव अनुमान सत्य सिद्ध हुन्छ।`}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 2. Lakshana Dosha Diagnostic + Shabdabodha Checker + Samana-Tantra Comparator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Lakshana Dosha Tester + Shabdabodha */}
        <div id="ep706-lakshana-lab" className="scroll-mt-32 lg:col-span-6 rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {isEn
                ? "Unit 2: Uddesha-Lakshana-Pariksha (3 Definition Faults) + Shabdabodha"
                : "एकाइ २ : उद्देश–लक्षण–परीक्षा र ३ लक्षणदोष परीक्षण + शाब्दबोध"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEn
                ? "Pick one definition of 'Cow' to check whether it suffers a logical fault:"
                : "गाईका ४ परिभाषामध्ये एउटा छानी तार्किक दोष जाँच्नुहोस् :"}
            </p>
            <div className="grid grid-cols-2 gap-1.5 mt-2">
              {LAKSHANA_TESTS.map((lt, idx) => (
                <button
                  key={lt.id}
                  type="button"
                  onClick={() => setLakIdx(idx)}
                  className={`p-2 rounded-xl border text-left text-xs font-bold transition ${
                    lakIdx === idx
                      ? lt.ok
                        ? "bg-emerald-600 text-white border-emerald-600"
                        : "bg-amber-600 text-white border-amber-600"
                      : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {isEn ? lt.defEn : lt.defNe}
                </button>
              ))}
            </div>
            <div
              className={`mt-2 rounded-xl p-2.5 text-xs border-l-4 ${
                LAKSHANA_TESTS[lakIdx].ok
                  ? "bg-emerald-50/80 dark:bg-emerald-950/35 border-emerald-600 text-emerald-900 dark:text-emerald-200"
                  : "bg-amber-50/80 dark:bg-amber-950/35 border-amber-600 text-amber-900 dark:text-amber-200"
              }`}
            >
              <div className="font-extrabold">
                {isEn ? LAKSHANA_TESTS[lakIdx].verdictEn : LAKSHANA_TESTS[lakIdx].verdictNe}
              </div>
              <div className="text-slate-700 dark:text-slate-200 mt-0.5">
                {isEn ? LAKSHANA_TESTS[lakIdx].reasonEn : LAKSHANA_TESTS[lakIdx].reasonNe}
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="text-xs font-extrabold text-slate-900 dark:text-white mb-1.5">
              {isEn
                ? "4 Conditions for Sentence Meaning (Akanksha, Yogyata, Sannidhi, Tatparya)"
                : "शाब्दबोधका ४ शर्त परीक्षक (आकाङ्क्षा–योग्यता–सन्निधि–तात्पर्य)"}
            </div>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {SHABDA_SENTENCES.map((s, idx) => (
                <button
                  key={s.labelEn}
                  type="button"
                  onClick={() => setShabIdx(idx)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                    shabIdx === idx
                      ? "bg-sky-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {isEn ? s.labelEn : s.labelNe}
                </button>
              ))}
            </div>
            <div className="rounded-xl bg-sky-50/80 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-800 p-2.5 text-xs">
              <div className="font-extrabold text-sky-900 dark:text-sky-200">
                {isEn ? SHABDA_SENTENCES[shabIdx].statusEn : SHABDA_SENTENCES[shabIdx].statusNe}
              </div>
              <p className="text-slate-700 dark:text-slate-300 mt-0.5">
                {isEn ? SHABDA_SENTENCES[shabIdx].noteEn : SHABDA_SENTENCES[shabIdx].noteNe}
              </p>
            </div>
          </div>
        </div>

        {/* 16 Padartha Debates, 3 Causes, & Samana-Tantra Comparator */}
        <div id="ep706-compare-lab" className="scroll-mt-32 lg:col-span-6 rounded-2xl border border-teal-200 dark:border-teal-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <GitCompare className="w-4 h-4 text-teal-600" />
              {isEn
                ? "16 Categories, 3 Causes, Creation-Dissolution & Allied Systems"
                : "१६ पदार्थ, ३ कारण, सृष्टि–प्रलय र एकाइ ३ समानतन्त्र तुलना"}
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              ["katha", isEn ? "16 Padarthas & Vada-Jalpa-Vitanda" : "१६ पदार्थ र वाद-जल्प-वितण्डा"],
              ["cause", isEn ? "3 Causes & Cosmic Cycle" : "३ कारण र सृष्टि–प्रलय"],
              ["compare", isEn ? "Unit 3: Nyaya vs. Vaisheshika" : "एकाइ ३ : न्याय vs वैशेषिक तुलना"],
            ].map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                onClick={() => setNyPadTab(id as typeof nyPadTab)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                  nyPadTab === id
                    ? "bg-teal-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          {nyPadTab === "katha" && (
            <div className="space-y-2 text-xs">
              <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 p-3 border border-teal-200 dark:border-teal-800">
                <b>{isEn ? "Doubt -> Purpose -> Example -> 4 Doctrines (Siddhanta):" : "संशय → प्रयोजन → दृष्टान्त → सिद्धान्त (४ भेद):"}</b>{" "}
                {isEn
                  ? "Inquiry starts from Doubt (Samshaya); 4 Siddhantas: Sarvatantra (shared by all), Pratitantra (school-specific), Adhikarana (implied), Abhyupagama (provisional)."
                  : "ज्ञानयात्रा संशयबाट थालिन्छ; सर्वतन्त्र, प्रतितन्त्र, अधिकरण र अभ्युपगम गरी ४ सिद्धान्त!"}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 p-2.5 border border-emerald-200">
                  <div className="font-extrabold text-emerald-800 dark:text-emerald-300">
                    {isEn ? "1. Vada (Honest Debate)" : "१. वाद"}
                  </div>
                  <div>{isEn ? "Fair truth-seeking dialogue between teacher & student." : "गुरु-शिष्यबीच सत्य खोज्ने निष्पक्ष संवाद।"}</div>
                </div>
                <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 p-2.5 border border-amber-200">
                  <div className="font-extrabold text-amber-800 dark:text-amber-300">
                    {isEn ? "2. Jalpa (Victory Debate)" : "२. जल्प"}
                  </div>
                  <div>{isEn ? "Uses quibbles (Chhala) and sophistry solely to win." : "आफ्नो पक्ष जित्न छल-जाति प्रयोग गर्ने बहस।"}</div>
                </div>
                <div className="rounded-xl bg-rose-50 dark:bg-rose-950/30 p-2.5 border border-rose-200">
                  <div className="font-extrabold text-rose-800 dark:text-rose-300">
                    {isEn ? "3. Vitanda (Cavil)" : "३. वितण्डा"}
                  </div>
                  <div>{isEn ? "Attacks opponent's view without defending any thesis!" : "स्वपक्ष नराखी केवल खण्डन मात्र गर्ने बहस!"}</div>
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-2.5">
                <b>{isEn ? "Debate Faults & 12 Prameyas:" : "निग्रह व दोष :"}</b>{" "}
                {isEn
                  ? "3 Chhalas (quibbles) • 24 Jatis (futile rejoinders) • 22 Nigrahasthanas (clincher defeats) • 12 Prameyas (Self, Body, Senses, Objects, Buddhi, Mind, Activity, Faults, Rebirth, Fruit, Pain, Liberation)!"
                  : "छल ३ (वाक्, सामान्य, उपचार) • जाति २४ • निग्रहस्थान २२ • प्रमेय १२ (आत्मा, शरीर, इन्द्रिय, अर्थ, बुद्धि, मन, प्रवृत्ति, दोष, प्रेत्यभाव, फल, दुःख, अपवर्ग)!"}
              </div>
            </div>
          )}

          {nyPadTab === "cause" && (
            <div className="space-y-2 text-xs">
              <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 p-3 border border-indigo-200 dark:border-indigo-800 space-y-1">
                <div><b>{isEn ? "1. Samavayi Karana (Inherent/Material):" : "१. समवायिकारण :"}</b> {isEn ? "Substance in which effect inheres (e.g., threads of cloth; clay of pot)." : "कार्य समवाय सम्बन्धले अडिने उपादान (उदा. कपडाको धागो; घटको माटो)।"}</div>
                <div><b>{isEn ? "2. Asamavayi Karana (Non-inherent):" : "२. असमवायिकारण :"}</b> {isEn ? "Quality/action inhering alongside material cause (e.g., conjunction of threads, color)." : "कार्यसँगै समवायिकारणमा रहने गुण/कर्म (उदा. धागोहरूको संयोग र तन्तु-रङ)।"}</div>
                <div><b>{isEn ? "3. Nimitta Karana (Efficient):" : "३. निमित्तकारण :"}</b> {isEn ? "External agent and tools (e.g., weaver, loom, and God's Adrishta impulse)." : "कर्म गर्ने बाह्य कर्ता र औजार (उदा. जुलाहा, तान र ईश्वरको अदृष्ट-प्रेरणा)।"}</div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 space-y-1">
                <div><b>{isEn ? "Creation & Dissolution:" : "सृष्टि र प्रलय :"}</b> {isEn ? "After Brahma's 100 years, God's will pauses Adrishta so atoms separate (Dissolution); when karma ripens, God initiates atomic recombination (Creation)!" : "ब्रह्माको १०० वर्षपछि ईश्वरको संजिहीर्षा र अदृष्ट विरामले परमाणु छुट्टिएर प्रलय; जीव-कर्म परिपक्व भएपछि पुनः सिसृक्षाले सृष्टि!"}</div>
                <div><b>{isEn ? "Apavarga (Liberation):" : "अपवर्ग (मोक्ष) :"}</b> {isEn ? "Complete cessation of all suffering and special soul-qualities (freedom from pain, without positive bliss)." : "दुःख र विशेष आत्मगुणको आत्यन्तिक निवृत्ति (न्यायमा ‘निरानन्द’ मुक्ति)।"}</div>
              </div>
            </div>
          )}

          {nyPadTab === "compare" && (
            <div className="overflow-x-auto thin-scroll rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-teal-900 text-white">
                    <th className="p-2">{isEn ? "Criterion" : "आधार"}</th>
                    <th className="p-2">{isEn ? "Nyaya (Gautama)" : "न्याय (गौतम)"}</th>
                    <th className="p-2">{isEn ? "Vaisheshika (Kanada)" : "वैशेषिक (कणाद)"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  <tr>
                    <td className="p-2 font-bold">{isEn ? "Categories" : "पदार्थ"}</td>
                    <td className="p-2">{isEn ? "16 logical Padarthas" : "१६ तार्किक पदार्थ"}</td>
                    <td className="p-2">{isEn ? "7 ontological Padarthas (6+1)" : "७ तात्त्विक पदार्थ (६+१)"}</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-bold">{isEn ? "Pramanas" : "प्रमाण"}</td>
                    <td className="p-2">{isEn ? "4 (Perception, Inference, Comparison, Testimony)" : "४ (प्रत्यक्ष, अनुमान, उपमान, शब्द)"}</td>
                    <td className="p-2">{isEn ? "2 only (Perception & Inference)" : "२ मात्र (प्रत्यक्ष र अनुमान)"}</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-bold">{isEn ? "Baking Theory" : "पाक-प्रक्रिया"}</td>
                    <td className="p-2">{isEn ? "Pitharapaka (whole pot baked)" : "पिठरपाक (सिङ्गो भाँडोमा)"}</td>
                    <td className="p-2">{isEn ? "Pilupaka (atoms disintegrate & bake)" : "पीलुपाक (परमाणु तहमा)"}</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-bold">{isEn ? "Allied Ground" : "समानतन्त्र"}</td>
                    <td className="p-2" colSpan={2}>
                      {isEn
                        ? "Shared Asatkaryavada (Arambhavada), pluralistic realism, 9 substances, 24 qualities, atomic mind, and Apavarga/Nihshreyasa!"
                        : "साझा असत्कार्यवाद, बहुलवादी यथार्थवाद, ९ द्रव्य, २४ गुण, अणु मन र अपवर्ग/निःश्रेयस!"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
