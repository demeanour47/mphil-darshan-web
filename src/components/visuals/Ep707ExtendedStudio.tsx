"use client";

import React, { useState } from "react";
import { BookOpen, Compass, GitCompare, Layers, Sparkles } from "lucide-react";
import { useSiteLanguage } from "@/lib/storage";

const PRAMANA_6 = [
  { id: "pratyaksha", nameNe: "१. प्रत्यक्ष", nameEn: "1. Perception", detailNe: "इन्द्रियार्थ-सन्निकर्षज ज्ञान (सत्-सम्प्रयोग); निर्विकल्पक र सविकल्पक भेद (सबैले मान्दछन्)।", detailEn: "Sense-object contact cognition (both indeterminate and determinate); accepted by all." },
  { id: "anumana", nameNe: "२. अनुमान", nameEn: "2. Inference", detailNe: "व्याप्तिज्ञानद्वारा साध्यको परोक्ष बोध (दृष्ट वा सामान्यतोदृष्ट; भाट्ट ३ अवयव वा पञ्चावयव)।", detailEn: "Indirect knowledge through invariable concomitance (Vyapti); Bhatta uses 3-membered syllogism." },
  { id: "upamana", nameNe: "३. उपमान", nameEn: "3. Comparison", detailNe: "समानताको ज्ञान (‘गाईजस्तो नीलगाई’ देखेर पहिले देखेको गाई र नीलगाईको सादृश्य स्मरण!) — न्यायभन्दा अलि फरक!", detailEn: "Knowledge of similarity: seeing a wild cow ('Gavaya') reminds one that the remembered domestic cow resembles it (unlike Nyaya's naming rule)." },
  { id: "shabda", nameNe: "४. शब्द (अपौरुषेय वेद)", nameEn: "4. Verbal Testimony", detailNe: "शब्द-अर्थ नित्य र स्वाभाविक (औत्पत्तिक सूत्र); वेद कर्तारहित अपौरुषेय भएकाले स्वतःप्रामाण्य!", detailEn: "Word-meaning relation is eternal; the Vedas are authorless (Apaurusheya) and therefore intrinsically valid." },
  { id: "arthapatti", nameNe: "५. अर्थापत्ति", nameEn: "5. Postulation", detailNe: "दुई अपवादबीचको विरोध टार्न कल्पिने अर्थ: ‘मोटो देवदत्त दिउँसो खाँदैन → तसर्थ राति खान्छ!’ (दृष्ट र श्रुत २ भेद)।", detailEn: "Necessary presumption resolving conflict: 'Fat Devadatta never eats by day -> therefore he eats at night!' (Seen vs Heard)." },
  { id: "anupalabdhi", nameNe: "६. अनुपलब्धि (भाट्ट विशेष)", nameEn: "6. Non-apprehension", detailNe: "योग्य वस्तु नदेखिँदा अभावको ज्ञान (‘भुइँमा घैँटो छैन’)। कुमारिल र अद्वैतले मान्छन्; प्रभाकरले अस्वीकार गर्छन्!", detailEn: "Cognizing absence from failing to perceive an otherwise visible pot ('Pot is absent here'). Accepted by Bhatta & Advaita; rejected by Prabhakara!" },
];

const VAKYA_5 = [
  { kNe: "१. विधि (आदेश)", kEn: "1. Vidhi (Injunction)", vNe: "यज्ञ-कर्ममा प्रवृत्त गराउने मुख्य वाक्य (‘स्वर्गकामो यजेत’) — उत्पत्ति, विनियोग, प्रयोग र अधिकार ४ भेद।", vEn: "Primary command prompting ritual duty ('One desiring heaven should sacrifice') — 4 sub-types." },
  { kNe: "२. मन्त्र", kEn: "2. Mantra", vNe: "यज्ञ अनुष्ठानका क्रममा अनुष्ठेय अर्थ स्मरण गराउने ऋचा र यजुः मन्त्रहरू।", vEn: "Vedic hymns recited during rites to remind the performer of the ritual sequence." },
  { kNe: "३. नामधेय", kEn: "3. Namadheya", vNe: "यज्ञको विशिष्ट नाम बुझाउने वाक्य (‘उद्भिदा यजेत पशुकामः’, ‘श्येनेन अभिचरन् यजेत’) ।", vEn: "Proper names identifying specific rituals (e.g., Udbhida, Shyena sacrifices)." },
  { kNe: "४. निषेध", kEn: "4. Nishedha", vNe: "अनिष्ट र पाप कर्मबाट रोक्ने वाक्य (‘न कलञ्जं भक्षयेत्’ — मदिरा-मांस निषेध)।", vEn: "Prohibitions restraining from harmful/sinful acts ('Do not eat tainted meat')." },
  { kNe: "५. अर्थवाद", kEn: "5. Arthavada", vNe: "विधिको प्रशंसा वा निषेधको निन्दा गरी प्रवृत्त गराउने स्तुति वाक्य (‘वायव्यं श्वेतमालभेत भूतिकामः’) ।", vEn: "Explanatory praise/blame statements motivating adherence to injunctions/prohibitions." },
];

