import type { Metadata } from "next";
import { ALL_COURSES, ALL_COURSES_EN } from "@/lib/data";
import { PracticeClient } from "@/components/PracticeClient";

export const metadata: Metadata = {
  title: "फ्ल्याशकार्ड, क्विज र १८०-मिनेट परीक्षा सिम्युलेटर | प्रज्ञा-कोश",
  description:
    "221 spaced-recall study box flashcards, interactive MCQ quiz, RJU 180-minute exam clock, and all 67 solved 2082 Question Bank items.",
};

export default function PracticePage() {
  return <PracticeClient courses={ALL_COURSES} coursesEn={ALL_COURSES_EN} />;
}
