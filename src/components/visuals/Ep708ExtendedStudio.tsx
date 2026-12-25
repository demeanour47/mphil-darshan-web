"use client";

import React, { useState } from "react";
import { Flame, ShieldCheck, Sparkles, Wind } from "lucide-react";

const CARVAKA_PILLARS = [
  {
    id: "bhuta",
    title: "१. चतुर्भूतवाद (आकाश अस्वीकृत)",
    body: "पृथिवी, जल, तेज र वायु यी ४ दृश्य महाभूत मात्र सत्य द्रव्य हुन्; आकाश प्रत्यक्ष नदेखिने र अनुमान अमान्य भएकाले अस्वीकार गरिन्छ।",
  },
  {
    id: "pramana",
    title: "२. प्रत्यक्षवाद (अनुमान खण्डन)",
    body: "प्रत्यक्ष नै एकमात्र प्रमाण। अनुमानका लागि आवश्यक ‘व्याप्ति’ (अतीत–भविष्यत्–सर्वत्र सहचार) आँखाले कहिल्यै देख्न नसकिने हुँदा असम्भव छ!",
  },
  {
    id: "dehatma",
    title: "३. देहात्मवाद र भूतचैतन्यवाद",
    body: "चैतन्ययुक्त शरीर नै आत्मा (‘चैतन्यविशिष्टः कायः पुरुषः’); जसरी पान–सुपारी–चुन र किण्व मिसाउँदा मदशक्ति निस्कन्छ, त्यस्तै ४ जड भूतको संयोगबाट चेतना उत्पन्न हुन्छ।",
  },
  {
    id: "niti",
    title: "४. स्वभाववाद, ईश्वर-वेद निषेध र सुखवाद",
    body: "काँडाको तीखोपन र मयूरको रङ स्वभावतः उत्पन्न हुन्छ (‘स्वभाववाद’); ईश्वर/मोक्ष र वैदिक पशुहिंसा अमान्य; वर्तमान इहलोकको सुख (‘यावज्जीवेत् सुखं जीवेत्’) र देहोच्छेद नै मोक्ष!",
  },
];

const JAINA_DRAVYAS = [
  { name: "१. जीव (चेतन)", astikaya: "अस्तिकाय (असङ्ख्य प्रदेश)", detail: "उपयोगलक्षण (दर्शन + ज्ञान), अनन्त चतुष्टय (अनन्त दर्शन–ज्ञान–वीर्य–सुख); शरीर-परिमाण (‘प्रदीपवत् सङ्कोच–विकास’)।" },
  { name: "२. पुद्गल (भौतिक अजीव)", astikaya: "अस्तिकाय (अणु र स्कन्ध)", detail: "स्पर्श–रस–गन्ध–वर्ण युक्त जड पदार्थ (शरीर, वाणी, मन र कर्म-पुद्गल सबै यसैबाट बन्छन्)।" },
  { name: "३. धर्म (गतिको आधार)", astikaya: "अस्तिकाय", detail: "माछालाई पानीले हिँड्न सघाएझैँ जीव र पुद्गललाई गतिशील हुन निष्क्रिय सहायता गर्ने द्रव्य।" },
  { name: "४. अधर्म (स्थितिको आधार)", astikaya: "अस्तिकाय", detail: "यात्रीलाई रुखको छहारीले अडिन सघाएझैँ वस्तुलाई रोकिने/स्थिर रहने आधार दिने द्रव्य।" },
  { name: "५. आकाश (स्थान)", astikaya: "अस्तिकाय (अनन्त)", detail: "सबै द्रव्यलाई स्थान (अवकाश) दिने — लोकाकाश र अलोकाकाश।" },
  { name: "६. काल (समय)", astikaya: "अनस्तिकाय (अप्रदेशी)!", detail: "परिवर्तन र पर्याय-क्रम गराउने द्रव्य; बहुप्रदेश नभएकाले ‘काल’ बाहेक बाँकी ५ मात्र पञ्चास्तिकाय हुन्!" },
];

const KARMA_STAGES = [
  { k: "आस्रव", label: "कषाय खुलेको अवस्था", bar: 85, color: "bg-rose-600", msg: "क्रोध–मान–माया–लोभ (कषाय) ले आत्मारूपी डुङ्गामा प्वाल पार्दा कार्माण पुद्गल भित्र पस्दछन् (आस्रव → बन्ध)!" },
  { k: "संवर", label: "प्वाल टाल्ने (गुप्ति-समिति)", bar: 40, color: "bg-amber-500", msg: "सम्यक् दर्शन–ज्ञान–चरित्र (त्रिरत्न) र पञ्चमहाव्रत (अहिंसा, सत्य, अस्तेय, ब्रह्मचर्य, अपरिग्रह) ले नयाँ कर्म प्रवेश रोक्नु संवर हो!" },
  { k: "निर्जरा", label: "तप र ध्यानाग्नि (मोक्ष मार्ग)", bar: 12, color: "bg-emerald-600", msg: "जम्मा भएको पुरानो कर्मलाई तप र योगले डढाएर निकाल्नु निर्जरा → सबै कर्म क्षय हुँदा जीव ऊर्ध्वगमन भई ‘सिद्धशिला’ (मोक्ष) पुग्छ!" },
];

