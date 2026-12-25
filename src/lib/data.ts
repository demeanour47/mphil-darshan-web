import manifestRaw from "@/data/manifest.json";
import ep705Raw from "@/data/courses/ep705.json";
import ep706Raw from "@/data/courses/ep706.json";
import ep707Raw from "@/data/courses/ep707.json";
import ep708Raw from "@/data/courses/ep708.json";
import ep709Raw from "@/data/courses/ep709.json";
import ep705SyllabusRaw from "@/data/syllabus/ep705.json";
import ep706SyllabusRaw from "@/data/syllabus/ep706.json";
import ep707SyllabusRaw from "@/data/syllabus/ep707.json";
import ep708SyllabusRaw from "@/data/syllabus/ep708.json";
import ep709SyllabusRaw from "@/data/syllabus/ep709.json";
import shlokasRaw from "@/data/shlokas.json";
import { CHEATING_CODES } from "@/data/cheating_codes";
import type {
  CourseCheatingCode,
  CourseData,
  CourseId,
  CourseSyllabusData,
  DatasetManifest,
  ShlokaEntry,
} from "@/types/mphil";

export const MANIFEST = manifestRaw as DatasetManifest;

export const COURSES_MAP: Record<CourseId, CourseData> = {
  ep705: ep705Raw as CourseData,
  ep706: ep706Raw as CourseData,
  ep707: ep707Raw as CourseData,
  ep708: ep708Raw as CourseData,
  ep709: ep709Raw as CourseData,
};

export const SYLLABUS_MAP: Record<CourseId, CourseSyllabusData> = {
  ep705: ep705SyllabusRaw as CourseSyllabusData,
  ep706: ep706SyllabusRaw as CourseSyllabusData,
  ep707: ep707SyllabusRaw as CourseSyllabusData,
  ep708: ep708SyllabusRaw as CourseSyllabusData,
  ep709: ep709SyllabusRaw as CourseSyllabusData,
};

export const ALL_COURSES: CourseData[] = [
  COURSES_MAP.ep705,
  COURSES_MAP.ep706,
  COURSES_MAP.ep707,
  COURSES_MAP.ep708,
  COURSES_MAP.ep709,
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

export function getSyllabusByCourseId(id: string): CourseSyllabusData | undefined {
  if (id in SYLLABUS_MAP) {
    return SYLLABUS_MAP[id as CourseId];
  }
  return undefined;
}

export function getCheatingCodeById(id: string): CourseCheatingCode | undefined {
  if (id in CHEATING_CODES) {
    return CHEATING_CODES[id as CourseId];
  }
  return undefined;
}

export interface SearchHit {
  id: string;
  kind: "topic" | "shloka" | "syllabus" | "cheat";
  courseId: CourseId;
  courseCode: string;
  title: string;
  neTitle?: string;
  snippet: string;
  href: string;
  marks?: number;
}

export function buildSearchIndex(): SearchHit[] {
  const hits: SearchHit[] = [];
  for (const c of ALL_COURSES) {
    for (const t of c.topics) {
      const cue = t.studyBox?.rememberingCues || "";
      const neCue = t.neStudyBox?.rememberingCues || "";
      const enExp = t.studyBox?.englishExplanation || "";
      const bodySample = t.paragraphs[0]?.text || "";
      hits.push({
        id: t.id,
        kind: "topic",
        courseId: c.id,
        courseCode: c.code,
        title: t.title,
        neTitle: t.neTitle,
        snippet: [cue, neCue, enExp, bodySample.slice(0, 110)].filter(Boolean).join(" • ").slice(0, 200),
        href: `/courses/${c.id}#${t.id}`,
        marks: t.marks,
      });
    }
    const syl = SYLLABUS_MAP[c.id];
    if (syl) {
      for (const u of syl.units) {
        for (const ch of u.chapters) {
          for (const st of ch.topics) {
            const para = st.paragraphs[0] || st.bullets[0] || u.title;
            hits.push({
              id: st.id,
              kind: "syllabus",
              courseId: c.id,
              courseCode: `${c.code} पाठ्यक्रम`,
              title: st.title,
              neTitle: st.neTitle,
              snippet: `${ch.title} • ${para.slice(0, 110)}`,
              href: `/courses/${c.id}#${st.id}`,
            });
          }
        }
      }
    }
    const cheat = CHEATING_CODES[c.id];
    if (cheat) {
      hits.push({
        id: `cheat-${c.id}`,
        kind: "cheat",
        courseId: c.id,
        courseCode: `${c.code} Cheat Code`,
        title: cheat.headline,
        neTitle: cheat.neHeadline,
        snippet: cheat.acronyms.map((a) => a.code).join(" • "),
        href: `/cheating-codes#${c.id}`,
      });
    }
  }
  for (const s of ALL_SHLOKAS) {
    hits.push({
      id: s.id,
      kind: "shloka",
      courseId: s.courseId,
      courseCode: s.courseId.toUpperCase().replace("EP", "EP "),
      title: `${s.title} (${s.school})`,
      snippet: `${s.verse} • ${s.nepaliMeaning.slice(0, 110)}`,
      href: `/shlokas#${s.id}`,
    });
  }
  return hits;
}
