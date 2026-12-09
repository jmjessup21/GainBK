import { describe, expect, it } from "vitest";
import {
  addDays,
  chicagoDateKey,
  dailyChallenges,
  dailyStatus,
  emptyDailyProgress,
  formatCountdown,
  getDailyChallenge,
  gradeDailyAnswer,
  gradeDailyChallenge,
  hasNextEdition,
  isPreviewHost,
  markReadFirst,
  parseDailyProgress,
  parseLegacyResults,
  pickRecall,
  recallStats,
  recordFirstDailyAttempt,
  recordRecall,
  secondsUntilChicagoMidnight,
  shareText,
  type DailyAttempt,
  type DailyChallenge,
  type DailyProgress,
} from "@/lib/daily";

const words = (text: string) =>
  text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
const challenge = (date: string): DailyChallenge => {
  const found = getDailyChallenge(date);
  if (!found) throw new Error(`missing ${date}`);
  return found;
};
const question = (date: string, number: number) => {
  const found = challenge(date).questions[number - 1];
  if (!found) throw new Error(`missing ${date} q${number}`);
  return found;
};
const attemptFor = (
  date: string,
  responses: string[],
  completedAt = "2026-12-08T18:00:00.000Z",
): DailyAttempt => ({
  date,
  responses,
  grades: gradeDailyChallenge(challenge(date), responses),
  completedAt,
});
const played = (...dates: [date: string, completedAt: string][]): DailyProgress =>
  dates.reduce(
    (progress, [date, at]) =>
      recordFirstDailyAttempt(progress, attemptFor(date, ["", "", "", ""], at)),
    emptyDailyProgress(),
  );

describe("daily collection", () => {
  it("has 24 editions, one per date Dec 8–31 2026 in order, with 96 questions in total", () => {
    const expected = Array.from({ length: 24 }, (_, i) => `2026-12-${String(i + 8).padStart(2, "0")}`);
    expect(dailyChallenges.map((item) => item.date)).toEqual(expected);
    expect(dailyChallenges.flatMap((item) => item.questions)).toHaveLength(96);
  });

  it("gives every edition exactly four questions, a review question, a two-paragraph story and sources", () => {
    for (const item of dailyChallenges) {
      expect(item.questions, item.date).toHaveLength(4);
      const day = Number(item.date.slice(-2));
      expect(item.eventDate, item.date).toBe(`December ${day}, ${item.historicalYear}`);
      expect(item.article, item.date).toHaveLength(2);
      for (const paragraph of item.article) expect(paragraph.length, item.date).toBeGreaterThan(60);
      expect(item.sources.length, item.date).toBeGreaterThan(0);
      for (const q of [...item.questions, item.review])
        expect(q.prompt && q.answer, `${item.date} ${q.prompt}`).toBeTruthy();
    }
  });

  it("uses unique prompts across the whole calendar", () => {
    const prompts = dailyChallenges.flatMap((item) => item.questions.map((q) => q.prompt));
    expect(new Set(prompts).size).toBe(prompts.length);
  });

  it("keeps canonical sources and adds the supplied date-specific ones", () => {
    for (const item of dailyChallenges) {
      const urls = item.sources.map((source) => source.url);
      expect(new Set(urls).size, item.date).toBe(urls.length);
      for (const source of item.sources) {
        const url = new URL(source.url);
        expect(url.protocol, source.url).toBe("https:");
        expect(["www.nba.com", "pr.nba.com", "official.nba.com"], source.url).toContain(url.hostname);
        expect(source.title.length).toBeGreaterThan(5);
      }
    }
    const urls = (date: string) => challenge(date).sources.map((source) => source.url);
    expect(urls("2026-12-08")).toEqual([
      "https://www.nba.com/bulls/news/bulls-beat-spurs-121-112-for-fourth-straight-win",
      "https://www.nba.com/game/-vs--0022301223",
      "https://pr.nba.com/voting-results-2025-26-nba-regular-season-awards/",
    ]);
    expect(urls("2026-12-30")).toContain("https://www.nba.com/game/lal-vs-atl-0022200530");
    expect(urls("2026-12-30")).toContain("https://www.nba.com/game/lal-vs-atl-0022200530/box-score");
    expect(urls("2026-12-10")).toEqual(["https://www.nba.com/news/history-this-date-in-nba-dec"]);
    expect(challenge("2026-12-12").birthdayFeatures?.[0]?.name).toBe("Bob Pettit");
    expect(challenge("2026-12-30").birthdayFeatures?.[0]?.name).toBe("LeBron James");
  });

  it("offers buttons with exactly one correct choice wherever choices are supplied", () => {
    const withChoices = dailyChallenges.flatMap((item) => item.questions.filter((q) => q.choices));
    expect(withChoices).toHaveLength(16);
    for (const q of withChoices)
      expect((q.choices ?? []).filter((choice) => gradeDailyAnswer(q, choice)), q.prompt).toEqual([q.answer]);
  });

  it("never states a typed question's answer in that date's prompts", () => {
    for (const item of dailyChallenges) {
      const prePlay = ` ${words(item.questions.map((q) => q.prompt).join(" ")).join(" ")} `;
      for (const q of item.questions) {
        if (q.choices) continue;
        expect(prePlay, `${item.date}: ${q.answer}`).not.toContain(` ${words(q.answer).join(" ")} `);
      }
    }
  });

  it("supports every answer in the story for its date", () => {
    for (const item of dailyChallenges)
      expect(words(item.article.join(" ")).length, item.date).toBeGreaterThan(30);
    const story = challenge("2026-12-30").article.join(" ");
    for (const fact of ["38", "Atlanta Hawks", "47 points", "15"]) expect(story).toContain(fact);
  });

  it("accepts the canonical answer and every listed alias", () => {
    for (const item of dailyChallenges)
      for (const q of [...item.questions, item.review])
        for (const accepted of [q.answer, ...q.aliases])
          expect(gradeDailyAnswer(q, accepted), `${item.date} ${accepted}`).toBe(true);
  });
});