const PANCHAKOSHA = [
  { nameNe: "१. अन्नमय कोश", nameEn: "1. Annamaya (Food)", bodyNe: "स्थूल शरीर (पञ्चीकृत भूत)", bodyEn: "Gross Physical Body", descNe: "अन्न र भौतिक तत्त्वबाट बनेको दृश्य शरीर — जाग्रत अवस्था (विश्व)।", descEn: "Visible physical body sustained by food; corresponds to waking state (Vishva)." },
  { nameNe: "२. प्राणमय कोश", nameEn: "2. Pranamaya (Vital)", bodyNe: "सूक्ष्म शरीर (५ प्राण + ५ कर्मेन्द्रिय)", bodyEn: "Subtle Body (5 Pranas + 5 Action)", descNe: "प्राण–अपान–व्यान–उदान–समानद्वारा जीवन क्रिया सञ्चालन।", descEn: "Sustains biological life via 5 vital energies and 5 motor faculties." },
  { nameNe: "३. मनोमय कोश", nameEn: "3. Manomaya (Mental)", bodyNe: "सूक्ष्म शरीर (मन + ५ ज्ञानेन्द्रिय)", bodyEn: "Subtle Body (Mind + 5 Senses)", descNe: "सङ्कल्प–विकल्प, राग–द्वेष र इच्छा–सञ्चारको तह।", descEn: "Layer of deliberation, emotions, attachment-aversion, and sense processing." },
  { nameNe: "४. विज्ञानमय कोश", nameEn: "4. Vijnanamaya (Intellect)", bodyNe: "सूक्ष्म शरीर (बुद्धि + ५ ज्ञानेन्द्रिय)", bodyEn: "Subtle Body (Intellect + 5 Senses)", descNe: "निश्चयात्मक बुद्धि र कर्तृत्व अभिमान (अहङ्कार) को तह — स्वप्न (तैजस)।", descEn: "Faculty of decision and agent-ego (ahamkara); active in dreaming state (Taijasa)." },
  { nameNe: "५. आनन्दमय कोश", nameEn: "5. Anandamaya (Bliss)", bodyNe: "कारण शरीर (अविद्या/सुषुप्ति)", bodyEn: "Causal Body (Avidya / Deep Sleep)", descNe: "सत्त्वप्रधान सुखको अनुभूति (सुषुप्तिमा आभास — प्राज्ञ), तर अझै ब्रह्मभन्दा भिन्न कोश!", descEn: "Experiences reflected joy in deep sleep (Prajna), yet still a veil short of non-dual Brahman!" },
];

const MAHAVAKYAS = [
  { vedaNe: "ऋग्वेद (ऐतरेय उ.)", vedaEn: "Rigveda (Aitareya Up.)", vakya: "प्रज्ञानं ब्रह्म", meaningNe: "विशुद्ध चैतन्य/ज्ञान नै ब्रह्म हो (लक्षण वाक्य)।", meaningEn: "Pure Consciousness is Brahman (Definitional statement)." },
  { vedaNe: "यजुर्वेद (बृहदारण्यक उ.)", vedaEn: "Yajurveda (Brihadaranyaka)", vakya: "अहं ब्रह्मास्मि", meaningNe: "म (प्रत्यगात्मा) नै साक्षात् ब्रह्म हुँ (अनुभव वाक्य)।", meaningEn: "I (Inner Self) am Brahman (Experiential statement)." },
  { vedaNe: "सामवेद (छान्दोग्य उ.)", vedaEn: "Samaveda (Chandogya)", vakya: "तत्त्वमसि", meaningNe: "हे श्वेतकेतु! त्यो परमसत्य (तत्) तिमी (त्वम्) नै हौ (उपदेश वाक्य — भागत्यागलक्षणा!)।", meaningEn: "That Thou Art (Teaching statement — resolved via shared-essence implication!)." },
  { vedaNe: "अथर्ववेद (माण्डूक्य उ.)", vedaEn: "Atharvaveda (Mandukya)", vakya: "अयमात्मा ब्रह्म", meaningNe: "यो अन्तर्यामी आत्मा नै अनन्त ब्रह्म हो (साक्षात्कार वाक्य)।", meaningEn: "This Self is Brahman (Direct Realization statement)." },
];

