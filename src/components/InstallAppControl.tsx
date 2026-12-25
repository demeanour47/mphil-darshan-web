"use client";

import React, { useEffect, useState } from "react";
import { Download, Laptop, Share, Smartphone, X } from "lucide-react";
import { useSiteLanguage } from "@/lib/storage";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function InstallAppControl() {
  const { isEn } = useSiteLanguage();
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    // Register service worker for standalone PWA & offline caching
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((window.navigator as { standalone?: boolean }).standalone);
    setIsStandalone(standalone);

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setDeferredPrompt(null);
      setIsStandalone(true);
      setModalOpen(false);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  // Hide install button once already running inside the installed Mac/iPhone app
  if (isStandalone) return null;

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setDeferredPrompt(null);
      }
      return;
    }
    setModalOpen(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        className="flex items-center gap-1 px-2 py-1.5 rounded-xl border border-amber-300 dark:border-amber-700/80 bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-900/60 text-amber-900 dark:text-amber-200 text-[11px] font-extrabold transition-colors shrink-0"
        title={
          isEn
            ? "Install as MacBook / iPhone App"
            : "MacBook र iPhone मा App को रूपमा Install गर्नुहोस्"
        }
      >
        <Download className="w-3.5 h-3.5" />
        <span className="hidden lg:inline">{isEn ? "Install App" : "App"}</span>
      </button>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-w-md w-full rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 text-white px-5 py-4 flex items-center justify-between">
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-100">
                  {isEn ? "Install Standalone App" : "Standalone App स्थापना"}
                </div>
                <h3 className="text-base font-extrabold">
                  {isEn ? "Install प्रज्ञा-कोश on iPhone & Mac" : "iPhone र MacBook मा App बनाउनुहोस्"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg bg-black/25 hover:bg-black/40 text-white"
                aria-label="Close install guide"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
              {/* iPhone 11 Safari Instructions */}
              <div className="rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/60 dark:bg-indigo-950/30 p-3.5 space-y-1.5">
                <div className="flex items-center gap-2 font-extrabold text-indigo-900 dark:text-indigo-200">
                  <Smartphone className="w-4 h-4 text-indigo-600" />
                  <span>{isEn ? "On iPhone 11 (Safari)" : "iPhone 11 मा (Safari ब्राउजर)"}</span>
                </div>
                <ol className="list-decimal pl-5 space-y-1 text-xs leading-relaxed">
                  <li>
                    {isEn ? (
                      <>
                        Open this website in <b>Safari</b> on your iPhone 11.
                      </>
                    ) : (
                      <>
                        आफ्नो iPhone 11 को <b>Safari</b> मा यो वेबसाइट खोल्नुहोस्।
                      </>
                    )}
                  </li>
                  <li>
                    {isEn ? (
                      <>
                        Tap the <b>Share</b> icon (<Share className="w-3.5 h-3.5 inline -mt-0.5" />) at the bottom bar.
                      </>
                    ) : (
                      <>
                        तलको बारमा रहेको <b>Share</b> आइकन (<Share className="w-3.5 h-3.5 inline -mt-0.5" />) मा ट्याप गर्नुहोस्।
                      </>
                    )}
                  </li>
                  <li>
                    {isEn ? (
                      <>
                        Scroll down and tap <b>Add to Home Screen</b> → <b>Add</b>.
                      </>
                    ) : (
                      <>
                        तल स्क्रोल गरी <b>Add to Home Screen</b> → <b>Add</b> मा ट्याप गर्नुहोस्।
                      </>
                    )}
                  </li>
                </ol>
              </div>

              {/* MacBook Instructions */}
              <div className="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/60 dark:bg-amber-950/30 p-3.5 space-y-1.5">
                <div className="flex items-center gap-2 font-extrabold text-amber-900 dark:text-amber-200">
                  <Laptop className="w-4 h-4 text-amber-600" />
                  <span>{isEn ? "On MacBook (Safari or Chrome)" : "MacBook मा (Safari वा Chrome)"}</span>
                </div>
                <ol className="list-decimal pl-5 space-y-1 text-xs leading-relaxed">
                  <li>
                    {isEn ? (
                      <>
                        <b>Safari:</b> Menu bar → <b>File → Add to Dock...</b>
                      </>
                    ) : (
                      <>
                        <b>Safari:</b> माथिको मेनुमा <b>File → Add to Dock...</b> थिच्नुहोस्।
                      </>
                    )}
                  </li>
                  <li>
                    {isEn ? (
                      <>
                        <b>Chrome / Brave:</b> Click the <b>Install</b> icon in the address bar (or ⋮ → <b>Save and Share → Install page as app</b>).
                      </>
                    ) : (
                      <>
                        <b>Chrome / Brave:</b> ठेगाना बारको <b>Install</b> आइकन क्लिक गर्नुहोस् (वा ⋮ → <b>Install page as app</b>)।
                      </>
                    )}
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
