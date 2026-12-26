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
 * Builds an array of candidate match strings from saved My Notes phrases.
 * Handles multi-line selections and previously saved multi-paragraph notes.
 */
export function expandHighlightPhrases(phrases?: string[]): string[] {
  if (!phrases || phrases.length === 0) return [];
  const seen = new Set<string>();
  const out: string[] = [];

  const push = (raw: string) => {
    const clean = raw.normalize("NFC").replace(/\s+/g, " ").trim();
    if (clean.length < 2) return;
    const key = clean.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    out.push(clean);
  };

  for (const raw of phrases.slice(0, 200)) {
    if (!raw) continue;
    const normalized = raw.normalize("NFC").trim();
    if (normalized.length < 2) continue;

    // 1. Always include the full phrase
    push(normalized);

    // 2. If multi-line selection, also include each non-empty line
    if (normalized.includes("\n")) {
      for (const line of normalized.split(/\n+/)) {
        const l = line.trim();
        if (l.length >= 4) push(l);
      }
    }

    // 3. If long multi-sentence note (e.g. spanning paragraphs), also include substantial sentences
    if (normalized.length > 55) {
      const sentences = normalized.split(/(?<=[।.!?])\s+/);
      if (sentences.length > 1) {
        for (const s of sentences) {
          const st = s.trim();
          if (st.length >= 16) push(st);
        }
      }
    }
  }

  // Longest-first so full phrases always win over shorter sub-phrases
  return out.sort((a, b) => b.length - a.length).slice(0, 220);
}

/**
 * Computes merged [start, end) character ranges in `plainText` that match any saved phrase.
 * Tolerates flexible whitespace (\s+) and Unicode NFC normalization.
 */
export function findHighlightRanges(
  plainText: string,
  phrases?: string[]
): Array<[number, number]> {
  if (!plainText || !phrases || phrases.length === 0) return [];
  const expanded = expandHighlightPhrases(phrases);
  if (expanded.length === 0) return [];

  const target = plainText.normalize("NFC");
  const pattern = expanded
    .map((p) =>
      p
        .split(/\s+/)
        .map(escapeRegExp)
        .join("\\s+")
    )
    .join("|");

  let regex: RegExp;
  try {
    regex = new RegExp(pattern, "gi");
  } catch {
    return [];
  }

  const rawRanges: Array<[number, number]> = [];
  let match: RegExpExecArray | null;
  let guard = 0;
  while ((match = regex.exec(target)) !== null && guard < 300) {
    guard += 1;
    if (match[0].length === 0) {
      regex.lastIndex += 1;
      continue;
    }
    rawRanges.push([match.index, match.index + match[0].length]);
  }

  if (rawRanges.length === 0) return [];

  // Sort & merge overlapping ranges
  rawRanges.sort((a, b) => a[0] - b[0]);
  const merged: Array<[number, number]> = [rawRanges[0]];
  for (let i = 1; i < rawRanges.length; i++) {
    const prev = merged[merged.length - 1];
    const cur = rawRanges[i];
    if (cur[0] <= prev[1]) {
      prev[1] = Math.max(prev[1], cur[1]);
    } else {
      merged.push(cur);
    }
  }
  return merged;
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
  const normalizedText = text.normalize("NFC");
  const ranges = findHighlightRanges(normalizedText, phrases);
  if (ranges.length === 0) return <>{normalizedText}</>;

  const markCls =
    NOTE_CATEGORIES[courseId]?.highlightMark ||
    NOTE_CATEGORIES.general.highlightMark;

  const nodes: React.ReactNode[] = [];
  let cursor = 0;

  ranges.forEach(([start, end], idx) => {
    if (start > cursor) {
      nodes.push(
        <React.Fragment key={`t-${idx}`}>
          {normalizedText.slice(cursor, start)}
        </React.Fragment>
      );
    }
    nodes.push(
      <mark
        key={`m-${idx}`}
        onClick={(e) => {
          e.stopPropagation();
          openMyNotesDrawer();
        }}
        className={`${markCls} rounded px-0.5 py-0.5 cursor-pointer hover:brightness-95 transition`}
        title="Saved in My Notes — Click to view"
      >
        {normalizedText.slice(start, end)}
      </mark>
    );
    cursor = end;
  });

  if (cursor < normalizedText.length) {
    nodes.push(
      <React.Fragment key="t-end">{normalizedText.slice(cursor)}</React.Fragment>
    );
  }

  return <>{nodes}</>;
}
