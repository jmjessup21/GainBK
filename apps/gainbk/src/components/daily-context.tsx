import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useHydrated } from "@tanstack/react-router";
import {
  DAILY_STORAGE_KEY,
  LEGACY_DAILY_STORAGE_KEY,
  chicagoDateKey,
  isPreviewHost,
  emptyDailyProgress,
  markReadFirst as markReadFirstIn,
  parseDailyProgress,
  parseLegacyResults,
  recordFirstDailyAttempt,
  recordRecall,
  type DailyAttempt,
  type DailyProgress,
  type LegacyResult,
} from "../lib/daily";

type DailyState = {
  ready: boolean;
  todayKey: string;
  progress: DailyProgress;
  /** Results from the previous three-question edition: display only. */
  legacyResults: Record<string, LegacyResult>;
  previewAvailable: boolean;
  previewMode: boolean;
  setPreviewMode: (enabled: boolean) => void;
  saveAttempt: (attempt: DailyAttempt) => void;
  markReadFirst: (date: string) => void;
  saveRecall: (response: string) => void;
  storageError: boolean;
};
const DailyContext = createContext<DailyState | null>(null);

export function DailyProvider({ children }: { children: ReactNode }) {
  const hydrated = useHydrated();
  const [previewAvailable, setPreviewAvailable] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [todayKey, setTodayKey] = useState("");
  const [progress, setProgress] = useState<DailyProgress>(emptyDailyProgress);
  const [legacyResults, setLegacyResults] = useState<Record<string, LegacyResult>>({});
  const [previewMode, setPreview] = useState(false);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    // Same-string updates are skipped by React, so a one-second check costs no re-render
    // until the Chicago calendar date actually changes.
    const refresh = () => setTodayKey(chicagoDateKey(new Date()));
    refresh();
    const timer = window.setInterval(refresh, 1_000);
    const canPreview = isPreviewHost(window.location.hostname, import.meta.env.DEV);
    setPreviewAvailable(canPreview);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    window.addEventListener("pageshow", refresh);
    try {
      setProgress(parseDailyProgress(localStorage.getItem(DAILY_STORAGE_KEY)));
      setLegacyResults(parseLegacyResults(localStorage.getItem(LEGACY_DAILY_STORAGE_KEY)));
      if (canPreview && new URLSearchParams(window.location.search).get("preview") === "all")
        setPreview(true);
    } catch {
      setStorageError(true);
    }
    setLoaded(true);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);

  const setPreviewMode = useCallback(
    (enabled: boolean) => {
      if (!previewAvailable) return;
      setPreview(enabled);
      const url = new URL(window.location.href);
      if (enabled) url.searchParams.set("preview", "all");
      else url.searchParams.delete("preview");
      window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
    },
    [previewAvailable],
  );

  // Every write goes through here, so Preview Mode can never reach saved progress.
  const update = useCallback(
    (change: (current: DailyProgress) => DailyProgress) => {
      if (previewMode) return;
      setProgress((current) => {
        const next = change(current);
        if (next !== current) {
          try {
            localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(next));
          } catch {
            setStorageError(true);
          }
        }
        return next;
      });
    },
    [previewMode],
  );

  const saveAttempt = useCallback(
    (attempt: DailyAttempt) => update((current) => recordFirstDailyAttempt(current, attempt)),
    [update],
  );
  const markReadFirst = useCallback(
    (date: string) => update((current) => markReadFirstIn(current, date, new Date().toISOString())),
    [update],
  );
  const saveRecall = useCallback(
    (response: string) =>
      update((current) =>
        recordRecall(current, chicagoDateKey(new Date()), response, new Date().toISOString()),
      ),
    [update],
  );

  return (
    <DailyContext.Provider
      value={{
        ready: hydrated && loaded,
        todayKey,
        progress,
        legacyResults,
        previewAvailable,
        previewMode,
        setPreviewMode,
        saveAttempt,
        markReadFirst,
        saveRecall,
        storageError,
      }}
    >
      {children}
    </DailyContext.Provider>
  );
}

export function useDaily() {
  const value = useContext(DailyContext);
  if (!value) throw new Error("DailyProvider is required");
  return value;
}
