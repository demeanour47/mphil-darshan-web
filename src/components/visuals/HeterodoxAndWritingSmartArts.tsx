"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";
import { useSiteLanguage } from "@/lib/storage";

const SYADVADA_PETALS = [
  { id: 1, sanskritNe: "१. स्यादस्ति", sanskritEn: "1. Syad-asti (Maybe Is)", meaningNe: "कुनै अपेक्षाबाट वस्तु 'छ' (जस्तै वर्तमान घडा माटोको रूपमा छ)।", meaningEn: "Relatively exists from a certain standpoint (e.g., present pot exists as earthen clay)." },
  { id: 2, sanskritNe: "२. स्यान्नास्ति", sanskritEn: "2. Syan-nasti (Maybe Is Not)", meaningNe: "अर्को अपेक्षाबाट 'छैन' (सुन वा अरू पदार्थको रूपमा छैन)।", meaningEn: "Relatively does not exist from another standpoint (pot does not exist as gold or other matter)." },
  { id: 3, sanskritNe: "३. स्यादस्ति च नास्ति च", sanskritEn: "3. Is & Is Not (Successive)", meaningNe: "क्रमशः छ पनि र छैन पनि (आफ्नै द्रव्यबाट छ, पर-द्रव्यबाट छैन)।", meaningEn: "Exists from its own substance and does not exist from others, asserted in turn." },
  { id: 4, sanskritNe: "४. स्यादवक्तव्यम्", sanskritEn: "4. Inexpressible (Avaktavyam)", meaningNe: "छ र छैन दुवै एकै क्षणमा शब्दले भन्न नसकिने (अकथनीय)।", meaningEn: "Both existence and non-existence simultaneously cannot be uttered in one word." },
  { id: 5, sanskritNe: "५. स्यादस्ति च अवक्तव्यम्", sanskritEn: "5. Is & Inexpressible", meaningNe: "अपेक्षातः छ, र दुवै एकसाथ भन्न नसकिने।", meaningEn: "Exists from one viewpoint and is simultaneously inexpressible." },
  { id: 6, sanskritNe: "६. स्यान्नास्ति च अवक्तव्यम्", sanskritEn: "6. Is Not & Inexpressible", meaningNe: "अपेक्षातः छैन, र एकसाथ अकथनीय।", meaningEn: "Does not exist from another viewpoint and is simultaneously inexpressible." },
  { id: 7, sanskritNe: "७. स्यादस्ति च नास्ति च अवक्तव्यम्", sanskritEn: "7. Is, Is Not & Inexpressible", meaningNe: "अपेक्षातः छ, छैन र एकसाथ भन्न नसकिने — पूर्ण बौद्धिक सहिष्णुता र अनेकान्तवाद!", meaningEn: "Is, is not, and is inexpressible — completes intellectual humility & Non-absolutism (Anekantavada)!" },
];

const NIDANA_LINKS = [
  { numNe: "१", numEn: "1", nameNe: "अविद्या", nameEn: "Ignorance (Avidya)", eraNe: "अतीत कारण", eraEn: "Past Cause", descNe: "चार आर्यसत्यको अज्ञान — भवचक्रको आदिमूल।", descEn: "Ignorance of the Four Noble Truths — root of the Wheel of Becoming." },
  { numNe: "२", numEn: "2", nameNe: "संस्कार", nameEn: "Volitions (Samskara)", eraNe: "अतीत कारण", eraEn: "Past Cause", descNe: "अविद्याजनित पूर्वजन्मका कर्मप्रवृत्तिहरू।", descEn: "Karmic impulses & conditioning driven by ignorance." },
  { numNe: "३", numEn: "3", nameNe: "विज्ञान", nameEn: "Consciousness (Vijnana)", eraNe: "वर्तमान फल", eraEn: "Present Effect", descNe: "गर्भमा प्रवेश गर्ने पुनर्जन्म-चेतना।", descEn: "Relinking consciousness descending into the new womb." },
  { numNe: "४", numEn: "4", nameNe: "नाम-रूप", nameEn: "Mind-Body (Nama-Rupa)", eraNe: "वर्तमान फल", eraEn: "Present Effect", descNe: "गर्भस्थ मन (नाम) र भौतिक शरीर (रूप)।", descEn: "Embryonic psychophysical organism." },
  { numNe: "५", numEn: "5", nameNe: "षडायतन", nameEn: "6 Senses (Shadayatana)", eraNe: "वर्तमान फल", eraEn: "Present Effect", descNe: "छ इन्द्रिय (पाँच ज्ञानेन्द्रिय + मन) को विकास।", descEn: "Formation of the six sense bases (five senses + mind)." },
  { numNe: "६", numEn: "6", nameNe: "स्पर्श", nameEn: "Contact (Sparsha)", eraNe: "वर्तमान फल", eraEn: "Present Effect", descNe: "इन्द्रिय र बाह्य विषयको प्रत्यक्ष सम्पर्क।", descEn: "Sensory contact between organs, objects, and consciousness." },
  { numNe: "७", numEn: "7", nameNe: "वेदना", nameEn: "Feeling (Vedana)", eraNe: "वर्तमान फल", eraEn: "Present Effect", descNe: "सुख, दुःख वा उपेक्षाको संवेदन अनुभूति।", descEn: "Pleasant, painful, or neutral hedonic feeling." },
  { numNe: "८", numEn: "8", nameNe: "तृष्णा", nameEn: "Craving (Trishna)", eraNe: "वर्तमान कारण", eraEn: "Present Cause", descNe: "सुख भोग्ने लोभ र दुःख टार्ने लालसा (मुख्य बन्धन!)।", descEn: "Thirst for sensual pleasure and avoidance of pain (primary bond!)." },
  { numNe: "९", numEn: "9", nameNe: "उपादान", nameEn: "Clinging (Upadana)", eraNe: "वर्तमान कारण", eraEn: "Present Cause", descNe: "तृष्णाबाट विषयप्रति प्रबल आसक्ति र समात्ने भाव।", descEn: "Intense grasping and attachment born from craving." },
  { numNe: "१०", numEn: "10", nameNe: "भव", nameEn: "Becoming (Bhava)", eraNe: "वर्तमान कारण", eraEn: "Present Cause", descNe: "भावी जन्म निम्त्याउने सक्रिय कर्मप्रवृत्ति।", descEn: "Active karmic existence conditioning the next birth." },
  { numNe: "११", numEn: "11", nameNe: "जाति", nameEn: "Rebirth (Jati)", eraNe: "भविष्य फल", eraEn: "Future Effect", descNe: "पुनः नयाँ जन्म धारण गर्नु।", descEn: "Rebirth into a new round of conditioned existence." },
  { numNe: "१२", numEn: "12", nameNe: "जरामरण", nameEn: "Decay & Death", eraNe: "भविष्य फल", eraEn: "Future Effect", descNe: "जन्मसँगै आउने बुढ्यौली, शोक, रोग र मृत्यु!", descEn: "Aging, sorrow, sickness, and death inevitably following birth!" },
];

