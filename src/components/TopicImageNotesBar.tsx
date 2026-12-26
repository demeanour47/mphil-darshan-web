"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardPaste,
  Cloud,
  Loader2,
  Maximize2,
  Trash2,
  X,
} from "lucide-react";
import type { NoteCategory } from "@/lib/myNotes";
import { useImageNotes, type UserImageNote } from "@/lib/imageNotes";
import { useCloudAuth } from "@/lib/cloudSync";

async function dataUrlOrBlobUrlToFile(src: string): Promise<File | null> {
  try {
    const res = await fetch(src);
    const blob = await res.blob();
    if (!blob.type.startsWith("image/")) return null;
    const ext = blob.type.split("/")[1]?.split("+")[0] || "png";
    return new File([blob], `pasted-screenshot-${Date.now()}.${ext}`, {
      type: blob.type,
    });
  } catch {
    return null;
  }
}

export function TopicImageNotesBar({
  targetId,
  courseId,
  isEn,
}: {
  targetId: string;
  courseId: NoteCategory;
  isEn: boolean;
}) {
  const { images, addImageNote, removeImageNote } = useImageNotes();
  const { isSignedIn } = useCloudAuth();

  const pasteZoneRef = useRef<HTMLDivElement | null>(null);
  const [focused, setFocused] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "info" | "err"; text: string } | null>(
    null
  );
  const [zoomItem, setZoomItem] = useState<UserImageNote | null>(null);

  const topicImages = images.filter((img) => img.targetId === targetId);

  const clearPasteZone = () => {
    if (pasteZoneRef.current) {
      pasteZoneRef.current.innerHTML = "";
    }
  };

  const saveFiles = async (files: File[]) => {
    if (files.length === 0) return;
    setFeedback(null);
    setSaving(true);
    try {
      for (const file of files) {
        await addImageNote({
          targetId,
          courseId,
          file,
        });
      }
      setFeedback({
        type: "ok",
        text: isEn
          ? "Screenshot pasted & saved!"
          : "स्क्रिनसट सफलतापूर्वक पेस्ट र सेभ भयो!",
      });
      setTimeout(() => setFeedback(null), 2600);
    } catch (e) {
      setFeedback({
        type: "err",
        text: e instanceof Error ? e.message : "Could not save pasted image.",
      });
    } finally {
      setSaving(false);
      clearPasteZone();
    }
  };

  const handlePasteEvent = async (e: React.ClipboardEvent<HTMLDivElement>) => {
    const dt = e.clipboardData;
    if (!dt) return;

    const extracted: File[] = [];

    // 1. Direct clipboard files (macOS Cmd+Ctrl+Shift+4 screenshots, Preview, Snipping Tool)
    if (dt.files && dt.files.length > 0) {
      for (const f of Array.from(dt.files)) {
        if (
          f.type.startsWith("image/") ||
          f.name.toLowerCase().endsWith(".svg") ||
          f.type === ""
        ) {
          extracted.push(f);
        }
      }
    }

    // 2. ClipboardData items (Chrome / Safari / Edge image blobs)
    if (extracted.length === 0 && dt.items && dt.items.length > 0) {
      for (const item of Array.from(dt.items)) {
        if (item.kind === "file" && (item.type.startsWith("image/") || item.type === "")) {
          const f = item.getAsFile();
          if (f) extracted.push(f);
        }
      }
    }

    // 3. HTML clipboard with <img src="data:image/..."> or <img src="blob:...">
    if (extracted.length === 0) {
      const html = dt.getData("text/html");
      if (html) {
        const match = html.match(/<img[^>]+src=["']((?:data:image\/|blob:)[^"']+)["']/i);
        if (match?.[1]) {
          const f = await dataUrlOrBlobUrlToFile(match[1]);
          if (f) extracted.push(f);
        }
      }
    }

    // 4. Plain text raw <svg>...</svg> or data:image/...
    if (extracted.length === 0) {
      const txt = dt.getData("text/plain")?.trim();
      if (txt) {
        if (txt.startsWith("<svg") && txt.includes("</svg>")) {
          extracted.push(
            new File([txt], `pasted-diagram-${Date.now()}.svg`, {
              type: "image/svg+xml",
            })
          );
        } else if (txt.startsWith("data:image/")) {
          const f = await dataUrlOrBlobUrlToFile(txt);
          if (f) extracted.push(f);
        }
      }
    }

    if (extracted.length > 0) {
      e.preventDefault();
      clearPasteZone();
      await saveFiles(extracted);
      return;
    }

    // Fallback: let Safari / macOS WKWebView insert <img> into contentEditable, then harvest it in onInput
    setTimeout(async () => {
      await harvestEditableImages();
    }, 60);
  };

  const harvestEditableImages = async () => {
    const el = pasteZoneRef.current;
    if (!el) return;
    const imgs = Array.from(el.querySelectorAll("img"));
    if (imgs.length > 0) {
      const files: File[] = [];
      for (const img of imgs) {
        const src = img.getAttribute("src");
        if (src && (src.startsWith("data:image/") || src.startsWith("blob:"))) {
          const f = await dataUrlOrBlobUrlToFile(src);
          if (f) files.push(f);
        }
      }
      clearPasteZone();
      if (files.length > 0) {
        await saveFiles(files);
        return;
      }
    }

    // If user accidentally pasted plain non-image text, clear it and guide them
    if (el.textContent && el.textContent.trim().length > 0) {
      clearPasteZone();
      setFeedback({
        type: "info",
        text: isEn
          ? "Please copy a screenshot or image first, then press ⌘V / Ctrl+V here."
          : "कृपया पहिले स्क्रिनसट वा फोटो कपी गर्नुहोस्, अनि यहाँ ⌘V / Ctrl+V थिच्नुहोस्।",
      });
    }
  };

  const handlePasteButtonClick = async () => {
    setFeedback(null);

    // Focus the paste box immediately so Cmd+V works as instant fallback
    pasteZoneRef.current?.focus();

    if (typeof navigator !== "undefined" && navigator.clipboard?.read) {
      try {
        const items = await navigator.clipboard.read();
        const extracted: File[] = [];

        for (const item of items) {
          const imgType = item.types.find((t) => t.startsWith("image/"));
          if (imgType) {
            const blob = await item.getType(imgType);
            const ext = imgType.split("/")[1]?.split("+")[0] || "png";
            extracted.push(
              new File([blob], `pasted-screenshot-${Date.now()}.${ext}`, {
                type: imgType,
              })
            );
          } else if (item.types.includes("text/plain")) {
            const txtBlob = await item.getType("text/plain");
            const txt = (await txtBlob.text()).trim();
            if (txt.startsWith("<svg") && txt.includes("</svg>")) {
              extracted.push(
                new File([txt], `pasted-diagram-${Date.now()}.svg`, {
                  type: "image/svg+xml",
                })
              );
            }
          }
        }

        if (extracted.length > 0) {
          await saveFiles(extracted);
          return;
        }

        setFeedback({
          type: "info",
          text: isEn
            ? "No screenshot found in clipboard. Take/copy a screenshot first, then tap Paste or press ⌘V."
            : "क्लिपबोर्डमा स्क्रिनसट भेटिएन। पहिले स्क्रिनसट कपी गर्नुहोस्, अनि पेस्ट गर्नुहोस्।",
        });
        return;
      } catch {
        // Browser blocked clipboard.read() — fall through to instant Cmd+V guidance with focused box
      }
    }

    setFeedback({
      type: "info",
      text: isEn
        ? "Box is ready — press ⌘V (Mac) or Ctrl+V (Windows) / Right-Click → Paste now!"
        : "बक्स तयार छ — अब ⌘V / Ctrl+V थिच्नुहोस् वा Right-Click → Paste गर्नुहोस्!",
    });
  };

  return (
    <div className="no-print space-y-2" data-mynotes-ignore="true">
      {/* Paste-Only Screenshot Bar right ABOVE Mind Map & Infographic */}
      <div
        className={`rounded-xl border-2 border-dashed px-3 py-2 flex flex-wrap items-center justify-between gap-2 transition ${
          focused
            ? "border-sky-500 bg-sky-50 dark:bg-sky-950/50 ring-2 ring-sky-400/35"
            : "border-sky-300/90 dark:border-sky-700/80 bg-sky-50/45 dark:bg-sky-950/20 hover:border-sky-400"
        }`}
      >
        {/* ContentEditable Paste Zone (works natively in Safari, Chrome, iOS & macOS WKWebView) */}
        <div
          onClick={() => pasteZoneRef.current?.focus()}
          className="relative flex-1 min-w-[180px] cursor-text py-0.5"
        >
          <div
            ref={pasteZoneRef}
            contentEditable
            suppressContentEditableWarning
            role="textbox"
            aria-label={
              isEn
                ? "Paste screenshot or image note here"
                : "यहाँ स्क्रिनसट वा फोटो नोट पेस्ट गर्नुहोस्"
            }
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onPaste={handlePasteEvent}
            onInput={harvestEditableImages}
            onKeyDown={(e) => {
              // Allow Cmd+V / Ctrl+V, block typing random text
              if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "v") return;
              if (e.key === "Tab" || e.key === "Escape") return;
              e.preventDefault();
            }}
            className="min-h-[22px] w-full text-xs text-slate-800 dark:text-slate-100 focus:outline-none"
          />
          <div className="pointer-events-none absolute inset-0 flex items-center gap-2 text-[11px] font-semibold select-none">
            <ClipboardPaste
              className={`w-3.5 h-3.5 shrink-0 ${
                focused ? "text-sky-600 dark:text-sky-400" : "text-sky-500"
              }`}
            />
            <span
              className={`truncate ${
                focused
                  ? "text-sky-800 dark:text-sky-200 font-bold"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              {saving
                ? isEn
                  ? "Saving pasted screenshot..."
                  : "स्क्रिनसट सेभ हुँदैछ..."
                : focused
                ? isEn
                  ? "Ready! Press ⌘V / Ctrl+V (or Right-Click → Paste) now"
                  : "तयार छ! अब ⌘V / Ctrl+V (वा Right-Click → Paste) गर्नुहोस्"
                : isEn
                ? "Click here & paste screenshot / image note (⌘V)"
                : "यहाँ क्लिक गरी स्क्रिनसट वा फोटो नोट पेस्ट गर्नुहोस् (⌘V)"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            disabled={saving}
            onClick={handlePasteButtonClick}
            className="px-3 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-[11px] font-extrabold inline-flex items-center gap-1.5 shadow-2xs transition"
            title={
              isEn
                ? "Paste copied screenshot or image from clipboard"
                : "कपी गरेको स्क्रिनसट वा फोटो पेस्ट गर्नुहोस्"
            }
          >
            {saving ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <ClipboardPaste className="w-3.5 h-3.5" />
            )}
            <span>{isEn ? "Paste Image" : "फोटो पेस्ट"}</span>
          </button>

          {isSignedIn ? (
            <span
              className="hidden sm:inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300"
              title={
                isEn
                  ? "Auto-syncs to your cloud account"
                  : "तपाईँको क्लाउड खातामा स्वतः सिङ्क हुन्छ"
              }
            >
              <Cloud className="w-3 h-3" />
              {isEn ? "Synced" : "सिङ्क"}
            </span>
          ) : (
            <Link
              prefetch={false}
              href="/notes"
              className="hidden sm:inline-flex items-center gap-0.5 text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
              title={
                isEn
                  ? "Sign in inside My Notes to sync pasted screenshots across devices"
                  : "सबै डिभाइसमा स्क्रिनसट सिङ्क गर्न मेरा नोट्समा लगइन गर्नुहोस्"
              }
            >
              <Cloud className="w-3 h-3" />
              {isEn ? "Sign in" : "लगइन"}
            </Link>
          )}
        </div>
      </div>

      {feedback && (
        <div
          className={`text-[11px] font-bold px-1 ${
            feedback.type === "ok"
              ? "text-emerald-700 dark:text-emerald-400"
              : feedback.type === "err"
              ? "text-rose-600 dark:text-rose-400"
              : "text-sky-700 dark:text-sky-300"
          }`}
        >
          {feedback.type === "ok" ? "✅ " : feedback.type === "err" ? "⚠️ " : "💡 "}
          {feedback.text}
        </div>
      )}

      {/* Pasted Personal Screenshot / Image Notes Grid */}
      {topicImages.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {topicImages.map((img) => (
            <div
              key={img.id}
              className="group relative rounded-xl border border-sky-200 dark:border-sky-800/70 bg-white dark:bg-slate-900 overflow-hidden shadow-2xs"
            >
              <div
                onClick={() => setZoomItem(img)}
                className="cursor-pointer bg-slate-100 dark:bg-slate-950 aspect-[16/10] overflow-hidden relative"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.dataUrl}
                  alt={img.caption || "Pasted study note"}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded-md bg-slate-950/75 text-white text-[10px] font-bold inline-flex items-center gap-1">
                  <Maximize2 className="w-3 h-3" />
                  {isEn ? "Zoom" : "ठूलो"}
                </span>
              </div>

              <div className="px-2.5 py-1.5 flex items-center justify-between gap-2 text-[11px]">
                <div className="flex items-center gap-1.5 min-w-0">
                  {img.synced && (
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-emerald-500 shrink-0"
                      aria-label="Synced to cloud"
                    />
                  )}
                  <span className="font-bold text-slate-700 dark:text-slate-200 truncate">
                    {img.caption || (isEn ? "My Pasted Note" : "मेरो पेस्ट नोट")}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => removeImageNote(img.id)}
                  className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 shrink-0"
                  aria-label="Delete pasted image"
                  title={isEn ? "Delete image note" : "फोटो मेटाउनुहोस्"}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox for Pasted Screenshot */}
      {zoomItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomItem(null)}
        >
          <div
            className="max-w-5xl w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 text-white">
              <div className="text-xs sm:text-sm font-extrabold truncate pr-4">
                📋 {zoomItem.caption || (isEn ? "My Pasted Note" : "मेरो पेस्ट नोट")}
              </div>
              <button
                type="button"
                onClick={() => setZoomItem(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white"
                aria-label="Close zoom"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={zoomItem.dataUrl}
              alt={zoomItem.caption || "Pasted study note"}
              className="w-full max-h-[80vh] object-contain bg-slate-950"
            />
          </div>
        </div>
      )}
    </div>
  );
}
