import { beforeEach, describe, expect, it, vi } from "vitest";
import { applyTheme, parseTheme, readTheme, THEME_STORAGE_KEY } from "../lib/theme";
import { DAILY_STORAGE_KEY } from "../lib/daily";

describe("Light/Dark theme", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark");
  });

  it("defaults to light without a saved choice or with an unknown value", () => {
    expect(parseTheme(null)).toBe("light");
    expect(parseTheme("sepia")).toBe("light");
    expect(parseTheme("dark")).toBe("dark");
    expect(readTheme()).toBe("light");
  });

  it("saves the choice under its own key, apart from quiz progress", () => {
    localStorage.setItem(DAILY_STORAGE_KEY, "progress");
    applyTheme("dark");
    expect(readTheme()).toBe("dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    expect(THEME_STORAGE_KEY).not.toBe(DAILY_STORAGE_KEY);
    expect(localStorage.getItem(DAILY_STORAGE_KEY)).toBe("progress");
    applyTheme("light");
    expect(readTheme()).toBe("light");
  });

  it("still switches for the visit when storage is blocked", () => {
    const spy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    applyTheme("dark");
    expect(readTheme()).toBe("dark");
    spy.mockRestore();
  });
});
