import type { Metadata } from "next";
import { ALL_GLOSSARY } from "@/lib/data";
import { GlossaryClient } from "@/components/GlossaryClient";

export const metadata: Metadata = {
  title: "पारिभाषिक शब्दकोश (Glossary) — EP 705–709 | प्रज्ञा-कोश",
  description:
    "100 core Eastern Philosophy & Academic Writing terms (Satkaryavada, Vivartavada, Pratyaksha, Anupalabdhi, Syadvada, Pratityasamutpada, Pratyabhijna, Rigpa, IMRAD) with paragraph explanations, examples, and textual infographics.",
};

export default function GlossaryPage() {
  return <GlossaryClient entries={ALL_GLOSSARY} />;
}
