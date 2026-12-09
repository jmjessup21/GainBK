import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { dailyChallenges, shareText } from "../lib/daily";
import { isAllowedImageUrl, isAllowedLinkUrl, storyMedia, teamLogoUrl } from "../lib/story-media";

const entries = Object.entries(storyMedia);

describe("Story media", () => {
  it("covers exactly the eleven curated dates, each a real edition", () => {
    expect(entries.map(([date]) => date.slice(-2))).toEqual(
      ["08", "09", "13", "15", "17", "18", "20", "25", "28", "30", "31"],
    );
    const dates = new Set(dailyChallenges.map((challenge) => challenge.date));
    for (const [date] of entries) expect(dates.has(date), date).toBe(true);
  });

  it("uses only HTTPS URLs on allowlisted hosts", () => {
    for (const [date, media] of entries) {
      if (media.photo) {
        expect(isAllowedImageUrl(media.photo.src), date).toBe(true);
        expect(isAllowedLinkUrl(media.photo.sourceUrl), date).toBe(true);
        expect(isAllowedLinkUrl(media.photo.licenseUrl), date).toBe(true);
      }
      for (const team of media.matchup?.teams ?? [])
        if (team.teamId) expect(isAllowedImageUrl(teamLogoUrl(team.teamId)), date).toBe(true);
      if (media.coverage) {
        expect(isAllowedLinkUrl(media.coverage.url), date).toBe(true);
        if (media.coverage.poster) {
          expect(isAllowedImageUrl(media.coverage.poster.src), date).toBe(true);
          expect(isAllowedLinkUrl(media.coverage.poster.sourceUrl), date).toBe(true);
        }
        for (const link of media.coverage.extraLinks ?? [])
          expect(isAllowedLinkUrl(link.url), date).toBe(true);
      }
    }
    expect(isAllowedImageUrl("http://cdn.nba.com/logos/x.svg")).toBe(false);
    expect(isAllowedImageUrl("https://cdn.nba.com.evil.example/x.svg")).toBe(false);
    expect(isAllowedLinkUrl("javascript:alert(1)")).toBe(false);
  });

  it("credits every photo and says it is from a different game", () => {
    for (const [date, media] of entries) {
      if (!media.photo) continue;
      expect(media.photo.caption, date).toContain("Photo from a different game.");
      expect(media.photo.author.length, date).toBeGreaterThan(0);
      expect(media.photo.licenseName, date).toMatch(/^CC BY/);
      expect(media.photo.alt.length, date).toBeGreaterThan(0);
    }
  });

  it("shows historical clubs by initials only", () => {
    const teams = entries.flatMap(([, media]) => media.matchup?.teams ?? []);
    for (const name of ["Charlotte Bobcats", "New Jersey Nets"]) {
      const team = teams.find((candidate) => candidate.name === name);
      expect(team, name).toBeDefined();
      expect(team?.teamId, name).toBeUndefined();
    }
  });

  it("is reachable only from the story page, never from Today, Archive, the quiz or sharing", () => {
    for (const file of [
      "src/routes/index.tsx",
      "src/routes/archive.tsx",
      "src/routes/challenge.$date.tsx",
      "src/routes/progress.tsx",
      "src/routes/__root.tsx",
      "src/components/daily-widgets.tsx",
      "src/components/daily-context.tsx",
      "src/lib/daily.ts",
    ])
      expect(readFileSync(file, "utf8"), file).not.toContain("story-media");
    const text = shareText({
      date: "2026-12-08",
      responses: ["", "", "", ""],
      grades: [true, false, false, false],
      completedAt: "2026-12-08T18:00:00Z",
    });
    expect(text).not.toMatch(/Bulls|Spurs|Wembanyama|121|http/);
  });
});
