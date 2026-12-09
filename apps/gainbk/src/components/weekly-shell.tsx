import { Link, useLocation } from "@tanstack/react-router";
import { BookOpen, Archive, BarChart3, CalendarDays, Eye, Gamepad2, Moon, Sun } from "lucide-react";
import { useWeekly } from "./weekly-context";
import { useDaily } from "./daily-context";
import { useEffect, useState, type ReactNode } from "react";
import { applyTheme, readTheme, type ThemeMode } from "../lib/theme";

export function WeeklyShell({ children }: { children: ReactNode }) {
  const { phase, storageError } = useWeekly();
  const { previewAvailable, previewMode, setPreviewMode, storageError: dailyStorageError } = useDaily();
  const path = useLocation({ select: (location) => location.pathname });
  const testing = path === "/bonus" && phase === "correction";
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="wordmark" aria-label="GainBK Daily home">
            <span className="brand-ball" aria-hidden="true"><span /></span>
            <span>GAIN<span className="brand-orange">BK</span><small>DAILY</small></span>
          </Link>
          <nav aria-label="Main navigation">
            <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "nav-active", "aria-current": "page" }}><CalendarDays size={16} /><span>Daily<span className="nav-long"> Challenge</span></span></Link>
            <Link to="/archive" activeProps={{ className: "nav-active", "aria-current": "page" }}><Archive size={16} />Archive</Link>
            <Link to="/progress" activeProps={{ className: "nav-active", "aria-current": "page" }}><BarChart3 size={16} />My Progress</Link>
            {/* Hidden during the Bonus correction, as the arcade link always was. */}
            {!testing && <Link to="/arcade" activeProps={{ className: "nav-active", "aria-current": "page" }}><Gamepad2 size={16} />Arcade</Link>}
            <Link to="/bonus" activeProps={{ className: "nav-active", "aria-current": "page" }}><BookOpen size={16} /><span>Bonus<span className="nav-long"> lesson</span></span></Link>
          </nav>
          {testing && <span className="quiet-label">RECALL MODE</span>}
          <ThemeToggle />
        </div>
        {previewAvailable && !testing && (
          <div className={`preview-control ${previewMode ? "is-preview" : ""}`}>
            <div><Eye size={17} /><span><strong>{previewMode ? "PREVIEW MODE" : "OWNER PLAYTEST"}</strong>{previewMode ? "All 24 dates unlocked. Results are not saved or added to progress." : "Unlock all December dates in Lovable Preview. Off by default; playtests never affect saved scores."}</span></div>
            <button type="button" className="button button-outline" aria-pressed={previewMode} onClick={() => setPreviewMode(!previewMode)}>{previewMode ? "Turn off Preview Mode" : "Preview all dates"}</button>
          </div>
        )}
      </header>
      <main id="main-content" className="main-content">
        {(storageError || dailyStorageError) && <p className="storage-warning" role="status">This browser can’t save progress. You can still play, but results may not survive a reload.</p>}
        {children}
      </main>
      <footer className="site-footer">
        <div>
          <span className="footer-brand">GAINBK <span>DAILY</span></span>
          <p>One date. A little history. A different perspective on the game.</p>
          <details className="install-hint">
            <summary>Add GainBK to your phone’s home screen</summary>
            <p><strong>iPhone or iPad (Safari):</strong> tap Share, then “Add to Home Screen”.</p>
            <p><strong>Android (Chrome):</strong> open the ⋮ menu, then “Add to Home screen” or “Install app”.</p>
            <p>It opens like an app but still needs an internet connection. Scores stay on the device and browser you play in.</p>
          </details>
        </div>
        <span className="footer-note">INDEPENDENT FAN PROJECT<br />Not affiliated with the NBA. No accounts. No pressure.</span>
      </footer>
    </>
  );
}

function ThemeToggle() {
  // Starts as light (matches the server); the real choice is read after the page wakes up.
  const [mode, setMode] = useState<ThemeMode>("light");
  useEffect(() => setMode(readTheme()), []);
  const choose = (next: ThemeMode) => {
    applyTheme(next);
    setMode(next);
  };
  return (
    <div className="theme-toggle" role="group" aria-label="Color theme">
      <button type="button" data-mode="light" aria-pressed={mode === "light"} aria-label="Light theme" onClick={() => choose("light")}>
        <Sun size={15} aria-hidden="true" /><span>Light</span>
      </button>
      <button type="button" data-mode="dark" aria-pressed={mode === "dark"} aria-label="Dark theme" onClick={() => choose("dark")}>
        <Moon size={15} aria-hidden="true" /><span>Dark</span>
      </button>
    </div>
  );
}
