export const COLLECTION_VERSION = 1;
export const STORAGE_KEY = "gainbk-weekly:progress:v1";
export const ARCADE_URL = "https://jmjessup21.github.io/GainBK/";
export const chapters = [
  {
    id: "week-01",
    version: 1,
    week: 1,
    title: "The No. 8 seed that got there first",
    releaseDate: "2026-12-08",
    releaseAt: "2026-12-08T00:00:00Z",
    season: "1998–99",
    sources: [
      {
        title: "NBA · Season Review: 1998–99",
        url: "https://www.nba.com/news/history-season-review-1998-99",
      },
      {
        title: "NBA · Heat–Celtics, Game 7 (2023)",
        url: "https://www.nba.com/game/bos-vs-mia-0042200307",
      },
    ],
  },
] as const;
export type Chapter = (typeof chapters)[number];
export const releasedChapters = (now: Date) =>
  chapters.filter((c) => new Date(c.releaseAt).getTime() <= now.getTime());
export type Responses = { team: string; season: string; games: string };
export type Grades = { team: boolean; season: boolean; games: boolean };
export type Attempt = {
  responses: Responses;
  grades: Grades;
  completedAt: string;
  chapterVersion: number;
};
export type Progress = { version: 1; attempts: Record<string, Attempt> };
export const emptyProgress = (): Progress => ({ version: 1, attempts: {} });
const normalize = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[\s\W_]/g, "");
export function gradeResponses(responses: Responses): Grades {
  return {
    team: ["knicks", "newyork", "newyorkknicks"].includes(normalize(responses.team)),
    season: ["1999", "199899"].includes(normalize(responses.season)),
    games: ["50", "fifty"].includes(normalize(responses.games)),
  };
}
export function recordFirstAttempt(
  progress: Progress,
  chapter: Chapter,
  attempt: Attempt,
): Progress {
  if (progress.attempts[chapter.id]) return progress;
  return { ...progress, attempts: { ...progress.attempts, [chapter.id]: attempt } };
}
export const score = (grades: Grades) => Object.values(grades).filter(Boolean).length;
export function parseProgress(raw: string | null): Progress {
  if (!raw) return emptyProgress();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed !== "object" ||
      !("version" in parsed) ||
      parsed.version !== 1 ||
      !("attempts" in parsed) ||
      !parsed.attempts ||
      typeof parsed.attempts !== "object"
    )
      return emptyProgress();
    const progress = emptyProgress();
    for (const chapter of chapters) {
      const attempt: unknown = (parsed.attempts as Record<string, unknown>)[chapter.id];
      if (!attempt || typeof attempt !== "object") continue;
      const a = attempt as Record<string, unknown>;
      const r = a["responses"] as Record<string, unknown> | undefined;
      const g = a["grades"] as Record<string, unknown> | undefined;
      if (
        a["chapterVersion"] !== chapter.version ||
        typeof a["completedAt"] !== "string" ||
        !r ||
        !g ||
        ["team", "season", "games"].some(
          (k) => typeof r[k] !== "string" || typeof g[k] !== "boolean",
        )
      )
        continue;
      const responses = r as Responses;
      progress.attempts[chapter.id] = {
        responses,
        grades: gradeResponses(responses),
        chapterVersion: chapter.version,
        completedAt: a["completedAt"],
      };
    }
    return progress;
  } catch {
    return emptyProgress();
  }
}
