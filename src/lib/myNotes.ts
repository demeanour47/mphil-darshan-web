"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { CourseId } from "@/types/mphil";

export type NoteCategory = CourseId | "general";

export type NoteTag = "important" | "exam" | "doubt" | "quote" | "general";

export interface UserNote {
  id: string;
  courseId: NoteCategory;
  text: string;
  comment: string;
  tag: NoteTag;
  sourcePath: string;
  sourceTitle: string;
  createdAtISO: string;
  updatedAtISO: string;
}

export const NOTE_CATEGORIES: Record<
  NoteCategory,
  {
    code: string;
    labelNe: string;
    labelEn: string;
    badge: string;
    accent: string;
    border: string;
    highlightMark: string;
  }
> = {
  ep705: {
    code: "EP 705",
    labelNe: "EP 705 : साङ्ख्य-योग",
    labelEn: "EP 705: Sankhya & Yoga",
    badge: "bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300",
    accent: "from-amber-600 to-orange-600",
    border: "border-amber-200 dark:border-amber-800/70",
    highlightMark:
      "bg-amber-200/90 dark:bg-amber-500/35 text-slate-950 dark:text-amber-50 border-b-2 border-amber-500",
  },
  ep706: {
    code: "EP 706",
    labelNe: "EP 706 : न्याय-वैशेषिक",
    labelEn: "EP 706: Nyaya & Vaisheshika",
    badge: "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-300",
    accent: "from-emerald-600 to-teal-600",
    border: "border-emerald-200 dark:border-emerald-800/70",
    highlightMark:
      "bg-emerald-200/90 dark:bg-emerald-500/35 text-slate-950 dark:text-emerald-50 border-b-2 border-emerald-500",
  },
  ep707: {
    code: "EP 707",
    labelNe: "EP 707 : मीमांसा-वेदान्त",
    labelEn: "EP 707: Mimamsa & Vedanta",
    badge: "bg-rose-100 text-rose-900 dark:bg-rose-500/20 dark:text-rose-300",
    accent: "from-rose-600 to-purple-600",
    border: "border-rose-200 dark:border-rose-800/70",
    highlightMark:
      "bg-rose-200/90 dark:bg-rose-500/35 text-slate-950 dark:text-rose-50 border-b-2 border-rose-500",
  },
  ep708: {
    code: "EP 708",
    labelNe: "EP 708 : चार्वाक-जैन-बौद्ध-शैव-बोन",
    labelEn: "EP 708: Heterodox, Shaiva & Bon",
    badge: "bg-violet-100 text-violet-900 dark:bg-violet-500/20 dark:text-violet-300",
    accent: "from-violet-600 to-indigo-600",
    border: "border-violet-200 dark:border-violet-800/70",
    highlightMark:
      "bg-violet-200/90 dark:bg-violet-500/35 text-slate-950 dark:text-violet-50 border-b-2 border-violet-500",
  },
  ep709: {
    code: "EP 709",
    labelNe: "EP 709 : लेखन र प्रकाशन",
    labelEn: "EP 709: Writing & Publication",
    badge: "bg-sky-100 text-sky-900 dark:bg-sky-500/20 dark:text-sky-300",
    accent: "from-sky-600 to-blue-600",
    border: "border-sky-200 dark:border-sky-800/70",
    highlightMark:
      "bg-sky-200/90 dark:bg-sky-500/35 text-slate-950 dark:text-sky-50 border-b-2 border-sky-500",
  },
  general: {
    code: "General",
    labelNe: "सामान्य / विविध नोट्स",
    labelEn: "General / Cross-Subject",
    badge: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200",
    accent: "from-slate-700 to-indigo-700",
    border: "border-slate-200 dark:border-slate-700",
    highlightMark:
      "bg-indigo-200/90 dark:bg-indigo-500/35 text-slate-950 dark:text-indigo-50 border-b-2 border-indigo-500",
  },
};

export const NOTE_TAGS: Record<
  NoteTag,
  { labelNe: string; labelEn: string; pill: string }
> = {
  important: {
    labelNe: "⭐ महत्त्वपूर्ण",
    labelEn: "⭐ Important",
    pill: "bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300 border-amber-300 dark:border-amber-700",
  },
  exam: {
    labelNe: "🎯 परीक्षा टिप",
    labelEn: "🎯 Exam Tip",
    pill: "bg-rose-100 text-rose-900 dark:bg-rose-500/20 dark:text-rose-300 border-rose-300 dark:border-rose-700",
  },
  quote: {
    labelNe: "📜 सूत्र / उद्धरण",
    labelEn: "📜 Sutra / Quote",
    pill: "bg-indigo-100 text-indigo-900 dark:bg-indigo-500/20 dark:text-indigo-300 border-indigo-300 dark:border-indigo-700",
  },
  doubt: {
    labelNe: "❓ शङ्का / सोध्ने",
    labelEn: "❓ Doubt / Review",
    pill: "bg-sky-100 text-sky-900 dark:bg-sky-500/20 dark:text-sky-300 border-sky-300 dark:border-sky-700",
  },
  general: {
    labelNe: "📝 सामान्य",
    labelEn: "📝 Note",
    pill: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300 dark:border-slate-700",
  },
};

const STORAGE_KEY = "mphil_darshan_my_notes_v1";
const EMPTY_NOTES: UserNote[] = [];

