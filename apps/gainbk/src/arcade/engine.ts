// Runs the vendored GainBK arcade (see vendor/SOURCE.md) inside one element of this app.
// The original scripts are loaded as text and executed unmodified with a small stand-in for
// the page globals they use, so they only ever touch the Arcade element, never the app shell.
import matcherSrc from "./vendor/matcher.js?raw";
import teamsSrc from "./vendor/teams.js?raw";
import quizzesSrc from "./vendor/quizzes.js?raw";
import homeSrc from "./vendor/home.js?raw";
import appSrc from "./vendor/app.js?raw";

export const ARCADE_SOURCE_SHA = "744c1d656fe986ebeccfb3aab09accbd3c245bf5";
/** Storage keys used by the original engine; listed here only so other code can avoid them. */
export const ARCADE_BEST_KEY = "gainbk_best_v2";
export const ARCADE_LOG_KEY = "gainbk_test_log_v1";

export type ArcadeAnswer = { name: string; aliases?: string[]; allowLastName?: boolean };
export type ArcadeQuiz = {
  id: string;
  league: string;
  template: string;
  category?: string;
  title: string;
  prompt: string;
  timeLimitSec: number;
  asOf: string;
  status: string;
  slots: { label: string; team?: string; stat?: string; answer: ArcadeAnswer }[];
};
export type ArcadeMatcher = {
  normalize: (value: string) => string;
  match: (guess: string, answers: ArcadeAnswer[]) => string[];
};
type Scope = Record<string, unknown>;
type Globals = {
  document?: unknown;
  history?: unknown;
  location?: unknown;
  setInterval?: unknown;
  clearInterval?: unknown;
  setTimeout?: unknown;
  clearTimeout?: unknown;
};

const PARAMS = [
  "window",
  "module",
  "document",
  "history",
  "location",
  "setInterval",
  "clearInterval",
  "setTimeout",
  "clearTimeout",
] as const;

function run(source: string, scope: Scope, globals: Globals = {}) {
  // The scripts are first-party files bundled with the app, not user input.
  const fn = new Function(...PARAMS, source);
  fn.call(
    scope,
    scope,
    undefined,
    globals.document,
    globals.history,
    globals.location,
    globals.setInterval,
    globals.clearInterval,
    globals.setTimeout,
    globals.clearTimeout,
  );
}

/** The original quiz data and answer matcher, without touching the page. */
export function loadArcadeLibrary(): {
  quizzes: ArcadeQuiz[];
  matcher: ArcadeMatcher;
  teams: Record<string, { name: string; color: string }>;
  build: string;
} {
  const scope: Scope = {};
  run(matcherSrc, scope);
  run(teamsSrc, scope);
  run(quizzesSrc, scope);
  return {
    quizzes: scope["GAINBK_QUIZZES"] as ArcadeQuiz[],
    matcher: scope["GainBKMatcher"] as ArcadeMatcher,
    teams: scope["GAINBK_TEAMS"] as Record<string, { name: string; color: string }>,
    build: String(scope["GAINBK_BUILD"] ?? ""),
  };
}

export type ArcadeHost = {
  /** Quiz id to open straight away, or "" for the library. */
  initialQuiz: string;
  /** Called when the game moves to a quiz ("id") or back to the library (""). */
  onQuizChange: (quizId: string) => void;
};

/**
 * Starts the original game inside `root`, which must already contain ARCADE_MARKUP.
 * Returns a function that stops any running clock and closes the score dialog.
 */
export function mountArcade(root: HTMLElement, host: ArcadeHost): () => void {
  const intervals = new Set<number>();
  const timeouts = new Set<number>();
  let title = "GainBK Arcade";
  const scopedDocument = {
    getElementById: (id: string) => root.querySelector(`[id="${id}"]`),
    querySelectorAll: (selector: string) => root.querySelectorAll(selector),
    createElement: (tag: string) => document.createElement(tag),
    get title() {
      return title;
    },
    set title(value: string) {
      title = value;
    },
  };
  const scope: Scope = {
    confirm: (message: string) => window.confirm(message),
    scrollTo: (x: number, y: number) => window.scrollTo(x, y),
  };
  const globals: Globals = {
    document: scopedDocument,
    history: {
      replaceState: (_state: unknown, _title: string, url: string) =>
        host.onQuizChange(String(url).replace(/^#/, "")),
    },
    location: { hash: host.initialQuiz ? "#" + host.initialQuiz : "" },
    setInterval: (fn: () => void, ms: number) => {
      const id = window.setInterval(fn, ms);
      intervals.add(id);
      return id;
    },
    clearInterval: (id: number) => {
      intervals.delete(id);
      window.clearInterval(id);
    },
    setTimeout: (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timeouts.add(id);
      return id;
    },
    clearTimeout: (id: number) => {
      timeouts.delete(id);
      window.clearTimeout(id);
    },
  };
  for (const source of [matcherSrc, teamsSrc, quizzesSrc, homeSrc, appSrc])
    run(source, scope, globals);

  return () => {
    intervals.forEach((id) => window.clearInterval(id));
    timeouts.forEach((id) => window.clearTimeout(id));
    intervals.clear();
    timeouts.clear();
    const dialog = root.querySelector("dialog");
    if (dialog?.open) dialog.close();
  };
}
