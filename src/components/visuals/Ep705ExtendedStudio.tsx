"use client";

import React, { useState } from "react";
import { GitCompare, Sparkles, Zap } from "lucide-react";

const GUNA_MODES = [
  {
    id: "equilibrium",
    label: "साम्यावस्था (प्रलय)",
    sattva: 33,
    rajas: 33,
    tamas: 34,
    nature: "अव्यक्त मूल प्रकृति — गुणहरू परस्पर सन्तुलित (अनिर्मित सर्ग)।",
    buddhi: "कुनै स्थूल सृष्टि नभएको सुषुप्त अवस्था; पुरुष-संयोग प्रतीक्षामा।",
    color: "text-slate-700 dark:text-slate-200",
  },
  {
    id: "sattva",
    label: "सत्त्व प्रधान (प्रमोद/प्रकाश)",
    sattva: 70,
    rajas: 20,
    tamas: 10,
    nature: "लघु (हलुका), प्रकाशक (ज्ञानवर्द्धक), इष्ट र सुखमय (प्रदीपवत् प्रथमांश)।",
    buddhi: "सात्त्विक बुद्धि भाव : धर्म, ज्ञान, वैराग्य र ऐश्वर्य (कैवल्य सहायक!)।",
    color: "text-amber-700 dark:text-amber-300",
  },
  {
    id: "rajas",
    label: "रज प्रधान (चञ्चल/दुःख)",
    sattva: 20,
    rajas: 68,
    tamas: 12,
    nature: "उपष्टम्भक (उत्प्रेरक) र चल (सक्रिय) — कर्म, लालसा, दौडधुप र दुःखको कारण।",
    buddhi: "विक्षिप्त र चञ्चल चित्तभूमि — सत्त्व र तम दुवैलाई गतिशील बनाउने ऊर्जा।",
    color: "text-rose-700 dark:text-rose-300",
  },
  {
    id: "tamas",
    label: "तम प्रधान (मोह/आवरण)",
    sattva: 10,
    rajas: 20,
    tamas: 70,
    nature: "गुरु (गरुङ्गो) र वरणक (छेक्ने) — आलस्य, निद्रा, अज्ञान र मोहको स्रोत।",
    buddhi: "तामसिक बुद्धि भाव : अधर्म, अज्ञान, अवैराग्य र अनैश्वर्य।",
    color: "text-indigo-700 dark:text-indigo-300",
  },
];

const SATKARYA_REASONS = [
  {
    key: "१. असदकरणात्",
    en: "Non-Existent Cannot Be Produced",
    ex: "बालुवा पेलेर तेल निस्कँदैन; असत् कहिल्यै कार्य बन्दैन।",
  },
  {
    key: "२. उपादानग्रहणात्",
    en: "Specific Material Needed",
    ex: "दहीका लागि दूध नै चाहिन्छ, पानीबाट दही बन्दैन (निश्चित उपादान-नियम)।",
  },
  {
    key: "३. सर्वसम्भवाभावात्",
    en: "Everything Cannot Produce Everything",
    ex: "सबै कारणमा सबै कार्य हुन्थे भने सुनबाट काठ पनि बन्थ्यो!",
  },
  {
    key: "४. शक्तस्य शक्यकरणात्",
    en: "Capable Produces Only Specific Effect",
    ex: "शक्त कारण (उखु/तिल) ले मात्र आफ्नो शक्य कार्य (चिनी/तेल) दिन्छ।",
  },
  {
    key: "५. कारणभावाच्च",
    en: "Effect Shares Essence of Cause",
    ex: "धागो र कपडा गुणतः अभिन्न छन् — कार्य कारणकै परिणत रूप हो।",
  },
];

const COGNITION_STEPS = [
  { title: "१. बाह्य इन्द्रिय", role: "प्रत्यक्ष आलोचन मात्र", detail: "चक्षु आदि इन्द्रियले विषय (जस्तै घट) सँग सन्निकर्ष गरी प्राथमिक संवेदना लिन्छ (अव्यपदेश्य)।" },
  { title: "२. मन (सङ्कल्पक)", role: "सङ्कल्प-विकल्प", detail: "मनले छरिएका संवेदनालाई व्यवस्थित गरी ‘यो घट हो कि पट?’ भनी विश्लेषण गर्छ।" },
  { title: "३. अहङ्कार (अभिमान)", role: "व्यक्तिगत स्वामित्व", detail: "‘मैले यो घट देख्दै छु’ भनी ज्ञानलाई म-भावसँग जोड्दछ।" },
  { title: "४. बुद्धि (अध्यवसाय)", role: "निश्चयात्मक आकार", detail: "बुद्धि घटको आकारमा परिणत हुन्छ (बुद्धिवृत्ति); तर जड हुनाले स्वतः चम्कँदैन!" },
  { title: "५. पुरुष (चैतन्य साक्षी)", role: "प्रकाश / बोध", detail: "सन्निधि वा प्रतिबिम्बले बुद्धि चेतनवत् भई प्रमा (यथार्थ ज्ञान) सिद्ध हुन्छ।" },
];