describe("December 30 blind play", () => {
  const dec30 = challenge("2026-12-30");

  it("asks nothing about assists or rebounds and gives no triple-double clue", () => {
    const prompts = dec30.questions.map((q) => q.prompt).join(" ").toLowerCase();
    for (const clue of ["assist", "rebound", "triple", "double"]) expect(prompts).not.toContain(clue);
  });

  it("grades the four answers and fails 47 rebounds", () => {
    expect(gradeDailyChallenge(dec30, ["38", "Atlanta Hawks", "47 points", "15"])).toEqual([true, true, true, true]);
    expect(gradeDailyAnswer(question("2026-12-30", 3), "47")).toBe(true);
    for (const bad of ["47 rebounds", "47 assists", "47 reb", "4", "7", "147", "470", "47.5", "48"])
      expect(gradeDailyAnswer(question("2026-12-30", 3), bad), bad).toBe(false);
    expect(gradeDailyAnswer(question("2026-12-30", 4), "15 rebounds")).toBe(false);
    expect(gradeDailyAnswer(question("2026-12-30", 1), "38 points")).toBe(false);
  });
});

describe("answer checking", () => {
  it("ignores casing, spacing, punctuation and diacritics", () => {
    expect(gradeDailyAnswer(question("2026-12-09", 1), "  TRACY  McGrády ")).toBe(true);
    expect(gradeDailyAnswer(question("2026-12-09", 1), "T-Mac")).toBe(true);
    expect(gradeDailyAnswer(question("2026-12-22", 2), "St. Louis Hawks")).toBe(true);
    expect(gradeDailyAnswer(question("2026-12-10", 3), "the Celtics")).toBe(true);
    expect(gradeDailyAnswer(question("2026-12-18", 2), "No. 8")).toBe(true);
    expect(gradeDailyAnswer(question("2026-12-19", 3), "15,000 points")).toBe(true);
  });

  it("matches numbers by listed alias only, with no suffix stripping", () => {
    const points = question("2026-12-10", 4);
    for (const ok of ["55", " 55 ", "55 points", "55 pts"]) expect(gradeDailyAnswer(points, ok), ok).toBe(true);
    for (const bad of ["5", "555", "5.5", "55.5", "55 rebounds", "55 or 56", "fifty-five", "55th", ""])
      expect(gradeDailyAnswer(points, bad), bad).toBe(false);
    expect(gradeDailyAnswer(question("2026-12-19", 3), "1,500")).toBe(false);
    expect(gradeDailyAnswer(question("2026-12-18", 2), "24")).toBe(false);
    const clock = question("2026-12-20", 3);
    for (const ok of ["0.1", ".1", "0.1 seconds", "a tenth"]) expect(gradeDailyAnswer(clock, ok), ok).toBe(true);
    for (const bad of ["1", "01", "0.2", "1 second", "10"]) expect(gradeDailyAnswer(clock, bad), bad).toBe(false);
  });

  it("rejects substrings, longer strings and the wrong team", () => {
    expect(gradeDailyAnswer(question("2026-12-14", 3), "Lakers")).toBe(false);
    expect(gradeDailyAnswer(question("2026-12-14", 3), "Los Angeles")).toBe(false);
    expect(gradeDailyAnswer(question("2026-12-14", 3), "LA Clippers")).toBe(true);
    expect(gradeDailyAnswer(question("2026-12-21", 2), "Bir")).toBe(false);
    expect(gradeDailyAnswer(question("2026-12-21", 2), "Larry Bird and Magic Johnson")).toBe(false);
    expect(gradeDailyAnswer(question("2026-12-28", 1), "Holiday")).toBe(true);
  });

  it("counts a skipped question as missed", () => {
    expect(gradeDailyChallenge(challenge("2026-12-08"), ["Wemby", "", "Bulls", "   "])).toEqual([true, false, true, false]);
  });
});

