"use client";

import React, { useState } from "react";
import { GitCompare, Sparkles, Zap } from "lucide-react";
import { useSiteLanguage } from "@/lib/storage";

const GUNA_MODES = [
  {
    id: "equilibrium",
    labelNe: "साम्यावस्था (प्रलय)",
    labelEn: "Equilibrium (Dissolution)",
    sattva: 33,
    rajas: 33,
    tamas: 34,
    natureNe: "अव्यक्त मूल प्रकृति — गुणहरू परस्पर सन्तुलित (अनिर्मित सर्ग)।",
    natureEn: "Unmanifest Root Nature (Mula-Prakriti) — all three Gunas in perfect equilibrium (pre-creation dormancy).",
    buddhiNe: "कुनै स्थूल सृष्टि नभएको सुषुप्त अवस्था; पुरुष-संयोग प्रतीक्षामा।",
    buddhiEn: "No manifested universe yet; awaiting union with Purusha for cosmic evolution.",
    color: "text-slate-700 dark:text-slate-200",
  },
  {
    id: "sattva",
    labelNe: "सत्त्व प्रधान (प्रमोद/प्रकाश)",
    labelEn: "Sattva-Dominant (Light / Joy)",
    sattva: 70,
    rajas: 20,
    tamas: 10,
    natureNe: "लघु (हलुका), प्रकाशक (ज्ञानवर्द्धक), इष्ट र सुखमय (प्रदीपवत् प्रथमांश)।",
    natureEn: "Light, illuminating, pleasing, and joyful — produces clarity and happiness.",
    buddhiNe: "सात्त्विक बुद्धि भाव : धर्म, ज्ञान, वैराग्य र ऐश्वर्य (कैवल्य सहायक!)।",
    buddhiEn: "Sattvic intellect dispositions: Virtue (Dharma), Wisdom (Jnana), Detachment (Vairagya), Lordship (Aishvarya) — leads toward Liberation!",
    color: "text-amber-700 dark:text-amber-300",
  },
  {
    id: "rajas",
    labelNe: "रज प्रधान (चञ्चल/दुःख)",
    labelEn: "Rajas-Dominant (Motion / Restlessness)",
    sattva: 20,
    rajas: 68,
    tamas: 12,
    natureNe: "उपष्टम्भक (उत्प्रेरक) र चल (सक्रिय) — कर्म, लालसा, दौडधुप र दुःखको कारण।",
    natureEn: "Stimulating and mobile/active — drives effort, craving, restlessness, and suffering.",
    buddhiNe: "विक्षिप्त र चञ्चल चित्तभूमि — सत्त्व र तम दुवैलाई गतिशील बनाउने ऊर्जा।",
    buddhiEn: "Distracted, restless mental state — supplies activating energy to both Sattva and Tamas.",
    color: "text-rose-700 dark:text-rose-300",
  },
  {
    id: "tamas",
    labelNe: "तम प्रधान (मोह/आवरण)",
    labelEn: "Tamas-Dominant (Inertia / Delusion)",
    sattva: 10,
    rajas: 20,
    tamas: 70,
    natureNe: "गुरु (गरुङ्गो) र वरणक (छेक्ने) — आलस्य, निद्रा, अज्ञान र मोहको स्रोत।",
    natureEn: "Heavy and concealing/veiling — root of laziness, sleep, ignorance, and delusion.",
    buddhiNe: "तामसिक बुद्धि भाव : अधर्म, अज्ञान, अवैराग्य र अनैश्वर्य।",
    buddhiEn: "Tamasic intellect dispositions: Adharma (non-virtue), Ignorance (Ajnana), Attachment, Helplessness.",
    color: "text-indigo-700 dark:text-indigo-300",
  },
];

