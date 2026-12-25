import manifestRaw from "@/data/manifest.json";
import ep705Raw from "@/data/courses/ep705.json";
import ep706Raw from "@/data/courses/ep706.json";
import ep707Raw from "@/data/courses/ep707.json";
import ep708Raw from "@/data/courses/ep708.json";
import ep709Raw from "@/data/courses/ep709.json";
import shlokasRaw from "@/data/shlokas.json";
import type { CourseData, CourseId, DatasetManifest, ShlokaEntry } from "@/types/mphil";

export const MANIFEST = manifestRaw as DatasetManifest;

export const COURSES_MAP: Record<CourseId, CourseData> = {
  ep705: ep705Raw as CourseData,
  ep706: ep706Raw as CourseData,
  ep707: ep707Raw as CourseData,
  ep708: ep708Raw as CourseData,
  ep709: ep709Raw as CourseData,
};

export const ALL_COURSES: CourseData[] = [
  COURSES_MAP.ep705,
  COURSES_MAP.ep706,
  COURSES_MAP.ep707,
  COURSES_MAP.ep708,
  COURSES_MAP.ep709,
];

export const ALL_SHLOKAS: ShlokaEntry[] = shlokasRaw as ShlokaEntry[];

export function getCourseById(id: string): CourseData | undefined {
  if (id in COURSES_MAP) {
    return COURSES_MAP[id as CourseId];
  }
  return undefined;
}

export interface SearchHit {
  id: string;
  kind: "topic" | "shloka";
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
        snippet: [cue, neCue, enExp, bodySample.slice(0, 140)].filter(Boolean).join(" • "),
        href: `/courses/${c.id}#${t.id}`,
        marks: t.marks,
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
      snippet: `${s.verse} • ${s.nepaliMeaning.slice(0, 120)}`,
      href: `/shlokas#${s.id}`,
    });
  }
  return hits;
}
