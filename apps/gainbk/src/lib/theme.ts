// Light/Dark choice for this browser. Kept in its own key, apart from quiz progress and Preview Mode.
export type ThemeMode = "light" | "dark";
export const THEME_STORAGE_KEY = "gainbk:theme:v1";

export function parseTheme(raw: string | null | undefined): ThemeMode {
  return raw === "dark" ? "dark" : "light";
}

/** The mode currently shown, read from the page itself so it works even when storage is blocked. */
export function readTheme(): ThemeMode {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

/** Switches the page now; saving is best-effort, so a blocked storage still switches for this visit. */
export function applyTheme(mode: ThemeMode): void {
  document.documentElement.classList.toggle("dark", mode === "dark");
  try {
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // In-session only.
  }
}

export const THEME_INIT_SCRIPT = `try{if(localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})==="dark")document.documentElement.classList.add("dark")}catch(e){}`;
