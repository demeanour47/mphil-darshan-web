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

export interface SyllabusSutraBlock {
  verse: string;
  ref?: string;
  meaning?: string;
}

export interface SyllabusCalloutBlock {
  kind: "mnemonic" | "debate" | "concept" | "citation";
  title: string;
  body: string;
}

export interface SyllabusTopicEntry {
  id: string;
  order: number;
  title: string;
  neTitle?: string;
  paragraphs: string[];
  neParagraphs?: string[];
  bullets: string[];
  neBullets?: string[];
  sutras: SyllabusSutraBlock[];
  callouts: SyllabusCalloutBlock[];
  tables: TableData[];
}

export interface SyllabusChapter {
  id: string;
  title: string;
  neTitle?: string;
  topics: SyllabusTopicEntry[];
}

export interface SyllabusUnit {
  id: string;
  unitNumber: number;
  title: string;
  neTitle?: string;
  hoursLabel: string;
  neHoursLabel?: string;
  officialSyllabusBullets: string[];
  neOfficialSyllabusBullets?: string[];
  chapters: SyllabusChapter[];
}

export interface CourseSyllabusData {
  courseId: CourseId;
  sourceSummary: string;
  neSourceSummary?: string;
  units: SyllabusUnit[];
  totalChapters: number;
  totalTopics: number;
  totalTables: number;
}

export interface CheatAcronym {
  code: string;
  title: string;
  expansion: string;
  neTitle?: string;
  neExpansion?: string;
}

export interface CheatNumberRow {
  number: string;
  category: string;
  breakdown: string;
  neCategory?: string;
  neBreakdown?: string;
}

export interface CheatTwinTrap {
  pairTitle: string;
  leftSchool: string;
  rightSchool: string;
  confusionTrap: string;
  memoryRule: string;
  nePairTitle?: string;
  neConfusionTrap?: string;
  neMemoryRule?: string;
}

export interface CheatPowerQuote {
  trigger: string;
  quote: string;
  source: string;
  impactLine: string;
  neTrigger?: string;
  neImpactLine?: string;
}

export interface CheatBlueprintBlock {
  marks: "12 Marks" | "8 Marks (Core)" | "8 Marks (Applied)" | "2 Marks (Short)";
  timeBudget: string;
  steps: string[];
  diagramTip: string;
  neSteps?: string[];
  neDiagramTip?: string;
}

export interface CourseCheatingCode {
  courseId: CourseId;
  headline: string;
  subheadline: string;
  neHeadline?: string;
  neSubheadline?: string;
  examStrategyNote: string;
  neExamStrategyNote?: string;
  acronyms: CheatAcronym[];
  numberMatrix: CheatNumberRow[];
  twinTraps: CheatTwinTrap[];
  powerQuotes: CheatPowerQuote[];
  blueprints: CheatBlueprintBlock[];
  buzzwords: string[];
  neBuzzwords?: string[];
}

export interface GlossaryInfographic {
  etymologyOrFormulaNe: string;
  etymologyOrFormulaEn: string;
  flowStepsNe: string[];
  flowStepsEn: string[];
  contrastNe: string;
  contrastEn: string;
  memoryHookNe: string;
  memoryHookEn: string;
}

export interface GlossaryEntry {
  id: string;
  courseId: CourseId;
  school: string;
  termNe: string;
  termRoman: string;
  termEn: string;
  explanationNe: string;
  explanationEn: string;
  exampleNe: string;
  exampleEn: string;
  infographic: GlossaryInfographic;
}