let cachedRaw: string | null | undefined;
let cachedNotes: UserNote[] = EMPTY_NOTES;

function readNotes(): UserNote[] {
  if (typeof window === "undefined") return EMPTY_NOTES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedNotes;
    cachedRaw = raw;
    if (!raw) {
      cachedNotes = EMPTY_NOTES;
      return cachedNotes;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedNotes = EMPTY_NOTES;
      return cachedNotes;
    }
    cachedNotes = parsed as UserNote[];
    return cachedNotes;
  } catch {
    return EMPTY_NOTES;
  }
}

function writeNotes(next: UserNote[]) {
  if (typeof window === "undefined") return;
  const serialized = JSON.stringify(next);
  cachedRaw = serialized;
  cachedNotes = next;
  window.localStorage.setItem(STORAGE_KEY, serialized);
  window.dispatchEvent(new Event("mphil-notes-sync"));
}

function subscribeNotes(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("mphil-notes-sync", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("mphil-notes-sync", cb);
    window.removeEventListener("storage", cb);
  };
}

function getServerNotes(): UserNote[] {
  return EMPTY_NOTES;
}

/**
 * Auto-detects the subject (EP 705-709) and nearest topic heading/anchor
 * from the active URL and DOM ancestor of a highlighted text node.
 */
export function detectSelectionContext(
  pathname: string,
  anchorNode: Node | null
): { courseId: NoteCategory; sourcePath: string; sourceTitle: string } {
  let courseId: NoteCategory = "general";
  let hashId = "";
  let sourceTitle = "";

  // 1. Check URL path first (/courses/ep705 etc.)
  const urlMatch = pathname.match(/\/courses\/(ep70[5-9])/i);
  if (urlMatch) {
    courseId = urlMatch[1].toLowerCase() as CourseId;
  }

  // 2. Walk up DOM from selection to find nearest card/article ID & heading
  let el: HTMLElement | null =
    anchorNode instanceof HTMLElement
      ? anchorNode
      : anchorNode?.parentElement || null;

  let hops = 0;
  while (el && hops < 12) {
    if (!hashId && el.id && /^(ep70[5-9]|cat-ep70[5-9]|studio-ep70[5-9])/.test(el.id)) {
      hashId = el.id;
    }
    if (courseId === "general" && el.id) {
      const idMatch = el.id.match(/(ep70[5-9])/i);
      if (idMatch) {
        courseId = idMatch[1].toLowerCase() as CourseId;
      }
    }
    if (!sourceTitle && (el.tagName === "ARTICLE" || el.tagName === "SECTION" || el.id)) {
      const heading = el.querySelector("h1, h2, h3, h4, h5");
      if (heading?.textContent) {
        sourceTitle = heading.textContent.trim().slice(0, 110);
      }
    }
    el = el.parentElement;
    hops += 1;
  }

  // 3. Also check URL hash (e.g. /cheating-codes#ep707 or /visuals#ep708)
  if (courseId === "general" && typeof window !== "undefined") {
    const hMatch = window.location.hash.match(/(ep70[5-9])/i);
    if (hMatch) {
      courseId = hMatch[1].toLowerCase() as CourseId;
    }
  }

  const sourcePath = hashId ? `${pathname}#${hashId}` : pathname || "/";
  return { courseId, sourcePath, sourceTitle };
}

export function openMyNotesDrawer() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("mphil-open-notes-drawer"));
  }
}

export function useMyNotes() {
  const notes = useSyncExternalStore(subscribeNotes, readNotes, getServerNotes);

  const addNote = useCallback(
    (input: {
      courseId: NoteCategory;
      text: string;
      comment?: string;
      tag?: NoteTag;
      sourcePath?: string;
      sourceTitle?: string;
    }): UserNote => {
      const now = new Date().toISOString();
      const note: UserNote = {
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        courseId: input.courseId,
        text: input.text.trim(),
        comment: (input.comment || "").trim(),
        tag: input.tag || "important",
        sourcePath: input.sourcePath || "/",
        sourceTitle: (input.sourceTitle || "").trim(),
        createdAtISO: now,
        updatedAtISO: now,
      };
      const cur = readNotes();
      writeNotes([note, ...cur]);
      return note;
    },
    []
  );

  const updateNote = useCallback(
    (
      id: string,
      patch: Partial<Pick<UserNote, "text" | "comment" | "courseId" | "tag">>
    ) => {
      const cur = readNotes();
      const next = cur.map((n) =>
        n.id === id
          ? { ...n, ...patch, updatedAtISO: new Date().toISOString() }
          : n
      );
      writeNotes(next);
    },
    []
  );

  const deleteNote = useCallback((id: string) => {
    const cur = readNotes();
    writeNotes(cur.filter((n) => n.id !== id));
  }, []);

  const clearAllNotes = useCallback(() => {
    writeNotes([]);
  }, []);

  const importNotes = useCallback((incoming: UserNote[]): number => {
    const cur = readNotes();
    const existingIds = new Set(cur.map((n) => n.id));
    const validNew = incoming.filter(
      (n) =>
        n &&
        typeof n.id === "string" &&
        typeof n.text === "string" &&
        n.text.trim().length > 0 &&
        !existingIds.has(n.id)
    );
    if (validNew.length > 0) {
      writeNotes([...validNew, ...cur]);
    }
    return validNew.length;
  }, []);

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
    clearAllNotes,
    importNotes,
  };
}
