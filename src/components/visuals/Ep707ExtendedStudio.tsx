"use client";

import React, { useState } from "react";
import { BookOpen, Compass, GitCompare, Layers, Sparkles } from "lucide-react";

const PRAMANA_6 = [
  { id: "pratyaksha", name: "१. प्रत्यक्ष", detail: "इन्द्रियार्थ-सन्निकर्षज ज्ञान (सत्-सम्प्रयोग); निर्विकल्पक र सविकल्पक भेद (सबैले मान्दछन्)।" },
  { id: "anumana", name: "२. अनुमान", detail: "व्याप्तिज्ञानद्वारा साध्यको परोक्ष बोध (दृष्ट वा सामान्यतोदृष्ट; भाट्ट ३ अवयव वा पञ्चावयव)।" },
  { id: "upamana", name: "३. उपमान", detail: "समानताको ज्ञान (‘गाईजस्तो नीलगाई’ देखेर पहिले देखेको गाई र नीलगाईको सादृश्य स्मरण!) — न्यायभन्दा अलि फरक!" },
  { id: "shabda", name: "४. शब्द (अपौरुषेय वेद)", detail: "शब्द-अर्थ नित्य र स्वाभाविक (औत्पत्तिक सूत्र); वेद कर्तारहित अपौरुषेय भएकाले स्वतःप्रामाण्य!" },
  { id: "arthapatti", name: "५. अर्थापत्ति", detail: "दुई अपवादबीचको विरोध टार्न कल्पिने अर्थ: ‘मोटो देवदत्त दिउँसो खाँदैन → तसर्थ राति खान्छ!’ (दृष्ट र श्रुत २ भेद)।" },
  { id: "anupalabdhi", name: "६. अनुपलब्धि (भाट्ट विशेष)", detail: "योग्य वस्तु नदेखिँदा अभावको ज्ञान (‘भुइँमा घैँटो छैन’)। कुमारिल र अद्वैतले मान्छन्; प्रभाकरले अस्वीकार गर्छन्!" },
];

const VAKYA_5 = [
  { k: "१. विधि (आदेश)", v: "यज्ञ-कर्ममा प्रवृत्त गराउने मुख्य वाक्य (‘स्वर्गकामो यजेत’) — उत्पत्ति, विनियोग, प्रयोग र अधिकार ४ भेद।" },
  { k: "२. मन्त्र", v: "यज्ञ अनुष्ठानका क्रममा अनुष्ठेय अर्थ स्मरण गराउने ऋचा र यजुः मन्त्रहरू।" },
  { k: "३. नामधेय", v: "यज्ञको विशिष्ट नाम बुझाउने वाक्य (‘उद्भिदा यजेत पशुकामः’, ‘श्येनेन अभिचरन् यजेत’)।" },
  { k: "४. निषेध", v: "अनिष्ट र पाप कर्मबाट रोक्ने वाक्य (‘न कलञ्जं भक्षयेत्’ — मदिरा-मांस निषेध)।" },
  { k: "५. अर्थवाद", v: "विधिको प्रशंसा वा निषेधको निन्दा गरी प्रवृत्त गराउने स्तुति वाक्य (‘वायव्यं श्वेतमालभेत भूतिकामः’)।" },
];

const PANCHAKOSHA = [
  { name: "१. अन्नमय कोश", body: "स्थूल शरीर (पञ्चीकृत भूत)", desc: "अन्न र भौतिक तत्त्वबाट बनेको दृश्य शरीर — जाग्रत अवस्था (विश्व)।" },
  { name: "२. प्राणमय कोश", body: "सूक्ष्म शरीर (५ प्राण + ५ कर्मेन्द्रिय)", desc: "प्राण–अपान–व्यान–उदान–समानद्वारा जीवन क्रिया सञ्चालन।" },
  { name: "३. मनोमय कोश", body: "सूक्ष्म शरीर (मन + ५ ज्ञानेन्द्रिय)", desc: "सङ्कल्प–विकल्प, राग–द्वेष र इच्छा–सञ्चारको तह।" },
  { name: "४. विज्ञानमय कोश", body: "सूक्ष्म शरीर (बुद्धि + ५ ज्ञानेन्द्रिय)", desc: "निश्चयात्मक बुद्धि र कर्तृत्व अभिमान (अहङ्कार) को तह — स्वप्न (तैजस)।" },
  { name: "५. आनन्दमय कोश", body: "कारण शरीर (अविद्या/सुषुप्ति)", desc: "सत्त्वप्रधान सुखको अनुभूति (सुषुप्तिमा आभास — प्राज्ञ), तर अझै ब्रह्मभन्दा भिन्न कोश!" },
];

