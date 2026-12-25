"use client";

import React, { useSyncExternalStore } from "react";
import { Sparkles } from "lucide-react";
import { useSiteLanguage } from "@/lib/storage";
import { MasterComparisonCharts } from "@/components/visuals/MasterComparisonCharts";
import {
  Ep705SmartArts,
  Ep706SmartArts,
  Ep707SmartArts,
} from "@/components/visuals/ClassicalAstikaSmartArts";
import {
  Ep708SmartArts,
  Ep709SmartArts,
} from "@/components/visuals/HeterodoxAndWritingSmartArts";
import { SyllabusCoverageStrip } from "@/components/visuals/SyllabusCoverageStrip";
import { Ep705ExtendedStudio } from "@/components/visuals/Ep705ExtendedStudio";
import { Ep706ExtendedStudio } from "@/components/visuals/Ep706ExtendedStudio";
import { Ep707ExtendedStudio } from "@/components/visuals/Ep707ExtendedStudio";
import { Ep708ExtendedStudio } from "@/components/visuals/Ep708ExtendedStudio";
import { Ep709ExtendedStudio } from "@/components/visuals/Ep709ExtendedStudio";
import {
  SyllabusInfographicGallery,
  UnitInfographicCard,
} from "@/components/visuals/SyllabusInfographicStudio";
import { getInfographicsByCourse } from "@/data/syllabus_infographics";

