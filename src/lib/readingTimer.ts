"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import type { CourseId } from "@/types/mphil";

export type TrackedBucket = CourseId | "general";

export interface ReadingLap {
  lapNumber: number;
  completedAtISO: string;
  courseId: TrackedBucket;
  durationSeconds: number;
}

export interface ReadingTimerState {
  totalSeconds: number;
  todayDate: string;
  todaySeconds: number;
  lapSeconds: number; // 0..3599 inside the current 1-hour glass
  laps: ReadingLap[];
  perCourseSeconds: Record<TrackedBucket, number>;
  manualPaused: boolean;
  autoPausedReason: null | "hidden" | "idle";
  isFlipping: boolean;
}

export const HOUR_SECONDS = 3600;
const IDLE_TIMEOUT_MS = 5 * 60 * 1000; // 5 minutes
const STORAGE_KEY = "mphil_darshan_reading_timer_v1";

function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

function emptyBuckets(): Record<TrackedBucket, number> {
  return {
    ep705: 0,
    ep706: 0,
    ep707: 0,
    ep708: 0,
    ep709: 0,
    general: 0,
  };
}

const DEFAULT_STATE: ReadingTimerState = {
  totalSeconds: 0,
  todayDate: "",
  todaySeconds: 0,
  lapSeconds: 0,
  laps: [],
  perCourseSeconds: emptyBuckets(),
  manualPaused: false,
  autoPausedReason: null,
  isFlipping: false,
};

let memoryState: ReadingTimerState = DEFAULT_STATE;
let hydratedFromStorage = false;
const listeners = new Set<() => void>();

function notify() {
  for (const l of listeners) l();
}

function loadFromStorage(): ReadingTimerState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  if (hydratedFromStorage) return memoryState;
  hydratedFromStorage = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const today = getTodayKey();
    if (!raw) {
      memoryState = { ...DEFAULT_STATE, todayDate: today, perCourseSeconds: emptyBuckets() };
      return memoryState;
    }
    const parsed = JSON.parse(raw) as Partial<ReadingTimerState>;
    const sameDay = parsed.todayDate === today;
    memoryState = {
      totalSeconds: Number(parsed.totalSeconds) || 0,
      todayDate: today,
      todaySeconds: sameDay ? Number(parsed.todaySeconds) || 0 : 0,
      lapSeconds: Math.max(0, Math.min(HOUR_SECONDS - 1, Number(parsed.lapSeconds) || 0)),
      laps: Array.isArray(parsed.laps) ? parsed.laps : [],
      perCourseSeconds: {
        ...emptyBuckets(),
        ...(parsed.perCourseSeconds || {}),
      },
      manualPaused: Boolean(parsed.manualPaused),
      autoPausedReason: null,
      isFlipping: false,
    };
    return memoryState;
  } catch {
    memoryState = { ...DEFAULT_STATE, todayDate: getTodayKey(), perCourseSeconds: emptyBuckets() };
    return memoryState;
  }
}

function persistState(next: ReadingTimerState) {
  memoryState = next;
  if (typeof window !== "undefined") {
    try {
      const toSave = {
        totalSeconds: next.totalSeconds,
        todayDate: next.todayDate || getTodayKey(),
        todaySeconds: next.todaySeconds,
        lapSeconds: next.lapSeconds,
        laps: next.laps.slice(-100),
        perCourseSeconds: next.perCourseSeconds,
        manualPaused: next.manualPaused,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // Ignore storage quota errors
    }
  }
  notify();
}

function playGentleFlipChime() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(528, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(792, ctx.currentTime + 0.35);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.9);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.92);
  } catch {
    // Audio blocked by browser autoplay policy — ignore gracefully
  }
}

export function inferBucketFromPath(pathname: string | null): TrackedBucket {
  if (!pathname) return "general";
  const m = pathname.match(/\/courses\/(ep70[5-9])/);
  if (m) return m[1] as CourseId;
  return "general";
}

function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function getSnapshot(): ReadingTimerState {
  return loadFromStorage();
}

function getServerSnapshot(): ReadingTimerState {
  return DEFAULT_STATE;
}

