import {
  ALL_COURSES,
  ALL_SHLOKAS,
  getCheatingCodeById,
  SYLLABUS_MAP,
} from "@/lib/data";
import type { CourseId } from "@/types/mphil";

if (typeof window !== "undefined") {
  throw new Error("ragSearch must only execute on the server.");
}

export interface RagSource {
  id: string;
  courseId: CourseId;
  badge: string;
  title: string;
  href: string;
  excerpt: string;
}

const BILINGUAL_ALIASES: Record<string, string[]> = {
  sankhya: ["साङ्ख्य", "प्रकृति", "पुरुष", "सत्कार्यवाद"],
  samkhya: ["साङ्ख्य", "प्रकृति", "पुरुष", "सत्कार्यवाद"],
  prakriti: ["प्रकृति", "त्रिगुण", "सत्त्व"],
  purusha: ["पुरुष", "पुरुषबहुत्व", "कैवल्य"],
  satkaryavada: ["सत्कार्यवाद", "उपादान", "असदकरणात्"],
  triguna: ["त्रिगुण", "सत्त्व", "रज", "तम"],
  kaivalya: ["कैवल्य", "मोक्ष"],
  yoga: ["योग", "चित्तवृत्ति", "अष्टाङ्ग", "समाधि", "क्लेश"],
  ashtanga: ["अष्टाङ्ग", "यम", "नियम", "प्राणायाम"],
  samadhi: ["समाधि", "सम्प्रज्ञात", "असम्प्रज्ञात", "धर्ममेघ"],
  klesha: ["पञ्चक्लेश", "अविद्या", "अस्मिता", "अभिनिवेश"],
  nyaya: ["न्याय", "प्रमाण", "षोडश", "पञ्चावयव", "हेत्वाभास"],
  vaisheshika: ["वैशेषिक", "पदार्थ", "द्रव्य", "गुण", "कर्म", "विशेष", "समवाय", "अभाव"],
  hetvabhasa: ["हेत्वाभास", "सव्यभिचार", "विरुद्ध", "असिद्ध", "बाधित", "सत्प्रतिपक्ष"],
  sadhetu: ["सद्हेतु", "पक्षधर्मत्व", "सपक्षसत्त्व"],
  pilupaka: ["पीलुपाक", "पाकज", "परमाणु"],
  pitharapaka: ["पिठरपाक", "पिण्डपाक", "पाकज"],
  sannikarsha: ["सन्निकर्ष", "संयोग", "समवाय"],
  shabdabodha: ["शाब्दबोध", "आकाङ्क्षा", "योग्यता", "सन्निधि"],
  mimamsa: ["मीमांसा", "जैमिनि", "कुमारिल", "प्रभाकर", "अपूर्व", "धर्म"],
  apurva: ["अपूर्व", "नियोग", "उत्पत्त्यपूर्व"],
  abhihitanvaya: ["अभिहितान्वयवाद", "कुमारिल", "वाक्यार्थ"],
  anvitabhidhana: ["अन्विताभिधानवाद", "प्रभाकर", "वाक्यार्थ"],
  vedanta: ["वेदान्त", "शङ्कर", "रामानुज", "मध्व", "निम्बार्क", "वल्लभ", "ब्रह्म"],
  advaita: ["अद्वैत", "अध्यास", "विवर्तवाद", "माया", "पञ्चीकरण"],
  maya: ["माया", "अविद्या", "आवरण", "विक्षेप", "अध्यास"],
  panchikarana: ["पञ्चीकरण", "महाभूत", "सूक्ष्म"],
  vivartavada: ["विवर्तवाद", "अध्यास", "रज्जु"],
  vishishtadvaita: ["विशिष्टाद्वैत", "रामानुज", "शरीर", "अपृथक्सिद्धि"],
  dvaita: ["द्वैत", "मध्व", "पञ्चभेद"],
  carvaka: ["चार्वाक", "लोकायत", "चतुर्भूत", "देहात्मवाद", "स्वभाववाद"],
  charvaka: ["चार्वाक", "लोकायत", "चतुर्भूत", "देहात्मवाद", "स्वभाववाद"],
  jaina: ["जैन", "स्याद्वाद", "अनेकान्तवाद", "सप्तभङ्गी", "पुद्गल", "संवर", "निर्जरा"],
  jainism: ["जैन", "स्याद्वाद", "अनेकान्तवाद", "सप्तभङ्गी", "मोक्ष"],
  syadvada: ["स्याद्वाद", "सप्तभङ्गी", "अनेकान्तवाद"],
  anekantavada: ["अनेकान्तवाद", "सत्", "उत्पाद"],
  bauddha: ["बौद्ध", "बुद्ध", "प्रतीत्यसमुत्पाद", "निदान", "क्षणिकवाद", "शून्यवाद", "अनात्मवाद"],
  buddhism: ["बौद्ध", "आर्यसत्य", "अष्टाङ्गिक", "माध्यमिक", "योगाचार", "सौत्रान्तिक", "वैभाषिक"],
  pratityasamutpada: ["प्रतीत्यसमुत्पाद", "निदान", "भवचक्र"],
  sautrantika: ["सौत्रान्तिक", "बाह्यानुमेयवाद"],
  vaibhashika: ["वैभाषिक", "बाह्यप्रत्यक्षवाद", "सर्वास्तिवाद"],
  yogacara: ["योगाचार", "विज्ञानवाद", "आलयविज्ञान"],
  madhyamika: ["माध्यमिक", "शून्यवाद", "नागार्जुन", "द्विसत्य", "चतुष्कोटि"],
  sunyata: ["शून्यता", "शून्यवाद", "नागार्जुन"],
  shaiva: ["शैव", "प्रत्यभिज्ञा", "त्रिक", "स्वातन्त्र्यवाद", "आभासवाद", "३६ तत्त्व"],
  shakta: ["शाक्त", "शक्तिपरिणामवाद", "कुण्डलिनी", "षट्चक्र"],
  bon: ["बोन", "जोङ्चेन", "तोन्पा", "इन्द्रेणी", "९ यान"],
  dzogchen: ["जोङ्चेन", "क दग्", "ल्हुन् ग्रुब्", "ऋग्पा"],
  seminar: ["seminar", "brochure", "symposium", "conference", "grant", "गोष्ठी", "ब्रोसर"],
  writing: ["academic", "imrad", "review", "dissertation", "plagiarism", "craap", "proofreading"],
  imrad: ["imrad", "abstract", "discussion", "introduction", "manuscript"],
  craap: ["craap", "internet", "critical"],
  plagiarism: ["plagiarism", "paraphrasing", "साहित्यिक चोरी"],
  metrics: ["impact factor", "jif", "sjr", "h-index", "article influence", "scopus", "doaj", "nepjol"],
  brochure: ["brochure", "सेमिनार ब्रोसर", "प्रश्‍न ३"],
};

