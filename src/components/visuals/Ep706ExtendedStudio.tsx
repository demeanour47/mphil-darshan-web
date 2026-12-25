"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, GitCompare, ShieldAlert, Sparkles } from "lucide-react";

const SANNIKARSHA_STEPS = [
  { num: "१", name: "संयोग (Conjunction)", ex: "आँखाले सिधै घैँटो (द्रव्य) देख्नु।", rel: "द्रव्य – इन्द्रिय सीधा मिलन" },
  { num: "२", name: "संयुक्त समवाय", ex: "आँखाले घैँटोमा रहेको नीलो रङ (गुण) वा घटत्व देख्नु।", rel: "इन्द्रिय→द्रव्य→समवेत गुण/कर्म" },
  { num: "३", name: "संयुक्त समवेत समवाय", ex: "घैँटोको रङमा रहने ‘नीलत्व’ (जाति) देख्नु।", rel: "तीन तहको समवायिक श्रृंखला" },
  { num: "४", name: "समवाय (Inherence)", ex: "कान (आकाश अंश) ले शब्द सुन्नु।", rel: "शब्द आकाशको समवेत गुण" },
  { num: "५", name: "समवेत समवाय", ex: "कानले शब्दमा रहेको ‘शब्दत्व’ जाति सुन्नु।", rel: "आकाश→शब्द→शब्दत्व" },
  { num: "६", name: "विशेषण–विशेष्यभाव", ex: "आँखाले खाली भुइँमा घैँटोको अभाव (घटाभाव) देख्नु।", rel: "अभाव प्रत्यक्षको आधार" },
];

const HETU_RULES = [
  {
    id: "paksha",
    rule: "१. पक्षधर्मत्व",
    desc: "हेतु पक्षमा रहनुपर्छ (पर्वतमा धुवाँ हुनुपर्छ)।",
    faultName: "असिद्ध हेत्वाभास (आश्रयासिद्ध / स्वरूपासिद्ध / व्याप्यत्वासिद्ध)",
    faultEx: "‘आकाशको कमल सुगन्धित छ, कमल हुनाले’ (आश्रय असिद्ध) वा ‘शब्द गुण हो, आँखाले देखिने हुनाले’ (स्वरूपासिद्ध)।",
  },
  {
    id: "sapaksha",
    rule: "२. सपक्षसत्त्व + विपक्षाद्व्यावृत्ति",
    desc: "हेतु मिल्ने उदाहरण (भान्सा) मा होस् तर साध्य नहुने (तलाउ) मा नजाओस्।",
    faultName: "सव्यभिचार (अनौकान्तिक : साधारण / असाधारण / अनुपसंहारी)",
    faultEx: "‘पर्वतमा आगो छ, ज्ञेय हुनाले’ — ज्ञेय त आगो नभएको तलाउमा पनि छ (साधारण सव्यभिचार)! अथवा ‘शब्द नित्य छ, श्रव्य हुनाले’ (असाधारण)।",
  },
  {
    id: "viruddha",
    rule: "३. असाध्य-विरोध अभाव",
    desc: "हेतुले साध्यको ठीक विपरीत कुरा सिद्ध नगरोस्।",
    faultName: "विरुद्ध हेत्वाभास",
    faultEx: "‘शब्द नित्य छ, कार्य/उत्पन्न हुने हुनाले’ — उत्पन्न हुने त अनित्य पो हुन्छ!",
  },
  {
    id: "abadhita",
    rule: "४. अबाधितविषयत्व",
    desc: "साध्य प्रत्यक्ष आदि प्रबल प्रमाणले पहिल्यै खण्डित नभएको होस्।",
    faultName: "बाधित (कालातीत) हेत्वाभास",
    faultEx: "‘आगो चिसो छ, द्रव्य हुनाले’ — आगो तातो हुन्छ भनी स्पर्श प्रत्यक्षले पहिल्यै बाधित गरिसक्यो!",
  },
  {
    id: "asatpratipaksha",
    rule: "५. असत्प्रतिपक्षत्व",
    desc: "विरोधी साध्य सिद्ध गर्ने बराबर बलको प्रति-हेतु नहोस्।",
    faultName: "सत्प्रतिपक्ष (प्रकरणसम) हेत्वाभास",
    faultEx: "‘शब्द नित्य छ (श्रव्य हुनाले)’ विरुद्ध ‘शब्द अनित्य छ (कार्य हुनाले)’ — दुवैको समान टकराव!",
  },
];