const YOGA_MIND_LAYERS = [
  {
    id: "bhumi",
    tab: "५ चित्तभूमि",
    items: [
      { k: "१. क्षिप्त (रज बहुल)", v: "अत्यन्त चञ्चल, विषय-दौड — योग असम्भव।" },
      { k: "२. मूढ (तम बहुल)", v: "आलस्य, निद्रा र क्रोधले ढाकेको — योग असम्भव।" },
      { k: "३. विक्षिप्त (रज+सत्त्व)", v: "कहिलेकाहीँ ध्यान बस्ने तर पुनः भड्किने — योग अपूर्ण।" },
      { k: "४. एकाग्र (सत्त्व शुद्ध)", v: "एउटै ध्येयमा स्थिर (सम्प्रज्ञात योग आरम्भ!)।" },
      { k: "५. निरुद्ध (सत्त्वातीत)", v: "सबै वृत्ति पूर्णतः शान्त — असम्प्रज्ञात समाधि / कैवल्य।" },
    ],
  },
  {
    id: "vritti",
    tab: "५ चित्तवृत्ति (यो.सू. १.५–११)",
    items: [
      { k: "१. प्रमाण (३)", v: "प्रत्यक्ष, अनुमान र आगम — यथार्थ ज्ञान वृत्ति।" },
      { k: "२. विपर्यय (मिथ्याज्ञान)", v: "डोरीमा सर्प देखिनु जस्तो भ्रमपूर्ण ज्ञान (अतद्रूपप्रतिष्ठम्)।" },
      { k: "३. विकल्प (शब्दजन्य कल्पना)", v: "‘पुरुषस्य चैतन्यम्’ वा ‘राहुको शिर’ — वस्तुशून्य शब्दज्ञान।" },
      { k: "४. निद्रा (अभाव-प्रत्ययालम्बना)", v: "तमोगुणले जागरण वृत्ति अभावको अनुभव गराउने वृत्ति।" },
      { k: "५. स्मृति", v: "अनुभव गरिएका विषयहरूको संस्कारद्वारा पुनः स्मरण।" },
    ],
  },
  {
    id: "klesha",
    tab: "पञ्चक्लेश (यो.सू. २.३–९)",
    items: [
      { k: "१. अविद्या (मूल खेत)", v: "अनित्य-अशुचि-दुःख-अनात्मालाई नित्य-शुचि-सुख-आत्मा ठान्नु (अन्य ४ क्लेशको जड)!" },
      { k: "२. अस्मिता", v: "दृक्शक्ति (पुरुष) र दर्शनशक्ति (बुद्धि) लाई एउटै ठान्नु।" },
      { k: "३. राग", v: "सुखको अनुभवपछि वस्तु र भोगप्रति तृष्णा र आसक्ति।" },
      { k: "४. द्वेष", v: "दुःख वा प्रतिकूल वस्तुप्रति क्रोध र प्रतिशोध।" },
      { k: "५. अभिनिवेश", v: "विद्वान्‌मा समेत स्वाभाविक रूपमा रहने गहिरो मृत्युभय!" },
    ],
  },
  {
    id: "ishvara_samadhi",
    tab: "ईश्वर, समाधि र सिद्धि",
    items: [
      { k: "ईश्वर स्वरूप (१.२४–२६)", v: "क्लेश, कर्म, विपाक र आशयबाट अछुतो पुरुषविशेष; सर्वज्ञताको बीज, कालभन्दा पर आदिकालीन गुरु; वाचक = प्रणव (ॐ)!" },
      { k: "सम्प्रज्ञात (सबीज ४ तह)", v: "१. सवितर्क (स्थूल) → २. सविचार (सूक्ष्म तन्मात्र) → ३. सानन्द (इन्द्रिय-सत्त्व) → ४. सास्मित (शुद्ध अहङ्कार)।" },
      { k: "असम्प्रज्ञात (निर्बीज)", v: "परवैराग्यद्वारा सबै बीजरूप संस्कार दग्ध; धर्ममेघ समाधि (४.२९) पछि गुणहरूको प्रतिप्रसव = कैवल्य!" },
      { k: "विभूतिपाद सिद्धि (३.३७)", v: "अणिमा आदि अष्टसिद्धि व्युत्थानमा चमत्कार भए पनि समाधि/कैवल्यका लागि विघ्न (उपसर्ग) हुन्!" },
    ],
  },
];

