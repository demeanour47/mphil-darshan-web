"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Download,
  NotebookPen,
  Pencil,
  Plus,
  Printer,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  NOTE_CATEGORIES,
  NOTE_TAGS,
  useMyNotes,
  type NoteCategory,
  type NoteTag,
  type UserNote,
} from "@/lib/myNotes";
import { useSiteLanguage } from "@/lib/storage";
import { CloudNotesAuthBar } from "@/components/CloudNotesAuthBar";

const CATEGORY_ORDER: NoteCategory[] = [
  "ep705",
  "ep706",
  "ep707",
  "ep708",
  "ep709",
  "general",
];

export function MyNotesPageClient() {
  const { isEn } = useSiteLanguage();
  const { notes, addNote, updateNote, deleteNote, clearAllNotes, importNotes } =
    useMyNotes();

  const [catFilter, setCatFilter] = useState<"all" | NoteCategory>("all");
  const [tagFilter, setTagFilter] = useState<"all" | NoteTag>("all");
  const [query, setQuery] = useState("");
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  // Add new note form
  const [showNewForm, setShowNewForm] = useState(false);
  const [newCourse, setNewCourse] = useState<NoteCategory>("ep705");
  const [newTag, setNewTag] = useState<NoteTag>("important");
  const [newText, setNewText] = useState("");
  const [newComment, setNewComment] = useState("");

  // Inline editing
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [editComment, setEditComment] = useState("");
  const [editCourse, setEditCourse] = useState<NoteCategory>("ep705");
  const [editTag, setEditTag] = useState<NoteTag>("important");

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes.filter((n) => {
      if (catFilter !== "all" && n.courseId !== catFilter) return false;
      if (tagFilter !== "all" && n.tag !== tagFilter) return false;
      if (q) {
        const hay = `${n.text} ${n.comment} ${n.sourceTitle} ${n.courseId}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [notes, catFilter, tagFilter, query]);

  const grouped = useMemo(() => {
    return CATEGORY_ORDER.map((cid) => ({
      courseId: cid,
      items: filtered.filter((n) => n.courseId === cid),
    })).filter((g) => g.items.length > 0);
  }, [filtered]);

  const flashBanner = (msg: string) => {
    setStatusBanner(msg);
    window.setTimeout(() => setStatusBanner(null), 3500);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;
    addNote({
      courseId: newCourse,
      text: newText,
      comment: newComment,
      tag: newTag,
      sourcePath: newCourse === "general" ? "/notes" : `/courses/${newCourse}`,
      sourceTitle: isEn ? "Personal Study Note" : "व्यक्तिगत अध्ययन नोट",
    });
    setNewText("");
    setNewComment("");
    setShowNewForm(false);
    flashBanner(isEn ? "Note saved locally." : "नोट स्थानीय रूपमा सुरक्षित भयो।");
  };

  const startEdit = (n: UserNote) => {
    setEditingId(n.id);
    setEditText(n.text);
    setEditComment(n.comment);
    setEditCourse(n.courseId);
    setEditTag(n.tag);
  };

  const saveEdit = (id: string) => {
    if (!editText.trim()) return;
    updateNote(id, {
      text: editText.trim(),
      comment: editComment.trim(),
      courseId: editCourse,
      tag: editTag,
    });
    setEditingId(null);
    flashBanner(isEn ? "Note updated." : "नोट अद्यावधिक भयो।");
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(notes, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pragya-kosh-my-notes-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flashBanner(isEn ? "Notes exported as JSON backup." : "नोट्स JSON ब्याकअप डाउनलोड भयो।");
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) {
          flashBanner(isEn ? "Invalid backup file." : "अमान्य ब्याकअप फाइल।");
          return;
        }
        const added = importNotes(parsed as UserNote[]);
        flashBanner(
          isEn
            ? `Imported ${added} new note(s).`
            : `${added} नयाँ नोट आयात गरियो।`
        );
      } catch {
        flashBanner(isEn ? "Could not parse JSON file." : "JSON फाइल पढ्न सकिएन।");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-6">
      {/* Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 text-white p-5 sm:p-7 shadow-lg">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-100">
              <NotebookPen className="w-4 h-4" />
              {isEn
                ? "Personal Study Notebook • Saved Locally"
                : "व्यक्तिगत अध्ययन नोटबुक • स्थानीय रूपमा सुरक्षित"}
            </div>
            <h1 className="text-xl sm:text-3xl font-extrabold leading-tight">
              {isEn
                ? `My Notes (${notes.length} Saved)`
                : `मेरा नोट्स — My Notes (${notes.length} सुरक्षित)`}
            </h1>
            <p className="text-xs sm:text-sm text-amber-50 leading-relaxed">
              {isEn
                ? "Highlight any word or sentence anywhere in EP 705–709, Glossary, or Shlokas and click 'Save to My Notes'. Your notes are automatically categorized by subject and displayed here every time you open the app."
                : "EP 705–709, शब्दकोश वा श्लोक पढ्दा कुनै पनि शब्द वा वाक्य मार्क (सेलेक्ट) गरी 'My Notes मा सेभ' थिच्नुहोस्। तपाईँका नोट्स विषयअनुसार स्वतः वर्गीकृत भई यहाँ सुरक्षित रहन्छन्।"}
            </p>
          </div>

          {/* Action Toolbar */}
          <div className="no-print flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowNewForm((v) => !v)}
              className="px-3.5 py-2 rounded-xl bg-white text-slate-950 font-extrabold text-xs inline-flex items-center gap-1.5 shadow-sm hover:bg-amber-50 transition"
            >
              <Plus className="w-4 h-4" />
              <span>{isEn ? "New Note" : "नयाँ नोट"}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              disabled={notes.length === 0}
              className="px-3 py-2 rounded-xl bg-black/25 hover:bg-black/35 disabled:opacity-40 text-white font-bold text-xs inline-flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{isEn ? "Print / PDF" : "प्रिन्ट / PDF"}</span>
            </button>
            <button
              type="button"
              onClick={handleExport}
              disabled={notes.length === 0}
              className="px-3 py-2 rounded-xl bg-black/25 hover:bg-black/35 disabled:opacity-40 text-white font-bold text-xs inline-flex items-center gap-1.5"
              title={isEn ? "Download JSON Backup" : "ब्याकअप डाउनलोड गर्नुहोस्"}
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isEn ? "Backup" : "ब्याकअप"}</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-2 rounded-xl bg-black/25 hover:bg-black/35 text-white font-bold text-xs inline-flex items-center gap-1.5"
              title={isEn ? "Restore from JSON Backup" : "ब्याकअपबाट आयात गर्नुहोस्"}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{isEn ? "Import" : "आयात"}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>
        </div>
      </div>

      {statusBanner && (
        <div className="no-print rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 px-4 py-2.5 text-xs font-extrabold text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{statusBanner}</span>
        </div>
      )}

      {/* Optional Cloud Sign In / Sign Up Bar (applies ONLY to My Notes & study sync) */}
      <div className="no-print">
        <CloudNotesAuthBar />
      </div>

      {/* Manual New Note Composer */}
      {showNewForm && (
        <form
          onSubmit={handleCreate}
          className="no-print rounded-2xl border border-amber-300 dark:border-amber-700 bg-amber-50/70 dark:bg-amber-950/30 p-4 sm:p-5 space-y-3"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-amber-950 dark:text-amber-200">
              {isEn ? "Write a New Study Note" : "नयाँ अध्ययन नोट लेख्नुहोस्"}
            </h2>
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="p-1 rounded-lg hover:bg-amber-200/50 text-slate-600 dark:text-slate-300"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <select
              value={newCourse}
              onChange={(e) => setNewCourse(e.target.value as NoteCategory)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-bold"
            >
              {CATEGORY_ORDER.map((cid) => (
                <option key={cid} value={cid}>
                  {isEn ? NOTE_CATEGORIES[cid].labelEn : NOTE_CATEGORIES[cid].labelNe}
                </option>
              ))}
            </select>
            <select
              value={newTag}
              onChange={(e) => setNewTag(e.target.value as NoteTag)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-bold"
            >
              {(Object.keys(NOTE_TAGS) as NoteTag[]).map((tk) => (
                <option key={tk} value={tk}>
                  {isEn ? NOTE_TAGS[tk].labelEn : NOTE_TAGS[tk].labelNe}
                </option>
              ))}
            </select>
          </div>
          <textarea
            rows={3}
            required
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder={
              isEn
                ? "Paste or write the key concept, sentence, or Sanskrit sutra..."
                : "मुख्य अवधारणा, वाक्य वा संस्कृत सूत्र लेख्नुहोस्..."
            }
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder={
              isEn
                ? "Personal exam tip or memory cue (optional)..."
                : "आफ्नो परीक्षा टिप वा स्मरण सूत्र (ऐच्छिक)..."
            }
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-950 font-extrabold text-xs"
            >
              {isEn ? "Save to My Notes" : "मेरा नोट्समा सुरक्षित गर्नुहोस्"}
            </button>
          </div>
        </form>
      )}

      {/* Filters & Search */}
      <div className="no-print rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4 space-y-3 shadow-2xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCatFilter("all")}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
              catFilter === "all"
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            }`}
          >
            {isEn ? `All Subjects (${notes.length})` : `सबै विषय (${notes.length})`}
          </button>
          {CATEGORY_ORDER.map((cid) => {
            const count = notes.filter((n) => n.courseId === cid).length;
            const meta = NOTE_CATEGORIES[cid];
            return (
              <button
                key={cid}
                type="button"
                onClick={() => setCatFilter(cid)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
                  catFilter === cid
                    ? `bg-gradient-to-r ${meta.accent} text-white shadow-sm`
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                }`}
              >
                {meta.code} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setTagFilter("all")}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                tagFilter === "all"
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
              }`}
            >
              {isEn ? "All Tags" : "सबै ट्याग"}
            </button>
            {(Object.keys(NOTE_TAGS) as NoteTag[]).map((tk) => (
              <button
                key={tk}
                type="button"
                onClick={() => setTagFilter(tk === tagFilter ? "all" : tk)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                  tagFilter === tk
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : NOTE_TAGS[tk].pill
                }`}
              >
                {isEn ? NOTE_TAGS[tk].labelEn : NOTE_TAGS[tk].labelNe}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isEn ? "Search saved notes..." : "सुरक्षित नोट्स खोज्नुहोस्..."}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              />
            </div>
            {notes.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (
                    window.confirm(
                      isEn
                        ? "Delete ALL saved notes on this device?"
                        : "यस डिभाइसमा सुरक्षित सबै नोट्स मेटाउने हो?"
                    )
                  ) {
                    clearAllNotes();
                  }
                }}
                className="px-2.5 py-1.5 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
              >
                {isEn ? "Clear All" : "सबै मेटाउनुहोस्"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Notes Grouped by Subject */}
      {grouped.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-10 text-center space-y-3">
          <NotebookPen className="w-10 h-10 text-amber-500 mx-auto" />
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
            {notes.length === 0
              ? isEn
                ? "Your Study Notebook Is Ready"
                : "तपाईँको 'मेरा नोट्स' नोटबुक तयार छ"
              : isEn
              ? "No notes match your filter"
              : "फिल्टरमा मिल्ने नोट फेला परेन"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
            {isEn
              ? "Open any course (EP 705–709), Glossary, or Shloka page and highlight any word or sentence — a 'Save to My Notes' button will pop up right above your selection and automatically categorize it by subject."
              : "कुनै पनि विषय (EP 705–709), शब्दकोश वा श्लोक खोली आफूलाई महत्त्वपूर्ण लागेको शब्द वा वाक्य सेलेक्ट (मार्क) गर्नुहोस् — तुरुन्तै 'My Notes मा सेभ' विकल्प देखापर्छ र विषयअनुसार स्वतः सुरक्षित हुन्छ।"}
          </p>
        </div>
      ) : (
        <div className="space-y-7">
          {grouped.map(({ courseId, items }) => {
            const meta = NOTE_CATEGORIES[courseId];
            return (
              <section key={courseId} className="space-y-3">
                <div
                  className={`rounded-2xl bg-gradient-to-r ${meta.accent} text-white px-5 py-3 flex items-center justify-between gap-2 shadow-sm`}
                >
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-white/85">
                      {meta.code} • {items.length} {isEn ? "Saved Notes" : "सुरक्षित नोट्स"}
                    </div>
                    <h2 className="text-base font-extrabold">
                      {isEn ? meta.labelEn : meta.labelNe}
                    </h2>
                  </div>
                  {courseId !== "general" && (
                    <Link
                      prefetch={false}
                      href={`/courses/${courseId}`}
                      className="no-print px-3 py-1 rounded-xl bg-black/25 hover:bg-black/35 text-xs font-bold inline-flex items-center gap-1"
                    >
                      <span>{isEn ? "Open Course" : "विषय खोल्नुहोस्"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {items.map((n) => {
                    const tagInfo = NOTE_TAGS[n.tag] || NOTE_TAGS.general;
                    const isEditing = editingId === n.id;
                    const dt = new Date(n.createdAtISO);

                    return (
                      <article
                        key={n.id}
                        className={`rounded-2xl border ${meta.border} bg-white dark:bg-slate-900 p-4 shadow-2xs flex flex-col justify-between gap-3`}
                      >
                        {isEditing ? (
                          <div className="space-y-2.5">
                            <div className="grid grid-cols-2 gap-2">
                              <select
                                value={editCourse}
                                onChange={(e) => setEditCourse(e.target.value as NoteCategory)}
                                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2 py-1 text-xs font-bold"
                              >
                                {CATEGORY_ORDER.map((cid) => (
                                  <option key={cid} value={cid}>
                                    {NOTE_CATEGORIES[cid].code}
                                  </option>
                                ))}
                              </select>
                              <select
                                value={editTag}
                                onChange={(e) => setEditTag(e.target.value as NoteTag)}
                                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2 py-1 text-xs font-bold"
                              >
                                {(Object.keys(NOTE_TAGS) as NoteTag[]).map((tk) => (
                                  <option key={tk} value={tk}>
                                    {isEn ? NOTE_TAGS[tk].labelEn : NOTE_TAGS[tk].labelNe}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <textarea
                              rows={3}
                              value={editText}
                              onChange={(e) => setEditText(e.target.value)}
                              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs sm:text-sm"
                            />
                            <input
                              type="text"
                              value={editComment}
                              onChange={(e) => setEditComment(e.target.value)}
                              placeholder={isEn ? "Personal remark..." : "व्यक्तिगत टिप्पणी..."}
                              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs"
                            />
                            <div className="flex justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold"
                              >
                                {isEn ? "Cancel" : "रद्द"}
                              </button>
                              <button
                                type="button"
                                onClick={() => saveEdit(n.id)}
                                className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                              >
                                {isEn ? "Save" : "सेभ"}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="space-y-2.5">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${meta.badge}`}>
                                    {meta.code}
                                  </span>
                                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${tagInfo.pill}`}>
                                    {isEn ? tagInfo.labelEn : tagInfo.labelNe}
                                  </span>
                                </div>
                                <div className="no-print flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => startEdit(n)}
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/40"
                                    aria-label="Edit note"
                                  >
                                    <Pencil className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => deleteNote(n.id)}
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                                    aria-label="Delete note"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>

                              <blockquote className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed font-medium border-l-3 border-amber-400 pl-3">
                                “{n.text}”
                              </blockquote>

                              {n.comment && (
                                <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/35 border border-amber-200/70 dark:border-amber-800/50 px-3 py-2 text-xs text-amber-950 dark:text-amber-200">
                                  💡 {n.comment}
                                </div>
                              )}
                            </div>

                            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500">
                              <span className="truncate">
                                {n.sourceTitle || meta.code} •{" "}
                                {dt.toLocaleDateString()}
                              </span>
                              <Link
                                prefetch={false}
                                href={n.sourcePath}
                                className="no-print font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-0.5 shrink-0"
                              >
                                <span>{isEn ? "Source" : "स्रोत खोल्नुहोस्"}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
