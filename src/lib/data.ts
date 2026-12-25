import manifestRaw from "@/data/manifest.json";
import ep705Raw from "@/data/courses/ep705.json";
import ep706Raw from "@/data/courses/ep706.json";
import ep707Raw from "@/data/courses/ep707.json";
import ep708Raw from "@/data/courses/ep708.json";
import ep709Raw from "@/data/courses/ep709.json";
import ep705EnRaw from "@/data/en/courses/ep705.json";
import ep706EnRaw from "@/data/en/courses/ep706.json";
import ep707EnRaw from "@/data/en/courses/ep707.json";
import ep708EnRaw from "@/data/en/courses/ep708.json";
import ep705SyllabusRaw from "@/data/syllabus/ep705.json";
import ep706SyllabusRaw from "@/data/syllabus/ep706.json";
import ep707SyllabusRaw from "@/data/syllabus/ep707.json";
import ep708SyllabusRaw from "@/data/syllabus/ep708.json";
import ep709SyllabusRaw from "@/data/syllabus/ep709.json";
import ep705SyllabusEnRaw from "@/data/en/syllabus/ep705.json";
import ep706SyllabusEnRaw from "@/data/en/syllabus/ep706.json";
import ep707SyllabusEnRaw from "@/data/en/syllabus/ep707.json";
import ep708SyllabusEnRaw from "@/data/en/syllabus/ep708.json";
import shlokasRaw from "@/data/shlokas.json";
import shlokasMetaEnRaw from "@/data/en/shlokas_meta.json";
import ep705GlossaryRaw from "@/data/glossary/ep705.json";
import ep706GlossaryRaw from "@/data/glossary/ep706.json";
import ep707GlossaryRaw from "@/data/glossary/ep707.json";
import ep708GlossaryRaw from "@/data/glossary/ep708.json";
import ep709GlossaryRaw from "@/data/glossary/ep709.json";
import { CHEATING_CODES } from "@/data/cheating_codes";
import { CHEATING_CODES_EN } from "@/data/en/cheating_codes_en";
import type {
  CourseCheatingCode,
  CourseData,
  CourseId,
  CourseSyllabusData,
  DatasetManifest,
  GlossaryEntry,
  ShlokaEntry,
} from "@/types/mphil";

interface ShlokaMetaEn {
  school?: string;
  title?: string;
}

const SHLOKAS_META_EN = shlokasMetaEnRaw as Record<string, ShlokaMetaEn>;

export const MANIFEST = manifestRaw as DatasetManifest;

export const COURSES_MAP: Record<CourseId, CourseData> = {
  ep705: ep705Raw as CourseData,
  ep706: ep706Raw as CourseData,
  ep707: ep707Raw as CourseData,
  ep708: ep708Raw as CourseData,
  ep709: ep709Raw as CourseData,
};

export const COURSES_MAP_EN: Record<CourseId, CourseData> = {
  ep705: ep705EnRaw as CourseData,
  ep706: ep706EnRaw as CourseData,
  ep707: ep707EnRaw as CourseData,
  ep708: ep708EnRaw as CourseData,
  ep709: ep709Raw as CourseData,
};

export const SYLLABUS_MAP: Record<CourseId, CourseSyllabusData> = {
  ep705: ep705SyllabusRaw as CourseSyllabusData,
  ep706: ep706SyllabusRaw as CourseSyllabusData,
  ep707: ep707SyllabusRaw as CourseSyllabusData,
  ep708: ep708SyllabusRaw as CourseSyllabusData,
  ep709: ep709SyllabusRaw as CourseSyllabusData,
};

export const SYLLABUS_MAP_EN: Record<CourseId, CourseSyllabusData> = {
  ep705: ep705SyllabusEnRaw as CourseSyllabusData,
  ep706: ep706SyllabusEnRaw as CourseSyllabusData,
  ep707: ep707SyllabusEnRaw as CourseSyllabusData,
  ep708: ep708SyllabusEnRaw as CourseSyllabusData,
  ep709: ep709SyllabusRaw as CourseSyllabusData,
};

export const ALL_COURSES: CourseData[] = [
  COURSES_MAP.ep705,
  COURSES_MAP.ep706,
  COURSES_MAP.ep707,
  COURSES_MAP.ep708,
  COURSES_MAP.ep709,
];

