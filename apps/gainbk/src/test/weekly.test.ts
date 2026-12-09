import { describe, expect, it } from "vitest";
import {
  chapters,
  emptyProgress,
  gradeResponses,
  parseProgress,
  recordFirstAttempt,
  releasedChapters,
  score,
  type Attempt,
} from "../lib/weekly";
describe("Week 1 learning rules", () => {
  it.each(["Knicks", "New York", "New York Knicks"])("accepts the earlier team %s", (team) => {
    expect(gradeResponses({ team, season: "1999", games: "50" }).team).toBe(true);
  });
  it.each(["1999", "1998-99", "1998–99"])("accepts the season %s", (season) => {
    expect(gradeResponses({ team: "Knicks", season, games: "50" }).season).toBe(true);
  });
  it.each(["50", "fifty"])("accepts the game count %s", (games) => {
    expect(gradeResponses({ team: "Knicks", season: "1999", games }).games).toBe(true);
  });
  it("scores incorrect fields separately", () => {
    expect(gradeResponses({ team: "Heat", season: "2023", games: "82" })).toEqual({
      team: false,
      season: false,
      games: false,
    });
    expect(score(gradeResponses({ team: " Knicks ", season: "2023", games: " FIFTY " }))).toBe(2);
  });
  it("keeps unreleased chapters unavailable and releases at the explicit boundary", () => {
    expect(releasedChapters(new Date("2026-12-07T23:59:59Z"))).toHaveLength(0);
    expect(releasedChapters(new Date("2026-12-08T00:00:00Z"))).toHaveLength(1);
    expect(releasedChapters(new Date("2027-01-01"))).toHaveLength(1);
  });
  it("preserves completion and the first attempt across a persisted retry", () => {
    const chapter = chapters[0];
    const first: Attempt = {
      responses: { team: "Heat", season: "2023", games: "82" },
      grades: { team: false, season: false, games: false },
      completedAt: "2026-12-08T12:00:00Z",
      chapterVersion: 1,
    };
    const retry: Attempt = {
      ...first,
      responses: { team: "Knicks", season: "1999", games: "50" },
      grades: { team: true, season: true, games: true },
    };
    const saved = recordFirstAttempt(emptyProgress(), chapter, first);
    expect(
      parseProgress(JSON.stringify(recordFirstAttempt(saved, chapter, retry))).attempts[chapter.id],
    ).toEqual(first);
  });
  it("ignores malformed or incompatible saved progress", () => {
    expect(parseProgress("{bad")).toEqual(emptyProgress());
    expect(parseProgress('{"version":2,"attempts":{}}')).toEqual(emptyProgress());
    expect(parseProgress('{"version":1,"attempts":{"week-01":{"chapterVersion":0}}}')).toEqual(
      emptyProgress(),
    );
  });
});
