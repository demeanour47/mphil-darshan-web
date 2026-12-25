import type { Metadata } from "next";
import { ALL_SHLOKAS } from "@/lib/data";
import { ShlokaVaultClient } from "@/components/ShlokaVaultClient";

export const metadata: Metadata = {
  title: "संस्कृत श्लोक तथा सूत्र भण्डार (१२३) | प्रज्ञा-कोश",
  description:
    "Four-pillar Sanskrit, Pali, and Prakrit verses with Padachchheda, phonetics, Nepali meaning, and English commentary across EP 705, EP 706, EP 707, and EP 708.",
};

export default function ShlokasPage() {
  return <ShlokaVaultClient shlokas={ALL_SHLOKAS} />;
}