export interface CourseSummary {
  id: CourseId;
  code: string;
  codeNp: string;
  titleEn: string;
  titleNp: string;
  subtitle: string;
  badgeGradient: string;
  keyHighlights: string[];
  topicIds: string[];
}

export const ALL_COURSE_SUMMARIES: CourseSummary[] = ALL_COURSES.map((c) => ({
  id: c.id,
  code: c.code,
  codeNp: c.codeNp,
  titleEn: c.titleEn,
  titleNp: c.titleNp,
  subtitle: c.subtitle,
  badgeGradient: c.badgeGradient,
  keyHighlights: c.keyHighlights,
  topicIds: c.topics.map((t) => t.id),
}));

export const ALL_COURSES_EN: CourseData[] = [
  COURSES_MAP_EN.ep705,
  COURSES_MAP_EN.ep706,
  COURSES_MAP_EN.ep707,
  COURSES_MAP_EN.ep708,
  COURSES_MAP_EN.ep709,
];

export const ALL_CHEATING_CODES: CourseCheatingCode[] = [
  CHEATING_CODES.ep705,
  CHEATING_CODES.ep706,
  CHEATING_CODES.ep707,
  CHEATING_CODES.ep708,
  CHEATING_CODES.ep709,
];

export const ALL_SHLOKAS: ShlokaEntry[] = shlokasRaw as ShlokaEntry[];

export function getCourseById(id: string): CourseData | undefined {
  if (id in COURSES_MAP) {
    return COURSES_MAP[id as CourseId];
  }
  return undefined;
}

export function getCourseEnById(id: string): CourseData | undefined {
  if (id in COURSES_MAP_EN) {
    return COURSES_MAP_EN[id as CourseId];
  }
  return undefined;
}

export function getSyllabusByCourseId(id: string): CourseSyllabusData | undefined {
  if (id in SYLLABUS_MAP) {
    return SYLLABUS_MAP[id as CourseId];
  }
  return undefined;
}

export function getSyllabusEnByCourseId(id: string): CourseSyllabusData | undefined {
  if (id in SYLLABUS_MAP_EN) {
    return SYLLABUS_MAP_EN[id as CourseId];
  }
  return undefined;
}

export function getCheatingCodeById(id: string): CourseCheatingCode | undefined {
  if (id in CHEATING_CODES) {
    return CHEATING_CODES[id as CourseId];
  }
  return undefined;
}

export function getCheatingCodeEnById(id: string): CourseCheatingCode | undefined {
  if (id in CHEATING_CODES_EN) {
    return CHEATING_CODES_EN[id as CourseId];
  }
  return undefined;
}

export const ALL_GLOSSARY: GlossaryEntry[] = [
  ...(ep705GlossaryRaw as GlossaryEntry[]),
  ...(ep706GlossaryRaw as GlossaryEntry[]),
  ...(ep707GlossaryRaw as GlossaryEntry[]),
  ...(ep708GlossaryRaw as GlossaryEntry[]),
  ...(ep709GlossaryRaw as GlossaryEntry[]),
];

export interface SearchHit {
  id: string;
  kind: "topic" | "shloka" | "syllabus" | "cheat" | "glossary";
  courseId: CourseId;
  courseCode: string;
  title: string;
  neTitle?: string;
  enTitle?: string;
  snippet: string;
  enSnippet?: string;
  href: string;
  marks?: number;
}

