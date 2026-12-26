"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import type { NoteCategory } from "@/lib/myNotes";
import { useCloudAuth } from "@/lib/cloudSync";

export interface UserImageNote {
  id: string;
  targetId: string; // e.g., topic.id or unit infographic id
  courseId: NoteCategory;
  caption: string;
  dataUrl: string;
  createdAtISO: string;
  synced?: boolean;
}

const DB_NAME = "pragya_kosh_image_notes_v1";
const STORE_NAME = "images";
const DEFAULT_WORKER_API = "https://pragya-kosh.anupam-darshan.workers.dev/api/cloud-notes";

function getApiBase(): string {
  if (typeof window !== "undefined" && window.location.hostname.endsWith("workers.dev")) {
    return "/api/cloud-notes";
  }
  return DEFAULT_WORKER_API;
}

function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem("mphil_darshan_cloud_auth_v1");
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { token?: string };
    return parsed?.token || null;
  } catch {
    return null;
  }
}

let memoryImages: UserImageNote[] = [];
let dbLoaded = false;
const listeners = new Set<() => void>();

function notify() {
  for (const l of listeners) l();
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGetAll(): Promise<UserImageNote[]> {
  if (typeof window === "undefined" || !("indexedDB" in window)) return [];
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const req = tx.objectStore(STORE_NAME).getAll();
    req.onsuccess = () => resolve((req.result as UserImageNote[]) || []);
    req.onerror = () => reject(req.error);
  });
}

async function idbPut(item: UserImageNote): Promise<void> {
  if (typeof window === "undefined" || !("indexedDB" in window)) return;
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(item);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function idbDelete(id: string): Promise<void> {
  if (typeof window === "undefined" || !("indexedDB" in window)) return;
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function ensureLocalLoaded() {
  if (dbLoaded || typeof window === "undefined") return;
  dbLoaded = true;
  try {
    const all = await idbGetAll();
    memoryImages = all.sort((a, b) =>
      (b.createdAtISO || "").localeCompare(a.createdAtISO || "")
    );
    notify();
  } catch {
    // Ignore IDB errors in private mode
  }
}

/**
 * Compresses raster photos/screenshots cleanly to max 1280px WebP/JPEG (~80-150KB),
 * while preserving SVG files verbatim as razor-sharp vector data URLs.
 */
export async function processImageFile(file: File): Promise<string> {
  if (!file.type.startsWith("image/") && !file.name.toLowerCase().endsWith(".svg")) {
    throw new Error("Please select an image file (PNG, JPG, WebP, SVG, GIF, HEIC, etc.).");
  }

  // Keep SVG verbatim as crisp vector
  if (file.type === "image/svg+xml" || file.name.toLowerCase().endsWith(".svg")) {
    if (file.size > 600_000) {
      throw new Error("SVG file is too large (max 600 KB).");
    }
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("Could not read SVG file."));
      reader.readAsDataURL(file);
    });
  }

  // Raster image: decode and resize cleanly via offscreen canvas
  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.readAsDataURL(file);
  });

  // Keep small animated GIFs or tiny images as-is
  if (file.type === "image/gif" && rawDataUrl.length < 900_000) {
    return rawDataUrl;
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const MAX_DIM = 1280;
      let w = img.naturalWidth || img.width;
      let h = img.naturalHeight || img.height;
      if (w > MAX_DIM || h > MAX_DIM) {
        const ratio = Math.min(MAX_DIM / w, MAX_DIM / h);
        w = Math.round(w * ratio);
        h = Math.round(h * ratio);
      }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(rawDataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      // Prefer WebP when supported, fallback to JPEG
      const webp = canvas.toDataURL("image/webp", 0.8);
      if (webp.startsWith("data:image/webp")) {
        resolve(webp);
      } else {
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      }
    };
    img.onerror = () => resolve(rawDataUrl);
    img.src = rawDataUrl;
  });
}

