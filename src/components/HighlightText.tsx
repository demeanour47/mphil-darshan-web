"use client";

import React from "react";
import {
  NOTE_CATEGORIES,
  openMyNotesDrawer,
  type NoteCategory,
} from "@/lib/myNotes";

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Pure React inline highlighter: wraps any text matching the user's saved My Notes
 * in that subject's signature color <mark> without mutating React DOM nodes.
 * Clicking a highlighted mark opens the My Notes panel.
 */
export function HighlightText({
  text,
  phrases,
  courseId = "general",
}: {
  text: string;
  phrases?: string[];
  courseId?: NoteCategory;
}) {
  if (!text) return null;
  if (!phrases || phrases.length === 0) return <>{text}</>;

  // Filter usable phrases (>= 2 chars) and sort longest-first to avoid partial overshadowing
  const valid = phrases
    .map((p) => p.trim())
    .filter((p) => p.length >= 2)
    .sort((a, b) => b.length - a.length)
    .slice(0, 80);

  if (valid.length === 0) return <>{text}</>;

  let regex: RegExp;
  try {
    regex = new RegExp(`(${valid.map(escapeRegExp).join("|")})`, "gi");
  } catch {
    return <>{text}</>;
  }

  const parts = text.split(regex);
  if (parts.length <= 1) return <>{text}</>;

  const lowerSet = new Set(valid.map((v) => v.toLowerCase()));
  const markCls =
    NOTE_CATEGORIES[courseId]?.highlightMark ||
    NOTE_CATEGORIES.general.highlightMark;

  return (
    <>
      {parts.map((part, idx) => {
        if (part && lowerSet.has(part.toLowerCase())) {
          return (
            <mark
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                openMyNotesDrawer();
              }}
              className={`${markCls} rounded px-0.5 py-0.2 cursor-pointer hover:brightness-95 transition`}
              title="Saved in My Notes — Click to view"
            >
              {part}
            </mark>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}
