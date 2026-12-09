import { dailyEditions } from "./daily-content";

/** Current edition (four questions per date). Earlier three-question results stay under the v1 key. */
export const DAILY_STORAGE_KEY = "gainbk-daily:progress:v2";
export const LEGACY_DAILY_STORAGE_KEY = "gainbk-daily:progress:v1";
export const DAILY_TIME_ZONE = "America/Chicago";
export const QUESTIONS_PER_EDITION = 4;

export type DailyQuestion = {
  prompt: string;
  /** Canonical answer, shown only after the whole run is submitted. */
  answer: string;
  aliases: readonly string[];
  /** Supplied answer buttons; without them the question is typed recall. */
  choices?: readonly string[];
};
export type DailySource = { title: string; url: string };
export type BirthdayFeature = { name: string; baseline?: "nba-50th-anniversary" };
export type DailyChallenge = {
  date: string;
  historicalYear: number;
  eventDate: string;
  title: string;
  article: readonly [string, string];
  questions: readonly DailyQuestion[];
  review: DailyQuestion;
  sources: readonly DailySource[];
  birthdayFeatures?: readonly BirthdayFeature[];
};
export type DailyAttempt = {
  date: string;
  /** One entry per question, in order; an empty string is a skipped question. */
  responses: string[];
  grades: boolean[];
  completedAt: string;
};
export type RecallRecord = {
  sourceDate: string;
  response: string;
  correct: boolean;
  answeredAt: string;
};
export type DailyProgress = {
  version: 2;
  /** First blind result per date. Final once saved. */
  attempts: Record<string, DailyAttempt>;
  /** Dates whose story was opened before any blind result: practice only from then on. */
  readFirst: Record<string, string>;
  /** "Remember this?" answers, keyed by the Central day they were asked (at most one per day). */
  recalls: Record<string, RecallRecord>;
};
export type LegacyResult = { correct: number; total: number };

export const dailyChallenges: readonly DailyChallenge[] = dailyEditions;
export const FIRST_DAILY_DATE = dailyChallenges[0]?.date ?? "";
export const LAST_DAILY_DATE = dailyChallenges.at(-1)?.date ?? "";

export const emptyDailyProgress = (): DailyProgress => ({
  version: 2,
  attempts: {},
  readFirst: {},
  recalls: {},
});
export const getDailyChallenge = (date: string) =>
  dailyChallenges.find((challenge) => challenge.date === date);

const chicagoParts = (date: Date) => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: DAILY_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  return (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
};

export function chicagoDateKey(date: Date): string {
  const get = chicagoParts(date);
  return `${get("year")}-${get("month")}-${get("day")}`;
}

/** Whole seconds left until the next midnight in Chicago (December has no clock change). */
export function secondsUntilChicagoMidnight(date: Date): number {
  const get = chicagoParts(date);
  const elapsed = Number(get("hour")) * 3600 + Number(get("minute")) * 60 + Number(get("second"));
  return 86_400 - elapsed;
}

export function addDays(dateKey: string, days: number): string {
  const date = new Date(`${dateKey}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/** A countdown is only honest while tomorrow's chapter is actually in the loaded calendar. */
export const hasNextEdition = (todayKey: string) =>
  Boolean(todayKey && getDailyChallenge(addDays(todayKey, 1)));

export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(Math.floor(safe / 3600))}:${pad(Math.floor((safe % 3600) / 60))}:${pad(safe % 60)}`;
}

/** Case, spacing, punctuation and accents are ignored; a decimal point before a digit is kept. */
export function normalizeAnswer(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\.(?=\d)/g, "~")
    .replace(/[^a-z0-9~]/g, "")
    .replace(/~/g, ".");
}

/**
 * Strict whole-answer matching: the response must equal the canonical answer or a listed alias.
 * No unit or suffix is stripped, so "47 rebounds" never matches an answer of 47 points.
 */