const BAUDDHA_SCHOOLS = [
  {
    id: "vaibhashika",
    nameNe: "१. वैभाषिक (सर्वास्तिवाद / बाह्यप्रत्यक्षवाद)",
    nameEn: "1. Vaibhashika (Sarvastivada / Direct Realism)",
    yanaNe: "हीनयान यथार्थवाद",
    yanaEn: "Hinayana Direct Realism",
    mastersNe: "कात्यायनीपुत्र, वसुबन्धु (अभिधर्मकोश)",
    mastersEn: "Katyayaniputra, Vasubandhu (Abhidharmakosha)",
    coreNe: "७५ धर्म (७२ संस्कृत + ३ असंस्कृत : आकाश, प्रतिसंख्या-अप्रतिसंख्या निरोध)। भूत-वर्तमान-भविष्य तीनै कालमा धर्म सत्य; बाह्य वस्तु आँखाले सिधै प्रत्यक्ष देखिन्छ।",
    coreEn: "75 Dharmas (72 conditioned + 3 unconditioned: space & two cessations). Past, present, future dharmas exist; external objects are directly perceived.",
    href: "/courses/ep708#ep708-t-24",
  },
  {
    id: "sautrantika",
    nameNe: "२. सौत्रान्तिक (बाह्यानुमेयवाद) [२०८२ प्र. १क]",
    nameEn: "2. Sautrantika (Representationalism) [2082 Q1a]",
    yanaNe: "हीनयान तार्किक",
    yanaEn: "Hinayana Critical Realism",
    mastersNe: "कुमारलात, श्रीलात, दिङ्नाग, धर्मकीर्ति (प्रमाणवार्तिक)",
    mastersEn: "Kumaralata, Shrilata, Dignaga, Dharmakirti (Pramanavarttika)",
    coreNe: "अभिधर्म त्यागी सुत्तपिटक मान्ने; धर्म घटाई ४३ संस्कृत धर्म मात्र। वस्तु क्षणिक हुनाले नष्ट भइसक्छ — चित्तको आकृतिबाट बाह्य वस्तु 'अनुमान' गरिन्छ (अर्थक्रियाकारित्व)।",
    coreEn: "Relies strictly on Sutta-pitaka; reduces dharmas to 43 conditioned elements. Objects perish every moment — external objects are inferred via mental impressions!",
    href: "/courses/ep708#ep708-t-25",
  },
  {
    id: "yogacara",
    nameNe: "३. योगाचार (विज्ञानवाद / चित्तमात्रवाद)",
    nameEn: "3. Yogacara (Idealism / Mind-Only)",
    yanaNe: "महायान आत्मनिष्ठ प्रत्ययवाद",
    yanaEn: "Mahayana Idealism",
    mastersNe: "मैत्रेयनाथ, असङ्ग, वसुबन्धु (विंशिका-त्रिंशिका)",
    mastersEn: "Maitreyanatha, Asanga, Vasubandhu (Vimsatika-Trimsika)",
    coreNe: "विज्ञप्तिमात्रता : बाह्य जड वस्तु छैन, सब चित्तका विवर्त! ८ विज्ञानमध्ये 'आलयविज्ञान' कर्म-वासनाको भण्डार (समुद्र-तरङ्ग उपमा); ३ सत्ता (परिकल्पित, परतन्त्र, परिनिष्पन्न)।",
    coreEn: "Vijnaptimatrata (Mind-Only): no external inert matter exists; Alaya-vijnana stores karmic seeds like an ocean with waves; 3 Natures (imagined, dependent, perfected).",
    href: "/courses/ep708#ep708-t-26",
  },
  {
    id: "madhyamika",
    nameNe: "४. माध्यमिक (शून्यवाद) [२०८२ प्र. १ख]",
    nameEn: "4. Madhyamika (Shunyavada / Emptiness) [2082 Q1b]",
    yanaNe: "महायान शिखर (नागार्जुन)",
    yanaEn: "Mahayana Summit (Nagarjuna)",
    mastersNe: "नागार्जुन (मूलमध्यमककारिका), आर्यदेव, चन्द्रकीर्ति",
    mastersEn: "Nagarjuna (Mulamadhyamakakarika), Aryadeva, Chandrakirti",
    coreNe: "शून्यता = निःस्वभावता र सापेक्षता ('यः प्रतीत्यसमुत्पादः शून्यतां तां प्रचक्ष्महे' २४.१८)। चतुष्कोटि विनिर्मित (न सत्, न असत्, न उभय, न अनुभय) + द्विसत्य (संवृति र परमार्थ)।",
    coreEn: "Emptiness (Shunyata) equals interdependence ('Pratityasamutpada itself is Shunyata', MMK 24.18). Beyond the 4 extremes (Catuskoti) + Two Truths!",
    href: "/courses/ep708#ep708-t-27",
  },
];

