"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  Check,
  Copy,
  FileText,
  KeyRound,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import type { CourseId } from "@/types/mphil";
import { RichTextInline } from "@/components/RichTextInline";
import { useSiteLanguage } from "@/lib/storage";

interface ChatSourcePill {
  id: string;
  courseId: CourseId;
  badge: string;
  title: string;
  href: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  sources?: ChatSourcePill[];
  engine?: string;
}

const STARTER_PROMPTS_NE: Record<CourseId | "all", string[]> = {
  all: [
    "सत्कार्यवाद र असत्कार्यवादको मुख्य अन्तर बुझाइदिनुहोस्",
    "प्रतीत्यसमुत्पाद (१२ निदान) १२ अङ्कमा कसरी लेख्ने?",
    "What is the difference between Review and Research Article?",
    "भाट्ट र प्रभाकर मीमांसाका ५ मुख्य मतभेद बताउनुहोस्",
  ],
  ep705: [
    "सत्कार्यवादका ५ तर्क (सां.का. ९) सरल भाषामा बुझाइदिनुहोस्",
    "साङ्ख्यको २५ तत्त्व र योगको २६ तत्त्व कसरी जोडिन्छ?",
    "पञ्चक्लेश र अष्टाङ्ग योगको सामाजिक उपयोग बताउनुहोस्",
  ],
  ep706: [
    "पीलुपाकवाद र पिठरपाकवाद बीच के अन्तर छ?",
    "सद्हेतु र ५ हेत्वाभास उदाहरणसहित बुझाइदिनुहोस्",
    "वैशेषिकका ७ पदार्थ र न्यायका १६ पदार्थ कसरी समाहित हुन्छन्?",
  ],
  ep707: [
    "अभिहितान्वयवाद र अन्विताभिधानवादको अन्तर के हो?",
    "अद्वैत वेदान्तको पञ्चीकरण (१/२ + ४×१/८) र अध्यास बुझाइदिनुहोस्",
    "रामानुजको सप्तविधा अनुपपत्ति र विशिष्टाद्वैतको सार लेख्नुहोस्",
  ],
  ep708: [
    "चार्वाकको भूतचैतन्यवाद र अनुमान खण्डन किन महत्त्वपूर्ण छ?",
    "जैन सप्तभङ्गी स्याद्वादका ७ वाक्य उदाहरणसहित बुझाइदिनुहोस्",
    "बौद्ध ४ शाखा (वैभाषिक–सौत्रान्तिक–योगाचार–माध्यमिक) तुलना गर्नुहोस्",
    "काश्मीर शैव ३६ तत्त्व र बोन जोङ्चेनको परिचय दिनुहोस्",
  ],
  ep709: [
    "Explain IMRaD structure for a 12-mark manuscript answer",
    "How do Impact Factor (JIF), SJR, AIS, and H-Index differ?",
    "Write a complete Question 3 Seminar Brochure checklist",
    "प्रुफरिडिङ र साहित्यिक चोरी (Plagiarism) बाट बच्ने उपाय बताउनुहोस्",
  ],
};

const STARTER_PROMPTS_EN: Record<CourseId | "all", string[]> = {
  all: [
    "Explain the key difference between Satkaryavada and Asatkaryavada",
    "How to structure a 12-mark answer on Dependent Origination (Pratityasamutpada)?",
    "What is the difference between a Review Article and a Research Article?",
    "List 5 major differences between Bhatta and Prabhakara Mimamsa",
  ],
  ep705: [
    "Explain the 5 arguments of Satkaryavada (Sankhya Karika 9) in simple words",
    "How do Sankhya's 25 Tattvas connect with Yoga's 26 Tattvas?",
    "Explain the 5 Kleshas and social relevance of Ashtanga Yoga",
  ],
  ep706: [
    "What is the difference between Pilupaka and Pindapaka (Pitharapaka)?",
    "Explain a valid reason (Sadhetu) vs 5 fallacies (Hetvabhasas) with examples",
    "How are Vaisheshika's 7 Padarthas and Nyaya's 16 Padarthas reconciled?",
  ],
  ep707: [
    "Distinguish Abhihitanvayavada from Anvitabhidhanavada in simple terms",
    "Explain Advaita's Panchikarana (1/2 + 4 x 1/8) and Adhyasa",
    "Summarize Ramanuja's Sapta-vidha Anupapatti and Vishishtadvaita",
  ],
  ep708: [
    "Why are Carvaka's Bhutachaitanyavada and refutation of Anumana significant?",
    "Explain Jaina 7-fold Syadvada (Saptabhangi) with the clay-pot example",
    "Compare the 4 Buddhist schools: Vaibhashika, Sautrantika, Yogacara, Madhyamika",
    "Introduce Kashmiri Shaiva 36 Tattvas and Bon Dzogchen philosophy",
  ],
  ep709: [
    "Explain IMRaD structure for a 12-mark manuscript answer",
    "How do Impact Factor (JIF), SJR, AIS, and H-Index differ?",
    "Write a complete Question 3 Seminar Brochure checklist",
    "How do proofreading and ethical paraphrasing prevent plagiarism?",
  ],
};