const COMPARE_AXES = [
  {
    axis: "तत्त्वमीमांसा (Ontology)",
    sankhya: "२५ तत्त्व (निरीश्वरवाद — पुरुषबहुत्व र मूल प्रकृति)।",
    yoga: "२६ तत्त्व (सेश्वर साङ्ख्य — २५ + २६औँ विशिष्ट पुरुष ‘ईश्वर’)।" ,
  },
  {
    axis: "ज्ञानमीमांसा (Epistemology)",
    sankhya: "३ प्रमाण (दृष्ट/प्रत्यक्ष, अनुमान, आप्तवचन); बौद्धिक विवेकज्ञानमा जोड।",
    yoga: "३ प्रमाण (प्रत्यक्ष, अनुमान, आगम); चित्तवृत्तिको मनोवैज्ञानिक वर्गीकरण (प्रमाणादि ५ वृत्ति) र ऋतम्भरा प्रज्ञा।",
  },
  {
    axis: "आचार र कैवल्य साधन",
    sankhya: "तत्त्व-चिन्तन र प्रकृति-पुरुष भेदज्ञान (नर्तकी-दर्शकवत् विरक्ति)।",
    yoga: "अष्टाङ्ग योग (यम–नियमदेखि समाधिसम्म), मैत्री–करुणा–मुदिता–उपेक्षा र ईश्वरप्रणिधान।",
  },
];

