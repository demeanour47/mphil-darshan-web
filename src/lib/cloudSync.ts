"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import type { UserNote } from "@/lib/myNotes";
import type { StudyProgressState } from "@/lib/storage";

export interface CloudUser {
  username: string;
  displayName: string;
}

export interface CloudAuthSession {
  token: string;
  user: CloudUser;
  lastSyncedISO?: string;
}

export interface CloudSyncBundle {
  notes?: UserNote[];
  progress?: StudyProgressState | null;
  readingTimer?: Record<string, unknown> | null;
  updatedAtISO?: string | null;
}

const AUTH_KEY = "mphil_darshan_cloud_auth_v1";
const NOTES_KEY = "mphil_darshan_my_notes_v1";
const PROGRESS_KEY = "mphil_darshan_progress_v1";
const TIMER_KEY = "mphil_darshan_reading_timer_v1";

const DEFAULT_WORKER_API = "https://pragya-kosh.anupam-darshan.workers.dev/api/cloud-notes";

function getApiBase(): string {
  if (typeof window !== "undefined" && window.location.hostname.endsWith("workers.dev")) {
    return "/api/cloud-notes";
  }
  return DEFAULT_WORKER_API;
}

let cachedRaw: string | null | undefined;
let cachedSession: CloudAuthSession | null = null;
let syncState: "idle" | "syncing" | "synced" | "error" = "idle";
const syncListeners = new Set<() => void>();

function notifySync() {
  for (const l of syncListeners) l();
}

function readSession(): CloudAuthSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(AUTH_KEY);
    if (raw === cachedRaw) return cachedSession;
    cachedRaw = raw;
    if (!raw) {
      cachedSession = null;
      return null;
    }
    const parsed = JSON.parse(raw) as CloudAuthSession;
    if (!parsed?.token || !parsed?.user?.username) {
      cachedSession = null;
      return null;
    }
    cachedSession = parsed;
    return cachedSession;
  } catch {
    return null;
  }
}

function writeSession(next: CloudAuthSession | null) {
  if (typeof window === "undefined") return;
  if (!next) {
    cachedRaw = null;
    cachedSession = null;
    window.localStorage.removeItem(AUTH_KEY);
  } else {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedSession = next;
    window.localStorage.setItem(AUTH_KEY, serialized);
  }
  window.dispatchEvent(new Event("mphil-cloud-auth-sync"));
  notifySync();
}

function subscribeAuth(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("mphil-cloud-auth-sync", cb);
  window.addEventListener("storage", cb);
  syncListeners.add(cb);
  return () => {
    window.removeEventListener("mphil-cloud-auth-sync", cb);
    window.removeEventListener("storage", cb);
    syncListeners.delete(cb);
  };
}

function readLocalBundle(): CloudSyncBundle {
  if (typeof window === "undefined") return {};
  let notes: UserNote[] = [];
  let progress: StudyProgressState | null = null;
  let readingTimer: Record<string, unknown> | null = null;
  try {
    const rn = window.localStorage.getItem(NOTES_KEY);
    if (rn) notes = JSON.parse(rn);
  } catch {}
  try {
    const rp = window.localStorage.getItem(PROGRESS_KEY);
    if (rp) progress = JSON.parse(rp);
  } catch {}
  try {
    const rt = window.localStorage.getItem(TIMER_KEY);
    if (rt) readingTimer = JSON.parse(rt);
  } catch {}
  return { notes, progress, readingTimer };
}

/**
 * Merges incoming cloud bundle with local device data cleanly without losing any notes,
 * mastered topics, or reading time from either device.
 */
