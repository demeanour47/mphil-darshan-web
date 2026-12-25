export type CourseId = "ep705" | "ep706" | "ep707" | "ep708" | "ep709";

export type TopicKind =
  | "unit"
  | "professor_qa"
  | "comparative"
  | "question_bank_2082";

export interface StudyBox {
  rememberingCues: string;
  thingsToRemember: string;
  backgroundInfo: string;
  englishExplanation?: string;
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface ParagraphBlock {
  text: string;
  boldSegments: string[];
  isShloka?: boolean;
}

export interface TopicItem {
  id: string;
  courseId: CourseId;
  order: number;
  sectionId: string;
  sectionTitle: string;
  kind: TopicKind;
  marks?: 2 | 8 | 12;
  questionRef?: string;
  title: string;
  paragraphs: ParagraphBlock[];
  tables: TableData[];
  studyBox?: StudyBox;
  // Parallel Nepali companion (primarily for EP 709 English/Nepali toggle)
  neTitle?: string;
  neParagraphs?: string[];
  neStudyBox?: StudyBox;
}

export interface CourseSectionMeta {
  id: string;
  title: string;
  kind: TopicKind;
  topicIds: string[];
}

export interface CourseData {
  id: CourseId;
  code: string;
  codeNp: string;
  titleEn: string;
  titleNp: string;
  shortName: string;
  subtitle: string;
  professor: string;
  credits: string;
  hoursBreakdown: string;
  defaultLang: "ne" | "en";
  accentColor: string;
  badgeGradient: string;
  keyHighlights: string[];
  sections: CourseSectionMeta[];
  topics: TopicItem[];
  references: string[];
}

export interface ShlokaEntry {
  id: string;
  courseId: "ep705" | "ep706" | "ep707" | "ep708";
  school: string;
  title: string;
  source: string;
  meter?: string;
  verse: string;
  padachchheda?: string;
  phonetics?: string;
  pronunciationNotes?: string;
  nepaliMeaning: string;
  philosophicalImport?: string;
  englishTranslation: string;
  scholarlyCommentary?: string;
}

export interface ExamPaperItem {
  id: string;
  courseId: CourseId;
  questionNumber: string;
  marks: 2 | 8 | 12;
  isAlternative?: boolean;
  prompt: string;
  linkedTopicId: string;
}

export interface DatasetManifest {
  generatedAt: string;
  totalTopics: number;
  totalShlokas: number;
  total2082Questions: number;
  courses: Record<
    CourseId,
    {
      topicsCount: number;
      shlokasCount: number;
      sectionsCount: number;
      qb2082Count?: number;
      tablesCount?: number;
      boxesCount?: number;
    }
  >;
}
