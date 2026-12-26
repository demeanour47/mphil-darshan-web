"use client";

import React from "react";
import { findHighlightRanges } from "@/components/HighlightText";
import {
  NOTE_CATEGORIES,
  openMyNotesDrawer,
  type NoteCategory,
} from "@/lib/myNotes";

interface TextSegment {
  kind: "plain" | "bold" | "code";
  text: string;
  start: number;
  end: number;
}

/**
 * Safely renders lightweight inline **bold** and `code` spans as React elements
 * with subject-colored My Notes highlights layered seamlessly across bold/code boundaries.
 */
export function RichTextInline({
  text,
  highlights,
  courseId = "general",
}: {
  text: string;
  highlights?: string[];
  courseId?: NoteCategory;
}) {
  if (!text) return null;

  const normalized = text.normalize("NFC");
  const rawParts = normalized.split(/(\*\*[^*\n]+?\*\*|`[^`\n]+?`)/g);

  // Build plain-text offset map so highlights crossing **bold** or `code` boundaries match cleanly
  const segments: TextSegment[] = [];
  let plainText = "";

  for (const part of rawParts) {
    if (!part) continue;
    let kind: TextSegment["kind"] = "plain";
    let content = part;

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      kind = "bold";
      content = part.slice(2, -2);
    } else if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      kind = "code";
      content = part.slice(1, -1);
    }

    const start = plainText.length;
    plainText += content;
    segments.push({ kind, text: content, start, end: plainText.length });
  }

  const ranges = findHighlightRanges(plainText, highlights);
  const markCls =
    NOTE_CATEGORIES[courseId]?.highlightMark ||
    NOTE_CATEGORIES.general.highlightMark;

  const renderSegmentContent = (seg: TextSegment, segIdx: number) => {
    if (ranges.length === 0) return seg.text;

    // Collect highlight ranges overlapping [seg.start, seg.end)
    const overlapping = ranges
      .map(([rs, re]) => [Math.max(rs, seg.start), Math.min(re, seg.end)] as const)
      .filter(([s, e]) => e > s);

    if (overlapping.length === 0) return seg.text;

    const pieces: React.ReactNode[] = [];
    let cursor = seg.start;

    overlapping.forEach(([s, e], i) => {
      if (s > cursor) {
        pieces.push(
          <React.Fragment key={`${segIdx}-p-${i}`}>
            {seg.text.slice(cursor - seg.start, s - seg.start)}
          </React.Fragment>
        );
      }
      pieces.push(
        <mark
          key={`${segIdx}-m-${i}`}
          onClick={(ev) => {
            ev.stopPropagation();
            openMyNotesDrawer();
          }}
          className={`${markCls} rounded px-0.5 py-0.5 cursor-pointer hover:brightness-95 transition`}
          title="Saved in My Notes — Click to view"
        >
          {seg.text.slice(s - seg.start, e - seg.start)}
        </mark>
      );
      cursor = e;
    });

    if (cursor < seg.end) {
      pieces.push(
        <React.Fragment key={`${segIdx}-end`}>
          {seg.text.slice(cursor - seg.start)}
        </React.Fragment>
      );
    }

    return pieces;
  };

  return (
    <>
      {segments.map((seg, i) => {
        const inner = renderSegmentContent(seg, i);
        if (seg.kind === "bold") {
          return (
            <strong key={i} className="font-bold text-slate-900 dark:text-white">
              {inner}
            </strong>
          );
        }
        if (seg.kind === "code") {
          return (
            <code
              key={i}
              className="px-1.5 py-0.5 mx-0.5 rounded bg-amber-100/90 dark:bg-amber-900/45 text-amber-950 dark:text-amber-200 font-bold text-[0.9em]"
            >
              {inner}
            </code>
          );
        }
        return <React.Fragment key={i}>{inner}</React.Fragment>;
      })}
    </>
  );
}