export function buildSearchIndex(): SearchHit[] {
  const hits: SearchHit[] = [];
  for (const c of ALL_COURSES) {
    const cEn = COURSES_MAP_EN[c.id];
    const enTopicMap = new Map(cEn.topics.map((t) => [t.id, t]));
    for (const t of c.topics) {
      const tEn = enTopicMap.get(t.id);
      const cue = t.studyBox?.rememberingCues || "";
      const neCue = t.neStudyBox?.rememberingCues || "";
      const enExp = t.studyBox?.englishExplanation || "";
      const bodySample = t.paragraphs[0]?.text || "";
      const enCue = tEn?.studyBox?.rememberingCues || "";
      const enBody = tEn?.paragraphs[0]?.text || "";
      hits.push({
        id: t.id,
        kind: "topic",
        courseId: c.id,
        courseCode: c.code,
        title: t.title,
        neTitle: t.neTitle,
        enTitle: c.id === "ep709" ? t.title : tEn?.title,
        snippet: [cue, neCue, enExp, bodySample.slice(0, 110)].filter(Boolean).join(" • ").slice(0, 200),
        enSnippet:
          c.id === "ep709"
            ? [cue, bodySample.slice(0, 120)].filter(Boolean).join(" • ").slice(0, 200)
            : [enCue, enBody.slice(0, 120)].filter(Boolean).join(" • ").slice(0, 200),
        href: `/courses/${c.id}#${t.id}`,
        marks: t.marks,
      });
    }
    const syl = SYLLABUS_MAP[c.id];
    const sylEn = SYLLABUS_MAP_EN[c.id];
    const enSylTopicMap = new Map<string, { title: string; chapterTitle: string; sample: string }>();
    if (sylEn) {
      for (const u of sylEn.units) {
        for (const ch of u.chapters) {
          for (const st of ch.topics) {
            enSylTopicMap.set(st.id, {
              title: st.title,
              chapterTitle: ch.title,
              sample: st.paragraphs[0] || st.bullets[0] || u.title,
            });
          }
        }
      }
    }
    if (syl) {
      for (const u of syl.units) {
        for (const ch of u.chapters) {
          for (const st of ch.topics) {
            const para = st.paragraphs[0] || st.bullets[0] || u.title;
            const stEn = enSylTopicMap.get(st.id);
            hits.push({
              id: st.id,
              kind: "syllabus",
              courseId: c.id,
              courseCode: `${c.code} Syllabus`,
              title: st.title,
              neTitle: st.neTitle,
              enTitle: c.id === "ep709" ? st.title : stEn?.title,
              snippet: `${ch.title} • ${para.slice(0, 110)}`,
              enSnippet: stEn
                ? `${stEn.chapterTitle} • ${stEn.sample.slice(0, 110)}`
                : undefined,
              href: `/courses/${c.id}#${st.id}`,
            });
          }
        }
      }
    }
    const cheat = CHEATING_CODES[c.id];
    const cheatEn = CHEATING_CODES_EN[c.id];
    if (cheat) {
      hits.push({
        id: `cheat-${c.id}`,
        kind: "cheat",
        courseId: c.id,
        courseCode: `${c.code} Cheat Code`,
        title: cheat.headline,
        neTitle: cheat.neHeadline,
        enTitle: cheatEn?.headline,
        snippet: cheat.acronyms.map((a) => a.code).join(" • "),
        enSnippet: cheatEn?.acronyms.map((a) => a.code).join(" • "),
        href: `/cheating-codes#${c.id}`,
      });
    }
  }
  for (const s of ALL_SHLOKAS) {
    const metaEn = SHLOKAS_META_EN[s.id];
    hits.push({
      id: s.id,
      kind: "shloka",
      courseId: s.courseId,
      courseCode: s.courseId.toUpperCase().replace("EP", "EP "),
      title: `${s.title} (${s.school})`,
      enTitle: metaEn?.title ? `${metaEn.title} (${metaEn.school || s.school})` : undefined,
      snippet: `${s.verse} • ${s.nepaliMeaning.slice(0, 110)}`,
      enSnippet: `${s.verse} • ${s.englishTranslation.slice(0, 110)}`,
      href: `/shlokas#${s.id}`,
    });
  }
  for (const g of ALL_GLOSSARY) {
    hits.push({
      id: g.id,
      kind: "glossary",
      courseId: g.courseId,
      courseCode: `${g.courseId.toUpperCase().replace("EP", "EP ")} • ${g.school}`,
      title: `${g.termNe} (${g.termRoman})`,
      enTitle: `${g.termRoman} — ${g.termEn} (${g.termNe})`,
      snippet: `${g.infographic.memoryHookNe} • ${g.explanationNe.slice(0, 110)}`,
      enSnippet: `${g.infographic.memoryHookEn} • ${g.explanationEn.slice(0, 110)}`,
      href: `/glossary#${g.id}`,
    });
  }
  return hits;
}