const LAKSHANA_TESTS = [
  {
    id: "ativyapti",
    def: "“सिङ हुनु गाईको लक्षण हो”",
    verdict: "अतिव्याप्ति दोष (Over-coverage)",
    reason: "सिङ भैँसी, बाख्रा र जरायोमा पनि पाइने हुँदा अलक्ष्यमा फैलियो (लक्ष्यवृत्तित्वे सति अलक्ष्यवृत्तित्वम्)।",
    ok: false,
  },
  {
    id: "avyapti",
    def: "“सेतो रङ हुनु गाईको लक्षण हो”",
    verdict: "अव्याप्ति दोष (Under-coverage)",
    reason: "काला, राता र कैला गाईहरू छुट्ने भएकाले लक्ष्यकै भागमा परेन (लक्ष्यैकदेशावृत्तित्वम्)।",
    ok: false,
  },
  {
    id: "asambhava",
    def: "“एउटै मात्र खुर हुनु गाईको लक्षण हो”",
    verdict: "असम्भव दोष (Impossibility)",
    reason: "एउटा खुर भएको गाई संसारमा कतै नहुने हुँदा लक्ष्यमा लेशमात्र पनि छैन (लक्ष्यमात्रावृत्तित्वम्)।",
    ok: false,
  },
  {
    id: "valid",
    def: "“घाँटीमुनि गलकम्बल (सास्ना) हुनु गाईको लक्षण हो”",
    verdict: "निर्दोष सद्लक्षण (Valid Definition!)",
    reason: "सबै गाईमा पाइन्छ र गाईभन्दा बाहिर कतै नजाने हुँदा उद्देश–लक्षण–परीक्षा उत्तीर्ण!",
    ok: true,
  },
];

const SHABDA_SENTENCES = [
  {
    label: "गाई, घोडा, मान्छे, हात्ती (गौरश्वः पुरुषो हस्ती)",
    status: "शाब्दबोध असफल ❌ (आकाङ्क्षा अभाव)",
    note: "क्रियापद नहुँदा शब्दहरूबीच पारस्परिक जिज्ञासा (आकाङ्क्षा) नै अधुरो छ।",
  },
  {
    label: "आगोले बिरुवा सिँचाइ गर (अग्निना सिञ्चेत्)",
    status: "शाब्दबोध असफल ❌ (योग्यता अभाव)",
    note: "आगोमा भिजाउने वा सिँचाइ गर्ने तार्किक योग्यता (Compatibility) नै छैन!",
  },
  {
    label: "आज ‘गाई’... भोलि ‘ल्याऊ’ बोल्नु",
    status: "शाब्दबोध असफल ❌ (सन्निधि अभाव)",
    note: "शब्दहरूबिच समयको सन्निकटता (सन्निधि) नहुँदा वाक्य अर्थ जोडिँदैन।",
  },
  {
    label: "यतिखेर घोडा / नुन ल्याऊ (‘सैन्धवमानय’)",
    status: "शाब्दबोध सफल ✓ (तात्पर्य ज्ञानले निश्चित!)",
    note: "भोजनको समयमा ‘सैन्धव’ को अर्थ नुन र यात्रा समयमा घोडा — वक्ताको अभिप्राय (तात्पर्य) ले स्पष्ट पार्छ!",
  },
];

