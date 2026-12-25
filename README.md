# M.Phil. Eastern Philosophy — Semester II Interactive Revision Platform

An interactive, mobile-first web application combining comprehensive Rajarshi Janak University (RJU) M.Phil. in Eastern Philosophy (`प्राच्यदर्शन`, Semester II) study notes, Sanskrit primary sutras and karikas, 2082 solved question-bank answers, and visual SmartArt diagrams across courses **EP 705 – EP 709**.

## Courses Covered

| Code | Course Title | Language | Coverage |
|------|--------------|----------|----------|
| **EP 705** (`प्रा. द. ७०५`) | Sankhya & Yoga Philosophy | Simple Scholarly Nepali + English Cues | 55 Topics, 41 Shlokas, 2082 Solved Paper |
| **EP 706** (`प्रा. द. ७०६`) | Nyaya & Vaisheshika Philosophy | Simple Scholarly Nepali + English Cues | 30 Topics, 8 Sutra Clusters, 2082 Solved Paper |
| **EP 707** (`प्रा. द. ७०७`) | Purva Mimamsa & Vedanta | Simple Scholarly Nepali + English Cues | 46 Topics (incl. 13 Solved 2082 QB Answers), 38 Shlokas |
| **EP 708** (`प्रा. द. ७०८`) | Carvaka, Jaina, Bauddha, Shaiva, Shakta & Bon | Simple Scholarly Nepali + English Cues | 46 Topics, 36 Shlokas, 2082 Solved Paper |
| **EP 709** (`प्रा. द. ७०९`) | Seminar, Academic Writing & Publication | **English / Dual Side-by-Side / सरल नेपाली** | 44 Topics, 10 Comparison Tables, 2082 Solved Paper |

## Key Features

- **Visual SmartArt Studio (`/visuals`):** Interactive Sankhya 25-Tattva tree, interactive Vedanta Panchikarana (`1/2 + 4 × 1/8`) simulator, Nyaya 5-member Pararthanumana & 16 Padarthas, Purva Mimamsa Bhatta vs. Prabhakara comparator, 12-Link Pratityasamutpada Nidana wheel, Jaina 7-Petal Syadvada explorer, Bauddha 4-School Quadrant, Kashmir Shaivism 36-Tattva Tower, and bilingual EP 709 IMRaD / CRAAP / Bibliometrics infographics.
- **Course Reader (`/courses/[id]`):** RJU mark-weight filters (`12`, `8`, `2` marks), 2082 Question Bank & Last-Hour Study Box ("Cram Mode") filter, bilingual toggle on EP 709, structured comparison tables, APA 7th references, and persistent browser mastery/bookmark progress (`localStorage`).
- **Sanskrit Shloka Vault (`/shlokas`):** 123 verified primary sutras and karikas formatted with 4 pillars (Devanagari Mula, Padaccheda/Word Meaning, Nepali Essence, and Exam Application).
- **Practice & Exam Prep (`/practice`):** Interactive 221-card flashcards, self-assessment quiz, 180-minute RJU Exam Clock (`1×12 + 4×8 + 1×8 + 4×2 = 60` marks), and quick browser across all 67 solved 2082 questions.
- **Global Search (`⌘K`):** Instant search across all 221 topics and 123 shlokas in Devanagari and English.

## Tech Stack

- **Framework:** Next.js 16.3.6 (App Router, Static Site Generation & Turbopack)
- **UI & Styling:** React 19, Tailwind CSS v4, Lucide Icons, Noto Sans Devanagari & Noto Serif Devanagari (`next/font/google`)
- **Language:** TypeScript

## Local Development

```bash
npm install
npm run dev
```

Verify static checks and production build:

```bash
npm run type-check
npm run lint
npm run build
```
