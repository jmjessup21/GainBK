import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useHydrated } from "@tanstack/react-router";
import {
  emptyProgress,
  parseProgress,
  recordFirstAttempt,
  STORAGE_KEY,
  type Attempt,
  type Chapter,
  type Progress,
} from "../lib/weekly";
export type Phase = "overview" | "lesson" | "correction" | "result";
type WeeklyState = {
  ready: boolean;
  progress: Progress;
  phase: Phase;
  setPhase: (phase: Phase) => void;
  result: Attempt | null;
  setResult: (result: Attempt | null) => void;
  save: (chapter: Chapter, attempt: Attempt) => void;
  storageError: boolean;
};
const Context = createContext<WeeklyState | null>(null);
export function WeeklyProvider({ children }: { children: ReactNode }) {
  const hydrated = useHydrated();
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [phase, setPhase] = useState<Phase>("overview");
  const [result, setResult] = useState<Attempt | null>(null);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try {
      setProgress(parseProgress(localStorage.getItem(STORAGE_KEY)));
    } catch {
      setStorageError(true);
    }
    setLoaded(true);
  }, []);
  function save(chapter: Chapter, attempt: Attempt) {
    const next = recordFirstAttempt(progress, chapter, attempt);
    setProgress(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      setStorageError(true);
    }
  }
  return (
    <Context.Provider
      value={{
        ready: hydrated && loaded,
        progress,
        phase,
        setPhase,
        result,
        setResult,
        save,
        storageError,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useWeekly() {
  const value = useContext(Context);
  if (!value) throw new Error("WeeklyProvider is required");
  return value;
}
