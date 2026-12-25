import React from "react";

/**
 * Safely renders lightweight inline **bold** and `code` spans as React elements
 * without raw markdown symbols or dangerous HTML injection.
 */
export function RichTextInline({ text }: { text: string }) {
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
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return (
            <code
              key={i}
              className="px-1.5 py-0.5 mx-0.5 rounded bg-amber-100/90 dark:bg-amber-900/45 text-amber-950 dark:text-amber-200 font-bold text-[0.9em]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </>
  );
}