export function Ep707ExtendedStudio() {
  const { isEn } = useSiteLanguage();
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
              {isEn
                ? "Purva Mimamsa: 6 Pramanas, Intrinsic Validity & 4-Level Apurva Bridge"
                : "पूर्वमीमांसा ६ प्रमाण, स्वतःप्रामाण्य र ४-तह अपूर्व पुल"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEn
                ? "Click a Pramana to inspect (#6 Anupalabdhi is rejected by Prabhakara):"
                : "कुनै प्रमाणमा क्लिक गरी विवरण हेर्नुहोस् (प्रभाकरमा #६ अनुपलब्धि अस्वीकृत छ) :"}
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
                  {isEn ? p.nameEn : p.nameNe}
                </button>
              ))}
            </div>
            <div className="mt-2 rounded-xl bg-rose-50/80 dark:bg-rose-950/35 border-l-4 border-rose-600 p-3 text-xs text-slate-800 dark:text-slate-200">
              <div className="font-extrabold text-rose-900 dark:text-rose-200">
                {isEn ? PRAMANA_6[pramIdx].nameEn : PRAMANA_6[pramIdx].nameNe}
              </div>
              <p className="mt-0.5 leading-relaxed">
                {isEn ? PRAMANA_6[pramIdx].detailEn : PRAMANA_6[pramIdx].detailNe}
              </p>
              <div className="mt-1.5 pt-1.5 border-t border-rose-200/70 dark:border-rose-800/50 text-[11px] font-semibold text-rose-800 dark:text-rose-300">
                {isEn
                  ? "Svatah-Pramanyavada: Every cognition arises inherently valid (true); falsity is discovered only later from external defects (Paratah)!"
                  : "स्वतःप्रामाण्यवाद : ज्ञान उत्पन्न हुनासाथ स्वतः सत्य (प्रमाण) हुन्छ — दोष देखिए मात्र पछि अप्रामाण्य (परतः) ठहर्छ!"}
              </div>
            </div>
          </div>

          {/* 4-Stage Apurva + 5 Adhikarana + 5 Vakya */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
            <div className="text-xs font-extrabold text-slate-900 dark:text-white">
              {isEn
                ? "Unseen Potency (4 Levels of Apurva) & 5 Vedic Sentence Types"
                : "अपूर्व (कर्म–फल जोड्ने ४ तह) र ५ वैदिक वाक्य भेद"}
            </div>
            <div className="grid grid-cols-4 gap-1.5 text-center text-[10.5px] font-bold">
              <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200">
                {isEn ? "1. Utpattyapurva" : "१. उत्पत्त्यपूर्व"}
                <div className="font-normal text-[9.5px] mt-0.5">{isEn ? "Each mantra/offering" : "प्रत्येक मन्त्र-दानबाट"}</div>
              </div>
              <div className="p-2 rounded-xl bg-orange-100 dark:bg-orange-950/50 text-orange-900 dark:text-orange-200">
                {isEn ? "2. Angapurva" : "२. अङ्गापूर्व"}
                <div className="font-normal text-[9.5px] mt-0.5">{isEn ? "Subordinate rites" : "प्रयाज आदि अङ्गकर्म"}</div>
              </div>
              <div className="p-2 rounded-xl bg-rose-100 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200">
                {isEn ? "3. Pradhanapurva" : "३. प्रधानापूर्व"}
                <div className="font-normal text-[9.5px] mt-0.5">{isEn ? "Principal rite" : "मुख्य याग सम्पन्न"}</div>
              </div>
              <div className="p-2 rounded-xl bg-emerald-600 text-white">
                {isEn ? "4. Phalapurva" : "४. फलापूर्व"}
                <div className="font-normal text-[9.5px] mt-0.5">{isEn ? "Yields heaven fruit" : "स्वर्ग फल प्रदान"}</div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
              {VAKYA_5.map((v) => (
                <div key={v.kEn} className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2">
                  <span className="font-bold text-slate-900 dark:text-white">{isEn ? v.kEn : v.kNe}: </span>
                  <span className="text-slate-700 dark:text-slate-300">{isEn ? v.vEn : v.vNe}</span>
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
                {isEn
                  ? "Sentence Meaning Debate: Abhihitanvaya vs. Anvitabhidhana ('Gam Anaya')"
                  : "शाब्दबोध द्वन्द्व : अभिहितान्वय vs अन्विताभिधान (‘गाम् आनय’)"}
              </h3>
              <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setVakMode("abhi")}
                  className={`px-2.5 py-1 rounded-lg ${vakMode === "abhi" ? "bg-rose-600 text-white" : "text-slate-600 dark:text-slate-300"}`}
                >
                  {isEn ? "Bhatta (Abhihitanvaya)" : "भाट्ट (अभिहितान्वय)"}
                </button>
                <button
                  type="button"
                  onClick={() => setVakMode("anvi")}
                  className={`px-2.5 py-1 rounded-lg ${vakMode === "anvi" ? "bg-purple-600 text-white" : "text-slate-600 dark:text-slate-300"}`}
                >
                  {isEn ? "Prabhakara (Anvitabhidhana)" : "प्रभाकर (अन्विताभिधान)"}
                </button>
              </div>
            </div>

            {vakMode === "abhi" ? (
              <div className="mt-2.5 rounded-xl bg-rose-50/80 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800 p-3 text-xs space-y-1.5">
                <div className="font-extrabold text-rose-900 dark:text-rose-200">
                  {isEn ? "Abhihitanvayavada (Kumarila Bhatta) — 2-Step Process:" : "अभिहितान्वयवाद (कुमारिल भट्ट) — २ चरणको प्रक्रिया :"}
                </div>
                <div className="flex flex-wrap items-center gap-1.5 font-bold text-[11px]">
                  <span className="px-2 py-1 rounded bg-white dark:bg-slate-800 border">
                    {isEn ? "1. 'Cow' (separate) + 'Bring' (separate)" : "१. ‘गाम्’ (अलग अर्थ) + ‘आनय’ (अलग अर्थ)"}
                  </span>
                  <span>→</span>
                  <span className="px-2 py-1 rounded bg-rose-600 text-white">
                    {isEn ? "2. Combined via Akanksha-Yogyata-Sannidhi = 'Bring the cow!'" : "२. आकाङ्क्षा–योग्यता–सन्निधि (तात्पर्य लक्षणा) ले अन्वय = ‘गाई ल्याऊ!’"}
                  </span>
                </div>
                <p className="text-slate-700 dark:text-slate-300">
                  {isEn
                    ? "Words first express their isolated meanings, which later syntactically connect into sentence meaning. Nyaya also accepts this two-step view!"
                    : "पहिले प्रत्येक शब्दले आफ्नो स्वतन्त्र (अभिहित) अर्थ दिन्छ; पछि वाक्यार्थमा ती आपसमा जोडिन्छन् (अन्वय)। न्याय दर्शनले पनि यही मत मान्दछ!"}
                </p>
              </div>
            ) : (
              <div className="mt-2.5 rounded-xl bg-purple-50/80 dark:bg-purple-950/35 border border-purple-200 dark:border-purple-800 p-3 text-xs space-y-1.5">
                <div className="font-extrabold text-purple-900 dark:text-purple-200">
                  {isEn ? "Anvitabhidhanavada (Prabhakara) — 1 Unified Step:" : "अन्विताभिधानवाद (प्रभाकर मिश्र) — १ एकीकृत प्रक्रिया :"}
                </div>
                <div className="flex flex-wrap items-center gap-1.5 font-bold text-[11px]">
                  <span className="px-2 py-1 rounded bg-purple-600 text-white">
                    {isEn ? "Words express meanings ALREADY connected to the action ('Bring')!" : "क्रिया/नियोग (‘आनय’) सँग जोडिएरै (अन्वित) शब्दले एकैचोटि वाक्यार्थ दिन्छ!"}
                  </span>
                </div>
                <p className="text-slate-700 dark:text-slate-300">
                  {isEn
                    ? "Children learn word meanings by watching elders obey commands ('Bring the cow!' -> cow arrives); hence words have complete meaning only inside a sentence!"
                    : "बालकले ठूलाको व्यवहार (‘गाई ल्याऊ’ → गाई ल्याएको क्रिया) बाटै शब्दको अर्थ क्रिया-सन्दर्भमा सिक्छ; त्यसैले वाक्य बाहिर शब्दको अर्थ अधुरो हुन्छ!"}
                </p>
              </div>
            )}
          </div>

          {/* Khyativada Error Theory */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="text-xs font-extrabold text-slate-900 dark:text-white mb-1.5">
              {isEn
                ? "Theories of Error (Khyativada) — How do we mistake shell for silver?"
                : "भ्रम-व्याख्या (ख्यातिवाद) — ‘सीपमा चाँदी देख्नु’ कसरी सम्भव हुन्छ?"}
            </div>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {[
                ["akhyati", isEn ? "Prabhakara: Akhyati" : "प्रभाकर : अख्यातिवाद"],
                ["viparita", isEn ? "Kumarila: Viparitakhyati" : "कुमारिल : विपरीतख्याति"],
                ["anirvachaniya", isEn ? "Advaita: Anirvachaniya" : "अद्वैत : अनिर्वचनीयख्याति"],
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
                <span>
                  {isEn ? (
                    <><b>Akhyativada (Non-discrimination):</b> No cognition is strictly wrong! Eyes perceive shining shell; mind remembers silver; error is merely failing to discriminate perception from memory.</>
                  ) : (
                    <><b>अख्यातिवाद :</b> ज्ञान कहिल्यै गलत हुँदैन! आँखाले सीप देख्यो (प्रत्यक्ष) र मनले चाँदी सम्झ्यो (स्मृति); केवल ‘यी दुई फरक हुन्’ भन्ने विवेक नभएको (अख्याति) मात्र हो।</>
                  )}
                </span>
              )}
              {khyatiMode === "viparita" && (
                <span>
                  {isEn ? (
                    <><b>Viparitakhyati (Reversal):</b> Real silver remembered from a market is wrongly attributed to the real shell in front (misreading one real thing as another, similar to Nyaya Anyathakhyati).</>
                  ) : (
                    <><b>विपरीतख्यातिवाद :</b> पसलको असली चाँदी अगाडि रहेको असली सीपमा उल्टो गरी आरोपित भयो (सत्को अन्यथा भान — न्यायको अन्यथाख्याति सरह)।</>
                  )}
                </span>
              )}
              {khyatiMode === "anirvachaniya" && (
                <span>
                  {isEn ? (
                    <><b>Anirvachaniya-khyati (Inexplicable Illusion):</b> The illusory silver is neither real (later sublated), nor strictly unreal (vividly seen), nor both → indefinable product of Maya/Ignorance!</>
                  ) : (
                    <><b>अनिर्वचनीयख्याति (अद्वैत) :</b> त्यो प्रातिभासिक चाँदी न ‘सत्’ हो (बाधित भयो), न ‘असत्’ हो (प्रत्यक्ष देखियो), न दुवै हो → मायाजन्य अनिर्वचनीय सृष्टि!</>
                  )}
                </span>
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
              {isEn
                ? "Advaita Vedanta: 2 Powers of Maya (Adhyasa), 5 Sheaths & 4 Mahavakyas"
                : "अद्वैत वेदान्त : मायाका २ शक्ति (अध्यास), पञ्चकोश र ४ महावाक्य"}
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
                {isEn ? "1. Veiling Power (Avarana)" : "१. आवरण शक्ति (Veiling Power)"}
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
                {isEn ? "2. Projecting Power (Vikshepa)" : "२. विक्षेप शक्ति (Projecting Power)"}
              </button>
            </div>
            <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800 p-3 text-xs text-slate-800 dark:text-slate-200">
              {mayaPower === "avarana" ? (
                <span>
                  {isEn ? (
                    <><b>Veiling Power (Avarana):</b> Just as a small cloud hides the vast sun or darkness hides the rope, Tamas hides the unattached non-dual Self.</>
                  ) : (
                    <><b>आवरण शक्ति :</b> सानो बादलले सूर्य र अँध्यारोले डोरीको वास्तविक रूप ढाकेझैँ जीवको असङ्ग अद्वैत ब्रह्म-स्वरूपलाई छोपिदिने तमोगुण-प्रधान शक्ति।</>
                  )}
                </span>
              ) : (
                <span>
                  {isEn ? (
                    <><b>Projecting Power (Vikshepa):</b> Just as darkness projects a snake onto the veiled rope, Rajas projects the whole world of names, bodies, and dualities onto Brahman (Adhyasa)!</>
                  ) : (
                    <><b>विक्षेप शक्ति :</b> ढाकिएको डोरीमा सर्प खडा गरेझैँ ब्रह्ममा सूक्ष्म–स्थूल ब्रह्माण्ड, जीव र शरीर-इन्द्रिय प्रपञ्च प्रक्षेपण गर्ने रजोगुण-प्रधान शक्ति (अध्यास = अतस्मिंस्तद्बुद्धिः)!</>
                  )}
                </span>
              )}
            </div>
          </div>

          {/* Panchakosha Layers */}
          <div>
            <div className="text-xs font-extrabold text-slate-900 dark:text-white mb-1.5">
              {isEn
                ? "Five Sheaths (Panchakosha) & Three Bodies — Click any layer:"
                : "पञ्चकोश र शरीरत्रय (स्थूल → सूक्ष्म → कारण) — तहमा क्लिक गर्नुहोस् :"}
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {PANCHAKOSHA.map((k, idx) => (
                <button
                  key={k.nameEn}
                  type="button"
                  onClick={() => setKoshaIdx(idx)}
                  className={`p-2 rounded-xl border text-center text-[11px] font-bold transition ${
                    koshaIdx === idx
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {isEn ? k.nameEn : k.nameNe}
                </button>
              ))}
            </div>
            <div className="mt-2 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 p-2.5 text-xs">
              <b>
                {isEn
                  ? `${PANCHAKOSHA[koshaIdx].nameEn} (${PANCHAKOSHA[koshaIdx].bodyEn}):`
                  : `${PANCHAKOSHA[koshaIdx].nameNe} (${PANCHAKOSHA[koshaIdx].bodyNe}) :`}
              </b>{" "}
              {isEn ? PANCHAKOSHA[koshaIdx].descEn : PANCHAKOSHA[koshaIdx].descNe}
            </div>
          </div>

          {/* 4 Mahavakyas */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            {MAHAVAKYAS.map((m) => (
              <div
                key={m.vakya}
                className="rounded-xl bg-amber-50/90 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-2.5 text-xs"
              >
                <div className="text-[10px] font-bold text-amber-800 dark:text-amber-300">
                  {isEn ? m.vedaEn : m.vedaNe}
                </div>
                <div className="shloka-text font-extrabold text-slate-900 dark:text-white my-0.5">{m.vakya}</div>
                <div className="text-[10.5px] text-slate-700 dark:text-slate-300 leading-snug">
                  {isEn ? m.meaningEn : m.meaningNe}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Unit 3 Mimamsa vs Vedanta Comparison */}
        <div id="ep707-compare-lab" className="scroll-mt-32 lg:col-span-5 rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <GitCompare className="w-4 h-4 text-amber-600" />
            {isEn
              ? "Unit 3: Purva Mimamsa vs. Vedanta (One Treatise vs. Distinct)"
              : "एकाइ ३ : पूर्वमीमांसा र वेदान्त तुलना (एकशास्त्र vs भिन्नशास्त्र)"}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {[
              ["metaphysics", isEn ? "Reality & God" : "तत्त्व र ईश्वर"],
              ["epistemology", isEn ? "Pramana & Texts" : "ज्ञान र वाक्य"],
              ["liberation", isEn ? "Karma, Jnana & Moksha" : "कर्म, ज्ञान र मोक्ष"],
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
                <b>{isEn ? "Purva Mimamsa:" : "पूर्वमीमांसा :"}</b>{" "}
                {isEn
                  ? "Pluralistic realism (world is beginninglessly real); non-theistic — Ritual Karma and Apurva grant results."
                  : "बहुलवादी यथार्थवाद (जगत् अनादि प्रवाह-नित्य सत्य); निरीश्वरवाद — कर्म र अपूर्वले नै फल दिन्छ।"}
              </div>
              <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 p-3 border-l-4 border-teal-500">
                <b>{isEn ? "Advaita Vedanta:" : "अद्वैत वेदान्त :"}</b>{" "}
                {isEn
                  ? "Non-dual Brahman is sole efficient-and-material cause; world is Maya's Vivarta appearance (Vaishnava Vedantas hold personal Saguna Ishvara)."
                  : "अद्वैत ब्रह्म (अभिन्न निमित्तोपादान कारण); जगत् मायाको विवर्त; वैष्णव वेदान्तमा सगुण ब्रह्म (नारायण/कृष्ण)।"}
              </div>
            </div>
          )}

          {compTab === "epistemology" && (
            <div className="space-y-2 text-xs">
              <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 p-3 border-l-4 border-rose-500">
                <b>{isEn ? "Purva Mimamsa:" : "पूर्वमीमांसा :"}</b>{" "}
                {isEn
                  ? "Focuses on active Vedic injunctions ('Amnayasya kriyarthatvat'); 6 or 5 Pramanas, Svatah-pramanya."
                  : "कार्यपरक/विधिवाक्य प्रधान (‘आम्नायस्य क्रियार्थत्वात्’); ६ वा ५ प्रमाण, स्वतःप्रामाण्य।"}
              </div>
              <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 p-3 border-l-4 border-teal-500">
                <b>{isEn ? "Vedanta:" : "वेदान्त :"}</b>{" "}
                {isEn
                  ? "Focuses on Upanishadic reality-statements (Mahavakyas like 'Tat Tvam Asi'); accepts Bhatta's 6 Pramanas practically."
                  : "सिद्धार्थ वाक्य / महावाक्य प्रधान (‘तत्त्वमसि’); व्यावहारिकमा ‘व्यवहारे भाट्टनयः’ (६ प्रमाण) स्वीकार।"}
              </div>
            </div>
          )}

          {compTab === "liberation" && (
            <div className="space-y-2 text-xs">
              <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 p-3 border-l-4 border-rose-500">
                <b>{isEn ? "Purva Mimamsa:" : "पूर्वमीमांसा :"}</b>{" "}
                {isEn
                  ? "Perform obligatory rites while renouncing desire-driven and forbidden actions -> cessation of pain."
                  : "नित्य-नैमित्तिक कर्म गर्दै काम्य-निषिद्ध त्याग → अपूर्वद्वारा दुःखशून्य मोक्ष (स्वर्ग = अभ्युदय)।"}
              </div>
              <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 p-3 border-l-4 border-teal-500">
                <b>{isEn ? "Vedanta:" : "वेदान्त :"}</b>{" "}
                {isEn
                  ? "Karma only purifies the mind indirectly; direct liberation comes solely from Brahman-knowledge (Hearing, Reflection, Meditation -> Jivanmukti)."
                  : "कर्म चित्तशुद्धिका लागि मात्र (‘आरादुपकारक’); साक्षात् मोक्ष केवल ब्रह्मज्ञान (श्रवण–मनन–निदिध्यासन) → जीवन्मुक्ति र विदेहमुक्ति!"}
              </div>
            </div>
          )}

          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 text-xs flex items-start gap-2">
            <BookOpen className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <b>{isEn ? "Key Synthesis:" : "साझा सूत्र :"}</b>{" "}
              {isEn
                ? "Ramanuja calls both 'One Treatise' (Eka-Shastra); Shankara distinguishes them by qualified seeker and goal (heaven/duty vs. liberation)."
                : "रामानुज (शारीरकमीमांसा) अनुसार दुवै वेदका <b>एकशास्त्र</b> (पूर्व-उत्तर खण्ड) हुन्; शङ्कर अनुसार अधिकारी-फल भेदले <b>भिन्नशास्त्र</b> हुन्।"}
            </div>
          </div>

          <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-2.5 text-[11px] font-semibold flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-amber-600 shrink-0" />
            {isEn
              ? "5 Limbs of Mimamsa Topic Analysis (Adhikarana): Subject -> Doubt -> Opponent (Purvapaksha) -> Refutation -> Final Conclusion!"
              : "अधिकरण ५ अङ्ग : विषय → विशय (संशय) → पूर्वपक्ष → उत्तर/सिद्धान्त → निर्णय!"}
          </div>
        </div>
      </div>
    </div>
  );
}