const TABS = [
  { id: "infographics", labelNe: "🎨 AI इन्फोग्राफिक (सबै १६ एकाइ)", labelEn: "🎨 AI Infographics (All 16 Units)" },
  { id: "ep705", labelNe: "EP 705 : साङ्ख्य-योग स्टुडियो", labelEn: "EP 705: Sankhya-Yoga Studio" },
  { id: "ep706", labelNe: "EP 706 : न्याय-वैशेषिक स्टुडियो", labelEn: "EP 706: Nyaya-Vaisheshika Studio" },
  { id: "ep707", labelNe: "EP 707 : मीमांसा-वेदान्त स्टुडियो", labelEn: "EP 707: Mimamsa-Vedanta Studio" },
  { id: "ep708", labelNe: "EP 708 : चार्वाक-जैन-बौद्ध-शैव-बोन", labelEn: "EP 708: Carvaka-Jaina-Bauddha-Shaiva-Bon" },
  { id: "ep709", labelNe: "EP 709 : Writing & Pub. Studio", labelEn: "EP 709: Writing & Pub. Studio" },
  { id: "master", labelNe: "नव-दर्शन महा-तुलना", labelEn: "9-School Master Comparison" },
  { id: "all", labelNe: "सबै स्टुडियो (All)", labelEn: "All Studios" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const VALID_TABS = new Set<string>(TABS.map((t) => t.id));

function getHashTab(): TabId {
  if (typeof window === "undefined") return "infographics";
  const h = window.location.hash.replace("#", "");
  return VALID_TABS.has(h) ? (h as TabId) : "infographics";
}

function subscribeVisualHash(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("hashchange", cb);
  window.addEventListener("mphil-visual-hash", cb);
  return () => {
    window.removeEventListener("hashchange", cb);
    window.removeEventListener("mphil-visual-hash", cb);
  };
}

export default function VisualsStudioPage() {
  const { isEn } = useSiteLanguage();
  const tab = useSyncExternalStore(
    subscribeVisualHash,
    getHashTab,
    () => "infographics" as TabId
  );

  const setTab = (next: TabId) => {
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${next}`);
      window.dispatchEvent(new Event("mphil-visual-hash"));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-8">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-rose-600 text-white p-5 sm:p-6 shadow-md">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-200 mb-1">
          <Sparkles className="w-4 h-4" /> Interactive Syllabus Diagram &amp; SmartArt Studio
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold">
          {isEn
            ? "Subject-Wise Syllabus Diagram & SmartArt Simulator Studio"
            : "विषयगत पाठ्यक्रम–आधारित सचित्र स्मार्ट-आर्ट र सिम्युलेटर स्टुडियो"}
        </h1>
        <p className="text-xs sm:text-sm text-indigo-100 mt-1 max-w-4xl">
          {isEn
            ? "Select any course (EP 705–EP 709) to explore interactive syllabus trees, causality simulators, logical fallacy testers, and comparison matrices:"
            : "प्रत्येक विषय (EP 705–EP 709) को आधिकारिक पाठ्यक्रममा तोकिएका सम्पूर्ण बुँदा समेट्ने अन्तर्क्रियात्मक आरेख, कार्य-कारण सिम्युलेटर, तर्क-दोष परीक्षक र तुलनात्मक चार्टहरू विषय छानी चलाउनुहोस् :"}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-4">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                tab === t.id
                  ? "bg-white text-slate-900 shadow-sm"
                  : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              {isEn ? t.labelEn : t.labelNe}
            </button>
          ))}
        </div>
      </div>

      {(tab === "infographics" || tab === "all") && <SyllabusInfographicGallery />}

      {(tab === "master" || tab === "all") && <MasterComparisonCharts />}

      {(tab === "ep705" || tab === "all") && (
        <section id="studio-ep705" className="space-y-5">
          <SyllabusCoverageStrip
            courseId="ep705"
            courseCode="EP 705"
            headline={
              isEn
                ? "Sankhya & Yoga Philosophy — Syllabus-Aligned Visual Studio"
                : "साङ्ख्य र योग दर्शन — पाठ्यक्रम–समेटिएको सचित्र स्टुडियो"
            }
            tone="amber"
            units={[
              {
                unitTitle: isEn ? "Unit 1: Sankhya" : "एकाइ १ : साङ्ख्य",
                hours: isEn ? "20 Hours" : "२० घण्टा",
                items: [
                  { label: isEn ? "25 Tattvas Tree" : "२५ तत्त्व विकास वृक्ष", targetId: "ep705-tree-root" },
                  { label: isEn ? "Satkaryavada 5 Proofs" : "सत्कार्यवाद ५ तर्क", targetId: "ep705-satkarya-lab" },
                  { label: isEn ? "3 Pramanas Pipeline" : "३ प्रमाण ज्ञान प्रक्रिया", targetId: "ep705-satkarya-lab" },
                  { label: isEn ? "Triguna Dynamics Lab" : "प्रकृति र त्रिगुण सिम्युलेटर", targetId: "ep705-triguna-lab" },
                ],
              },
              {
                unitTitle: isEn ? "Unit 2: Yoga Philosophy" : "एकाइ २ : योग दर्शन",
                hours: isEn ? "20 Hours" : "२० घण्टा",
                items: [
                  { label: isEn ? "8 Limbs & 7 Chakras" : "अष्टाङ्ग योग र ७ चक्र", targetId: "ep705-tree-root" },
                  { label: isEn ? "5 Planes & 5 Vrittis" : "५ चित्तभूमि र ५ वृत्ति", targetId: "ep705-yoga-mind-lab" },
                  { label: isEn ? "5 Kleshas Root Tree" : "पञ्चक्लेश जड-वृक्ष", targetId: "ep705-yoga-mind-lab" },
                  { label: isEn ? "Ishvara & Samadhi" : "ईश्वर र समाधि-सिद्धि", targetId: "ep705-yoga-mind-lab" },
                ],
              },
              {
                unitTitle: isEn ? "Unit 3: Comparative" : "एकाइ ३ : तुलना",
                hours: isEn ? "8 Hours" : "८ घण्टा",
                items: [
                  { label: isEn ? "Ontology-Ethics Compare" : "तत्त्व-ज्ञान-आचार तुलना", targetId: "ep705-compare-lab" },
                  { label: isEn ? "25 vs 26 Tattvas" : "२५ vs २६ तत्त्व भेद", targetId: "ep705-compare-lab" },
                ],
              },
            ]}
          />
          <div id="ep705-tree-root" className="scroll-mt-32">
            <Ep705SmartArts />
          </div>
          <Ep705ExtendedStudio />
          <div className="space-y-4">
            {getInfographicsByCourse("ep705").map((item) => (
              <UnitInfographicCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      {(tab === "ep706" || tab === "all") && (
        <section id="studio-ep706" className="space-y-5">
          <SyllabusCoverageStrip
            courseId="ep706"
            courseCode="EP 706"
            headline={
              isEn
                ? "Nyaya & Vaisheshika Philosophy — Logic & Ontology Simulator Studio"
                : "न्याय र वैशेषिक दर्शन — तर्क र पदार्थ सिम्युलेटर स्टुडियो"
            }
            tone="emerald"
            units={[
              {
                unitTitle: isEn ? "Unit 1: Nyaya" : "एकाइ १ : न्याय",
                hours: isEn ? "18 Hours" : "१८ घण्टा",
                items: [
                  { label: isEn ? "16 Padarthas & 3 Debates" : "१६ पदार्थ र ३ कथा", targetId: "ep706-compare-lab" },
                  { label: isEn ? "6 Sannikarsha & Perception" : "६ सन्निकर्ष र प्रत्यक्ष", targetId: "ep706-sannikarsha-lab" },
                  { label: isEn ? "Sadhetu vs Hetvabhasa Lab" : "सद्हेतु ↔ हेत्वाभास सिम्युलेटर", targetId: "ep706-hetvabhasa-lab" },
                  { label: isEn ? "Shabdabodha 4 Conditions" : "शाब्दबोध ४ शर्त", targetId: "ep706-lakshana-lab" },
                  { label: isEn ? "3 Causes & Cosmic Cycle" : "३ कारण र सृष्टि–प्रलय", targetId: "ep706-compare-lab" },
                ],
              },
              {
                unitTitle: isEn ? "Unit 2: Vaisheshika" : "एकाइ २ : वैशेषिक",
                hours: isEn ? "18 Hours" : "१८ घण्टा",
                items: [
                  { label: isEn ? "7 Categories & 9 Substances" : "७ पदार्थ र ९ द्रव्य वृक्ष", targetId: "ep706-root" },
                  { label: isEn ? "Definition 3 Faults Check" : "उद्देश–लक्षण ३ दोष जाँच", targetId: "ep706-lakshana-lab" },
                  { label: isEn ? "Atomism & Pilupaka" : "परमाणु र पीलुपाकवाद", targetId: "ep706-root" },
                ],
              },
              {
                unitTitle: isEn ? "Unit 3: Comparative" : "एकाइ ३ : तुलना",
                hours: isEn ? "12 Hours" : "१२ घण्टा",
                items: [
                  { label: isEn ? "Allied Systems Board" : "समानतन्त्र तुलना बोर्ड", targetId: "ep706-compare-lab" },
                  { label: isEn ? "Pilupaka vs Pitharapaka" : "पीलुपाक vs पिठरपाक", targetId: "ep706-root" },
                ],
              },
            ]}
          />
          <div id="ep706-root" className="scroll-mt-32">
            <Ep706SmartArts />
          </div>
          <Ep706ExtendedStudio />
          <div className="space-y-4">
            {getInfographicsByCourse("ep706").map((item) => (
              <UnitInfographicCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      {(tab === "ep707" || tab === "all") && (
        <section id="studio-ep707" className="space-y-5">
          <SyllabusCoverageStrip
            courseId="ep707"
            courseCode="EP 707"
            headline={
              isEn
                ? "Purva Mimamsa & Vedanta — Semantics, Panchikarana & Schools Studio"
                : "पूर्वमीमांसा र वेदान्त दर्शन — शाब्दबोध, पञ्चीकरण र सम्प्रदाय स्टुडियो"
            }
            tone="rose"
            units={[
              {
                unitTitle: isEn ? "Unit 1: Purva Mimamsa" : "एकाइ १ : पूर्वमीमांसा",
                hours: isEn ? "20 Hours" : "२० घण्टा",
                items: [
                  { label: isEn ? "Bhatta vs Prabhakara" : "भाट्ट vs प्रभाकर स्विच", targetId: "ep707-root" },
                  { label: isEn ? "6 Pramanas & Svatah Pramanya" : "६ प्रमाण र स्वतःप्रामाण्य", targetId: "ep707-pramana-apurva-lab" },
                  { label: isEn ? "4 Apurva & 5 Vedic Sentences" : "४ अपूर्व र ५ वैदिक वाक्य", targetId: "ep707-pramana-apurva-lab" },
                  { label: isEn ? "Abhihitanvaya vs Anvitabhidhana" : "अभिहितान्वय vs अन्विताभिधान", targetId: "ep707-vakya-khyati-lab" },
                  { label: isEn ? "3 Theories of Error" : "ख्यातिवाद त्रयी", targetId: "ep707-vakya-khyati-lab" },
                ],
              },
              {
                unitTitle: isEn ? "Unit 2: Vedanta" : "एकाइ २ : वेदान्त",
                hours: isEn ? "20 Hours" : "२० घण्टा",
                items: [
                  { label: isEn ? "Panchikarana Simulator" : "पञ्चीकरण सिम्युलेटर", targetId: "ep707-root" },
                  { label: isEn ? "5 Vedanta Schools" : "५ वेदान्त सम्प्रदाय", targetId: "ep707-root" },
                  { label: isEn ? "Maya-Adhyasa & 5 Sheaths" : "माया-अध्यास र पञ्चकोश", targetId: "ep707-maya-kosha-lab" },
                  { label: isEn ? "4 Mahavakyas Compass" : "४ महावाक्य कम्पास", targetId: "ep707-maya-kosha-lab" },
                ],
              },
              {
                unitTitle: isEn ? "Unit 3: Comparative" : "एकाइ ३ : तुलना",
                hours: isEn ? "8 Hours" : "८ घण्टा",
                items: [
                  { label: isEn ? "Mimamsa-Vedanta Compare" : "मीमांसा–वेदान्त तुलना", targetId: "ep707-compare-lab" },
                ],
              },
            ]}
          />
          <div id="ep707-root" className="scroll-mt-32">
            <Ep707SmartArts />
          </div>
          <Ep707ExtendedStudio />
          <div className="space-y-4">
            {getInfographicsByCourse("ep707").map((item) => (
              <UnitInfographicCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      {(tab === "ep708" || tab === "all") && (
        <section id="studio-ep708" className="space-y-5">
          <SyllabusCoverageStrip
            courseId="ep708"
            courseCode="EP 708"
            headline={
              isEn
                ? "Carvaka, Jaina, Bauddha, Shaiva, Shakta & Bon — 4-Unit Interactive Studio"
                : "चार्वाक, जैन, बौद्ध, शैव, शाक्त र बोन — चार एकाइको पूर्ण सचित्र स्टुडियो"
            }
            tone="violet"
            units={[
              {
                unitTitle: isEn ? "Unit 1: Carvaka" : "एकाइ १ : चार्वाक",
                hours: isEn ? "5 Hours" : "५ घण्टा",
                items: [
                  { label: isEn ? "4 Elements, Perception & Ethics" : "चतुर्भूत, प्रत्यक्ष र देहात्म", targetId: "ep708-carvaka-lab" },
                ],
              },
              {
                unitTitle: isEn ? "Unit 2: Jaina" : "एकाइ २ : जैन",
                hours: isEn ? "8 Hours" : "८ घण्टा",
                items: [
                  { label: isEn ? "7-Fold Syadvada" : "सप्तभङ्गी स्याद्वाद", targetId: "ep708-root" },
                  { label: isEn ? "6 Substances (Kala Anastikaya)" : "६ द्रव्य (काल अनस्तिकाय)", targetId: "ep708-jaina-dravyas-lab" },
                  { label: isEn ? "Samvara-Nirjara Karma Valve" : "संवर–निर्जरा मोक्ष भल्भ", targetId: "ep708-jaina-dravyas-lab" },
                ],
              },
              {
                unitTitle: isEn ? "Unit 3: Bauddha" : "एकाइ ३ : बौद्ध",
                hours: isEn ? "25 Hours" : "२५ घण्टा",
                items: [
                  { label: isEn ? "12-Link Pratityasamutpada" : "१२ निदान भवचक्र", targetId: "ep708-root" },
                  { label: isEn ? "4 Schools & 3 Yanas" : "४ शाखा र ३ यान", targetId: "ep708-root" },
                  { label: isEn ? "4 Truths, 5 Skandhas, 10 Avyakrita" : "४ सत्य, ५ स्कन्ध, १० अव्याकृत", targetId: "ep708-buddha-core-lab" },
                ],
              },
              {
                unitTitle: isEn ? "Unit 4: Shaiva-Shakta-Bon" : "एकाइ ४ : शैव–शाक्त–बोन",
                hours: isEn ? "10 Hours" : "१० घण्टा",
                items: [
                  { label: isEn ? "36 Shaiva Tattvas & 3 Malas" : "शैव ३६ तत्त्व र ३ मल", targetId: "ep708-root" },
                  { label: isEn ? "Shakta Kundalini & Bon 9 Yanas" : "शाक्त कुण्डलिनी र बोन ९ यान", targetId: "ep708-shaiva-shakta-bon-lab" },
                ],
              },
            ]}
          />
          <div id="ep708-root" className="scroll-mt-32">
            <Ep708SmartArts />
          </div>
          <Ep708ExtendedStudio />
          <div className="space-y-4">
            {getInfographicsByCourse("ep708").map((item) => (
              <UnitInfographicCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      {(tab === "ep709" || tab === "all") && (
        <section id="studio-ep709" className="space-y-5">
          <SyllabusCoverageStrip
            courseId="ep709"
            courseCode="EP 709"
            headline="Seminar, Academic Writing & Publication — Bilingual EN/ने Interactive Studio"
            tone="sky"
            units={[
              {
                unitTitle: "Unit I: Seminar",
                hours: "12 Bullets",
                items: [
                  { label: "Seminar Planning & Grant", targetId: "ep709-seminar-lab" },
                  { label: "Seminar vs Symp. vs Conf.", targetId: "ep709-root" },
                ],
              },
              {
                unitTitle: "Unit II: Writing",
                hours: "18 Bullets",
                items: [
                  { label: "IMRaD + CARS + CRAAP", targetId: "ep709-root" },
                  { label: "Document Genres & Styles", targetId: "ep709-genres-lab" },
                  { label: "Proofreading Error Lab", targetId: "ep709-diagnostic-lab" },
                ],
              },
              {
                unitTitle: "Unit III: Publication",
                hours: "Metrics & Index",
                items: [
                  { label: "JIF, SJR, AIS, H-Index", targetId: "ep709-root" },
                  { label: "Indexing & Predatory Check", targetId: "ep709-diagnostic-lab" },
                ],
              },
            ]}
          />
          <div id="ep709-root" className="scroll-mt-32">
            <Ep709SmartArts />
          </div>
          <Ep709ExtendedStudio />
          <div className="space-y-4">
            {getInfographicsByCourse("ep709").map((item) => (
              <UnitInfographicCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
