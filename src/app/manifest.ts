import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "प्रज्ञा-कोश — M.Phil. Eastern Philosophy (EP 705–709)",
    short_name: "प्रज्ञा-कोश",
    description:
      "Bilingual Nepali & Simple English M.Phil. Eastern Philosophy study app: Syllabus notes, Last-Hour Q&As, Visual Infographics, SmartArts, 123 Shlokas, Cheating Codes, and 2082 Exam Simulator.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#090d16",
    theme_color: "#d97706",
    categories: ["education", "books", "reference"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "EP 705 Sankhya-Yoga",
        short_name: "EP 705",
        url: "/courses/ep705",
      },
      {
        name: "EP 708 Heterodox & Shaiva",
        short_name: "EP 708",
        url: "/courses/ep708",
      },
      {
        name: "Visual Infographics",
        short_name: "Visuals",
        url: "/visuals",
      },
      {
        name: "Cheating Codes",
        short_name: "Cheat Codes",
        url: "/cheating-codes",
      },
    ],
  };
}