function inferCourseFromPath(pathname: string | null): CourseId | "all" {
  if (!pathname) return "all";
  const match = pathname.match(/\/courses\/(ep70[5-9])/);
  if (match) return match[1] as CourseId;
  return "all";
}

function FormattedReplyBody({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);
  return (
    <div className="space-y-2 text-xs sm:text-[13px] leading-relaxed text-slate-800 dark:text-slate-100">
      {blocks.map((block, bIdx) => {
        const lines = block.split("\n").filter((l) => l.trim().length > 0);
        const isBulletList = lines.length > 0 && lines.every((l) => /^[-*•\d]+[.)]?\s+/.test(l.trim()));
        if (isBulletList) {
          return (
            <ul key={bIdx} className="space-y-1 pl-3 border-l-2 border-indigo-200 dark:border-indigo-800">
              {lines.map((ln, li) => (
                <li key={li}>
                  <RichTextInline text={ln.trim()} />
                </li>
              ))}
            </ul>
          );
        }
        return (
          <div key={bIdx} className="space-y-1">
            {lines.map((ln, li) => (
              <p key={li}>
                <RichTextInline text={ln} />
              </p>
            ))}
          </div>
        );
      })}
    </div>
  );
}

export function DarshanChatbot() {
  const pathname = usePathname();
  const inferredScope = inferCourseFromPath(pathname);
  const { lang, isEn } = useSiteLanguage();

  const [open, setOpen] = useState(false);
  const [overrideScope, setOverrideScope] = useState<CourseId | "all" | null>(null);
  const [mode, setMode] = useState<"study" | "exam_answer">("study");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [pinRequired, setPinRequired] = useState(false);
  const [pinValue, setPinValue] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const endRef = useRef<HTMLDivElement | null>(null);
  const msgSeqRef = useRef(0);
  const activeScope = overrideScope ?? inferredScope;

  const sendMessage = async (customText?: string) => {
    const q = (customText ?? input).trim();
    if (!q || loading) return;

    msgSeqRef.current += 1;
    const userMsg: ChatMessage = {
      id: `u-${msgSeqRef.current}`,
      role: "user",
      text: q,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!customText) setInput("");
    setErrorMsg(null);
    setLoading(true);

    setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 40);

    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (pinValue.trim()) {
        headers["x-chat-pin"] = pinValue.trim();
      }

      const res = await fetch("/api/darshan-chat", {
        method: "POST",
        headers,
        body: JSON.stringify({
          message: q,
          courseScope: activeScope,
          mode,
          preferredLang: lang,
          history: messages.slice(-6).map((m) => ({
            role: m.role,
            content: m.text,
          })),
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        sources?: ChatSourcePill[];
        engine?: string;
        error?: string;
        pinRequired?: boolean;
      };

      if (res.status === 401 && data.pinRequired) {
        setPinRequired(true);
        setErrorMsg(isEn ? "Access PIN required." : "प्रवेश पासकोड (Access PIN) आवश्यक छ।");
        setMessages((prev) => prev.slice(0, -1));
        setInput(q);
        return;
      }

      if (!res.ok || !data.reply) {
        setErrorMsg(
          data.error ||
            (isEn
              ? "Unable to fetch answer right now. Please try again."
              : "अहिले उत्तर प्राप्त गर्न सकिएन। कृपया पुनः प्रयास गर्नुहोस्।")
        );
        return;
      }

      setPinRequired(false);
      msgSeqRef.current += 1;
      const botMsg: ChatMessage = {
        id: `a-${msgSeqRef.current}`,
        role: "assistant",
        text: data.reply,
        sources: Array.isArray(data.sources) ? data.sources.slice(0, 4) : [],
        engine: data.engine,
      };
      setMessages((prev) => [...prev, botMsg]);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 60);
    } catch {
      setErrorMsg(
        isEn
          ? "Network connection interrupted. Please check internet and retry."
          : "नेटवर्क सम्पर्क विच्छेद भयो। कृपया इन्टरनेट जाँचेर पुनः प्रयास गर्नुहोस्।"
      );
    } finally {
      setLoading(false);
    }
  };

  const copyReply = (id: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    }
  };

  return (
    <div className="no-print">
      {/* Floating Trigger Button — safely clears mobile bottom dock + iPhone 11 home indicator */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-5 right-3 sm:right-5 z-50 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-rose-600 text-white font-extrabold text-xs sm:text-sm shadow-xl hover:scale-[1.03] active:scale-95 touch-manipulation transition-all flex items-center gap-1.5 sm:gap-2 border border-white/25"
          aria-label="Open Darshan AI Assistant"
        >
          <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
          <span>{isEn ? "AI Tutor" : "AI सहायक"}</span>
        </button>
      )}

      {/* Slide-Up Responsive Chat Panel */}
      {open && (
        <div
          className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-5 right-2 left-2 sm:left-auto sm:right-5 sm:w-[440px] z-50 rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 shadow-2xl flex flex-col overflow-hidden max-h-[72vh] sm:max-h-[82vh]"
          role="dialog"
          aria-label="Darshan AI Tutor Chatbot"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 text-white p-3.5 sm:p-4 space-y-2.5 shrink-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-amber-300" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-extrabold truncate">
                    {isEn ? "Darshan AI Tutor (EP 705–709)" : "दर्शन AI गुरु (EP 705–709)"}
                  </div>
                  <div className="text-[10.5px] text-slate-300 truncate">
                    {isEn
                      ? "Grounded in syllabus, shlokas & 2082 question bank"
                      : "पाठ्यक्रम, श्लोक र २०८२ प्रश्नबैंकमा आधारित सहायक"}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setMessages([]);
                      setErrorMsg(null);
                    }}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200"
                    title={isEn ? "New conversation" : "नयाँ संवाद थाल्नुहोस्"}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                  aria-label="Close chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Course Scope + Study vs Exam Mode Controls */}
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <select
                value={activeScope}
                onChange={(e) => setOverrideScope(e.target.value as CourseId | "all")}
                aria-label="Select course scope"
                className="rounded-xl bg-white/15 border border-white/20 px-2.5 py-1 text-white font-bold outline-none"
              >
                <option value="all" className="text-slate-900">
                  {isEn ? "All Papers (EP 705–709)" : "सबै विषय (EP 705–709)"}
                </option>
                <option value="ep705" className="text-slate-900">
                  {isEn ? "EP 705 (Sankhya–Yoga)" : "EP 705 (साङ्ख्य–योग)"}
                </option>
                <option value="ep706" className="text-slate-900">
                  {isEn ? "EP 706 (Nyaya–Vaisheshika)" : "EP 706 (न्याय–वैशेषिक)"}
                </option>
                <option value="ep707" className="text-slate-900">
                  {isEn ? "EP 707 (Mimamsa–Vedanta)" : "EP 707 (मीमांसा–वेदान्त)"}
                </option>
                <option value="ep708" className="text-slate-900">
                  {isEn ? "EP 708 (Carvaka–Jaina–Bauddha–Shaiva)" : "EP 708 (चार्वाक–जैन–बौद्ध–शैव)"}
                </option>
                <option value="ep709" className="text-slate-900">EP 709 (Writing &amp; Pub.)</option>
              </select>

              <div className="flex rounded-xl bg-black/30 p-0.5 border border-white/15">
                <button
                  type="button"
                  onClick={() => setMode("study")}
                  className={`px-2 py-1 rounded-lg font-bold flex items-center gap-1 ${
                    mode === "study" ? "bg-amber-400 text-slate-950" : "text-slate-200"
                  }`}
                >
                  <BookOpen className="w-3 h-3" /> {isEn ? "Simple Explain" : "सरल व्याख्या"}
                </button>
                <button
                  type="button"
                  onClick={() => setMode("exam_answer")}
                  className={`px-2 py-1 rounded-lg font-bold flex items-center gap-1 ${
                    mode === "exam_answer" ? "bg-emerald-400 text-slate-950" : "text-slate-200"
                  }`}
                >
                  <FileText className="w-3 h-3" /> {isEn ? "Exam Format" : "परीक्षा ढाँचा"}
                </button>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 thin-scroll bg-slate-50/70 dark:bg-slate-900/60">
            {messages.length === 0 ? (
              <div className="space-y-3">
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  {isEn ? (
                    <>
                      🙏 Namaste! I am your grounded study assistant for <b>RJU M.Phil. Semester II (EP 705–709)</b>, trained on the full syllabus, Sanskrit shlokas, 2082 Question Bank, and Cheating Codes. Ask anything in Simple English or Nepali:
                    </>
                  ) : (
                    <>
                      🙏 नमस्ते! म <b>RJU M.Phil. Semester II (EP 705–709)</b> को सम्पूर्ण पाठ्यक्रम,
                      संस्कृत श्लोक, २०८२ प्रश्नबैंक र चिटिङ कोडमा आधारित सहायक हुँ। नेपाली वा English
                      जुनसुकै भाषामा प्रश्न सोध्नुहोस् :
                    </>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 px-1">
                    {isEn ? "Quick Sample Questions (Tap to ask):" : "त्वरित प्रश्न उदाहरण (Tap to ask):"}
                  </div>
                  {(isEn ? STARTER_PROMPTS_EN : STARTER_PROMPTS_NE)[activeScope].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="w-full text-left px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-200/80 dark:border-indigo-800/60 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-xs font-semibold text-slate-800 dark:text-slate-200 transition flex items-center justify-between gap-2"
                    >
                      <span>{prompt}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${
                    m.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 shadow-2xs ${
                      m.role === "user"
                        ? "bg-indigo-600 text-white text-xs sm:text-[13px] font-medium"
                        : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full"
                    }`}
                  >
                    {m.role === "user" ? (
                      <p className="whitespace-pre-wrap leading-relaxed">{m.text}</p>
                    ) : (
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 pb-1 border-b border-slate-100 dark:border-slate-800">
                          <span className="text-[10.5px] font-extrabold text-indigo-700 dark:text-indigo-300">
                            {m.engine === "ai-tutor"
                              ? isEn
                                ? "✨ AI Tutor Explanation"
                                : "✨ AI गुरु व्याख्या"
                              : isEn
                                ? "📘 Verified Course Excerpts"
                                : "📘 पाठ्यक्रम प्रमाणित सन्दर्भ"}
                          </span>
                          <button
                            type="button"
                            onClick={() => copyReply(m.id, m.text)}
                            className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                            title="Copy response"
                          >
                            {copiedId === m.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>

                        <FormattedReplyBody text={m.text} />

                        {m.sources && m.sources.length > 0 && (
                          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              {isEn ? "Related Lesson / Shloka Sources:" : "सम्बन्धित पाठ / श्लोक सन्दर्भ :"}
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {m.sources.map((src) => (
                                <Link
                                  key={src.id}
                                  href={src.href}
                                  onClick={() => setOpen(false)}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800/60 text-[10.5px] font-bold text-indigo-800 dark:text-indigo-200 hover:bg-indigo-100 transition max-w-full"
                                >
                                  <span className="truncate max-w-[230px]">
                                    {src.badge}: {src.title}
                                  </span>
                                  <ArrowUpRight className="w-3 h-3 shrink-0" />
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}

            {loading && (
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300 px-2 py-1">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" />
                <span>
                  {isEn
                    ? "Searching syllabus & canonical texts to craft reply..."
                    : "पाठ्यक्रम र मूल ग्रन्थ खोजी उत्तर तयार पार्दै छ..."}
                </span>
              </div>
            )}

            {errorMsg && (
              <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-2.5 text-xs font-semibold text-rose-800 dark:text-rose-200">
                {errorMsg}
              </div>
            )}

            {pinRequired && (
              <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 p-2.5 space-y-1.5">
                <div className="text-[11px] font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1">
                  <KeyRound className="w-3.5 h-3.5" /> {isEn ? "Enter Access PIN:" : "Access PIN राख्नुहोस् :"}
                </div>
                <input
                  type="password"
                  value={pinValue}
                  onChange={(e) => setPinValue(e.target.value)}
                  placeholder="Enter access PIN..."
                  className="w-full rounded-lg border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs"
                />
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-2.5 sm:p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1200}
              placeholder={
                isEn
                  ? "Ask any Darshan, Shloka, or EP 709 question..."
                  : "कुनै दर्शन, श्लोक वा EP 709 प्रश्न सोध्नुहोस्..."
              }
              className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-45 text-white transition shrink-0"
              aria-label="Send query"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