describe("release dates and countdown", () => {
  it("switches the edition at midnight in Chicago, not UTC", () => {
    expect(chicagoDateKey(new Date("2026-12-09T05:59:59Z"))).toBe("2026-12-08");
    expect(chicagoDateKey(new Date("2026-12-09T06:00:00Z"))).toBe("2026-12-09");
    expect(chicagoDateKey(new Date("2027-01-01T05:59:59Z"))).toBe("2026-12-31");
    expect(chicagoDateKey(new Date("2027-01-01T06:00:00Z"))).toBe("2027-01-01");
  });

  it("counts down to Central midnight only while tomorrow's chapter exists", () => {
    expect(secondsUntilChicagoMidnight(new Date("2026-12-09T05:59:59Z"))).toBe(1);
    expect(secondsUntilChicagoMidnight(new Date("2026-12-09T06:00:00Z"))).toBe(86_400);
    expect(formatCountdown(3_661)).toBe("01:01:01");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(hasNextEdition("2026-12-07")).toBe(true);
    expect(hasNextEdition("2026-12-30")).toBe(true);
    expect(hasNextEdition("2026-12-31")).toBe(false);
    expect(hasNextEdition("2027-01-05")).toBe(false);
    expect(hasNextEdition("2026-12-01")).toBe(false);
  });

  it("labels dates Upcoming, Available, Missed, Played or Read first", () => {
    const empty = emptyDailyProgress();
    expect(dailyStatus(challenge("2026-12-09"), "2026-12-08", empty)).toBe("upcoming");
    expect(dailyStatus(challenge("2026-12-08"), "2026-12-08", empty)).toBe("available");
    expect(dailyStatus(challenge("2026-12-08"), "2026-12-10", empty)).toBe("missed");
    expect(dailyStatus(challenge("2026-12-08"), "2026-12-10", played(["2026-12-08", "2026-12-08T18:00:00Z"]))).toBe("played");
    expect(dailyStatus(challenge("2026-12-08"), "2026-12-10", markReadFirst(empty, "2026-12-08", "x"))).toBe("read");
  });

  it("has no edition for invalid or out-of-range dates", () => {
    for (const bad of ["2026-12-07", "2027-01-01", "2026-12-32", "2025-12-08", "dec-8", "", "2026-12-8"])
      expect(getDailyChallenge(bad), bad).toBeUndefined();
  });

  it("offers the playtest toggle only on development and preview hosts", () => {
    expect(isPreviewHost("id-preview--abc.lovable.app", false)).toBe(true);
    expect(isPreviewHost("localhost", false)).toBe(true);
    expect(isPreviewHost("gainbk.lovable.app", false)).toBe(false);
    expect(isPreviewHost("example.com", true)).toBe(true);
  });
});