export function gradeDailyAnswer(question: DailyQuestion, response: string): boolean {
  const normalized = normalizeAnswer(response);
  if (!normalized) return false;
  const withoutArticle = /^\d/.test(normalized) ? normalized : normalized.replace(/^the(?=[a-z0-9]{3})/, "");
  return [question.answer, ...question.aliases].some((accepted) => {
    const key = normalizeAnswer(accepted);
    return key === normalized || key === withoutArticle;
  });
}

/** Owner playtest is offered only on development and Lovable preview hosts, never as a secret. */
export function isPreviewHost(hostname: string, dev: boolean): boolean {
  return (
    dev ||
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname.startsWith("id-preview--") ||
    hostname.endsWith(".lovableproject.com")
  );
}

export function gradeDailyChallenge(
  challenge: DailyChallenge,
  responses: readonly string[],
): boolean[] {
  return challenge.questions.map((question, index) =>
    gradeDailyAnswer(question, responses[index] ?? ""),
  );
}

export const dailyScore = (grades: readonly boolean[]) => grades.filter(Boolean).length;

/** The first blind submit is final: later runs, read-first dates and unknown dates change nothing. */
export function recordFirstDailyAttempt(
  progress: DailyProgress,
  attempt: DailyAttempt,
): DailyProgress {
  if (
    !getDailyChallenge(attempt.date) ||
    progress.attempts[attempt.date] ||
    progress.readFirst[attempt.date]
  )
    return progress;
  return { ...progress, attempts: { ...progress.attempts, [attempt.date]: attempt } };
}

/** Reading the story before a blind result makes that date practice-only. */
export function markReadFirst(progress: DailyProgress, date: string, at: string): DailyProgress {
  if (!getDailyChallenge(date) || progress.attempts[date] || progress.readFirst[date])
    return progress;
  return { ...progress, readFirst: { ...progress.readFirst, [date]: at } };
}

/**
 * "Remember this?": one played date at least two Central calendar days before today, finished
 * on an earlier day, and never today's own question. Null once today's recall is answered.
 */
export function pickRecall(progress: DailyProgress, todayKey: string): DailyChallenge | null {
  if (!todayKey || progress.recalls[todayKey]) return null;
  const cutoff = addDays(todayKey, -2);
  const eligible = dailyChallenges.filter((challenge) => {
    const attempt = progress.attempts[challenge.date];
    return (
      challenge.date <= cutoff &&
      attempt !== undefined &&
      chicagoDateKey(new Date(attempt.completedAt)) < todayKey
    );
  });
  const lastAsked = (date: string) =>
    Object.entries(progress.recalls)
      .filter(([, record]) => record.sourceDate === date)
      .map(([day]) => day)
      .sort()
      .at(-1) ?? "";
  return (
    [...eligible].sort(
      (a, b) => lastAsked(a.date).localeCompare(lastAsked(b.date)) || a.date.localeCompare(b.date),
    )[0] ?? null
  );
}

export function recordRecall(
  progress: DailyProgress,
  todayKey: string,
  response: string,
  answeredAt: string,
): DailyProgress {
  const source = pickRecall(progress, todayKey);
  if (!source) return progress;
  const record: RecallRecord = {
    sourceDate: source.date,
    response,
    correct: gradeDailyAnswer(source.review, response),
    answeredAt,
  };
  return { ...progress, recalls: { ...progress.recalls, [todayKey]: record } };
}

