import type { Metadata } from "next";
import { ALL_COURSES, ALL_COURSES_EN } from "@/lib/data";
import type { CourseData } from "@/types/mphil";
import { PracticeClient } from "@/components/PracticeClient";

export const metadata: Metadata = {
  title: "फ्ल्याशकार्ड, क्विज र १८०-मिनेट परीक्षा सिम्युलेटर | प्रज्ञा-कोश",
  description:
    "221 spaced-recall study box flashcards, interactive MCQ quiz, RJU 180-minute exam clock, and all 67 solved 2082 Question Bank items.",
};

// Strip bulky full prose paragraphs & tables that PracticeClient never renders (cuts payload ~85%)
function slimForPractice(list: CourseData[]): CourseData[] {
  return list.map((c) => ({
    ...c,
    references: [],
    topics: c.topics.map((t) => ({
      ...t,
      paragraphs: [],
      neParagraphs: undefined,
      tables: [],
    })),
  }));
}

export default function PracticePage() {
  return (
    <PracticeClient
      courses={slimForPractice(ALL_COURSES)}
      coursesEn={slimForPractice(ALL_COURSES_EN)}
    />
  );
}
