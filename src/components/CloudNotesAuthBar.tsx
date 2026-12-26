"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Cloud,
  CloudOff,
  Loader2,
  LogIn,
  LogOut,
  RefreshCw,
  UserPlus,
} from "lucide-react";
import { useCloudAuth } from "@/lib/cloudSync";
import { useSiteLanguage } from "@/lib/storage";

export function CloudNotesAuthBar({ compact = false }: { compact?: boolean }) {
  const { isEn } = useSiteLanguage();
  const { session, isSignedIn, syncStatus, login, register, logout, syncNow } =
    useCloudAuth();

  const [formOpen, setFormOpen] = useState(false);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    const res =
      mode === "register"
        ? await register(username, password, displayName || username)
        : await login(username, password);
    setSubmitting(false);
    if (!res.ok) {
      setErrorMsg(res.error || "Authentication failed.");
      return;
    }
    setPassword("");
    setFormOpen(false);
  };

  if (isSignedIn && session) {
    const syncedTime = session.lastSyncedISO
      ? new Date(session.lastSyncedISO).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      : null;

    return (
      <div
        className={`rounded-2xl border border-emerald-300/80 dark:border-emerald-800/70 bg-emerald-50/80 dark:bg-emerald-950/35 ${
          compact ? "p-2.5" : "p-3.5 sm:p-4"
        } flex flex-wrap items-center justify-between gap-2`}
      >
        <div className="flex items-center gap-2 min-w-0">
          {syncStatus === "syncing" ? (
            <Loader2 className="w-4 h-4 text-emerald-600 animate-spin shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          )}
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-emerald-950 dark:text-emerald-200 truncate">
              ☁️ {isEn ? "Cloud Synced:" : "क्लाउडमा सुरक्षित:"}{" "}
              <span className="text-emerald-700 dark:text-emerald-300">
                {session.user.displayName} (@{session.user.username})
              </span>
            </div>
            {!compact && (
              <div className="text-[11px] text-emerald-800/80 dark:text-emerald-300/80">
                {syncStatus === "syncing"
                  ? isEn
                    ? "Syncing My Notes, progress & reading timer..."
                    : "मेरा नोट्स, प्रगति र अध्ययन समय सिङ्क हुँदैछ..."
                  : syncedTime
                  ? isEn
                    ? `My Notes, mastery & Water Hourglass synced at ${syncedTime}`
                    : `मेरा नोट्स, प्रगति र जल-घटी समय ${syncedTime} मा सिङ्क भयो`
                  : isEn
                  ? "Auto-sync active across MacBook, iPhone & any device"
                  : "MacBook, iPhone र अन्य डिभाइसमा स्वतः सिङ्क सक्रिय छ"}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => syncNow()}
            disabled={syncStatus === "syncing"}
            className="px-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 text-[11px] font-bold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100/60 inline-flex items-center gap-1"
            title={isEn ? "Sync Now" : "अहिले सिङ्क गर्नुहोस्"}
          >
            <RefreshCw className={`w-3 h-3 ${syncStatus === "syncing" ? "animate-spin" : ""}`} />
            <span>{isEn ? "Sync" : "सिङ्क"}</span>
          </button>
          <button
            type="button"
            onClick={logout}
            className="px-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:text-rose-600 inline-flex items-center gap-1"
          >
            <LogOut className="w-3 h-3" />
            <span>{isEn ? "Sign Out" : "बाहिरिनुहोस्"}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border border-indigo-200 dark:border-indigo-800/70 bg-gradient-to-br from-indigo-50/90 via-white to-sky-50/70 dark:from-indigo-950/40 dark:via-slate-900 dark:to-slate-900 ${
        compact ? "p-2.5 space-y-2" : "p-4 space-y-3"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Cloud className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-indigo-950 dark:text-indigo-200">
              {isEn
                ? "Cloud Sync for My Notes (Free & Optional)"
                : "मेरा नोट्स क्लाउड सिङ्क (निःशुल्क र ऐच्छिक)"}
            </div>
            {!compact && (
              <div className="text-[11px] text-slate-600 dark:text-slate-300">
                {isEn
                  ? "Sign in or create a free account to access your Notes, Reading Progress & Water Hourglass time from MacBook, iPhone, or any device."
                  : "MacBook, iPhone वा जुनसुकै डिभाइसबाट आफ्ना नोट्स, प्रगति र अध्ययन समय पाउन सरल खाता खोल्नुहोस् वा लगइन गर्नुहोस्।"}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setFormOpen((v) => !(v && mode === "login"));
              setErrorMsg(null);
            }}
            className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-extrabold inline-flex items-center gap-1 shadow-2xs"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>{isEn ? "Sign In" : "लगइन"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setFormOpen((v) => !(v && mode === "register"));
              setErrorMsg(null);
            }}
            className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-indigo-300 dark:border-indigo-700 text-indigo-800 dark:text-indigo-200 hover:bg-indigo-50 text-[11px] font-extrabold inline-flex items-center gap-1"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>{isEn ? "Sign Up" : "नयाँ खाता"}</span>
          </button>
        </div>
      </div>

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="pt-2.5 border-t border-indigo-100 dark:border-indigo-900/60 space-y-2.5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={
                isEn ? "Username or email (e.g. anupam)" : "प्रयोगकर्ता नाम वा इमेल (जस्तै: anupam)"
              }
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
            />
            <input
              type="password"
              required
              minLength={6}
              autoComplete={mode === "register" ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={
                isEn ? "Password (min 6 chars)" : "पासवर्ड (कम्तीमा ६ अक्षर)"
              }
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
            />
          </div>

          {mode === "register" && (
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder={
                isEn ? "Display Name (optional, e.g. Anupam)" : "तपाईँको नाम (ऐच्छिक, जस्तै: अनुपम)"
              }
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
            />
          )}

          {errorMsg && (
            <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 px-3 py-1.5 text-[11px] font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
              <CloudOff className="w-3.5 h-3.5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10.5px] text-slate-500 dark:text-slate-400">
              {isEn
                ? "Only applies to My Notes & study sync — the rest of the portal stays open."
                : "लगइन मेरा नोट्सका लागि मात्र हो; बाँकी सबै अध्ययन सामग्री खुलै रहन्छ।"}
            </span>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center gap-1.5"
            >
              {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>
                {mode === "register"
                  ? isEn
                    ? "Create Account & Sync"
                    : "खाता खोल्नुहोस् र सिङ्क गर्नुहोस्"
                  : isEn
                  ? "Sign In & Sync Notes"
                  : "लगइन गरी नोट्स तान्नुहोस्"}
              </span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
