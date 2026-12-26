"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BookmarkPlus,
  Check,
  NotebookPen,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  detectSelectionContext,
  NOTE_CATEGORIES,
  NOTE_TAGS,
  useMyNotes,
  type NoteCategory,
  type NoteTag,
} from "@/lib/myNotes";
import { useSiteLanguage } from "@/lib/storage";
import { useCloudAutoSyncRunner } from "@/lib/cloudSync";
import { CloudNotesAuthBar } from "@/components/CloudNotesAuthBar";

interface PendingSelection {
  text: string;
  courseId: NoteCategory;
  sourcePath: string;
  sourceTitle: string;
  x: number;
  y: number;
}

export function MyNotesOverlay() {
  useCloudAutoSyncRunner();
  const pathname = usePathname() || "/";
  const { isEn } = useSiteLanguage();
  const { notes, addNote, deleteNote } = useMyNotes();

  const [pending, setPending] = useState<PendingSelection | null>(null);
  const [expandEditor, setExpandEditor] = useState(false);
  const [draftCourse, setDraftCourse] = useState<NoteCategory>("general");
  const [draftTag, setDraftTag] = useState<NoteTag>("important");
  const [draftComment, setDraftComment] = useState("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Slide-out drawer state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerFilter, setDrawerFilter] = useState<"all" | NoteCategory>("all");
  const [drawerQuery, setDrawerQuery] = useState("");
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [quickText, setQuickText] = useState("");
  const [quickComment, setQuickComment] = useState("");
  const [quickCourse, setQuickCourse] = useState<NoteCategory>("ep705");
  const [quickTag, setQuickTag] = useState<NoteTag>("important");

  const promptRef = useRef<HTMLDivElement | null>(null);

  // Listen for global drawer open event
  useEffect(() => {
    const onOpen = () => {
      const m = pathname.match(/\/courses\/(ep70[5-9])/i);
      if (m) {
        setDrawerFilter(m[1].toLowerCase() as NoteCategory);
        setQuickCourse(m[1].toLowerCase() as NoteCategory);
      } else {
        setDrawerFilter("all");
      }
      setDrawerOpen(true);
    };
    window.addEventListener("mphil-open-notes-drawer", onOpen);
    return () => window.removeEventListener("mphil-open-notes-drawer", onOpen);
  }, [pathname]);

  // Listen for text selection (mouse on MacBook + touch on iPhone 11)
  useEffect(() => {
    let timer: number | null = null;

    const inspectSelection = () => {
      // Do not disturb if user is typing inside our expanded note editor popover
      if (
        promptRef.current &&
        document.activeElement &&
        promptRef.current.contains(document.activeElement)
      ) {
        return;
      }

      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
        setPending(null);
        setExpandEditor(false);
        return;
      }

      // Ignore selections inside inputs, textareas, or our own overlay
      const anchor = sel.anchorNode;
      const anchorEl =
        anchor instanceof HTMLElement ? anchor : anchor?.parentElement;
      if (
        anchorEl?.closest(
          "input, textarea, [data-mynotes-ignore='true']"
        )
      ) {
        return;
      }

      const text = sel
        .toString()
        .replace(/[ \t]+/g, " ")
        .replace(/\r\n?/g, "\n")
        .replace(/\n{2,}/g, "\n")
        .trim();
      if (text.length < 2) {
        setPending(null);
        setExpandEditor(false);
        return;
      }

      const range = sel.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return;

      const ctx = detectSelectionContext(pathname, anchor);
      const vw = window.innerWidth;
      const clampedX = Math.max(16, Math.min(vw - 290, rect.left + rect.width / 2 - 135));
      const clampedY = rect.top > 90 ? rect.top - 52 : Math.min(window.innerHeight - 120, rect.bottom + 10);

      setPending({
        text: text.slice(0, 1200),
        courseId: ctx.courseId,
        sourcePath: ctx.sourcePath,
        sourceTitle: ctx.sourceTitle,
        x: clampedX,
        y: clampedY,
      });
      setDraftCourse(ctx.courseId);
      setDraftTag("important");
      setDraftComment("");
      setExpandEditor(false);
    };

    const scheduleCheck = () => {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(inspectSelection, 180);
    };

    document.addEventListener("mouseup", scheduleCheck);
    document.addEventListener("touchend", scheduleCheck);
    document.addEventListener("selectionchange", scheduleCheck);

    return () => {
      if (timer) window.clearTimeout(timer);
      document.removeEventListener("mouseup", scheduleCheck);
      document.removeEventListener("touchend", scheduleCheck);
      document.removeEventListener("selectionchange", scheduleCheck);
    };
  }, [pathname]);

  const showSavedToast = (courseId: NoteCategory) => {
    const label = NOTE_CATEGORIES[courseId]?.code || "Notes";
    setToastMsg(
      isEn
        ? `Saved to My Notes (${label})`
        : `मेरा नोट्स (${label}) मा सुरक्षित भयो!`
    );
    window.setTimeout(() => setToastMsg(null), 3200);
  };

  const handleSavePending = (withComment: boolean) => {
    if (!pending) return;
    const finalCourse = withComment ? draftCourse : pending.courseId;
    addNote({
      courseId: finalCourse,
      text: pending.text,
      comment: withComment ? draftComment : "",
      tag: withComment ? draftTag : "important",
      sourcePath: pending.sourcePath,
      sourceTitle: pending.sourceTitle,
    });
    window.getSelection()?.removeAllRanges();
    setPending(null);
    setExpandEditor(false);
    showSavedToast(finalCourse);
  };

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickText.trim()) return;
    addNote({
      courseId: quickCourse,
      text: quickText,
      comment: quickComment,
      tag: quickTag,
      sourcePath: pathname,
      sourceTitle: isEn ? "Manual Note" : "स्वयं लिखित नोट",
    });
    setQuickText("");
    setQuickComment("");
    setQuickAddOpen(false);
    showSavedToast(quickCourse);
  };

  const filteredDrawerNotes = notes.filter((n) => {
    if (drawerFilter !== "all" && n.courseId !== drawerFilter) return false;
    const q = drawerQuery.trim().toLowerCase();
    if (q) {
      const hay = `${n.text} ${n.comment} ${n.sourceTitle} ${n.courseId}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="no-print" data-mynotes-ignore="true">
      {/* Floating Selection Prompt ("Save to My Notes") */}
      {pending && (
        <div
          ref={promptRef}
          style={{
            position: "fixed",
            left: `${pending.x}px`,
            top: `${pending.y}px`,
          }}
          className="z-50 max-w-[310px] rounded-2xl border border-amber-400/80 dark:border-amber-600 bg-slate-900 text-white shadow-2xl p-2"
          onMouseDown={(e) => e.stopPropagation()}
        >
          {!expandEditor ? (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleSavePending(false)}
                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-extrabold text-xs inline-flex items-center gap-1.5 hover:brightness-105 transition whitespace-nowrap"
              >
                <BookmarkPlus className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? "Save to My Notes" : "My Notes मा सेभ"}</span>
              </button>
              <button
                type="button"
                onClick={() => setExpandEditor(true)}
                className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap"
                title={isEn ? "Add personal comment or tag" : "टिप्पणी र ट्याग थप्नुहोस्"}
              >
                <Pencil className="w-3 h-3" />
                <span>{isEn ? "+ Note" : "+ टिप्पणी"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPending(null);
                  setExpandEditor(false);
                }}
                className="p-1.5 rounded-lg hover:bg-white/15 text-slate-300"
                aria-label="Dismiss"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="w-[290px] p-1.5 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-amber-300 flex items-center gap-1">
                  <NotebookPen className="w-3.5 h-3.5" />
                  {isEn ? "Save to My Notes" : "मेरा नोट्समा सुरक्षित गर्नुहोस्"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setPending(null);
                    setExpandEditor(false);
                  }}
                  className="p-1 rounded hover:bg-white/15 text-slate-300"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="rounded-lg bg-white/10 px-2.5 py-1.5 text-[11px] text-slate-100 line-clamp-3 border-l-2 border-amber-400">
                “{pending.text}”
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <select
                  value={draftCourse}
                  onChange={(e) => setDraftCourse(e.target.value as NoteCategory)}
                  aria-label="Subject category"
                  className="rounded-lg bg-slate-800 border border-slate-700 px-2 py-1.5 text-[11px] font-bold text-white"
                >
                  {(Object.keys(NOTE_CATEGORIES) as NoteCategory[]).map((cid) => (
                    <option key={cid} value={cid}>
                      {NOTE_CATEGORIES[cid].code}
                    </option>
                  ))}
                </select>
                <select
                  value={draftTag}
                  onChange={(e) => setDraftTag(e.target.value as NoteTag)}
                  aria-label="Note tag"
                  className="rounded-lg bg-slate-800 border border-slate-700 px-2 py-1.5 text-[11px] font-bold text-white"
                >
                  {(Object.keys(NOTE_TAGS) as NoteTag[]).map((tk) => (
                    <option key={tk} value={tk}>
                      {isEn ? NOTE_TAGS[tk].labelEn : NOTE_TAGS[tk].labelNe}
                    </option>
                  ))}
                </select>
              </div>

              <textarea
                rows={2}
                value={draftComment}
                onChange={(e) => setDraftComment(e.target.value)}
                placeholder={
                  isEn
                    ? "Optional personal remark or exam cue..."
                    : "आफ्नो टिप्पणी वा स्मरण सूत्र थप्नुहोस् (ऐच्छिक)..."
                }
                className="w-full rounded-lg bg-slate-800 border border-slate-700 px-2.5 py-1.5 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-400"
              />

              <button
                type="button"
                onClick={() => handleSavePending(true)}
                className="w-full py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-extrabold text-xs inline-flex items-center justify-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" />
                <span>
                  {isEn
                    ? `Save under ${NOTE_CATEGORIES[draftCourse].code}`
                    : `${NOTE_CATEGORIES[draftCourse].code} मा सुरक्षित गर्नुहोस्`}
                </span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Confirmation Toast */}
      {toastMsg && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-emerald-600 text-white text-xs font-extrabold shadow-xl flex items-center gap-2 border border-emerald-400/50">
          <Check className="w-4 h-4 shrink-0" />
          <span>{toastMsg}</span>
          <button
            type="button"
            onClick={() => {
              setToastMsg(null);
              setDrawerOpen(true);
            }}
            className="underline text-amber-200 hover:text-white ml-1"
          >
            {isEn ? "View" : "हेर्नुहोस्"}
          </button>
        </div>
      )}

      {/* Quick Slide-Out My Notes Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex justify-end"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="w-full max-w-md h-full bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 text-white px-4 py-3.5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <NotebookPen className="w-5 h-5 text-amber-200" />
                <div>
                  <div className="text-sm font-extrabold">
                    {isEn ? `My Notes (${notes.length})` : `मेरा नोट्स (${notes.length})`}
                  </div>
                  <div className="text-[10.5px] text-amber-100">
                    {isEn
                      ? "Highlight any word or sentence to save locally"
                      : "कुनै पनि शब्द/वाक्य सेलेक्ट गरी यहाँ सुरक्षित गर्नुहोस्"}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Link
                  prefetch={false}
                  href="/notes"
                  onClick={() => setDrawerOpen(false)}
                  className="px-2.5 py-1 rounded-lg bg-black/25 hover:bg-black/35 text-[11px] font-bold inline-flex items-center gap-1"
                >
                  <span>{isEn ? "Full Page" : "पूर्ण पृष्ठ"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="p-1.5 rounded-lg bg-black/25 hover:bg-black/35"
                  aria-label="Close My Notes drawer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="p-3 border-b border-slate-200 dark:border-slate-800 space-y-2 shrink-0">
              <CloudNotesAuthBar compact />
              <div className="flex flex-wrap gap-1">
                <button
                  type="button"
                  onClick={() => setDrawerFilter("all")}
                  className={`px-2 py-1 rounded-lg text-[10.5px] font-bold ${
                    drawerFilter === "all"
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {isEn ? "All" : "सबै"} ({notes.length})
                </button>
                {(["ep705", "ep706", "ep707", "ep708", "ep709", "general"] as NoteCategory[]).map(
                  (cid) => {
                    const cnt = notes.filter((n) => n.courseId === cid).length;
                    if (cnt === 0 && drawerFilter !== cid) return null;
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => setDrawerFilter(cid)}
                        className={`px-2 py-1 rounded-lg text-[10.5px] font-bold ${
                          drawerFilter === cid
                            ? "bg-amber-600 text-white"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        {NOTE_CATEGORIES[cid].code} ({cnt})
                      </button>
                    );
                  }
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={drawerQuery}
                    onChange={(e) => setDrawerQuery(e.target.value)}
                    placeholder={isEn ? "Search my notes..." : "मेरा नोट्स खोज्नुहोस्..."}
                    className="w-full pl-8 pr-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setQuickAddOpen((v) => !v)}
                  className="px-2.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs inline-flex items-center gap-1 shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isEn ? "Add" : "थप्नुहोस्"}</span>
                </button>
              </div>

              {quickAddOpen && (
                <form
                  onSubmit={handleQuickAdd}
                  className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-2.5 space-y-2"
                >
                  <div className="grid grid-cols-2 gap-1.5">
                    <select
                      value={quickCourse}
                      onChange={(e) => setQuickCourse(e.target.value as NoteCategory)}
                      className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs font-bold"
                    >
                      {(Object.keys(NOTE_CATEGORIES) as NoteCategory[]).map((cid) => (
                        <option key={cid} value={cid}>
                          {NOTE_CATEGORIES[cid].code}
                        </option>
                      ))}
                    </select>
                    <select
                      value={quickTag}
                      onChange={(e) => setQuickTag(e.target.value as NoteTag)}
                      className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs font-bold"
                    >
                      {(Object.keys(NOTE_TAGS) as NoteTag[]).map((tk) => (
                        <option key={tk} value={tk}>
                          {isEn ? NOTE_TAGS[tk].labelEn : NOTE_TAGS[tk].labelNe}
                        </option>
                      ))}
                    </select>
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={quickText}
                    onChange={(e) => setQuickText(e.target.value)}
                    placeholder={isEn ? "Write your note..." : "आफ्नो नोट लेख्नुहोस्..."}
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    value={quickComment}
                    onChange={(e) => setQuickComment(e.target.value)}
                    placeholder={isEn ? "Optional exam cue..." : "थप टिप्पणी (ऐच्छिक)..."}
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs"
                  />
                  <button
                    type="submit"
                    className="w-full py-1.5 rounded-lg bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-950 font-extrabold text-xs"
                  >
                    {isEn ? "Save Note" : "नोट सुरक्षित गर्नुहोस्"}
                  </button>
                </form>
              )}
            </div>

            {/* Notes List */}
            <div className="flex-1 overflow-y-auto thin-scroll p-3 space-y-2.5">
              {filteredDrawerNotes.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-center space-y-2 text-xs text-slate-500">
                  <NotebookPen className="w-7 h-7 text-amber-500 mx-auto opacity-75" />
                  <p className="font-bold text-slate-700 dark:text-slate-200">
                    {isEn ? "No notes saved yet" : "अहिलेसम्म कुनै नोट सुरक्षित छैन"}
                  </p>
                  <p>
                    {isEn
                      ? "Highlight any word or sentence while reading and tap 'Save to My Notes' — it will auto-categorize by subject and stay saved locally."
                      : "पढ्दै गर्दा कुनै पनि शब्द वा वाक्य सेलेक्ट (मार्क) गर्नुहोस् र 'My Notes मा सेभ' थिच्नुहोस् — विषयअनुसार स्वतः सुरक्षित हुनेछ।"}
                  </p>
                </div>
              ) : (
                filteredDrawerNotes.map((n) => {
                  const cat = NOTE_CATEGORIES[n.courseId] || NOTE_CATEGORIES.general;
                  const tagInfo = NOTE_TAGS[n.tag] || NOTE_TAGS.general;
                  return (
                    <div
                      key={n.id}
                      className={`rounded-xl border ${cat.border} bg-white dark:bg-slate-900 p-3 space-y-1.5 shadow-2xs`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <div className="flex flex-wrap items-center gap-1">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${cat.badge}`}>
                            {cat.code}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${tagInfo.pill}`}>
                            {isEn ? tagInfo.labelEn : tagInfo.labelNe}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteNote(n.id)}
                          className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                          aria-label="Delete note"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-xs text-slate-800 dark:text-slate-100 leading-relaxed font-medium">
                        “{n.text}”
                      </p>

                      {n.comment && (
                        <p className="text-[11px] text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/30 rounded-lg px-2 py-1">
                          💡 {n.comment}
                        </p>
                      )}

                      <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800">
                        <span className="truncate max-w-[200px]">
                          {n.sourceTitle || n.sourcePath}
                        </span>
                        <Link
                          prefetch={false}
                          href={n.sourcePath}
                          onClick={() => setDrawerOpen(false)}
                          className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-0.5 shrink-0"
                        >
                          {isEn ? "Open" : "खोल्नुहोस्"}
                          <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
