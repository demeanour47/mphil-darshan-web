import type { Metadata } from "next";
import { ALL_CHEATING_CODES, ALL_COURSES } from "@/lib/data";
import { CheatingCodesHubClient } from "@/components/CheatingCodesHubClient";

export const metadata: Metadata = {
  title: "परीक्षा चिटिङ कोड (Cheating Codes) | EP 705–709 | प्रज्ञा-कोश",
  description:
    "Exam-hall phonetic acronyms, one-number matrices, twin-concept trap breakers, drop-in Sanskrit sutras, and 12/8/2 mark blueprints for EP 705–709.",
};

export default function CheatingCodesPage() {
  const slimCourses = ALL_COURSES.map((c) => ({
    ...c,
    topics: [],
    references: [],
    sections: [],
  }));
  return (
    <CheatingCodesHubClient
      courses={slimCourses}
      cheats={ALL_CHEATING_CODES}
    />
  );
}