describe("first results", () => {
  it("keeps the first result final: a later run never replaces it", () => {
    const first = attemptFor("2026-12-08", ["x", "", "y", "z"]);
    const retry = attemptFor("2026-12-08", ["Wemby", "points and rebounds", "Bulls", "Spurs"]);
    const once = recordFirstDailyAttempt(emptyDailyProgress(), first);
    const twice = recordFirstDailyAttempt(once, retry);
    expect(twice).toBe(once);
    expect(twice.attempts["2026-12-08"]?.grades).toEqual([false, false, false, false]);
  });

  it("makes a read-first date practice only, and never touches an existing first result", () => {
    const read = markReadFirst(emptyDailyProgress(), "2026-12-08", "2026-12-08T18:00:00Z");
    const afterPlay = recordFirstDailyAttempt(read, attemptFor("2026-12-08", ["Wemby", "", "", ""]));
    expect(afterPlay).toBe(read);
    expect(afterPlay.attempts["2026-12-08"]).toBeUndefined();
    const withResult = played(["2026-12-08", "2026-12-08T18:00:00Z"]);
    expect(markReadFirst(withResult, "2026-12-08", "later")).toBe(withResult);
    expect(markReadFirst(emptyDailyProgress(), "2027-01-01", "x")).toEqual(emptyDailyProgress());
  });

  it("survives a save and reload, and ignores unknown dates or damaged data", () => {
    const saved = recordFirstDailyAttempt(emptyDailyProgress(), attemptFor("2026-12-30", ["38", "Hawks", "47 rebounds", ""]));
    const restored = parseDailyProgress(JSON.stringify(saved));
    expect(restored.attempts["2026-12-30"]?.grades).toEqual([true, true, false, false]);
    expect(parseDailyProgress("not json")).toEqual(emptyDailyProgress());
    expect(parseDailyProgress(JSON.stringify({ version: 2, attempts: { "2027-01-01": { date: "2027-01-01" } } }))).toEqual(emptyDailyProgress());
    expect(recordFirstDailyAttempt(emptyDailyProgress(), { ...attemptFor("2026-12-08", []), date: "2027-01-01" })).toEqual(emptyDailyProgress());
  });

  it("reads previous-edition results separately and never as current results", () => {
    const old = JSON.stringify({
      version: 1,
      attempts: { "2026-12-08": { date: "2026-12-08", responses: { points: "21", rebounds: "2" }, grades: [true, false], completedAt: "x" } },
    });
    expect(parseLegacyResults(old)).toEqual({ "2026-12-08": { correct: 1, total: 2 } });
    expect(parseDailyProgress(old)).toEqual(emptyDailyProgress());
    expect(parseLegacyResults(JSON.stringify(played(["2026-12-08", "2026-12-08T18:00:00Z"])))).toEqual({});
    expect(parseLegacyResults("nope")).toEqual({});
  });

  it("shares only the date, score and squares", () => {
    const text = shareText(attemptFor("2026-12-30", ["38", "Hawks", "47 rebounds", "15"]));
    expect(text).toBe("GainBK Daily · Dec 30 · 3/4\n✅✅⬜✅");
    expect(text).not.toMatch(/https?:|LeBron|Hawks|38|47/);
  });
});

describe("Remember this?", () => {
  const twoPlayed = played(["2026-12-08", "2026-12-08T18:00:00Z"], ["2026-12-09", "2026-12-09T18:00:00Z"]);

  it("waits two Central days and never uses today's or yesterday's date", () => {
    expect(pickRecall(twoPlayed, "2026-12-08")).toBeNull();
    expect(pickRecall(twoPlayed, "2026-12-09")).toBeNull();
    expect(pickRecall(twoPlayed, "2026-12-10")?.date).toBe("2026-12-08");
    expect(pickRecall(emptyDailyProgress(), "2026-12-20")).toBeNull();
  });

  it("skips dates that were only read first, or caught up on today", () => {
    expect(pickRecall(markReadFirst(emptyDailyProgress(), "2026-12-08", "x"), "2026-12-20")).toBeNull();
    expect(pickRecall(played(["2026-12-08", "2026-12-20T18:00:00Z"]), "2026-12-20")).toBeNull();
    expect(pickRecall(played(["2026-12-08", "2026-12-20T18:00:00Z"]), "2026-12-21")?.date).toBe("2026-12-08");
  });

  it("asks at most one a day, rotates dates and keeps recall apart from first results", () => {
    const day1 = recordRecall(twoPlayed, "2026-12-11", "wemby", "2026-12-11T18:00:00Z");
    expect(day1.recalls["2026-12-11"]).toMatchObject({ sourceDate: "2026-12-08", correct: true });
    expect(pickRecall(day1, "2026-12-11")).toBeNull();
    expect(recordRecall(day1, "2026-12-11", "again", "x")).toBe(day1);
    expect(pickRecall(day1, "2026-12-12")?.date).toBe("2026-12-09");
    const day2 = recordRecall(day1, "2026-12-12", "no idea", "2026-12-12T18:00:00Z");
    expect(recallStats(day2)).toEqual({ asked: 2, remembered: 1 });
    expect(day2.attempts).toEqual(twoPlayed.attempts);
    expect(pickRecall(day2, "2026-12-13")?.date).toBe("2026-12-08");
    expect(recallStats(parseDailyProgress(JSON.stringify(day2)))).toEqual({ asked: 2, remembered: 1 });
  });

  it("uses a review question that differs from that date's own prompts", () => {
    for (const item of dailyChallenges)
      expect(item.questions.map((q) => q.prompt), item.date).not.toContain(item.review.prompt);
  });
});