export function Ep705ExtendedStudio() {
  const [gunaId, setGunaId] = useState(1);
  const [cogStep, setCogStep] = useState(3);
  const [satIdx, setSatIdx] = useState(0);
  const [yogaTab, setYogaTab] = useState(2);
  const [compIdx, setCompIdx] = useState(0);

  const g = GUNA_MODES[gunaId];
  const ym = YOGA_MIND_LAYERS[yogaTab];

  return (
    <div className="space-y-6 mt-6">
      {/* Section 1: Triguna Dynamics + Satkaryavada & Cognition Pipeline */}
      <div id="ep705-triguna-lab" className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Triguna Mixer */}
        <div className="lg:col-span-5 rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              प्रकृति र त्रिगुण सिम्युलेटर (सत्त्व–रज–तम गतिशीलता)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              गुण-अवस्था छानी सृष्टि, चित्त र बुद्धि भावमा पर्ने प्रभाव हेर्नुहोस् :
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {GUNA_MODES.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setGunaId(idx)}
                className={`px-2.5 py-2 rounded-xl text-xs font-bold text-left border transition ${
                  gunaId === idx
                    ? "bg-amber-600 text-white border-amber-600 shadow-xs"
                    : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="space-y-2 pt-1">
            {[
              { name: "सत्त्व (प्रकाश / सुख)", val: g.sattva, bar: "bg-amber-400" },
              { name: "रज (प्रवृत्ति / चञ्चल)", val: g.rajas, bar: "bg-rose-500" },
              { name: "तम (नियम / आवरण)", val: g.tamas, bar: "bg-indigo-600" },
            ].map((b) => (
              <div key={b.name} className="text-xs">
                <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                  <span>{b.name}</span>
                  <span>{b.val}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className={`h-full ${b.bar} transition-all duration-300`} style={{ width: `${b.val}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 p-3 text-xs space-y-1">
            <div className={`font-extrabold ${g.color}`}>{g.nature}</div>
            <div className="text-slate-700 dark:text-slate-300">
              <b>बुद्धि व सृष्टि स्थिति :</b> {g.buddhi}
            </div>
          </div>
        </div>

        {/* Satkaryavada 5 Reasons + 3 Pramana Epistemic Pipeline */}
        <div id="ep705-satkarya-lab" className="scroll-mt-32 lg:col-span-7 rounded-2xl border border-orange-200 dark:border-orange-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-orange-600" />
              साङ्ख्य ज्ञान–प्रक्रिया (३ प्रमाण) र सत्कार्यवादका ५ हेतु (सां.का. ९)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              प्रत्यक्ष ज्ञानका ५ चरण र सत्कार्यवाद तर्कमा क्लिक गरी परीक्षण गर्नुहोस् :
            </p>
          </div>

          {/* 5-Stage Cognition Flow */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-orange-700 dark:text-orange-300 mb-1.5">
              प्रत्यक्ष प्रमाण सिद्धि श्रृंखला (प्रमाता→प्रमाण→प्रमेय→प्रमा)
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {COGNITION_STEPS.map((st, idx) => (
                <button
                  key={st.title}
                  type="button"
                  onClick={() => setCogStep(idx)}
                  className={`p-2 rounded-xl border text-center transition ${
                    cogStep === idx
                      ? "bg-orange-600 text-white border-orange-600 shadow-xs"
                      : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  <div className="text-[11px] font-extrabold leading-tight">{st.title}</div>
                  <div className={`text-[9.5px] mt-0.5 ${cogStep === idx ? "text-orange-100" : "text-slate-500"}`}>
                    {st.role}
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-2 rounded-xl bg-orange-50/70 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 p-2.5 text-xs text-slate-800 dark:text-slate-200">
              <b>{COGNITION_STEPS[cogStep].title} :</b> {COGNITION_STEPS[cogStep].detail}
            </div>
          </div>

          {/* 5 Satkaryavada Arguments */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-1.5">
              सत्कार्यवादका ५ प्रमाण (क्लिक गरी उदाहरण हेर्नुहोस्)
            </div>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {SATKARYA_REASONS.map((r, i) => (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => setSatIdx(i)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                    satIdx === i
                      ? "bg-indigo-600 text-white"
                      : "bg-indigo-50 dark:bg-indigo-950/30 text-indigo-800 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-800"
                  }`}
                >
                  {r.key}
                </button>
              ))}
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-2.5 text-xs text-slate-800 dark:text-slate-200">
              <b>{SATKARYA_REASONS[satIdx].key} ({SATKARYA_REASONS[satIdx].en}) :</b>{" "}
              {SATKARYA_REASONS[satIdx].ex}
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Yoga Chitta-Vritti-Klesha-Samadhi + Unit 3 Comparator */}
      <div id="ep705-yoga-mind-lab" className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            एकाइ २ : चित्तभूमि, ५ चित्तवृत्ति, पञ्चक्लेश, ईश्वर र समाधि ड्यासबोर्ड
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {YOGA_MIND_LAYERS.map((tab, i) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setYogaTab(i)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  yogaTab === i
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                }`}
              >
                {tab.tab}
              </button>
            ))}
          </div>
          <div className="space-y-2">
            {ym.items.map((it) => (
              <div
                key={it.k}
                className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-800/50 p-2.5 text-xs"
              >
                <span className="font-extrabold text-emerald-900 dark:text-emerald-200 mr-1.5">
                  {it.k} :
                </span>
                <span className="text-slate-800 dark:text-slate-200">{it.v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Unit 3 Sankhya vs Yoga Interactive Comparison */}
        <div id="ep705-compare-lab" className="scroll-mt-32 lg:col-span-5 rounded-2xl border border-indigo-200 dark:border-indigo-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <GitCompare className="w-4 h-4 text-indigo-600" />
            एकाइ ३ : साङ्ख्य vs योग तुलनात्मक कम्पास
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {COMPARE_AXES.map((c, i) => (
              <button
                key={c.axis}
                type="button"
                onClick={() => setCompIdx(i)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                  compIdx === i
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                {c.axis.split("(")[0]}
              </button>
            ))}
          </div>
          <div className="space-y-2.5">
            <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border-l-4 border-amber-500 p-3 text-xs">
              <div className="font-extrabold text-amber-900 dark:text-amber-200">
                साङ्ख्य (निरीश्वर / ज्ञानमार्ग) :
              </div>
              <p className="mt-0.5 text-slate-800 dark:text-slate-200">
                {COMPARE_AXES[compIdx].sankhya}
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border-l-4 border-emerald-500 p-3 text-xs">
              <div className="font-extrabold text-emerald-900 dark:text-emerald-200">
                योग (सेश्वर / क्रियात्मक अभ्यास) :
              </div>
              <p className="mt-0.5 text-slate-800 dark:text-slate-200">
                {COMPARE_AXES[compIdx].yoga}
              </p>
            </div>
            <div className="rounded-xl bg-slate-100 dark:bg-slate-800/70 p-2.5 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              साझा आधार : प्रकृति–पुरुष द्वैत, त्रिगुण सत्कार्यवाद, ३ प्रमाण, दुःखत्रय निवृत्ति (कैवल्य)।
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
