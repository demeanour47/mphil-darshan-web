import React from "react";
import { HighlightText } from "@/components/HighlightText";
import type { NoteCategory } from "@/lib/myNotes";

/**
 * Safely renders lightweight inline **bold** and `code` spans as React elements
 * with optional subject-colored My Notes highlights layered cleanly inside.
 */
export function RichTextInline({
  text,
  highlights,
  courseId,
}: {
  text: string;
  highlights?: string[];
  courseId?: NoteCategory;
}) {
  if (!text) return null;
  const parts = text.split(/(\*\*[^*\n]+?\*\*|`[^`\n]+?`)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong
              key={i}
              className="font-bold text-slate-900 dark:text-white"
            >
              <HighlightText
                text={part.slice(2, -2)}
                phrases={highlights}
                courseId={courseId}
              />
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return (
            <code
              key={i}
              className="px-1.5 py-0.5 mx-0.5 rounded bg-amber-100/90 dark:bg-amber-900/45 text-amber-950 dark:text-amber-200 font-bold text-[0.9em]"
            >
              <HighlightText
                text={part.slice(1, -1)}
                phrases={highlights}
                courseId={courseId}
              />
            </code>
          );
        }
        return (
          <HighlightText
            key={i}
            text={part}
            phrases={highlights}
            courseId={courseId}
          />
        );
      })}
    </>
  );
}