const MAHAVAKYAS = [
  { veda: "ऋग्वेद (ऐतरेय उ.)", vakya: "प्रज्ञानं ब्रह्म", meaning: "विशुद्ध चैतन्य/ज्ञान नै ब्रह्म हो (लक्षण वाक्य)।" },
  { veda: "यजुर्वेद (बृहदारण्यक उ.)", vakya: "अहं ब्रह्मास्मि", meaning: "म (प्रत्यगात्मा) नै साक्षात् ब्रह्म हुँ (अनुभव वाक्य)।" },
  { veda: "सामवेद (छान्दोग्य उ.)", vakya: "तत्त्वमसि", meaning: "हे श्वेतकेतु! त्यो परमसत्य (तत्) तिमी (त्वम्) नै हौ (उपदेश वाक्य — भागत्यागलक्षणा!)।" },
  { veda: "अथर्ववेद (माण्डूक्य उ.)", vakya: "अयमात्मा ब्रह्म", meaning: "यो अन्तर्यामी आत्मा नै अनन्त ब्रह्म हो (साक्षात्कार वाक्य)।" },
];

export function Ep707ExtendedStudio() {
  const [pramIdx, setPramIdx] = useState(4);
  const [vakMode, setVakMode] = useState<"abhi" | "anvi">("abhi");
  const [khyatiMode, setKhyatiMode] = useState<"akhyati" | "viparita" | "anirvachaniya">("anirvachaniya");
  const [mayaPower, setMayaPower] = useState<"avarana" | "vikshepa">("avarana");
  const [koshaIdx, setKoshaIdx] = useState(0);
  const [compTab, setCompTab] = useState<"metaphysics" | "epistemology" | "liberation">("metaphysics");

  return (
    <div className="space-y-6 mt-6">
      {/* 1. Mimamsa 6 Pramanas + Apurva + Vakyabodha & Khyati */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div id="ep707-pramana-apurva-lab" className="scroll-mt-32 lg:col-span-6 rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-rose-600" />
              पूर्वमीमांसा ६ प्रमाण, स्वतःप्रामाण्य र ४-तह अपूर्व पुल
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              कुनै प्रमाणमा क्लिक गरी विवरण हेर्नुहोस् (प्रभाकरमा #६ अनुपलब्धि अस्वीकृत छ) :
            </p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {PRAMANA_6.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPramIdx(idx)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                    pramIdx === idx
                      ? "bg-rose-600 text-white"
                      : "bg-rose-50 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-800"
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
            <div className="mt-2 rounded-xl bg-rose-50/80 dark:bg-rose-950/35 border-l-4 border-rose-600 p-3 text-xs text-slate-800 dark:text-slate-200">
              <div className="font-extrabold text-rose-900 dark:text-rose-200">
                {PRAMANA_6[pramIdx].name}
              </div>
              <p className="mt-0.5 leading-relaxed">{PRAMANA_6[pramIdx].detail}</p>
              <div className="mt-1.5 pt-1.5 border-t border-rose-200/70 dark:border-rose-800/50 text-[11px] font-semibold text-rose-800 dark:text-rose-300">
                स्वतःप्रामाण्यवाद : ज्ञान उत्पन्न हुनासाथ स्वतः सत्य (प्रमाण) हुन्छ — दोष देखिए मात्र पछि अप्रामाण्य (परतः) ठहर्छ!
              </div>
            </div>
          </div>

          {/* 4-Stage Apurva + 5 Adhikarana + 5 Vakya */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
            <div className="text-xs font-extrabold text-slate-900 dark:text-white">
              अपूर्व (कर्म–फल जोड्ने ४ तह) र ५ वैदिक वाक्य भेद
            </div>
            <div className="grid grid-cols-4 gap-1.5 text-center text-[10.5px] font-bold">
              <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200">
                १. उत्पत्त्यपूर्व
                <div className="font-normal text-[9.5px] mt-0.5">प्रत्येक मन्त्र-दानबाट</div>
              </div>
              <div className="p-2 rounded-xl bg-orange-100 dark:bg-orange-950/50 text-orange-900 dark:text-orange-200">
                २. अङ्गापूर्व
                <div className="font-normal text-[9.5px] mt-0.5">प्रयाज आदि अङ्गकर्म</div>
              </div>
              <div className="p-2 rounded-xl bg-rose-100 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200">
                ३. प्रधानापूर्व
                <div className="font-normal text-[9.5px] mt-0.5">मुख्य याग सम्पन्न</div>
              </div>
              <div className="p-2 rounded-xl bg-emerald-600 text-white">
                ४. फलापूर्व
                <div className="font-normal text-[9.5px] mt-0.5">स्वर्ग फल प्रदान</div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
              {VAKYA_5.map((v) => (
                <div key={v.k} className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2">
                  <span className="font-bold text-slate-900 dark:text-white">{v.k} : </span>
                  <span className="text-slate-700 dark:text-slate-300">{v.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vakyarthabodha Debate & Khyativada */}
        <div id="ep707-vakya-khyati-lab" className="scroll-mt-32 lg:col-span-6 rounded-2xl border border-purple-200 dark:border-purple-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-4">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                शाब्दबोध द्वन्द्व : अभिहितान्वय vs अन्विताभिधान (‘गाम् आनय’)
              </h3>
              <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setVakMode("abhi")}
                  className={`px-2.5 py-1 rounded-lg ${vakMode === "abhi" ? "bg-rose-600 text-white" : "text-slate-600 dark:text-slate-300"}`}
                >
                  भाट्ट (अभिहितान्वय)
                </button>
                <button
                  type="button"
                  onClick={() => setVakMode("anvi")}
                  className={`px-2.5 py-1 rounded-lg ${vakMode === "anvi" ? "bg-purple-600 text-white" : "text-slate-600 dark:text-slate-300"}`}
                >
                  प्रभाकर (अन्विताभिधान)
                </button>
              </div>
            </div>

            {vakMode === "abhi" ? (
              <div className="mt-2.5 rounded-xl bg-rose-50/80 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800 p-3 text-xs space-y-1.5">
                <div className="font-extrabold text-rose-900 dark:text-rose-200">
                  अभिहितान्वयवाद (कुमारिल भट्ट) — २ चरणको प्रक्रिया :
                </div>
                <div className="flex flex-wrap items-center gap-1.5 font-bold text-[11px]">
                  <span className="px-2 py-1 rounded bg-white dark:bg-slate-800 border">१. ‘गाम्’ (अलग अर्थ) + ‘आनय’ (अलग अर्थ)</span>
                  <span>→</span>
                  <span className="px-2 py-1 rounded bg-rose-600 text-white">२. आकाङ्क्षा–योग्यता–सन्निधि (तात्पर्य लक्षणा) ले अन्वय = ‘गाई ल्याऊ!’</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300">
                  पहिले प्रत्येक शब्दले आफ्नो स्वतन्त्र (अभिहित) अर्थ दिन्छ; पछि वाक्यार्थमा ती आपसमा जोडिन्छन् (अन्वय)। न्याय दर्शनले पनि यही मत मान्दछ!
                </p>
              </div>
            ) : (
              <div className="mt-2.5 rounded-xl bg-purple-50/80 dark:bg-purple-950/35 border border-purple-200 dark:border-purple-800 p-3 text-xs space-y-1.5">
                <div className="font-extrabold text-purple-900 dark:text-purple-200">
                  अन्विताभिधानवाद (प्रभाकर मिश्र) — १ एकीकृत प्रक्रिया :
                </div>
                <div className="flex flex-wrap items-center gap-1.5 font-bold text-[11px]">
                  <span className="px-2 py-1 rounded bg-purple-600 text-white">क्रिया/नियोग (‘आनय’) सँग जोडिएरै (अन्वित) शब्दले एकैचोटि वाक्यार्थ दिन्छ!</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300">
                  बालकले ठूलाको व्यवहार (‘गाई ल्याऊ’ → गाई ल्याएको क्रिया) बाटै शब्दको अर्थ क्रिया-सन्दर्भमा सिक्छ; त्यसैले वाक्य बाहिर शब्दको अर्थ अधुरो हुन्छ!
                </p>
              </div>
            )}
          </div>

          {/* Khyativada Error Theory */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="text-xs font-extrabold text-slate-900 dark:text-white mb-1.5">
              भ्रम-व्याख्या (ख्यातिवाद) — ‘सीपमा चाँदी देख्नु’ कसरी सम्भव हुन्छ?
            </div>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {[
                ["akhyati", "प्रभाकर : अख्यातिवाद"],
                ["viparita", "कुमारिल : विपरीतख्याति"],
                ["anirvachaniya", "अद्वैत : अनिर्वचनीयख्याति"],
              ].map(([id, lbl]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setKhyatiMode(id as typeof khyatiMode)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                    khyatiMode === id
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/35 border border-indigo-200 dark:border-indigo-800 p-3 text-xs text-slate-800 dark:text-slate-200">
              {khyatiMode === "akhyati" && (
                <span><b>अख्यातिवाद :</b> ज्ञान कहिल्यै गलत हुँदैन! आँखाले सीप देख्यो (प्रत्यक्ष) र मनले चाँदी सम्झ्यो (स्मृति); केवल ‘यी दुई फरक हुन्’ भन्ने विवेक नभएको (अख्याति) मात्र हो।</span>
              )}
              {khyatiMode === "viparita" && (
                <span><b>विपरीतख्यातिवाद :</b> पसलको असली चाँदी अगाडि रहेको असली सीपमा उल्टो गरी आरोपित भयो (सत्को अन्यथा भान — न्यायको अन्यथाख्याति सरह)।</span>
              )}
              {khyatiMode === "anirvachaniya" && (
                <span><b>अनिर्वचनीयख्याति (अद्वैत) :</b> त्यो प्रातिभासिक चाँदी न ‘सत्’ हो (बाधित भयो), न ‘असत्’ हो (प्रत्यक्ष देखियो), न दुवै हो → मायाजन्य अनिर्वचनीय सृष्टि!</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Advaita Maya-Adhyasa + Panchakosha + Mahavakyas + Mimamsa vs Vedanta Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Maya, Adhyasa, Panchakosha & Mahavakyas */}
        <div id="ep707-maya-kosha-lab" className="scroll-mt-32 lg:col-span-7 rounded-2xl border border-teal-200 dark:border-teal-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-600" />
              अद्वैत वेदान्त : मायाका २ शक्ति (अध्यास), पञ्चकोश र ४ महावाक्य
            </h3>
            <div className="flex flex-wrap gap-1.5 my-2">
              <button
                type="button"
                onClick={() => setMayaPower("avarana")}
                className={`px-3 py-1 rounded-xl text-xs font-bold ${
                  mayaPower === "avarana"
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                }`}
              >
                १. आवरण शक्ति (Veiling Power)
              </button>
              <button
                type="button"
                onClick={() => setMayaPower("vikshepa")}
                className={`px-3 py-1 rounded-xl text-xs font-bold ${
                  mayaPower === "vikshepa"
                    ? "bg-teal-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                }`}
              >
                २. विक्षेप शक्ति (Projecting Power)
              </button>
            </div>
            <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800 p-3 text-xs text-slate-800 dark:text-slate-200">
              {mayaPower === "avarana" ? (
                <span><b>आवरण शक्ति :</b> सानो बादलले सूर्य र अँध्यारोले डोरीको वास्तविक रूप ढाकेझैँ जीवको असङ्ग अद्वैत ब्रह्म-स्वरूपलाई छोपिदिने तमोगुण-प्रधान शक्ति।</span>
              ) : (
                <span><b>विक्षेप शक्ति :</b> ढाकिएको डोरीमा सर्प खडा गरेझैँ ब्रह्ममा सूक्ष्म–स्थूल ब्रह्माण्ड, जीव र शरीर-इन्द्रिय प्रपञ्च प्रक्षेपण गर्ने रजोगुण-प्रधान शक्ति (अध्यास = अतस्मिंस्तद्बुद्धिः)!</span>
              )}
            </div>
          </div>

          {/* Panchakosha Layers */}
          <div>
            <div className="text-xs font-extrabold text-slate-900 dark:text-white mb-1.5">
              पञ्चकोश र शरीरत्रय (स्थूल → सूक्ष्म → कारण) — तहमा क्लिक गर्नुहोस् :
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {PANCHAKOSHA.map((k, idx) => (
                <button
                  key={k.name}
                  type="button"
                  onClick={() => setKoshaIdx(idx)}
                  className={`p-2 rounded-xl border text-center text-[11px] font-bold transition ${
                    koshaIdx === idx
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {k.name}
                </button>
              ))}
            </div>
            <div className="mt-2 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 p-2.5 text-xs">
              <b>{PANCHAKOSHA[koshaIdx].name} ({PANCHAKOSHA[koshaIdx].body}) :</b>{" "}
              {PANCHAKOSHA[koshaIdx].desc}
            </div>
          </div>

          {/* 4 Mahavakyas */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            {MAHAVAKYAS.map((m) => (
              <div
                key={m.vakya}
                className="rounded-xl bg-amber-50/90 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-2.5 text-xs"
              >
                <div className="text-[10px] font-bold text-amber-800 dark:text-amber-300">{m.veda}</div>
                <div className="shloka-text font-extrabold text-slate-900 dark:text-white my-0.5">{m.vakya}</div>
                <div className="text-[10.5px] text-slate-700 dark:text-slate-300 leading-snug">{m.meaning}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Unit 3 Mimamsa vs Vedanta Comparison */}
        <div id="ep707-compare-lab" className="scroll-mt-32 lg:col-span-5 rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <GitCompare className="w-4 h-4 text-amber-600" />
            एकाइ ३ : पूर्वमीमांसा र वेदान्त तुलना (एकशास्त्र vs भिन्नशास्त्र)
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {[
              ["metaphysics", "तत्त्व र ईश्वर"],
              ["epistemology", "ज्ञान र वाक्य"],
              ["liberation", "कर्म, ज्ञान र मोक्ष"],
            ].map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                onClick={() => setCompTab(id as typeof compTab)}
                className={`px-3 py-1 rounded-xl text-xs font-bold ${
                  compTab === id
                    ? "bg-amber-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          {compTab === "metaphysics" && (
            <div className="space-y-2 text-xs">
              <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 p-3 border-l-4 border-rose-500">
                <b>पूर्वमीमांसा :</b> बहुलवादी यथार्थवाद (जगत् अनादि प्रवाह-नित्य सत्य); निरीश्वरवाद — कर्म र अपूर्वले नै फल दिन्छ।
              </div>
              <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 p-3 border-l-4 border-teal-500">
                <b>अद्वैत वेदान्त :</b> अद्वैत ब्रह्म (अभिन्न निमित्तोपादान कारण); जगत् मायाको विवर्त; वैष्णव वेदान्तमा सगुण ब्रह्म (नारायण/कृष्ण)।
              </div>
            </div>
          )}

          {compTab === "epistemology" && (
            <div className="space-y-2 text-xs">
              <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 p-3 border-l-4 border-rose-500">
                <b>पूर्वमीमांसा :</b> कार्यपरक/विधिवाक्य प्रधान (‘आम्नायस्य क्रियार्थत्वात्’); ६ वा ५ प्रमाण, स्वतःप्रामाण्य।
              </div>
              <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 p-3 border-l-4 border-teal-500">
                <b>वेदान्त :</b> सिद्धार्थ वाक्य / महावाक्य प्रधान (‘तत्त्वमसि’); व्यावहारिकमा ‘व्यवहारे भाट्टनयः’ (६ प्रमाण) स्वीकार।
              </div>
            </div>
          )}

          {compTab === "liberation" && (
            <div className="space-y-2 text-xs">
              <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 p-3 border-l-4 border-rose-500">
                <b>पूर्वमीमांसा :</b> नित्य-नैमित्तिक कर्म गर्दै काम्य-निषिद्ध त्याग → अपूर्वद्वारा दुःखशून्य मोक्ष (स्वर्ग = अभ्युदय)।
              </div>
              <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 p-3 border-l-4 border-teal-500">
                <b>वेदान्त :</b> कर्म चित्तशुद्धिका लागि मात्र (‘आरादुपकारक’); साक्षात् मोक्ष केवल ब्रह्मज्ञान (श्रवण–मनन–निदिध्यासन) → जीवन्मुक्ति र विदेहमुक्ति!
              </div>
            </div>
          )}

          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 text-xs flex items-start gap-2">
            <BookOpen className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <b>साझा सूत्र :</b> रामानुज (शारीरकमीमांसा) अनुसार दुवै वेदका <b>एकशास्त्र</b> (पूर्व-उत्तर खण्ड) हुन्; शङ्कर अनुसार अधिकारी-फल भेदले <b>भिन्नशास्त्र</b> हुन्।
            </div>
          </div>

          <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-2.5 text-[11px] font-semibold flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-amber-600 shrink-0" />
            अधिकरण ५ अङ्ग : विषय → विशय (संशय) → पूर्वपक्ष → उत्तर/सिद्धान्त → निर्णय!
          </div>
        </div>
      </div>
    </div>
  );
}
