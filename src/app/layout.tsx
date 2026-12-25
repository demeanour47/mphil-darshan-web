import type { Metadata, Viewport } from "next";
import { Mukta, Noto_Serif_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/AppShell";
import { buildSearchIndex } from "@/lib/data";

const mukta = Mukta({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mukta",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const notoSerifDeva = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
  variable: "--font-noto-serif-deva",
});

export const metadata: Metadata = {
  title: "प्रज्ञा-कोश | M.Phil. Eastern Philosophy (EP 705–709) Visual Revision Portal",
  description:
    "Interactive Last-Hour Visual Revision Guide, clickable SVG SmartArts, bilingual EP 705–709 reader, 123 Sanskrit Shlokas vault, and 2082 Question Bank solutions for RJU M.Phil. Eastern Philosophy Semester II.",
  applicationName: "प्रज्ञा-कोश",
  appleWebApp: {
    capable: true,
    title: "प्रज्ञा-कोश",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/icon-180.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#090d16" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const searchHits = buildSearchIndex();

  return (
    <html
      lang="ne"
      suppressHydrationWarning
      className={`${mukta.variable} ${jakarta.variable} ${notoSerifDeva.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-amber-200 selection:text-slate-900 dark:selection:bg-amber-500/40 dark:selection:text-white">
        <AppShell searchHits={searchHits}>{children}</AppShell>
      </body>
    </html>
  );
}