function mergeAndApplyCloudBundle(cloud: CloudSyncBundle): CloudSyncBundle {
  const local = readLocalBundle();

  // 1. Merge Notes by id (keep newest updatedAtISO)
  const noteMap = new Map<string, UserNote>();
  for (const n of [...(cloud.notes || []), ...(local.notes || [])]) {
    if (!n?.id || !n?.text) continue;
    const prev = noteMap.get(n.id);
    if (!prev || (n.updatedAtISO || "") > (prev.updatedAtISO || "")) {
      noteMap.set(n.id, n);
    }
  }
  const mergedNotes = Array.from(noteMap.values()).sort((a, b) =>
    (b.createdAtISO || "").localeCompare(a.createdAtISO || "")
  );

  // 2. Merge Study Progress (union of mastered & bookmarked IDs + flashcards)
  const lp = local.progress || { masteredIds: [], bookmarkedIds: [], flashcardStatus: {} };
  const cp = cloud.progress || { masteredIds: [], bookmarkedIds: [], flashcardStatus: {} };
  const mergedProgress: StudyProgressState = {
    masteredIds: Array.from(new Set([...(cp.masteredIds || []), ...(lp.masteredIds || [])])),
    bookmarkedIds: Array.from(new Set([...(cp.bookmarkedIds || []), ...(lp.bookmarkedIds || [])])),
    flashcardStatus: { ...(cp.flashcardStatus || {}), ...(lp.flashcardStatus || {}) },
  };

  // 3. Merge Reading Timer (take max totals & per-course seconds, union laps)
  const lt = (local.readingTimer || {}) as Record<string, unknown>;
  const ct = (cloud.readingTimer || {}) as Record<string, unknown>;
  const localLaps = Array.isArray(lt.laps) ? (lt.laps as Array<{ completedAtISO: string }>) : [];
  const cloudLaps = Array.isArray(ct.laps) ? (ct.laps as Array<{ completedAtISO: string }>) : [];
  const lapMap = new Map<string, Record<string, unknown>>();
  for (const l of [...cloudLaps, ...localLaps]) {
    if (l?.completedAtISO) lapMap.set(l.completedAtISO, l as Record<string, unknown>);
  }
  const mergedLaps = Array.from(lapMap.values()).map((l, idx) => ({
    ...l,
    lapNumber: idx + 1,
  }));

  const lBuckets = (lt.perCourseSeconds || {}) as Record<string, number>;
  const cBuckets = (ct.perCourseSeconds || {}) as Record<string, number>;
  const mergedBuckets: Record<string, number> = {};
  for (const k of ["ep705", "ep706", "ep707", "ep708", "ep709", "general"]) {
    mergedBuckets[k] = Math.max(Number(lBuckets[k]) || 0, Number(cBuckets[k]) || 0);
  }

  const mergedTimer: Record<string, unknown> = {
    totalSeconds: Math.max(Number(lt.totalSeconds) || 0, Number(ct.totalSeconds) || 0),
    todayDate: (lt.todayDate as string) || (ct.todayDate as string) || new Date().toISOString().slice(0, 10),
    todaySeconds: Math.max(Number(lt.todaySeconds) || 0, Number(ct.todaySeconds) || 0),
    lapSeconds: Math.max(Number(lt.lapSeconds) || 0, Number(ct.lapSeconds) || 0),
    laps: mergedLaps,
    perCourseSeconds: mergedBuckets,
    manualPaused: Boolean(lt.manualPaused),
  };

  if (typeof window !== "undefined") {
    window.localStorage.setItem(NOTES_KEY, JSON.stringify(mergedNotes));
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(mergedProgress));
    window.localStorage.setItem(TIMER_KEY, JSON.stringify(mergedTimer));
    window.dispatchEvent(new Event("mphil-notes-sync"));
    window.dispatchEvent(new Event("mphil-progress-sync"));
  }

  return {
    notes: mergedNotes,
    progress: mergedProgress,
    readingTimer: mergedTimer,
  };
}