async function uploadImageToCloud(item: UserImageNote): Promise<boolean> {
  const token = getAuthToken();
  if (!token) return false;
  try {
    const res = await fetch(`${getApiBase()}/images`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        id: item.id,
        targetId: item.targetId,
        courseId: item.courseId,
        caption: item.caption,
        dataUrl: item.dataUrl,
        createdAtISO: item.createdAtISO,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function deleteImageFromCloud(id: string): Promise<void> {
  const token = getAuthToken();
  if (!token) return;
  try {
    await fetch(`${getApiBase()}/images/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {}
}

let cloudPullInFlight = false;

export async function syncImagesWithCloud(): Promise<void> {
  const token = getAuthToken();
  if (!token || cloudPullInFlight) return;
  cloudPullInFlight = true;
  try {
    await ensureLocalLoaded();

    // 1. Fetch remote metadata list
    const listRes = await fetch(`${getApiBase()}/images`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!listRes.ok) return;
    const json = (await listRes.json()) as {
      images?: Array<{
        id: string;
        targetId: string;
        courseId: NoteCategory;
        caption: string;
        createdAtISO: string;
      }>;
    };
    const remoteList = Array.isArray(json.images) ? json.images : [];
    const localIds = new Set(memoryImages.map((x) => x.id));
    const remoteIds = new Set(remoteList.map((x) => x.id));

    // 2. Pull any remote images missing locally
    for (const meta of remoteList) {
      if (localIds.has(meta.id)) continue;
      const imgRes = await fetch(`${getApiBase()}/images/${encodeURIComponent(meta.id)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!imgRes.ok) continue;
      const imgJson = (await imgRes.json()) as { dataUrl?: string };
      if (!imgJson.dataUrl) continue;
      const full: UserImageNote = {
        ...meta,
        dataUrl: imgJson.dataUrl,
        synced: true,
      };
      await idbPut(full);
      memoryImages = [full, ...memoryImages.filter((x) => x.id !== full.id)].sort((a, b) =>
        (b.createdAtISO || "").localeCompare(a.createdAtISO || "")
      );
      notify();
    }

    // 3. Push any local images not yet in cloud
    for (const localItem of memoryImages) {
      if (!remoteIds.has(localItem.id)) {
        const ok = await uploadImageToCloud(localItem);
        if (ok) {
          const updated = { ...localItem, synced: true };
          await idbPut(updated);
          memoryImages = memoryImages.map((x) => (x.id === updated.id ? updated : x));
          notify();
        }
      }
    }
  } catch {
    // Ignore transient network errors
  } finally {
    cloudPullInFlight = false;
  }
}

function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot(): UserImageNote[] {
  return memoryImages;
}

const EMPTY_LIST: UserImageNote[] = [];

export function useImageNotes() {
  const images = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY_LIST);
  const { isSignedIn } = useCloudAuth();

  useEffect(() => {
    ensureLocalLoaded().then(() => {
      if (isSignedIn) {
        syncImagesWithCloud();
      }
    });
  }, [isSignedIn]);

  const addImageNote = useCallback(
    async (input: {
      targetId: string;
      courseId: NoteCategory;
      file: File | Blob;
      caption?: string;
    }): Promise<UserImageNote> => {
      const fileObj =
        input.file instanceof File
          ? input.file
          : new File([input.file], `screenshot-${Date.now()}.png`, {
              type: input.file.type || "image/png",
            });
      const dataUrl = await processImageFile(fileObj);
      const timeLabel = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      const defaultCaption = `Screenshot Note (${timeLabel})`;
      const item: UserImageNote = {
        id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        targetId: input.targetId,
        courseId: input.courseId,
        caption: (input.caption || defaultCaption).trim().slice(0, 140),
        dataUrl,
        createdAtISO: new Date().toISOString(),
        synced: false,
      };
      await idbPut(item);
      memoryImages = [item, ...memoryImages];
      notify();

      // Immediately sync to user's individual cloud account if signed in
      const ok = await uploadImageToCloud(item);
      if (ok) {
        const syncedItem = { ...item, synced: true };
        await idbPut(syncedItem);
        memoryImages = memoryImages.map((x) => (x.id === syncedItem.id ? syncedItem : x));
        notify();
        return syncedItem;
      }
      return item;
    },
    []
  );

  const removeImageNote = useCallback(async (id: string) => {
    await idbDelete(id);
    memoryImages = memoryImages.filter((x) => x.id !== id);
    notify();
    await deleteImageFromCloud(id);
  }, []);

  return {
    images,
    addImageNote,
    removeImageNote,
    syncImagesNow: syncImagesWithCloud,
  };
}