const SATKARYA_REASONS = [
  {
    keyNe: "१. असदकरणात्",
    keyEn: "1. Asadakaranat",
    en: "Non-Existent Cannot Be Produced",
    exNe: "बालुवा पेलेर तेल निस्कँदैन; असत् कहिल्यै कार्य बन्दैन।",
    exEn: "Crushing sand produces no oil; something strictly non-existent cannot be brought into existence.",
  },
  {
    keyNe: "२. उपादानग्रहणात्",
    keyEn: "2. Upadanagrahanat",
    en: "Specific Material Cause Required",
    exNe: "दहीका लागि दूध नै चाहिन्छ, पानीबाट दही बन्दैन (निश्चित उपादान-नियम)।",
    exEn: "Curd requires milk, not water — specific material causes produce specific effects.",
  },
  {
    keyNe: "३. सर्वसम्भवाभावात्",
    keyEn: "3. Sarvasambhavabhavat",
    en: "Everything Cannot Produce Everything",
    exNe: "सबै कारणमा सबै कार्य हुन्थे भने सुनबाट काठ पनि बन्थ्यो!",
    exEn: "Without pre-existence in cause, wood could arise from gold or anything from anything.",
  },
  {
    keyNe: "४. शक्तस्य शक्यकरणात्",
    keyEn: "4. Shaktasya Shakyakaranat",
    en: "Potent Cause Produces Only Capable Effect",
    exNe: "शक्त कारण (उखु/तिल) ले मात्र आफ्नो शक्य कार्य (चिनी/तेल) दिन्छ।",
    exEn: "Only a potent cause (sugarcane/sesame) produces the effect it is inherently capable of (sugar/oil).",
  },
  {
    keyNe: "५. कारणभावाच्च",
    keyEn: "5. Karanabhavaccha",
    en: "Effect Shares Essence of Cause",
    exNe: "धागो र कपडा गुणतः अभिन्न छन् — कार्य कारणकै परिणत रूप हो।",
    exEn: "Cloth and threads share the exact same substance/weight — effect is the modified state of the cause.",
  },
];

const COGNITION_STEPS = [
  { titleNe: "१. बाह्य इन्द्रिय", titleEn: "1. External Sense", roleNe: "प्रत्यक्ष आलोचन मात्र", roleEn: "Raw Sensation", detailNe: "चक्षु आदि इन्द्रियले विषय (जस्तै घट) सँग सन्निकर्ष गरी प्राथमिक संवेदना लिन्छ (अव्यपदेश्य)।", detailEn: "Visual/sense organ contacts object (e.g., pot) and gathers indeterminate immediate sensation." },
  { titleNe: "२. मन (सङ्कल्पक)", titleEn: "2. Mind (Manas)", roleNe: "सङ्कल्प-विकल्प", roleEn: "Synthesis/Doubt", detailNe: "मनले छरिएका संवेदनालाई व्यवस्थित गरी ‘यो घट हो कि पट?’ भनी विश्लेषण गर्छ।", detailEn: "Mind organizes scattered impressions and deliberates ('Is this a pot or a cloth?')." },
  { titleNe: "३. अहङ्कार (अभिमान)", titleEn: "3. Ego (Ahamkara)", roleNe: "व्यक्तिगत स्वामित्व", roleEn: "Self-Appropriation", detailNe: "‘मैले यो घट देख्दै छु’ भनी ज्ञानलाई म-भावसँग जोड्दछ।", detailEn: "Claims personal ownership of the experience ('I am seeing this pot')." },
  { titleNe: "४. बुद्धि (अध्यवसाय)", titleEn: "4. Intellect (Buddhi)", roleNe: "निश्चयात्मक आकार", roleEn: "Determinate Judgment", detailNe: "बुद्धि घटको आकारमा परिणत हुन्छ (बुद्धिवृत्ति); तर जड हुनाले स्वतः चम्कँदैन!", detailEn: "Intellect takes the exact determinate shape of the pot (vritti), yet remains unconscious on its own!" },
  { titleNe: "५. पुरुष (चैतन्य साक्षी)", titleEn: "5. Purusha (Witness)", roleNe: "प्रकाश / बोध", roleEn: "Illumination", detailNe: "सन्निधि वा प्रतिबिम्बले बुद्धि चेतनवत् भई प्रमा (यथार्थ ज्ञान) सिद्ध हुन्छ।", detailEn: "Reflected light of pure Purusha illuminates intellect's modification, completing valid knowledge (Prama)." },
];

