"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  Camera,
  CheckCircle2,
  Cloud,
  ImagePlus,
  Loader2,
  Maximize2,
  Trash2,
  X,
} from "lucide-react";
import type { NoteCategory } from "@/lib/myNotes";
import { useImageNotes, type UserImageNote } from "@/lib/imageNotes";
import { useCloudAuth } from "@/lib/cloudSync";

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

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [caption, setCaption] = useState("");
  const [uploading, setUploading] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [zoomItem, setZoomItem] = useState<UserImageNote | null>(null);

  const topicImages = images.filter((img) => img.targetId === targetId);

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setErrMsg(null);
    setUploading(true);
    try {
      for (const file of Array.from(fileList)) {
        await addImageNote({
          targetId,
          courseId,
          file,
          caption: caption.trim() || undefined,
        });
      }
      setCaption("");
    } catch (e) {
      setErrMsg(e instanceof Error ? e.message : "Could not upload image.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="no-print space-y-2" data-mynotes-ignore="true">
      {/* Sleek 1-Line Upload Bar right ABOVE Mind Map & Infographic */}
      <div className="rounded-xl border border-dashed border-sky-300/90 dark:border-sky-700/80 bg-sky-50/50 dark:bg-sky-950/25 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <Camera className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder={
              isEn
                ? "Optional caption for your photo / screenshot / SVG..."
                : "आफ्नो फोटो / स्क्रिनसट / SVG को शीर्षक (ऐच्छिक)..."
            }
            className="flex-1 min-w-[120px] bg-transparent text-[11px] text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-[11px] font-extrabold inline-flex items-center gap-1 shadow-2xs transition"
            title={
              isEn
                ? "Upload photo, screenshot, PNG, JPG, WebP, or SVG note"
                : "फोटो, स्क्रिनसट, PNG, JPG वा SVG नोट अपलोड गर्नुहोस्"
            }
          >
            {uploading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <ImagePlus className="w-3.5 h-3.5" />
            )}
            <span>
              {uploading
                ? isEn
                  ? "Saving..."
                  : "सेभ हुँदै..."
                : isEn
                ? "Upload Note Image"
                : "फोटो / नोट अपलोड"}
            </span>
          </button>

          {isSignedIn ? (
            <span
              className="hidden sm:inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300"
              title={isEn ? "Auto-syncs to your cloud account" : "तपाईँको क्लाउड खातामा स्वतः सिङ्क हुन्छ"}
            >
              <Cloud className="w-3 h-3" />
              {isEn ? "Cloud" : "क्लाउड"}
            </span>
          ) : (
            <Link
              prefetch={false}
              href="/notes"
              className="hidden sm:inline-flex items-center gap-0.5 text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
              title={isEn ? "Sign in inside My Notes to sync photos across devices" : "सबै डिभाइसमा फोटो सिङ्क गर्न मेरा नोट्समा लगइन गर्नुहोस्"}
            >
              <Cloud className="w-3 h-3" />
              {isEn ? "Sign in to sync" : "सिङ्क लगइन"}
            </Link>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,.svg"
          multiple
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
      </div>

      {errMsg && (
        <div className="text-[11px] font-bold text-rose-600 dark:text-rose-400 px-1">
          ⚠️ {errMsg}
        </div>
      )}

      {/* Uploaded Personal Photo / Screenshot / SVG Notes Grid */}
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
                  alt={img.caption || "Uploaded study note"}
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
                    {img.caption || (isEn ? "My Uploaded Note" : "मेरो अपलोड नोट")}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => removeImageNote(img.id)}
                  className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 shrink-0"
                  aria-label="Delete uploaded image"
                  title={isEn ? "Delete image note" : "फोटो मेटाउनुहोस्"}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox for Uploaded Photo/Screenshot */}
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
                📷 {zoomItem.caption || (isEn ? "My Uploaded Note" : "मेरो अपलोड नोट")}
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
              alt={zoomItem.caption || "Uploaded study note"}
              className="w-full max-h-[80vh] object-contain bg-slate-950"
            />
          </div>
        </div>
      )}
    </div>
  );
}