const BUDDHA_TEACHINGS = [
  {
    id: "aryasatya",
    tab: "४ आर्यसत्य र अष्टाङ्गिक मार्ग",
    items: [
      "१. दुःख आर्यसत्य (जन्म–जरा–मरण), २. दुःखसमुदाय (तृष्णा र द्वादश निदान), ३. दुःखनिरोध (निर्वाण), ४. मार्ग = अष्टाङ्गिक मार्ग!",
      "प्रज्ञा (सम्यक् दृष्टि, सङ्कल्प) + शील (वाक्, कर्मान्त, आजीव) + समाधि (व्यायाम, स्मृति, समाधि) — यही मध्यम मार्ग हो।",
    ],
  },
  {
    id: "skandha",
    tab: "पञ्चस्कन्ध र अनात्मवाद",
    items: [
      "स्थायी नित्य आत्मा छैन (अनात्मवाद); व्यक्ति केवल ५ गतिशील स्कन्धको प्रवाह हो : रूप (भौतिक), वेदना (अनुभूति), संज्ञा (नाम-चिह्न), संस्कार (कर्म-चेतना), विज्ञान (चेतना)।",
      "रथ र पाङ्ग्रा–धुरी उपमा (मिलिन्दपञ्ह) + क्षणिकवाद (‘सत् = अर्थक्रियाकारित्वम्’ — कार्य गर्न सक्नु नै सत्ता हो)!",
    ],
  },
  {
    id: "avyakrita",
    tab: "१० अव्याकृत (बुद्धको मौन)",
    items: [
      "जगत् नित्य/अनित्य? सान्त/अनन्त? जीव र शरीर एक/फरक? मृत्युपछि तथागत हुन्छन्/हुँदैनन्? यी १० प्रश्नमा बुद्ध मौन रहनुभयो।",
      "माळुङ्क्योपुत्त र ‘विषालु वाण (शल्यविद्ध पुरुष)’ दृष्टान्त : वाण कसले हान्यो भनी सोध्नुभन्दा पहिले जीवन बचाउने वाण झिक्नुपर्छ (व्यवहारिक करुणा र अविद्या निवारण)!",
    ],
  },
  {
    id: "catuskoti",
    tab: "नागार्जुनको चतुष्कोटि द्वन्द्ववाद",
    items: [
      "प्रत्येक वस्तु स्वभावशून्य छ: १. न सत् (स्वभावतः छ), २. न असत् (छैन), ३. न सदसत् (दुवै), ४. न असदसत् (दुवै होइन)!",
      "द्विसत्य (संवृति र परमार्थ) द्वारा संसार र निर्वाणबीच रत्तिभर भेद नभएको अद्वय मध्यम दर्शन।",
    ],
  },
];

