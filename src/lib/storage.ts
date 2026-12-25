"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

export interface StudyProgressState {
  masteredIds: string[];
  bookmarkedIds: string[];
  flashcardStatus: Record<string, "know" | "review">;
}

const PROGRESS_KEY = "mphil_darshan_progress_v1";
const THEME_KEY = "mphil_darshan_theme_v1";

const DEFAULT_PROGRESS: StudyProgressState = {
  masteredIds: [],
  bookmarkedIds: [],
  flashcardStatus: {},
};

let cachedRaw: string | null | undefined;
let cachedState: StudyProgressState = DEFAULT_PROGRESS;

function readProgress(): StudyProgressState {
  if (typeof window === "undefined") return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (raw === cachedRaw) return cachedState;
    cachedRaw = raw;
    if (!raw) {
      cachedState = DEFAULT_PROGRESS;
      return cachedState;
    }
    const parsed = JSON.parse(raw) as Partial<StudyProgressState>;
    cachedState = {
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      flashcardStatus:
        parsed.flashcardStatus && typeof parsed.flashcardStatus === "object"
          ? parsed.flashcardStatus
          : {},
    };
    return cachedState;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function getServerProgress(): StudyProgressState {
  return DEFAULT_PROGRESS;
}

function subscribeProgress(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("mphil-progress-sync", onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener("mphil-progress-sync", onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

const noopSubscribe = () => () => {};

export function useStudyProgress() {
  const progress = useSyncExternalStore(
    subscribeProgress,
    readProgress,
    getServerProgress
  );
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  const persist = useCallback((next: StudyProgressState) => {
    if (typeof window !== "undefined") {
      const serialized = JSON.stringify(next);
      cachedRaw = serialized;
      cachedState = next;
      window.localStorage.setItem(PROGRESS_KEY, serialized);
      window.dispatchEvent(new Event("mphil-progress-sync"));
    }
  }, []);

  const toggleMastered = useCallback(
    (id: string) => {
      const cur = readProgress();
      const exists = cur.masteredIds.includes(id);
      const next: StudyProgressState = {
        ...cur,
        masteredIds: exists
          ? cur.masteredIds.filter((x) => x !== id)
          : [...cur.masteredIds, id],
      };
      persist(next);
    },
    [persist]
  );

  const toggleBookmark = useCallback(
    (id: string) => {
      const cur = readProgress();
      const exists = cur.bookmarkedIds.includes(id);
      const next: StudyProgressState = {
        ...cur,
        bookmarkedIds: exists
          ? cur.bookmarkedIds.filter((x) => x !== id)
          : [...cur.bookmarkedIds, id],
      };
      persist(next);
    },
    [persist]
  );

  const setFlashcardResult = useCallback(
    (id: string, status: "know" | "review") => {
      const cur = readProgress();
      const next: StudyProgressState = {
        ...cur,
        flashcardStatus: {
          ...cur.flashcardStatus,
          [id]: status,
        },
      };
      persist(next);
    },
    [persist]
  );

  const resetAll = useCallback(() => {
    persist(DEFAULT_PROGRESS);
  }, [persist]);

  return {
    progress,
    hydrated,
    toggleMastered,
    toggleBookmark,
    setFlashcardResult,
    resetAll,
  };
}

function getThemeSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  const saved = window.localStorage.getItem(THEME_KEY);
  if (saved === "dark") return true;
  if (saved === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function subscribeTheme(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener("mphil-theme-sync", onStoreChange);
  window.addEventListener("storage", onStoreChange);
  media.addEventListener("change", onStoreChange);
  return () => {
    window.removeEventListener("mphil-theme-sync", onStoreChange);
    window.removeEventListener("storage", onStoreChange);
    media.removeEventListener("change", onStoreChange);
  };
}

export function useThemeMode() {
  const dark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    () => false
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const toggleTheme = useCallback(() => {
    if (typeof window === "undefined") return;
    const next = !getThemeSnapshot();
    window.localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    window.dispatchEvent(new Event("mphil-theme-sync"));
  }, []);

  return { dark, toggleTheme };
}