export function Ep708SmartArts() {
  const { isEn } = useSiteLanguage();
  const [petalIdx, setPetalIdx] = useState(0);
  const [nidanaIdx, setNidanaIdx] = useState(7); // Trishna default
  const [bSchoolIdx, setBSchoolIdx] = useState(1); // Sautrantika 2082 Q1A
  const [tierIdx, setTierIdx] = useState<0 | 1 | 2>(0);

  return (
    <div className="space-y-6">
      {/* Row 1: Bauddha 12-Link Pratityasamutpada + Jaina Syadvada */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Bauddha 12 Links */}
        <div className="lg:col-span-7 rounded-2xl border border-teal-200 dark:border-teal-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {isEn
                  ? "EP 708: Dependent Origination (12 Links / Bhavachakra) [2082 Q3]"
                  : "EP 708 : प्रतीत्यसमुत्पाद (द्वादश निदानचक्र / भवचक्र) [२०८२ प्र. ३]"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? "Three-Lifetime Wheel: 2 Past + 8 Present + 2 Future — Click any link:"
                  : "त्रिकालचक्र : २ अतीत + ८ वर्तमान + २ भविष्य — कुनै पनि कडीमा क्लिक गर्नुहोस् :"}
              </p>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-500/20 dark:text-teal-300">
              {isEn ? "End Avidya -> End Death = Nirvana" : "अविद्या नाश -> जरामरण नाश = निर्वाण"}
            </span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {NIDANA_LINKS.map((n, i) => {
              const active = nidanaIdx === i;
              const eraTone =
                i < 2
                  ? "border-rose-300 dark:border-rose-800"
                  : i < 10
                  ? "border-sky-300 dark:border-sky-800"
                  : "border-purple-300 dark:border-purple-800";
              return (
                <button
                  key={n.numEn}
                  type="button"
                  onClick={() => setNidanaIdx(i)}
                  className={`p-2 rounded-xl border text-left transition-all ${
                    active
                      ? "bg-teal-600 text-white border-teal-600 shadow-md scale-[1.02]"
                      : `bg-slate-50 dark:bg-slate-800/70 ${eraTone} hover:bg-teal-50 dark:hover:bg-teal-950/30`
                  }`}
                >
                  <div className="text-[11px] font-extrabold">
                    {isEn ? `${n.numEn}. ${n.nameEn}` : `${n.numNe}. ${n.nameNe}`}
                  </div>
                  <div className={`text-[9.5px] ${active ? "text-teal-100" : "text-slate-500 dark:text-slate-400"}`}>
                    {isEn ? n.eraEn : n.eraNe}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-3 rounded-xl border-l-4 border-teal-600 bg-teal-50/80 dark:bg-teal-950/40 p-3 text-xs sm:text-sm">
            <div className="font-bold text-teal-900 dark:text-teal-200">
              {isEn
                ? `Link ${NIDANA_LINKS[nidanaIdx].numEn}: ${NIDANA_LINKS[nidanaIdx].nameEn} (${NIDANA_LINKS[nidanaIdx].eraEn})`
                : `कडी ${NIDANA_LINKS[nidanaIdx].numNe} : ${NIDANA_LINKS[nidanaIdx].nameNe} (${NIDANA_LINKS[nidanaIdx].eraNe})`}
            </div>
            <p className="text-slate-800 dark:text-slate-200 mt-0.5">
              {isEn
                ? `${NIDANA_LINKS[nidanaIdx].descEn} By breaking ignorance/craving under "This being, that arises", the entire chain of suffering ceases.`
                : `${NIDANA_LINKS[nidanaIdx].descNe} “अस्मिन् सति इदं भवति” नियमअनुसार क्लेश-शृङ्खला तोड्नासाथ दुःख-निरोध सम्भव हुन्छ।`}
            </p>
          </div>
        </div>

        {/* Jaina Syadvada 7 Petals + Karma Boat */}
        <div className="lg:col-span-5 rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
              {isEn
                ? "Jaina 7-Fold Syadvada & Karma-Boat Path [2082 Q2c, 4b]"
                : "जैन सप्तभङ्गी स्याद्वाद र कर्म-डुङ्गा प्रवाह [२०८२ प्र. २ग, ४ख]"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
              {isEn
                ? "Click any of the 7 conditional judgments (Saptabhangi Naya):"
                : "७ सापेक्ष कथन (सप्तभङ्गी नय) मध्ये कुनैमा क्लिक गर्नुहोस् :"}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-2.5">
              {SYADVADA_PETALS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPetalIdx(idx)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                    petalIdx === idx
                      ? "bg-amber-600 text-white"
                      : "bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800"
                  }`}
                >
                  {isEn ? p.sanskritEn : p.sanskritNe}
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3 text-xs text-slate-800 dark:text-slate-200">
              <div className="font-bold text-amber-900 dark:text-amber-200">
                {isEn ? SYADVADA_PETALS[petalIdx].sanskritEn : SYADVADA_PETALS[petalIdx].sanskritNe}
              </div>
              <p className="mt-1">{isEn ? SYADVADA_PETALS[petalIdx].meaningEn : SYADVADA_PETALS[petalIdx].meaningNe}</p>
            </div>
          </div>

          <div className="mt-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3 text-[11px] text-slate-700 dark:text-slate-300">
            <div className="font-bold text-slate-900 dark:text-white mb-1">
              {isEn ? "7 Jaina Tattvas (Boat Analogy):" : "७ जैन तत्त्व (डुङ्गा उपमा) : जी-अ-आ-ब-सं-नि-मो"}
            </div>
            <div>
              {isEn
                ? "Asrava (leak) -> Bandha (mud/water sticks) -> Samvara (plug leak via Three Jewels) -> Nirjara (bail out karma) -> Moksha (Infinite Fourfold perfection)!"
                : "आस्रव (प्वाल) -> बन्ध (कषाय-कर्म टाँसिनु) -> संवर (प्वाल टाल्नु) -> निर्जरा (पानी फ्याँक्नु) -> मोक्ष (अनन्त चतुष्टय + त्रिरत्न)!"}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Bauddha 4 Schools & 36 Shaiva Tattvas + Bon */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl border border-violet-200 dark:border-violet-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
            {isEn
              ? "Four Buddhist Philosophical Schools & 3 Yanas (Interactive 2x2)"
              : "बौद्ध ४ दार्शनिक सम्प्रदाय र ३ यान (Interactive 2x2 Quadrant)"}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            {isEn
              ? "Click any school from Hinayana realism to Mahayana Emptiness:"
              : "हीनयानदेखि महायान (शून्यवाद) सम्मका ४ सम्प्रदायमा क्लिक गर्नुहोस् :"}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {BAUDDHA_SCHOOLS.map((sc, i) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setBSchoolIdx(i)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  bSchoolIdx === i
                    ? "bg-violet-600 text-white border-violet-600 shadow-md"
                    : "bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 hover:bg-violet-50 dark:hover:bg-violet-950/30"
                }`}
              >
                <div className="text-xs font-extrabold">{isEn ? sc.nameEn : sc.nameNe}</div>
                <div className={`text-[10.5px] mt-0.5 ${bSchoolIdx === i ? "text-violet-100" : "text-slate-500"}`}>
                  {isEn ? sc.yanaEn : sc.yanaNe}
                </div>
              </button>
            ))}
          </div>
          <div className="mt-3 rounded-xl border-l-4 border-violet-600 bg-violet-50/80 dark:bg-violet-950/40 p-3.5 text-xs space-y-1">
            <div className="flex flex-wrap justify-between gap-2">
              <span className="font-bold text-sm text-violet-950 dark:text-violet-200">
                {isEn ? BAUDDHA_SCHOOLS[bSchoolIdx].nameEn : BAUDDHA_SCHOOLS[bSchoolIdx].nameNe}
              </span>
              <Link
                href={BAUDDHA_SCHOOLS[bSchoolIdx].href}
                className="font-bold text-violet-700 dark:text-violet-300 hover:underline inline-flex items-center gap-1"
              >
                {isEn ? "Full Answer" : "विस्तृत उत्तर"} <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="text-slate-700 dark:text-slate-300">
              <b>{isEn ? "Key Masters:" : "प्रमुख आचार्य :"}</b>{" "}
              {isEn ? BAUDDHA_SCHOOLS[bSchoolIdx].mastersEn : BAUDDHA_SCHOOLS[bSchoolIdx].mastersNe}
            </div>
            <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
              {isEn ? BAUDDHA_SCHOOLS[bSchoolIdx].coreEn : BAUDDHA_SCHOOLS[bSchoolIdx].coreNe}
            </p>
            <div className="pt-1.5 text-[11px] font-semibold text-violet-800 dark:text-violet-300">
              {isEn
                ? "3 Yanas: Hinayana (Arhat / Pali) -> Mahayana (Bodhisattva / Paramitas / Trikaya) -> Vajrayana (Union / Tantra)"
                : "३ यान : हीनयान (अर्हत्/पाली) -> महायान (बोधिसत्त्व/पारमिता/त्रिकाय) -> वज्रयान (युगनद्ध/तन्त्र)"}
            </div>
          </div>
        </div>

        {/* Shaiva 36 Tattvas + Shakta + Bon */}
        <div className="lg:col-span-5 rounded-2xl border border-indigo-200 dark:border-indigo-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
            {isEn
              ? "Shaiva-Shakta 36 Principles (Tattvas) & Bon Philosophy"
              : "शैव-शाक्त ३६ तत्त्व स्तम्भ र बोन दर्शन"}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            {isEn ? "Click each of the three courses (Adhvas) to inspect:" : "तत्त्वका तीन अध्व (तह) मा क्लिक गरी विभाजन हेर्नुहोस् :"}
          </p>

          <div className="space-y-2">
            {[
              {
                title: isEn ? "1. Pure Course / Shuddha Adhva (5 Tattvas)" : "१. शुद्ध अध्व (५ तत्त्व : अभेद स्तर)",
                sub: isEn ? "Shiva (Light) • Shakti (Awareness) • Sadashiva • Ishvara • Sadvidya" : "शिव (प्रकाश) • शक्ति (विमर्श) • सदाशिव • ईश्वर • सद्विद्या",
                detail: isEn
                  ? "Kashmiri Shaiva Pratyabhijna (Vasugupta, Abhinavagupta): non-dual union of Light (Prakasha) & Reflective Awareness (Vimarsha) + 4 Ways (Anupaya, Shambhava, Shakta, Anava)."
                  : "काश्मीर शैव प्रत्यभिज्ञा (वसुगुप्त-अभिनवगुप्त) : प्रकाश र विमर्शको अद्वैत सामरस्य + ४ उपाय (अनुपाय, शाम्भव, शाक्त, आणव)।",
                tone: "bg-indigo-600 text-white",
              },
              {
                title: isEn ? "2. Pure-Impure Course (7 Tattvas: Maya + 5 Kancukas + Purusha)" : "२. शुद्धाशुद्ध अध्व (७ तत्त्व : माया + ५ कञ्चुक + पुरुष)",
                sub: isEn ? "Maya + 5 Contractions (Kala, Vidya, Raga, Kala, Niyati) + Limited Self" : "माया + पञ्चकञ्चुक (कला, विद्या, राग, काल, नियति) + पशु/पुरुष",
                detail: isEn
                  ? "The 5 sheaths contract infinite Shiva-consciousness into finite individual (Pashu); 3 impurities = Anava, Mayiya, Karma Mala."
                  : "पञ्चकञ्चुकले असीम शिवचेतनालाई सीमित जीव (पशु) बनाउँछन्; ३ मल = आणव, मायीय र कार्म मल।",
                tone: "bg-orange-600 text-white",
              },
              {
                title: isEn ? "3. Impure Course / Ashuddha Adhva (24 Tattvas: Prakriti to Earth)" : "३. अशुद्ध अध्व (२४ तत्त्व : प्रकृतिदेखि पृथ्वी)",
                sub: isEn ? "Prakriti -> Buddhi-Ahamkara-Manas -> 10 Organs -> 5 Tanmatras -> 5 Elements" : "प्रकृति -> बुद्धि-अहङ्कार-मन -> १० इन्द्रिय -> ५ तन्मात्रा -> ५ महाभूत",
                detail: isEn
                  ? "Sankhya's 24 material principles fit inside this lower tier. Shakta holds Primordial Shakti creates & liberates via Shakti-Parinamavada and Shri-Vidya (Mantra-Yantra-Tantra)."
                  : "साङ्ख्यका २४ जड तत्त्व यहाँ अशुद्ध अध्वमा अटाउँछन्। शाक्त मतमा आद्यशक्तिले शक्तिपरिणामवाद र श्रीविद्या (मन्त्र-यन्त्र-तन्त्र) द्वारा सृष्टि-मोक्ष दिन्छिन्।",
                tone: "bg-rose-600 text-white",
              },
            ].map((tier, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setTierIdx(idx as 0 | 1 | 2)}
                className={`w-full text-left p-2.5 rounded-xl border transition-all ${
                  tierIdx === idx
                    ? `${tier.tone} border-transparent shadow-sm`
                    : "bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                }`}
              >
                <div className="text-xs font-extrabold">{tier.title}</div>
                <div className={`text-[10.5px] ${tierIdx === idx ? "opacity-90" : "text-slate-500"}`}>
                  {tier.sub}
                </div>
                {tierIdx === idx && (
                  <div className="mt-1.5 text-[11px] bg-black/15 rounded-lg p-2 leading-relaxed">
                    {tier.detail}
                  </div>
                )}
              </button>
            ))}
          </div>

          <div className="mt-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3 text-xs text-slate-800 dark:text-slate-200">
            <div className="font-bold text-emerald-900 dark:text-emerald-300">
              {isEn
                ? "Bon Philosophy (Tibet-Zhangzhung & Himalayan Nepal) [2082 Q4d]"
                : "बोन दर्शन (तिब्बत-शाङ्शुङ् र हिमाली नेपाल) [२०८२ प्र. ४घ]"}
            </div>
            <p className="mt-0.5 text-[11px]">
              {isEn ? (
                <>
                  Founder <b>Tonpa Shenrab</b>, Ultimate <b>Kuntu Zangpo</b>, 9 Vehicles &amp; supreme <b>Dzogchen</b> (Ka-dag = primordial purity, Lhun-drub = spontaneous clarity, Rigpa = pure awareness). Environmental ethics (Lha-Nyen-Klu) and ultimate <b>&apos;Jalus (Rainbow Body)</b>!
                </>
              ) : (
                <>
                  आदिगुरु <b>तोन्पा शेनराब</b>, परमसत्ता <b>कुन्तु जाङ्पो</b>, ९ यान र सर्वोच्च <b>जोङ्चेन</b> (क दग् = आदिम विशुद्धि, ल्हुन् ग्रुब् = स्वतःस्फूर्त प्रकाश, ऋग्पा = शुद्ध बोध)। पर्यावरण रक्षा (ल्हा-न्येन-क्लु) र सर्वोच्च मोक्ष <b>&apos;जा-लुस् (इन्द्रेणी देह / Rainbow Body)</b>!
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const BIB_METRICS = [
  {
    id: "jif",
    name: "JIF (Journal Impact Factor)",
    provider: "Clarivate Web of Science",
    window: "2 Years",
    pct: 52,
    color: "bg-blue-600",
    en: "Average citations per citable article over prior 2 years. Unweighted; disadvantages slow-citing Humanities/Philosophy.",
    ne: "अघिल्ला २ वर्षमा प्रकाशित लेखले पाएको औसत उद्धरण (Clarivate WoS)। भारहीन हुनाले ढिलो उद्धरण आउने दर्शनशास्त्रका लागि कम अनुकूल।",
  },
  {
    id: "sjr",
    name: "SJR (SCImago Journal Rank)",
    provider: "Elsevier Scopus",
    window: "3 Years",
    pct: 68,
    color: "bg-emerald-600",
    en: "Prestige-weighted (PageRank-style) citations over 3 years; field-normalized quartiles Q1 (Top 25%) through Q4.",
    ne: "३ वर्षे अवधिमा उद्धरण गर्ने जर्नलको 'प्रतिष्ठा' अनुसार भार दिने सूचक (Scopus); Q1 (शीर्ष २५%) देखि Q4 मा वर्गीकरण।",
  },
  {
    id: "ais",
    name: "AIS (Article Influence Score)",
    provider: "Clarivate Eigenfactor / WoS",
    window: "5 Years",
    pct: 84,
    color: "bg-violet-600",
    en: "5-year average influence per article excluding journal self-citations. Baseline average across WoS = 1.00.",
    ne: "५ वर्षे अवधि, जर्नलको आत्म-उद्धरण हटाउने, र सम्पूर्ण WoS को औसत १.०० मान्ने सूचक (मानविकीमा बढी उपयोगी)।",
  },
  {
    id: "hindex",
    name: "H-Index (Hirsch Index)",
    provider: "Jorge Hirsch (2005) / Scholar",
    window: "Cumulative",
    pct: 94,
    color: "bg-amber-600",
    en: "Author/journal has h papers cited at least h times each — combines sustained productivity with citation depth.",
    ne: "कम्तीमा 'h' वटा लेखमा कम्तीमा 'h' पटक उद्धरण प्राप्त हुँदा पुग्ने अङ्क — निरन्तर लेखन संख्या र प्रभाव दुवै नाप्दछ।",
  },
];

export function Ep709SmartArts() {
  const { lang: siteLang } = useSiteLanguage();
  const [langOverride, setLangOverride] = useState<"en" | "ne" | null>(null);
  const lang = langOverride ?? siteLang;
  const [craapKey, setCraapKey] = useState(0);
  const [metricIdx, setMetricIdx] = useState(1);

  const CRAAP_LIST = [
    { letter: "C", enTitle: "Currency", neTitle: "ताजापन (मिति)", en: "When was it published/updated? Check if stats or metrics are current.", ne: "सामग्री कहिले प्रकाशित वा अद्यावधिक भयो? तथ्याङ्क ताजा छ कि जाँच्ने।" },
    { letter: "R", enTitle: "Relevance", neTitle: "सान्दर्भिकता", en: "Does it directly fit M.Phil. research depth rather than casual blogs?", ne: "एम.फिल. शोध स्तर र विषयसँग प्रत्यक्ष मिल्छ कि सतही छ?" },
    { letter: "A", enTitle: "Authority", neTitle: "प्रामाणिकता", en: "Qualified academic author, .edu/.gov, or Scopus/DOAJ/NepJOL publisher?", ne: "लेखकको शैक्षिक योग्यता, विश्वविद्यालय वा विश्वसनीय प्रकाशक छ कि?" },
    { letter: "A", enTitle: "Accuracy", neTitle: "शुद्धता", en: "Backed by citations, peer review, primary texts, and verifiable evidence?", ne: "दाबीमा सन्दर्भ, समकक्षी समीक्षा र प्राथमिक प्रमाण छ कि छैन?" },
    { letter: "P", enTitle: "Purpose", neTitle: "उद्देश्य/पूर्वाग्रह", en: "Scholarly inquiry vs. commercial ads, bias, or misinformation?", ne: "तटस्थ ज्ञान खोजी हो कि व्यापारिक विज्ञापन वा प्रचार मात्र?" },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-sky-200 dark:border-sky-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              EP 709 : Seminar, IMRaD + CARS, CRAAP &amp; Journal Metrics
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              भाषा परिवर्तन गर्नुहोस् (Switch Visual Language: English ↔ सरल नेपाली) :
            </p>
          </div>
          <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setLangOverride("en")}
              className={`px-3 py-1 rounded-lg ${lang === "en" ? "bg-sky-600 text-white" : "text-slate-600 dark:text-slate-300"}`}
            >
              English Mode
            </button>
            <button
              type="button"
              onClick={() => setLangOverride("ne")}
              className={`px-3 py-1 rounded-lg ${lang === "ne" ? "bg-sky-600 text-white" : "text-slate-600 dark:text-slate-300"}`}
            >
              नेपाली मोड
            </button>
          </div>
        </div>

        {/* IMRaD & CARS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-5">
          <div className="lg:col-span-7 rounded-xl border border-sky-200 dark:border-sky-800/60 bg-sky-50/50 dark:bg-sky-950/20 p-3.5">
            <div className="text-xs font-bold text-sky-900 dark:text-sky-200 mb-2">
              {lang === "en"
                ? "Standard Research Paper Manuscript: 7-Stage IMRaD + Swales CARS Intro"
                : "शोधपत्र पाण्डुलिपिको ७-चरणीय मानक ढाँचा : IMRaD + Swales को CARS मोडेल"}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
              {[
                [lang === "en" ? "1. Title & Abstract" : "१. शीर्षक र सारांश", lang === "en" ? "150-250 words + 5 Keywords" : "१५०-२५० शब्द + ५ कुञ्जी", "bg-blue-700"],
                [lang === "en" ? "2. Intro (CARS)" : "२. परिचय (CARS)", lang === "en" ? "Territory -> Gap -> Thesis" : "क्षेत्र -> रिक्तता -> लक्ष्य", "bg-blue-600"],
                [lang === "en" ? "3. Methodology" : "३. अनुसन्धान विधि", lang === "en" ? "Design, Sample & Ethics" : "ढाँचा, नमुना र नैतिकता", "bg-teal-600"],
                [lang === "en" ? "4. Results (R)" : "४. नतिजा (Results)", lang === "en" ? "Objective Findings & Tables" : "वस्तुनिष्ठ तथ्य र तालिका", "bg-emerald-600"],
                [lang === "en" ? "5. Discussion (D)" : "५. विवेचना", lang === "en" ? "Compare Literature + Hedging" : "तुलना + सावधान भाषा", "bg-violet-600"],
                [lang === "en" ? "6. Conclusion" : "६. निष्कर्ष", lang === "en" ? "Synthesize (No new raw data)" : "संश्लेषण (नयाँ डेटा नथप्ने)", "bg-rose-600"],
                [lang === "en" ? "7. APA 7th Refs" : "७. APA सन्दर्भ", lang === "en" ? "A-Z strictly cited works" : "पाठ उद्धृत स्रोत मात्र", "bg-amber-600"],
                [lang === "en" ? "TEEL Paragraph" : "TEEL अनुच्छेद", lang === "en" ? "Topic-Explain-Evidence-Link" : "विषय-व्याख्या-प्रमाण-जोडाइ", "bg-slate-800"],
              ].map(([h, sub, bg]) => (
                <div key={h} className={`${bg} text-white rounded-lg p-2`}>
                  <div className="font-bold">{h}</div>
                  <div className="text-[10px] opacity-90">{sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CRAAP Interactive */}
          <div className="lg:col-span-5 rounded-xl border border-rose-200 dark:border-rose-800/60 bg-rose-50/40 dark:bg-rose-950/20 p-3.5">
            <div className="text-xs font-bold text-rose-900 dark:text-rose-200 mb-2">
              {lang === "en"
                ? "CRAAP Web Resource Vetting Shield (Click each letter)"
                : "CRAAP इन्टरनेट स्रोत जाँच ढाल (प्रत्येक अक्षरमा क्लिक गर्नुहोस्)"}
            </div>
            <div className="grid grid-cols-5 gap-1.5 mb-2.5">
              {CRAAP_LIST.map((item, idx) => (
                <button
                  key={item.enTitle}
                  type="button"
                  onClick={() => setCraapKey(idx)}
                  className={`p-2 rounded-lg text-center transition-all ${
                    craapKey === idx
                      ? "bg-rose-600 text-white shadow-sm scale-105"
                      : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                  }`}
                >
                  <div className="text-base font-black">{item.letter}</div>
                  <div className="text-[9.5px] font-bold truncate">
                    {lang === "en" ? item.enTitle : item.neTitle}
                  </div>
                </button>
              ))}
            </div>
            <div className="rounded-lg bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 p-2.5 text-xs text-slate-800 dark:text-slate-200">
              <b>{lang === "en" ? CRAAP_LIST[craapKey].enTitle : CRAAP_LIST[craapKey].neTitle}:</b>{" "}
              {lang === "en" ? CRAAP_LIST[craapKey].en : CRAAP_LIST[craapKey].ne}
            </div>
          </div>
        </div>

        {/* Bibliometrics + Seminar Formats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
            <div className="text-xs font-bold text-slate-800 dark:text-slate-100 mb-2">
              {lang === "en"
                ? "4 Major Bibliometric Indicators (Click any metric to inspect formula & scope)"
                : "जर्नल गुणस्तर नाप्ने ४ बिब्लियोमेट्रिक सूचक (क्लिक गरी सूत्र र अवधि हेर्नुहोस्)"}
            </div>
            <div className="space-y-2">
              {BIB_METRICS.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMetricIdx(idx)}
                  className={`w-full text-left p-1.5 rounded-lg flex items-center gap-2 transition-colors ${
                    metricIdx === idx ? "bg-sky-50 dark:bg-sky-950/40 ring-1 ring-sky-500" : "hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  }`}
                >
                  <span className="w-36 sm:w-44 shrink-0 text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                    {m.name}
                  </span>
                  <div className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-full h-5 overflow-hidden">
                    <div
                      className={`h-full ${m.color} text-[10px] font-bold text-white flex items-center px-2`}
                      style={{ width: `${m.pct}%` }}
                    >
                      {m.window}
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5 text-xs text-slate-700 dark:text-slate-200">
              <b>{BIB_METRICS[metricIdx].name} ({BIB_METRICS[metricIdx].provider}):</b>{" "}
              {lang === "en" ? BIB_METRICS[metricIdx].en : BIB_METRICS[metricIdx].ne}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 text-xs space-y-2">
            <div className="font-bold text-slate-900 dark:text-white">
              {lang === "en"
                ? "Seminar vs. Symposium vs. Conference & Predatory Check"
                : "सेमिनार-सिम्पोजियम-सम्मेलन र शिकारी जर्नल सुरक्षा"}
            </div>
            <div className="p-2.5 rounded-lg bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
              {lang === "en"
                ? "Seminar (15-50, two-way open discussion) | Symposium (panel speeches + brief Q&A) | Conference (multi-day, multi-track plenary). Objectives = SMART; Subthemes = MECE."
                : "सेमिनार (१५-५० जना, गहन दोहोरो संवाद) | सिम्पोजियम (विज्ञ प्यानल मन्तव्य + छोटो Q&A) | सम्मेलन (बहु-दिवसीय, समानान्तर सत्र)। उद्देश्य = SMART; उप-थिम = MECE।"}
            </div>
            <div className="p-2.5 rounded-lg bg-red-50/70 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
              <div className="font-bold text-red-800 dark:text-red-300 mb-0.5">
                {lang === "en" ? "Trusted Indexes vs. Predatory Red Flags:" : "विश्वसनीय डाटाबेस बनाम शिकारी रातो झण्डा :"}
              </div>
              {lang === "en"
                ? "Verify ISSN in Clarivate WoS, Scopus, DOAJ & NepJOL. Reject 48-hr acceptance spam, fake 'Global Impact Factor', and hidden post-acceptance APC fees."
                : "WoS, Scopus, DOAJ र NepJOL मा ISSN जाँच्नुहोस्। ४८-घण्टे स्वीकृति स्पाम, नक्कली GIF/SJIF सूचक र लुकेको APC शुल्कबाट जोगिनुहोस्।"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