export function Ep708ExtendedStudio() {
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
              एकाइ १ : चार्वाक (लोकायत) दर्शन ४-स्तम्भ
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              धूर्त vs सुशिक्षित चार्वाक, चतुर्भूत, स्वभाव र आचारमीमांसा :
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
                {c.title}
              </button>
            ))}
          </div>
          <div className="rounded-xl bg-red-50/90 dark:bg-red-950/35 border-l-4 border-red-600 p-3 text-xs text-slate-800 dark:text-slate-200 space-y-1">
            <div className="font-extrabold text-red-900 dark:text-red-200">
              {CARVAKA_PILLARS[carIdx].title}
            </div>
            <p className="leading-relaxed">{CARVAKA_PILLARS[carIdx].body}</p>
          </div>
        </div>

        {/* Jaina 6 Dravyas + Karma Boat Valve */}
        <div id="ep708-jaina-dravyas-lab" className="scroll-mt-32 lg:col-span-7 rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              एकाइ २ : जैन ६ द्रव्य (पञ्चास्तिकाय + काल) र संवर–निर्जरा भल्भ सिम्युलेटर
            </h3>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {JAINA_DRAVYAS.map((d, i) => (
                <button
                  key={d.name}
                  type="button"
                  onClick={() => setDravIdx(i)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                    dravIdx === i
                      ? "bg-amber-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {d.name}
                </button>
              ))}
            </div>
            <div className="mt-2 rounded-xl bg-amber-50/80 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 p-3 text-xs">
              <div className="flex items-center justify-between gap-2 font-extrabold text-amber-900 dark:text-amber-200">
                <span>{JAINA_DRAVYAS[dravIdx].name}</span>
                <span className="text-[10.5px] px-2 py-0.5 rounded bg-amber-200/80 dark:bg-amber-800/60">
                  {JAINA_DRAVYAS[dravIdx].astikaya}
                </span>
              </div>
              <p className="mt-1 text-slate-800 dark:text-slate-200">
                {JAINA_DRAVYAS[dravIdx].detail}
              </p>
            </div>
          </div>

          {/* Karma Liberation Valve */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                आस्रव–बन्ध–संवर–निर्जरा मोक्ष सिम्युलेटर :
              </span>
              <div className="flex gap-1.5">
                {KARMA_STAGES.map((st, idx) => (
                  <button
                    key={st.k}
                    type="button"
                    onClick={() => setKarmaIdx(idx)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                      karmaIdx === idx
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                    }`}
                  >
                    {st.k}
                  </button>
                ))}
              </div>
            </div>
            <div className="text-[11px] font-semibold flex justify-between text-slate-600 dark:text-slate-300">
              <span>कार्माण भार ({ks.label})</span>
              <span>{ks.bar}% कर्म बोझ</span>
            </div>
            <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div className={`h-full ${ks.color} transition-all duration-300`} style={{ width: `${ks.bar}%` }} />
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300">{ks.msg}</p>
          </div>
        </div>
      </div>

      {/* Row 2: Unit 3 Buddha Teachings & Dialectics + Unit 4 Shaiva/Shakta/Bon Deep Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div id="ep708-buddha-core-lab" className="scroll-mt-32 lg:col-span-6 rounded-2xl border border-teal-200 dark:border-teal-900/50 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-teal-600" />
            एकाइ ३ : बुद्धका मूल उपदेश (४ आर्यसत्य, ५ स्कन्ध, १० अव्याकृत, चतुष्कोटि)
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
                {b.tab}
              </button>
            ))}
          </div>
          <div className="space-y-2">
            {BUDDHA_TEACHINGS[budIdx].items.map((txt, idx) => (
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
              एकाइ ४ : शैव, शाक्त र बोन दर्शन (ज्ञान–तत्त्व–आचार त्रि-फलक)
            </h3>
            <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold">
              {[
                ["shaiva", "शैव दर्शन"],
                ["shakta", "शाक्त र कुण्डलिनी"],
                ["bon", "बोन (९ यान र जोङ्चेन)"],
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
                <b>शैव तत्त्व र ज्ञानमीमांसा :</b> पाशुपत (५ तत्त्व), शैवसिद्धान्त (पति–पशु–पाश), काश्मीर त्रिक/प्रत्यभिज्ञा (३६ तत्त्व र आभासवाद / प्रकाश–विमर्श)। ३ प्रमाण (प्रत्यक्ष, अनुमान, आगम)।
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3">
                <b>आचार र ३ मल / ४ उपाय :</b> आणव मल (अपूर्णता), मायीय मल (भेदबुद्धि), कार्म मल (पाप–पुण्य)। मोक्ष मार्ग = अनुपाय → शाम्भव (इच्छा) → शाक्त (ज्ञान) → आणव (क्रिया)!
              </div>
            </div>
          )}

          {unit4Tab === "shakta" && (
            <div className="space-y-2 text-xs">
              <div className="rounded-xl bg-rose-50/80 dark:bg-rose-950/35 p-3 border border-rose-200 dark:border-rose-800">
                <b>शाक्त तत्त्वमीमांसा :</b> परासंवित्/आद्यशक्ति नै मूल कारण; शिवबिना शक्ति अक्रिय र शक्तिबिना शिव ‘शव’ सरह! शक्तिपरिणामवाद, मातृका-वर्ण विज्ञान र बिन्दु–नाद।
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3">
                <b>आचार र कुण्डलिनी :</b> ३ आचार (दक्षिणाचार, वामाचार, कौलाचार); ३ साधना सूत्र (मन्त्र, यन्त्र/श्रीयन्त्र, तन्त्र); मूलाधार सुप्त कुण्डलिनी ६ चक्र भेद गर्दै सहस्रारमा शिवसँग सामरस्य!
              </div>
            </div>
          )}

          {unit4Tab === "bon" && (
            <div className="space-y-2 text-xs">
              <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/35 p-3 border border-emerald-200 dark:border-emerald-800">
                <b>बोन तत्त्वमीमांसा (थेकपा रिम्गु — ९ यान) :</b> प्रथम ४ हेतु-यान (चा-शेन, नाङ-शेन, ठुल-शेन, सिद-शेन — प्रकृति र ल्हा-न्येन-क्लु सन्तुलन) + माथिल्ला ४ फल-यान (गे-न्येन, टङ्-स्रोङ, आ-कार, ये-शेन) + सर्वोच्च ९औँ महासन्धि (जोङ्चेन)!
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3">
                <b>ज्ञान र मोक्ष :</b> क दग् (आदिम विशुद्धि) + ल्हुन् ग्रुब् (सहज प्रकाश) = ऋग्पा (शुद्ध बोध) चिन्नु; ३ आचार सूत्र (अहिंसा, करुणा/बोधिचित्त, प्रकृति–पर्यावरण रक्षा) र जीवनको अन्त्यमा ‘जा लुस् (इन्द्रेणी देह)!
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
