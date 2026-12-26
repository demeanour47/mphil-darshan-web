import type { Metadata } from "next";
import { MyNotesPageClient } from "@/components/MyNotesPageClient";

export const metadata: Metadata = {
  title: "मेरा नोट्स (My Notes) — EP 705–709 | प्रज्ञा-कोश",
  description:
    "Locally saved personal study highlights and notes categorized automatically by subject (EP 705–709) with print & JSON backup.",
};

export default function MyNotesPage() {
  return <MyNotesPageClient />;
}