export function Ep706ExtendedStudio() {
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
              न्याय ६-तले सन्निकर्ष भर्याङ र अलौकिक प्रत्यक्ष (न्या.सू. १.१.४)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              छवटै लौकिक सन्निकर्ष तहमा क्लिक गरी घैँटो र शब्दको प्रत्यक्ष कसरी हुन्छ हेर्नुहोस् :
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {SANNIKARSHA_STEPS.map((st, idx) => (
              <button
                key={st.num}
                type="button"
                onClick={() => setSanIdx(idx)}
                className={`p-2 rounded-xl border text-left transition ${
                  sanIdx === idx
                    ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                    : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                }`}
              >
                <div className="text-[11px] font-extrabold">{st.num}. {st.name.split("(")[0]}</div>
                <div className={`text-[10px] ${sanIdx === idx ? "text-blue-100" : "text-slate-500"}`}>
                  {st.rel}
                </div>
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-blue-50/80 dark:bg-blue-950/35 border-l-4 border-blue-600 p-3 text-xs space-y-1">
            <div className="font-extrabold text-blue-900 dark:text-blue-200">
              {SANNIKARSHA_STEPS[sanIdx].name}
            </div>
            <p className="text-slate-800 dark:text-slate-200">
              {SANNIKARSHA_STEPS[sanIdx].ex}
            </p>
            <div className="pt-1 text-[11px] text-indigo-700 dark:text-indigo-300 font-semibold">
              + अलौकिक प्रत्यक्ष ३ : सामान्यलक्षण (गोत्व) • ज्ञानलक्षण (टाढाबाट चिसो बरफ) • योगज (योगीको त्रैकालिक प्रत्यक्ष)
            </div>
          </div>
        </div>

        {/* Interactive Hetu & Hetvabhasa Simulator */}
        <div id="ep706-hetvabhasa-lab" className="scroll-mt-32 lg:col-span-6 rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                सद्हेतु (५) ↔ हेत्वाभास (५) फल्ट सिम्युलेटर
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                कुनै १ हेतु नियम भङ्ग गरेर कुन हेत्वाभास जन्मन्छ प्रत्यक्ष परीक्षण गर्नुहोस् :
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
              {hetuBroken ? "नियम भङ्ग मोड (हेत्वाभास ❌)" : "नियम पालन मोड (सद्हेतु ✓)"}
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
                {h.rule}
              </button>
            ))}
          </div>

          {hetuBroken ? (
            <div className="rounded-xl bg-rose-50/90 dark:bg-rose-950/35 border-l-4 border-rose-600 p-3 text-xs space-y-1">
              <div className="font-extrabold text-rose-900 dark:text-rose-200 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                दोष उत्पन्न : {HETU_RULES[hetuIdx].faultName}
              </div>
              <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                {HETU_RULES[hetuIdx].faultEx}
              </p>
            </div>
          ) : (
            <div className="rounded-xl bg-emerald-50/90 dark:bg-emerald-950/35 border-l-4 border-emerald-600 p-3 text-xs space-y-1">
              <div className="font-extrabold text-emerald-900 dark:text-emerald-200 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                सद्हेतु लक्षण सन्तुष्ट : {HETU_RULES[hetuIdx].rule}
              </div>
              <p className="text-slate-800 dark:text-slate-200">
                {HETU_RULES[hetuIdx].desc} पाँचै अङ्ग ठीक भएकाले व्याप्तिविशिष्ट पञ्चावयव अनुमान सत्य सिद्ध हुन्छ।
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
              एकाइ २ : उद्देश–लक्षण–परीक्षा र ३ लक्षणदोष परीक्षण + शाब्दबोध
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              गाईका ४ परिभाषामध्ये एउटा छानी तार्किक दोष जाँच्नुहोस् :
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
                  {lt.def}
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
              <div className="font-extrabold">{LAKSHANA_TESTS[lakIdx].verdict}</div>
              <div className="text-slate-700 dark:text-slate-200 mt-0.5">
                {LAKSHANA_TESTS[lakIdx].reason}
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="text-xs font-extrabold text-slate-900 dark:text-white mb-1.5">
              शाब्दबोधका ४ शर्त परीक्षक (आकाङ्क्षा–योग्यता–सन्निधि–तात्पर्य)
            </div>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {SHABDA_SENTENCES.map((s, idx) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setShabIdx(idx)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                    shabIdx === idx
                      ? "bg-sky-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div className="rounded-xl bg-sky-50/80 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-800 p-2.5 text-xs">
              <div className="font-extrabold text-sky-900 dark:text-sky-200">
                {SHABDA_SENTENCES[shabIdx].status}
              </div>
              <p className="text-slate-700 dark:text-slate-300 mt-0.5">
                {SHABDA_SENTENCES[shabIdx].note}
              </p>
            </div>
          </div>
        </div>

        {/* 16 Padartha Debates, 3 Causes, & Samana-Tantra Comparator */}
        <div id="ep706-compare-lab" className="scroll-mt-32 lg:col-span-6 rounded-2xl border border-teal-200 dark:border-teal-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <GitCompare className="w-4 h-4 text-teal-600" />
              १६ पदार्थ, ३ कारण, सृष्टि–प्रलय र एकाइ ३ समानतन्त्र तुलना
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              ["katha", "१६ पदार्थ र वाद-जल्प-वितण्डा"],
              ["cause", "३ कारण र सृष्टि–प्रलय"],
              ["compare", "एकाइ ३ : न्याय vs वैशेषिक तुलना"],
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
                <b>संशय → प्रयोजन → दृष्टान्त → सिद्धान्त (४ भेद):</b> ज्ञानयात्रा संशयबाट थालिन्छ; सर्वतन्त्र, प्रतितन्त्र, अधिकरण र अभ्युपगम गरी ४ सिद्धान्त!
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 p-2.5 border border-emerald-200">
                  <div className="font-extrabold text-emerald-800 dark:text-emerald-300">१. वाद</div>
                  <div>गुरु-शिष्यबीच सत्य खोज्ने निष्पक्ष संवाद।</div>
                </div>
                <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 p-2.5 border border-amber-200">
                  <div className="font-extrabold text-amber-800 dark:text-amber-300">२. जल्प</div>
                  <div>आफ्नो पक्ष जित्न छल-जाति प्रयोग गर्ने बहस।</div>
                </div>
                <div className="rounded-xl bg-rose-50 dark:bg-rose-950/30 p-2.5 border border-rose-200">
                  <div className="font-extrabold text-rose-800 dark:text-rose-300">३. वितण्डा</div>
                  <div>स्वपक्ष नराखी केवल खण्डन मात्र गर्ने बहस!</div>
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-2.5">
                <b>निग्रह व दोष :</b> छल ३ (वाक्, सामान्य, उपचार) • जाति २४ • निग्रहस्थान २२ • प्रमेय १२ (आत्मा, शरीर, इन्द्रिय, अर्थ, बुद्धि, मन, प्रवृत्ति, दोष, प्रेत्यभाव, फल, दुःख, अपवर्ग)!
              </div>
            </div>
          )}

          {nyPadTab === "cause" && (
            <div className="space-y-2 text-xs">
              <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 p-3 border border-indigo-200 dark:border-indigo-800 space-y-1">
                <div><b>१. समवायिकारण :</b> कार्य समवाय सम्बन्धले अडिने उपादान (उदा. कपडाको धागो; घटको माटो)।</div>
                <div><b>२. असमवायिकारण :</b> कार्यसँगै समवायिकारणमा रहने गुण/कर्म (उदा. धागोहरूको संयोग र तन्तु-रङ)।</div>
                <div><b>३. निमित्तकारण :</b> कर्म गर्ने बाह्य कर्ता र औजार (उदा. जुलाहा, तान र ईश्वरको अदृष्ट-प्रेरणा)।</div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 space-y-1">
                <div><b>सृष्टि र प्रलय :</b> ब्रह्माको १०० वर्षपछि ईश्वरको संजिहीर्षा र अदृष्ट विरामले परमाणु छुट्टिएर प्रलय; जीव-कर्म परिपक्व भएपछि पुनः सिसृक्षाले सृष्टि!</div>
                <div><b>अपवर्ग (मोक्ष) :</b> दुःख र विशेष आत्मगुणको आत्यन्तिक निवृत्ति (न्यायमा &lsquo;निरानन्द&rsquo; मुक्ति)।</div>
              </div>
            </div>
          )}

          {nyPadTab === "compare" && (
            <div className="overflow-x-auto thin-scroll rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-teal-900 text-white">
                    <th className="p-2">आधार</th>
                    <th className="p-2">न्याय (गौतम)</th>
                    <th className="p-2">वैशेषिक (कणाद)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  <tr>
                    <td className="p-2 font-bold">पदार्थ</td>
                    <td className="p-2">१६ तार्किक पदार्थ</td>
                    <td className="p-2">७ तात्त्विक पदार्थ (६+१)</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-bold">प्रमाण</td>
                    <td className="p-2">४ (प्रत्यक्ष, अनुमान, उपमान, शब्द)</td>
                    <td className="p-2">२ मात्र (प्रत्यक्ष र अनुमान)</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-bold">पाक-प्रक्रिया</td>
                    <td className="p-2">पिठरपाक (सिङ्गो भाँडोमा)</td>
                    <td className="p-2">पीलुपाक (परमाणु तहमा)</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-bold">समानतन्त्र</td>
                    <td className="p-2" colSpan={2}>
                      साझा असत्कार्यवाद, बहुलवादी यथार्थवाद, ९ द्रव्य, २४ गुण, अणु मन र अपवर्ग/निःश्रेयस!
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