export async function pushCloudSyncNow(): Promise<boolean> {
  const session = readSession();
  if (!session) return false;
  syncState = "syncing";
  notifySync();
  try {
    const bundle = readLocalBundle();
    const res = await fetch(`${getApiBase()}/sync`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.token}`,
      },
      body: JSON.stringify(bundle),
    });
    if (res.status === 401) {
      writeSession(null);
      syncState = "error";
      notifySync();
      return false;
    }
    if (!res.ok) {
      syncState = "error";
      notifySync();
      return false;
    }
    const json = (await res.json()) as { updatedAtISO?: string };
    writeSession({
      ...session,
      lastSyncedISO: json.updatedAtISO || new Date().toISOString(),
    });
    syncState = "synced";
    notifySync();
    return true;
  } catch {
    syncState = "error";
    notifySync();
    return false;
  }
}

export async function pullAndMergeCloudSync(): Promise<boolean> {
  const session = readSession();
  if (!session) return false;
  syncState = "syncing";
  notifySync();
  try {
    const res = await fetch(`${getApiBase()}/sync`, {
      method: "GET",
      headers: { Authorization: `Bearer ${session.token}` },
    });
    if (res.status === 401) {
      writeSession(null);
      syncState = "error";
      notifySync();
      return false;
    }
    if (!res.ok) {
      syncState = "error";
      notifySync();
      return false;
    }
    const json = (await res.json()) as { data?: CloudSyncBundle };
    if (json.data) {
      mergeAndApplyCloudBundle(json.data);
    }
    // Push merged result back so cloud has any offline edits from this device
    return await pushCloudSyncNow();
  } catch {
    syncState = "error";
    notifySync();
    return false;
  }
}

export function useCloudAuth() {
  const session = useSyncExternalStore(subscribeAuth, readSession, () => null);
  const status = useSyncExternalStore(subscribeAuth, () => syncState, () => "idle" as const);

  const register = useCallback(
    async (username: string, password: string, displayName?: string): Promise<{ ok: boolean; error?: string }> => {
      try {
        const res = await fetch(`${getApiBase()}/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password, displayName }),
        });
        const data = (await res.json()) as {
          token?: string;
          user?: CloudUser;
          data?: CloudSyncBundle;
          error?: string;
        };
        if (!res.ok || !data.token || !data.user) {
          return { ok: false, error: data.error || "Sign up failed." };
        }
        writeSession({ token: data.token, user: data.user });
        // Upload any existing local notes immediately to the new cloud account
        await pushCloudSyncNow();
        return { ok: true };
      } catch {
        return { ok: false, error: "Network error. Please check your internet connection." };
      }
    },
    []
  );

  const login = useCallback(
    async (username: string, password: string): Promise<{ ok: boolean; error?: string }> => {
      try {
        const res = await fetch(`${getApiBase()}/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        });
        const data = (await res.json()) as {
          token?: string;
          user?: CloudUser;
          data?: CloudSyncBundle;
          error?: string;
        };
        if (!res.ok || !data.token || !data.user) {
          return { ok: false, error: data.error || "Sign in failed." };
        }
        writeSession({ token: data.token, user: data.user });
        if (data.data) {
          mergeAndApplyCloudBundle(data.data);
        }
        await pushCloudSyncNow();
        return { ok: true };
      } catch {
        return { ok: false, error: "Network error. Please check your internet connection." };
      }
    },
    []
  );

  const logout = useCallback(() => {
    writeSession(null);
    syncState = "idle";
    notifySync();
  }, []);

  return {
    session,
    isSignedIn: Boolean(session),
    syncStatus: status,
    register,
    login,
    logout,
    syncNow: pullAndMergeCloudSync,
  };
}

/**
 * Mount ONCE inside AppShell: automatically pulls on startup if signed in,
 * and debounces cloud push whenever notes/progress change or every 45s.
 */
export function useCloudAutoSyncRunner() {
  const { isSignedIn } = useCloudAuth();

  useEffect(() => {
    if (!isSignedIn) return;

    // Pull latest cloud notes/progress when opening the app
    pullAndMergeCloudSync();

    let debounceId: number | null = null;
    const schedulePush = () => {
      if (debounceId) window.clearTimeout(debounceId);
      debounceId = window.setTimeout(() => {
        pushCloudSyncNow();
      }, 1200);
    };

    window.addEventListener("mphil-notes-sync", schedulePush);
    window.addEventListener("mphil-progress-sync", schedulePush);

    // Periodic sync every 45s so Water Hourglass reading time also syncs seamlessly
    const periodicId = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        pushCloudSyncNow();
      }
    }, 45000);

    return () => {
      if (debounceId) window.clearTimeout(debounceId);
      window.clearInterval(periodicId);
      window.removeEventListener("mphil-notes-sync", schedulePush);
      window.removeEventListener("mphil-progress-sync", schedulePush);
    };
  }, [isSignedIn]);
}