const YOGA_MIND_LAYERS = [
  {
    id: "bhumi",
    tabNe: "५ चित्तभूमि",
    tabEn: "5 Planes of Mind",
    itemsNe: [
      { k: "१. क्षिप्त (रज बहुल)", v: "अत्यन्त चञ्चल, विषय-दौड — योग असम्भव।" },
      { k: "२. मूढ (तम बहुल)", v: "आलस्य, निद्रा र क्रोधले ढाकेको — योग असम्भव।" },
      { k: "३. विक्षिप्त (रज+सत्त्व)", v: "कहिलेकाहीँ ध्यान बस्ने तर पुनः भड्किने — योग अपूर्ण।" },
      { k: "४. एकाग्र (सत्त्व शुद्ध)", v: "एउटै ध्येयमा स्थिर (सम्प्रज्ञात योग आरम्भ!)।" },
      { k: "५. निरुद्ध (सत्त्वातीत)", v: "सबै वृत्ति पूर्णतः शान्त — असम्प्रज्ञात समाधि / कैवल्य।" },
    ],
    itemsEn: [
      { k: "1. Kshipta (Restless / Rajas)", v: "Agitated, chasing sensory objects — Yoga impossible." },
      { k: "2. Mudha (Dull / Tamas)", v: "Overwhelmed by lethargy, sleep, delusion — Yoga impossible." },
      { k: "3. Vikshipta (Distracted)", v: "Occasionally steady, then slips back — Yoga incomplete." },
      { k: "4. Ekagra (One-pointed / Sattva)", v: "Steady on one chosen object (Cognitive Samadhi begins!)." },
      { k: "5. Niruddha (Restrained)", v: "All mental fluctuations stilled — Seedless Samadhi / Kaivalya!" },
    ],
  },
  {
    id: "vritti",
    tabNe: "५ चित्तवृत्ति (यो.सू. १.५–११)",
    tabEn: "5 Mental Modifications (YS 1.5-11)",
    itemsNe: [
      { k: "१. प्रमाण (३)", v: "प्रत्यक्ष, अनुमान र आगम — यथार्थ ज्ञान वृत्ति।" },
      { k: "२. विपर्यय (मिथ्याज्ञान)", v: "डोरीमा सर्प देखिनु जस्तो भ्रमपूर्ण ज्ञान (अतद्रूपप्रतिष्ठम्)।" },
      { k: "३. विकल्प (शब्दजन्य कल्पना)", v: "‘पुरुषस्य चैतन्यम्’ वा ‘राहुको शिर’ — वस्तुशून्य शब्दज्ञान।" },
      { k: "४. निद्रा (अभाव-प्रत्ययालम्बना)", v: "तमोगुणले जागरण वृत्ति अभावको अनुभव गराउने वृत्ति।" },
      { k: "५. स्मृति", v: "अनुभव गरिएका विषयहरूको संस्कारद्वारा पुनः स्मरण।" },
    ],
    itemsEn: [
      { k: "1. Pramana (3 Valid Cognitions)", v: "Perception, Inference, and Scriptural Testimony — truthful knowledge." },
      { k: "2. Viparyaya (Misconception)", v: "Erroneous cognition like mistaking a rope for a snake." },
      { k: "3. Vikalpa (Verbal Imagination)", v: "Word-born idea lacking real object, e.g., 'Rahu's head' or 'consciousness of Purusha'." },
      { k: "4. Nidra (Deep Sleep)", v: "Mental modification grounded in the absence of waking/dream contents due to Tamas." },
      { k: "5. Smriti (Memory)", v: "Recalling previously experienced objects from latent impressions (Samskaras)." },
    ],
  },
  {
    id: "klesha",
    tabNe: "पञ्चक्लेश (यो.सू. २.३–९)",
    tabEn: "5 Afflictions / Kleshas (YS 2.3-9)",
    itemsNe: [
      { k: "१. अविद्या (मूल खेत)", v: "अनित्य-अशुचि-दुःख-अनात्मालाई नित्य-शुचि-सुख-आत्मा ठान्नु (अन्य ४ क्लेशको जड)!" },
      { k: "२. अस्मिता", v: "दृक्शक्ति (पुरुष) र दर्शनशक्ति (बुद्धि) लाई एउटै ठान्नु।" },
      { k: "३. राग", v: "सुखको अनुभवपछि वस्तु र भोगप्रति तृष्णा र आसक्ति।" },
      { k: "४. द्वेष", v: "दुःख वा प्रतिकूल वस्तुप्रति क्रोध र प्रतिशोध।" },
      { k: "५. अभिनिवेश", v: "विद्वान्‌मा समेत स्वाभाविक रूपमा रहने गहिरो मृत्युभय!" },
    ],
    itemsEn: [
      { k: "1. Avidya (Root Soil)", v: "Mistaking the impermanent, impure, painful, and non-self for permanent, pure, joyful Self — breeding ground of the other 4!" },
      { k: "2. Asmita (Egoism)", v: "Confusing pure Consciousness (Seer) with the instrument of Intellect (Buddhi)." },
      { k: "3. Raga (Attachment)", v: "Craving and clinging that follow pleasure experiences." },
      { k: "4. Dvesha (Aversion)", v: "Anger and hostility that follow pain experiences." },
      { k: "5. Abhinivesha (Fear of Death)", v: "Instinctive clinging to life and fear of death, present even in the wise!" },
    ],
  },
  {
    id: "ishvara_samadhi",
    tabNe: "ईश्वर, समाधि र सिद्धि",
    tabEn: "Ishvara, Samadhi & Siddhis",
    itemsNe: [
      { k: "ईश्वर स्वरूप (१.२४–२६)", v: "क्लेश, कर्म, विपाक र आशयबाट अछुतो पुरुषविशेष; सर्वज्ञताको बीज, कालभन्दा पर आदिकालीन गुरु; वाचक = प्रणव (ॐ)!" },
      { k: "सम्प्रज्ञात (सबीज ४ तह)", v: "१. सवितर्क (स्थूल) → २. सविचार (सूक्ष्म तन्मात्र) → ३. सानन्द (इन्द्रिय-सत्त्व) → ४. सास्मित (शुद्ध अहङ्कार)।" },
      { k: "असम्प्रज्ञात (निर्बीज)", v: "परवैराग्यद्वारा सबै बीजरूप संस्कार दग्ध; धर्ममेघ समाधि (४.२९) पछि गुणहरूको प्रतिप्रसव = कैवल्य!" },
      { k: "विभूतिपाद सिद्धि (३.३७)", v: "अणिमा आदि अष्टसिद्धि व्युत्थानमा चमत्कार भए पनि समाधि/कैवल्यका लागि विघ्न (उपसर्ग) हुन्!" },
    ],
    itemsEn: [
      { k: "Nature of Ishvara (YS 1.24-26)", v: "Special Purusha untouched by kleshas, karma, results, or desires; infinite seed of omniscience, primeval teacher designated by Pranava (OM)!" },
      { k: "Cognitive / Seeded Samadhi (4 stages)", v: "1. Savitarka (gross) -> 2. Savichara (subtle elements) -> 3. Sananda (bliss/senses) -> 4. Sasmita (pure I-sense)." },
      { k: "Supra-cognitive / Seedless (Asamprajnata)", v: "Higher detachment burns all latent seeds; Dharmamegha Samadhi (4.29) triggers gunas' involution = Kaivalya!" },
      { k: "Powers / Siddhis (YS 3.37)", v: "Miraculous yogic powers dazzle the outgoing mind, but are obstacles (Upasarga) to supreme Samadhi!" },
    ],
  },
];