export function recallStats(progress: DailyProgress) {
  const records = Object.values(progress.recalls);
  return { asked: records.length, remembered: records.filter((record) => record.correct).length };
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === "object";
const DATE_KEY = /^\d{4}-\d{2}-\d{2}$/;

export function parseDailyProgress(raw: string | null): DailyProgress {
  const progress = emptyDailyProgress();
  if (!raw) return progress;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed["version"] !== 2) return progress;
    const attempts = isRecord(parsed["attempts"]) ? parsed["attempts"] : {};
    const readFirst = isRecord(parsed["readFirst"]) ? parsed["readFirst"] : {};
    const recalls = isRecord(parsed["recalls"]) ? parsed["recalls"] : {};
    for (const challenge of dailyChallenges) {
      const candidate = attempts[challenge.date];
      if (isRecord(candidate)) {
        const responses = candidate["responses"];
        if (
          candidate["date"] === challenge.date &&
          typeof candidate["completedAt"] === "string" &&
          Array.isArray(responses) &&
          responses.length === challenge.questions.length &&
          responses.every((response) => typeof response === "string")
        ) {
          const typed = responses.map(String);
          progress.attempts[challenge.date] = {
            date: challenge.date,
            responses: typed,
            grades: gradeDailyChallenge(challenge, typed),
            completedAt: candidate["completedAt"],
          };
          continue;
        }
      }
      const readAt = readFirst[challenge.date];
      if (typeof readAt === "string") progress.readFirst[challenge.date] = readAt;
    }
    for (const [day, value] of Object.entries(recalls)) {
      if (!DATE_KEY.test(day) || !isRecord(value)) continue;
      const source = typeof value["sourceDate"] === "string" ? getDailyChallenge(value["sourceDate"]) : undefined;
      if (!source || typeof value["response"] !== "string" || typeof value["answeredAt"] !== "string") continue;
      progress.recalls[day] = {
        sourceDate: source.date,
        response: value["response"],
        correct: gradeDailyAnswer(source.review, value["response"]),
        answeredAt: value["answeredAt"],
      };
    }
    return progress;
  } catch {
    return emptyDailyProgress();
  }
}

/**
 * Read-only view of results saved by the previous (three-question) edition. They are shown as
 * "previous edition" and never counted with, or converted into, current results.
 */
export function parseLegacyResults(raw: string | null): Record<string, LegacyResult> {
  const results: Record<string, LegacyResult> = {};
  if (!raw) return results;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed["version"] !== 1 || !isRecord(parsed["attempts"])) return results;
    for (const challenge of dailyChallenges) {
      const attempt = parsed["attempts"][challenge.date];
      if (!isRecord(attempt)) continue;
      const grades = attempt["grades"];
      if (!Array.isArray(grades) || grades.length < 1 || grades.length > 3) continue;
      if (!grades.every((grade) => typeof grade === "boolean")) continue;
      results[challenge.date] = { correct: grades.filter(Boolean).length, total: grades.length };
    }
  } catch {
    return {};
  }
  return results;
}

export type DailyStatus = "available" | "played" | "missed" | "read" | "upcoming";
export function dailyStatus(
  challenge: DailyChallenge,
  todayKey: string,
  progress: DailyProgress,
): DailyStatus {
  if (challenge.date > todayKey) return "upcoming";
  if (progress.attempts[challenge.date]) return "played";
  if (progress.readFirst[challenge.date]) return "read";
  return challenge.date === todayKey ? "available" : "missed";
}
export const STATUS_LABEL: Record<DailyStatus, string> = {
  available: "AVAILABLE",
  played: "PLAYED",
  missed: "MISSED",
  read: "READ FIRST",
  upcoming: "UPCOMING",
};

export function formatDailyDate(
  date: string,
  style: "short" | "long" | "weekday" = "long",
): string {
  const parsed = new Date(`${date}T12:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: style === "short" ? "short" : "long",
    day: "numeric",
    ...(style === "long" ? { year: "numeric" as const } : {}),
    ...(style === "weekday" ? { weekday: "long" as const } : {}),
  }).format(parsed);
}

/** Plain text only: the date, the score and one square per question. No answers, title or link. */
export function shareText(attempt: DailyAttempt): string {
  const squares = attempt.grades.map((correct) => (correct ? "✅" : "⬜")).join("");
  return `GainBK Daily · ${formatDailyDate(attempt.date, "short")} · ${dailyScore(attempt.grades)}/${attempt.grades.length}\n${squares}`;
}