export function formatHMS(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function formatMS(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function useReadingTimer() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleManualPause = useCallback(() => {
    const cur = loadFromStorage();
    persistState({
      ...cur,
      manualPaused: !cur.manualPaused,
      autoPausedReason: null,
    });
  }, []);

  const resetReadingStats = useCallback(() => {
    persistState({
      ...DEFAULT_STATE,
      todayDate: getTodayKey(),
      perCourseSeconds: emptyBuckets(),
    });
  }, []);

  const triggerManualLap = useCallback((courseId: TrackedBucket) => {
    const cur = loadFromStorage();
    if (cur.lapSeconds < 10) return;
    const newLap: ReadingLap = {
      lapNumber: cur.laps.length + 1,
      completedAtISO: new Date().toISOString(),
      courseId,
      durationSeconds: cur.lapSeconds,
    };
    playGentleFlipChime();
    persistState({
      ...cur,
      lapSeconds: 0,
      laps: [...cur.laps, newLap],
      isFlipping: true,
    });
    window.setTimeout(() => {
      const latest = loadFromStorage();
      if (latest.isFlipping) {
        memoryState = { ...latest, isFlipping: false };
        notify();
      }
    }, 1150);
  }, []);

  const isRunning = !state.manualPaused && state.autoPausedReason === null;

  return {
    state,
    isRunning,
    toggleManualPause,
    resetReadingStats,
    triggerManualLap,
  };
}

/**
 * Mount ONCE inside AppShell so exactly one background interval tracks reading time
 * across the whole app, auto-pausing on tab hide or 5-min idle and flipping every 60 min.
 */
export function useReadingTimerRunner() {
  const pathname = usePathname();

  useEffect(() => {
    loadFromStorage();
    let lastActivityAt = Date.now();
    let activeBucket: TrackedBucket = inferBucketFromPath(pathname);

    const markActivity = () => {
      lastActivityAt = Date.now();
      const cur = loadFromStorage();
      if (cur.autoPausedReason === "idle") {
        memoryState = { ...cur, autoPausedReason: null };
        notify();
      }
    };

    const onVisibility = () => {
      const cur = loadFromStorage();
      if (document.visibilityState !== "visible") {
        memoryState = { ...cur, autoPausedReason: "hidden" };
        notify();
      } else {
        lastActivityAt = Date.now();
        if (cur.autoPausedReason === "hidden") {
          memoryState = { ...cur, autoPausedReason: null };
          notify();
        }
      }
    };

    const activityEvents = ["pointerdown", "keydown", "scroll", "touchstart", "mousemove"];
    for (const ev of activityEvents) {
      window.addEventListener(ev, markActivity, { passive: true });
    }
    document.addEventListener("visibilitychange", onVisibility);

    const intervalId = window.setInterval(() => {
      activeBucket = inferBucketFromPath(window.location.pathname);
      const cur = loadFromStorage();
      if (cur.manualPaused) return;

      if (document.visibilityState !== "visible") {
        if (cur.autoPausedReason !== "hidden") {
          memoryState = { ...cur, autoPausedReason: "hidden" };
          notify();
        }
        return;
      }

      if (Date.now() - lastActivityAt > IDLE_TIMEOUT_MS) {
        if (cur.autoPausedReason !== "idle") {
          memoryState = { ...cur, autoPausedReason: "idle" };
          notify();
        }
        return;
      }

      const today = getTodayKey();
      const sameDay = cur.todayDate === today;
      const nextLapSec = cur.lapSeconds + 1;
      const nextPerCourse = {
        ...cur.perCourseSeconds,
        [activeBucket]: (cur.perCourseSeconds[activeBucket] || 0) + 1,
      };

      if (nextLapSec >= HOUR_SECONDS) {
        // Complete a 1-hour lap and flip the water hourglass!
        const completedLap: ReadingLap = {
          lapNumber: cur.laps.length + 1,
          completedAtISO: new Date().toISOString(),
          courseId: activeBucket,
          durationSeconds: HOUR_SECONDS,
        };
        playGentleFlipChime();
        persistState({
          ...cur,
          totalSeconds: cur.totalSeconds + 1,
          todayDate: today,
          todaySeconds: (sameDay ? cur.todaySeconds : 0) + 1,
          lapSeconds: 0,
          laps: [...cur.laps, completedLap],
          perCourseSeconds: nextPerCourse,
          autoPausedReason: null,
          isFlipping: true,
        });
        window.setTimeout(() => {
          const latest = loadFromStorage();
          if (latest.isFlipping) {
            memoryState = { ...latest, isFlipping: false };
            notify();
          }
        }, 1200);
      } else {
        persistState({
          ...cur,
          totalSeconds: cur.totalSeconds + 1,
          todayDate: today,
          todaySeconds: (sameDay ? cur.todaySeconds : 0) + 1,
          lapSeconds: nextLapSec,
          perCourseSeconds: nextPerCourse,
          autoPausedReason: null,
        });
      }
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
      for (const ev of activityEvents) {
        window.removeEventListener(ev, markActivity);
      }
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [pathname]);
}