const COMPARE_AXES = [
  {
    axisNe: "तत्त्वमीमांसा (Ontology)",
    axisEn: "Ontology (Metaphysics)",
    sankhyaNe: "२५ तत्त्व (निरीश्वरवाद — पुरुषबहुत्व र मूल प्रकृति)।",
    sankhyaEn: "25 Tattvas (Non-theistic / Nirishvara — Plural Purushas + Root Prakriti).",
    yogaNe: "२६ तत्त्व (सेश्वर साङ्ख्य — २५ + २६औँ विशिष्ट पुरुष ‘ईश्वर’)।" ,
    yogaEn: "26 Tattvas (Theistic / Seshvara Sankhya — 25 + 26th Special Purusha 'Ishvara').",
  },
  {
    axisNe: "ज्ञानमीमांसा (Epistemology)",
    axisEn: "Epistemology (Knowledge)",
    sankhyaNe: "३ प्रमाण (दृष्ट/प्रत्यक्ष, अनुमान, आप्तवचन); बौद्धिक विवेकज्ञानमा जोड।",
    sankhyaEn: "3 Pramanas (Perception, Inference, Reliable Testimony); focus on analytical discriminative knowledge.",
    yogaNe: "३ प्रमाण (प्रत्यक्ष, अनुमान, आगम); चित्तवृत्तिको मनोवैज्ञानिक वर्गीकरण (प्रमाणादि ५ वृत्ति) र ऋतम्भरा प्रज्ञा।",
    yogaEn: "3 Pramanas; adds deep psychological taxonomy of 5 Chitta-vrittis and Truth-bearing Wisdom (Ritambhara Prajna).",
  },
  {
    axisNe: "आचार र कैवल्य साधन",
    axisEn: "Ethics & Path to Liberation",
    sankhyaNe: "तत्त्व-चिन्तन र प्रकृति-पुरुष भेदज्ञान (नर्तकी-दर्शकवत् विरक्ति)।",
    sankhyaEn: "Contemplating 25 Tattvas and discriminating Purusha from Prakriti (dancer & spectator detachment).",
    yogaNe: "अष्टाङ्ग योग (यम–नियमदेखि समाधिसम्म), मैत्री–करुणा–मुदिता–उपेक्षा र ईश्वरप्रणिधान।",
    yogaEn: "Eightfold Yoga discipline, four attitudes (friendliness, compassion, joy, equanimity), and devotion to Ishvara.",
  },
];