function expandQueryTerms(query: string): string[] {
  const base = query
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2);
  const expanded = new Set<string>(base);
  for (const w of base) {
    if (BILINGUAL_ALIASES[w]) {
      for (const alias of BILINGUAL_ALIASES[w]) {
        expanded.add(alias.toLowerCase());
      }
    }
  }
  return Array.from(expanded);
}

interface ScoredCandidate extends RagSource {
  score: number;
  fullText: string;
}

export function retrieveCourseContext(
  query: string,
  courseScope: CourseId | "all" = "all",
  limit = 7
): { contextText: string; sources: RagSource[] } {
  const terms = expandQueryTerms(query);
  const candidates: ScoredCandidate[] = [];

  const targetCourses =
    courseScope === "all"
      ? ALL_COURSES
      : ALL_COURSES.filter((c) => c.id === courseScope);

  for (const course of targetCourses) {
    // 1. Cheating Code sheet for course
    const cheat = getCheatingCodeById(course.id);
    if (cheat) {
      const cheatBody = [
        cheat.examStrategyNote,
        ...cheat.acronyms.map((a) => `${a.code} (${a.title}): ${a.expansion}`),
        ...cheat.twinTraps.map((tr) => `${tr.pairTitle}: ${tr.memoryRule}`),
        ...cheat.powerQuotes.map((pq) => `${pq.trigger} -> ${pq.quote} (${pq.source})`),
      ].join("\n");
      const hay = `${course.code} ${cheat.headline} ${cheatBody}`.toLowerCase();
      let score = courseScope === course.id ? 2 : 0;
      for (const t of terms) {
        if (hay.includes(t)) score += t.length > 4 ? 3 : 2;
      }
      if (query.toLowerCase().includes("cheat") || query.includes("सूत्र") || query.includes("ट्रिक") || query.includes("अङ्क")) {
        score += 5;
      }
      if (score > 1) {
        candidates.push({
          id: `cheat-${course.id}`,
          courseId: course.id,
          badge: `${course.code} Cheating Code`,
          title: cheat.headline,
          href: `/cheating-codes#${course.id}`,
          excerpt: cheat.acronyms.slice(0, 2).map((a) => `${a.code}: ${a.title}`).join(" | "),
          score,
          fullText: cheatBody.slice(0, 1400),
        });
      }
    }

    // 2. Last-Hour Q&A + StudyBoxes + 2082 Question Bank
    for (const topic of course.topics) {
      const box = topic.studyBox
        ? `StudyBox: ${topic.studyBox.rememberingCues} ${topic.studyBox.thingsToRemember} ${topic.studyBox.englishExplanation || ""}`
        : "";
      const body = topic.paragraphs.slice(0, 3).map((p) => p.text).join(" ");
      const neBody = (topic.neParagraphs || []).slice(0, 2).join(" ");
      const hay = `${topic.title} ${topic.neTitle || ""} ${box} ${body} ${neBody}`.toLowerCase();

      let score = 0;
      for (const t of terms) {
        if (topic.title.toLowerCase().includes(t) || (topic.neTitle || "").toLowerCase().includes(t)) {
          score += 6;
        } else if (hay.includes(t)) {
          score += 2;
        }
      }
      if (topic.kind === "question_bank_2082" && (query.includes("2082") || query.includes("२०८२") || query.includes("mark") || query.includes("अङ्क"))) {
        score += 4;
      }
      if (score > 0) {
        candidates.push({
          id: topic.id,
          courseId: course.id,
          badge:
            topic.kind === "question_bank_2082"
              ? `${course.code} • २०८२ (${topic.marks || 8} अङ्क)`
              : `${course.code} • अन्तिम घण्टा`,
          title: topic.title,
          href: `/courses/${course.id}#${topic.id}`,
          excerpt: (topic.studyBox?.rememberingCues || body).slice(0, 180),
          score,
          fullText: `[${topic.title}${topic.marks ? ` (${topic.marks} Marks)` : ""}]\n${box}\n${body.slice(0, 950)}`,
        });
      }
    }

    // 3. Official Syllabus Main Reading Topics
    const syl = SYLLABUS_MAP[course.id];
    if (syl) {
      for (const unit of syl.units) {
        for (const chap of unit.chapters) {
          for (const st of chap.topics) {
            const sutraTxt = st.sutras.map((s) => `${s.verse} (${s.meaning || ""})`).join(" ");
            const body = st.paragraphs.slice(0, 3).join(" ");
            const hay = `${unit.title} ${chap.title} ${st.title} ${st.neTitle || ""} ${sutraTxt} ${body}`.toLowerCase();
            let score = 0;
            for (const t of terms) {
              if (st.title.toLowerCase().includes(t) || chap.title.toLowerCase().includes(t)) {
                score += 5;
              } else if (hay.includes(t)) {
                score += 2;
              }
            }
            if (score > 0) {
              candidates.push({
                id: st.id,
                courseId: course.id,
                badge: `${course.code} • पाठ्यक्रम मुख्य`,
                title: `${chap.title} → ${st.title}`,
                href: `/courses/${course.id}#${st.id}`,
                excerpt: (sutraTxt || body).slice(0, 180),
                score,
                fullText: `[${course.code} Syllabus: ${chap.title} - ${st.title}]\n${sutraTxt ? `Sutras: ${sutraTxt}\n` : ""}${body.slice(0, 950)}`,
              });
            }
          }
        }
      }
    }
  }

  // 4. Verified Sanskrit Shlokas Vault
  for (const s of ALL_SHLOKAS) {
    if (courseScope !== "all" && s.courseId !== courseScope) continue;
    const hay = `${s.school} ${s.title} ${s.verse} ${s.nepaliMeaning} ${s.englishTranslation}`.toLowerCase();
    let score = 0;
    for (const t of terms) {
      if (s.title.toLowerCase().includes(t) || s.school.toLowerCase().includes(t)) score += 5;
      else if (hay.includes(t)) score += 2;
    }
    if (query.includes("श्लोक") || query.includes("सूत्र") || query.toLowerCase().includes("shloka") || query.toLowerCase().includes("verse")) {
      score += 2;
    }
    if (score > 0) {
      candidates.push({
        id: s.id,
        courseId: s.courseId,
        badge: `${s.courseId.toUpperCase().replace("EP", "EP ")} • श्लोक`,
        title: `${s.title} (${s.source})`,
        href: `/shlokas#${s.id}`,
        excerpt: `${s.verse} — ${s.nepaliMeaning.slice(0, 130)}`,
        score,
        fullText: `[Primary Shloka: ${s.title} | ${s.source}]\nVerse: ${s.verse}\nMeaning: ${s.nepaliMeaning}\nEnglish: ${s.englishTranslation}`,
      });
    }
  }

  candidates.sort((a, b) => b.score - a.score);

  // Deduplicate similar IDs and cap context length to keep free-tier token budget crisp
  const picked: ScoredCandidate[] = [];
  const seen = new Set<string>();
  let totalChars = 0;
  for (const c of candidates) {
    if (seen.has(c.id)) continue;
    if (picked.length >= limit) break;
    if (totalChars + c.fullText.length > 8500 && picked.length >= 2) break;
    seen.add(c.id);
    picked.push(c);
    totalChars += c.fullText.length;
  }

  const contextText = picked.map((p, idx) => `--- SOURCE ${idx + 1} (${p.badge}) ---\n${p.fullText}`).join("\n\n");
  const sources: RagSource[] = picked.map(({ id, courseId, badge, title, href, excerpt }) => ({
    id,
    courseId,
    badge,
    title,
    href,
    excerpt,
  }));

  return { contextText, sources };
}