export function Ep705ExtendedStudio() {
  const { isEn } = useSiteLanguage();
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
              {isEn
                ? "Prakriti & Triguna Dynamics Simulator (Sattva-Rajas-Tamas)"
                : "प्रकृति र त्रिगुण सिम्युलेटर (सत्त्व–रज–तम गतिशीलता)"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEn
                ? "Select a Guna state to see effects on cosmos, mind, and intellect:"
                : "गुण-अवस्था छानी सृष्टि, चित्त र बुद्धि भावमा पर्ने प्रभाव हेर्नुहोस् :"}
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
                {isEn ? m.labelEn : m.labelNe}
              </button>
            ))}
          </div>

          <div className="space-y-2 pt-1">
            {[
              { name: isEn ? "Sattva (Light / Joy)" : "सत्त्व (प्रकाश / सुख)", val: g.sattva, bar: "bg-amber-400" },
              { name: isEn ? "Rajas (Activity / Pain)" : "रज (प्रवृत्ति / चञ्चल)", val: g.rajas, bar: "bg-rose-500" },
              { name: isEn ? "Tamas (Restraint / Veiling)" : "तम (नियम / आवरण)", val: g.tamas, bar: "bg-indigo-600" },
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
            <div className={`font-extrabold ${g.color}`}>{isEn ? g.natureEn : g.natureNe}</div>
            <div className="text-slate-700 dark:text-slate-300">
              <b>{isEn ? "Intellect & Creation State:" : "बुद्धि व सृष्टि स्थिति :"}</b>{" "}
              {isEn ? g.buddhiEn : g.buddhiNe}
            </div>
          </div>
        </div>

        {/* Satkaryavada 5 Reasons + 3 Pramana Epistemic Pipeline */}
        <div id="ep705-satkarya-lab" className="scroll-mt-32 lg:col-span-7 rounded-2xl border border-orange-200 dark:border-orange-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-orange-600" />
              {isEn
                ? "Sankhya Epistemology (3 Pramanas) & 5 Arguments of Satkaryavada (SK 9)"
                : "साङ्ख्य ज्ञान–प्रक्रिया (३ प्रमाण) र सत्कार्यवादका ५ हेतु (सां.का. ९)"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEn
                ? "Click any cognitive stage or Satkaryavada proof to inspect:"
                : "प्रत्यक्ष ज्ञानका ५ चरण र सत्कार्यवाद तर्कमा क्लिक गरी परीक्षण गर्नुहोस् :"}
            </p>
          </div>

          {/* 5-Stage Cognition Flow */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-orange-700 dark:text-orange-300 mb-1.5">
              {isEn
                ? "Perception Cognition Pipeline (Knower -> Means -> Object -> Cognition)"
                : "प्रत्यक्ष प्रमाण सिद्धि श्रृंखला (प्रमाता→प्रमाण→प्रमेय→प्रमा)"}
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {COGNITION_STEPS.map((st, idx) => (
                <button
                  key={st.titleNe}
                  type="button"
                  onClick={() => setCogStep(idx)}
                  className={`p-2 rounded-xl border text-center transition ${
                    cogStep === idx
                      ? "bg-orange-600 text-white border-orange-600 shadow-xs"
                      : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  <div className="text-[11px] font-extrabold leading-tight">
                    {isEn ? st.titleEn : st.titleNe}
                  </div>
                  <div className={`text-[9.5px] mt-0.5 ${cogStep === idx ? "text-orange-100" : "text-slate-500"}`}>
                    {isEn ? st.roleEn : st.roleNe}
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-2 rounded-xl bg-orange-50/70 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 p-2.5 text-xs text-slate-800 dark:text-slate-200">
              <b>{isEn ? COGNITION_STEPS[cogStep].titleEn : COGNITION_STEPS[cogStep].titleNe}:</b>{" "}
              {isEn ? COGNITION_STEPS[cogStep].detailEn : COGNITION_STEPS[cogStep].detailNe}
            </div>
          </div>

          {/* 5 Satkaryavada Arguments */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-1.5">
              {isEn
                ? "5 Arguments for Satkaryavada (Click to inspect examples)"
                : "सत्कार्यवादका ५ प्रमाण (क्लिक गरी उदाहरण हेर्नुहोस्)"}
            </div>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {SATKARYA_REASONS.map((r, i) => (
                <button
                  key={r.keyNe}
                  type="button"
                  onClick={() => setSatIdx(i)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                    satIdx === i
                      ? "bg-indigo-600 text-white"
                      : "bg-indigo-50 dark:bg-indigo-950/30 text-indigo-800 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-800"
                  }`}
                >
                  {isEn ? r.keyEn : r.keyNe}
                </button>
              ))}
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-2.5 text-xs text-slate-800 dark:text-slate-200">
              <b>
                {isEn
                  ? `${SATKARYA_REASONS[satIdx].keyEn} (${SATKARYA_REASONS[satIdx].en}):`
                  : `${SATKARYA_REASONS[satIdx].keyNe} (${SATKARYA_REASONS[satIdx].en}) :`}
              </b>{" "}
              {isEn ? SATKARYA_REASONS[satIdx].exEn : SATKARYA_REASONS[satIdx].exNe}
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Yoga Chitta-Vritti-Klesha-Samadhi + Unit 3 Comparator */}
      <div id="ep705-yoga-mind-lab" className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {isEn
              ? "Unit 2: Mental Planes, 5 Vrittis, 5 Kleshas, Ishvara & Samadhi Dashboard"
              : "एकाइ २ : चित्तभूमि, ५ चित्तवृत्ति, पञ्चक्लेश, ईश्वर र समाधि ड्यासबोर्ड"}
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
                {isEn ? tab.tabEn : tab.tabNe}
              </button>
            ))}
          </div>
          <div className="space-y-2">
            {(isEn ? ym.itemsEn : ym.itemsNe).map((it) => (
              <div
                key={it.k}
                className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-800/50 p-2.5 text-xs"
              >
                <span className="font-extrabold text-emerald-900 dark:text-emerald-200 mr-1.5">
                  {it.k}:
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
            {isEn
              ? "Unit 3: Sankhya vs. Yoga Comparative Compass"
              : "एकाइ ३ : साङ्ख्य vs योग तुलनात्मक कम्पास"}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {COMPARE_AXES.map((c, i) => (
              <button
                key={c.axisEn}
                type="button"
                onClick={() => setCompIdx(i)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                  compIdx === i
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                {isEn ? c.axisEn : c.axisNe.split("(")[0]}
              </button>
            ))}
          </div>
          <div className="space-y-2.5">
            <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border-l-4 border-amber-500 p-3 text-xs">
              <div className="font-extrabold text-amber-900 dark:text-amber-200">
                {isEn ? "Sankhya (Non-Theistic / Path of Knowledge):" : "साङ्ख्य (निरीश्वर / ज्ञानमार्ग) :"}
              </div>
              <p className="mt-0.5 text-slate-800 dark:text-slate-200">
                {isEn ? COMPARE_AXES[compIdx].sankhyaEn : COMPARE_AXES[compIdx].sankhyaNe}
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border-l-4 border-emerald-500 p-3 text-xs">
              <div className="font-extrabold text-emerald-900 dark:text-emerald-200">
                {isEn ? "Yoga (Theistic / Path of Discipline):" : "योग (सेश्वर / क्रियात्मक अभ्यास) :"}
              </div>
              <p className="mt-0.5 text-slate-800 dark:text-slate-200">
                {isEn ? COMPARE_AXES[compIdx].yogaEn : COMPARE_AXES[compIdx].yogaNe}
              </p>
            </div>
            <div className="rounded-xl bg-slate-100 dark:bg-slate-800/70 p-2.5 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              {isEn
                ? "Shared Ground: Prakriti-Purusha dualism, Triguna Satkaryavada, 3 Pramanas, cessation of threefold suffering (Kaivalya)."
                : "साझा आधार : प्रकृति–पुरुष द्वैत, त्रिगुण सत्कार्यवाद, ३ प्रमाण, दुःखत्रय निवृत्ति (कैवल्य)।"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
