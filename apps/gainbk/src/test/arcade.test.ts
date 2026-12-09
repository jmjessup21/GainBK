import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ARCADE_BEST_KEY, ARCADE_LOG_KEY, loadArcadeLibrary, mountArcade } from "../arcade/engine";
import { ARCADE_MARKUP } from "../arcade/markup";
import { DAILY_STORAGE_KEY } from "../lib/daily";
import { STORAGE_KEY as BONUS_STORAGE_KEY } from "../lib/weekly";
import { THEME_STORAGE_KEY } from "../lib/theme";

const { quizzes, matcher } = loadArcadeLibrary();
const answersOf = (id: string) =>
  quizzes.find((quiz) => quiz.id === id)!.slots.map((slot) => slot.answer);

describe("Arcade library (vendored from the original GainBK source)", () => {
  it("has the ten original quizzes, all with verified keys", () => {
    expect(quizzes.map((quiz) => quiz.id)).toEqual([
      "nba-finals-mvp-1980s",
      "nba-finals-mvp-1990s",
      "nba-finals-mvp-2000s",
      "nba-finals-mvp-2010s",
      "nba-mvp-voting-2002",
      "nba-mvp-voting-2016",
      "nba-mvp-voting-2023",
      "nba-career-assists",
      "nba-career-points",
      "nba-career-rebounds",
    ]);
    for (const quiz of quizzes) {
      expect(quiz.status).toBe("verified");
      expect(quiz.slots).toHaveLength(10);
      expect(quiz.timeLimitSec).toBeGreaterThan(0);
    }
  });

  it("keeps arcade scores apart from Daily, Bonus and theme storage", () => {
    const others = [DAILY_STORAGE_KEY, BONUS_STORAGE_KEY, THEME_STORAGE_KEY];
    expect(others).not.toContain(ARCADE_BEST_KEY);
    expect(others).not.toContain(ARCADE_LOG_KEY);
  });
});

describe("Arcade answer matcher", () => {
  it("accepts full names and last names, ignoring case, accents, spacing and punctuation", () => {
    const points = answersOf("nba-career-points");
    expect(matcher.match("Kareem Abdul-Jabbar", points)).toEqual(["Kareem Abdul-Jabbar"]);
    expect(matcher.match("abdul jabbar", points)).toEqual(["Kareem Abdul-Jabbar"]);
    expect(matcher.match("  SHAQUILLE ONEAL ", points)).toEqual(["Shaquille O'Neal"]);
    expect(matcher.match("Lew Alcindor", points)).toEqual(["Kareem Abdul-Jabbar"]);
    const mvp23 = answersOf("nba-mvp-voting-2023");
    expect(matcher.match("jokic", mvp23)).toEqual(["Nikola Jokić"]);
    expect(matcher.match("Luka Doncic", mvp23)).toEqual(["Luka Dončić"]);
  });

  it("refuses nicknames, initials, first names and other players", () => {
    const points = answersOf("nba-career-points");
    for (const wrong of [
      "Shaq",
      "KD",
      "MJ",
      "Kobe",
      "LeBron",
      "Kareem",
      "Mailman",
      "Kevin",
      "",
      "Moses Malone",
      "Michael Jordan Jr",
    ]) {
      expect(matcher.match(wrong, points), wrong).toEqual([]);
    }
    expect(matcher.match("Gary Payton II", answersOf("nba-mvp-voting-2002"))).toEqual([]);
  });

  it("credits every player who shares a last name", () => {
    expect(matcher.match("Malone", answersOf("nba-career-rebounds")).sort()).toEqual([
      "Karl Malone",
      "Moses Malone",
    ]);
  });

  it("meets the original project's targets across every quiz", () => {
    // Same measure as the source repo's tests/test_matcher.js.
    const NICKNAMES = [
      "KD",
      "Steph",
      "Shaq",
      "Magic",
      "MJ",
      "Kobe",
      "Dirk",
      "Giannis",
      "Luka",
      "Joker",
      "CP3",
      "Melo",
      "Russ",
      "The Dream",
      "Big O",
      "Mailman",
      "Hakeem",
      "Kareem",
      "LeBron",
      "King James",
      "Timmy",
      "Iggy",
      "SGA",
      "Shai",
      "Dame",
      "T-Mac",
      "KG",
      "Wilt",
    ];
    const WRONG = NICKNAMES.concat([
      "Kevin",
      "Michael",
      "Chris",
      "Anthony Davis",
      "Kevin McHale",
      "Patrick Ewing",
      "Scottie Pippen",
      "Dennis Rodman",
      "Charles Barkley",
      "David Robinson",
      "Isaiah Thomas",
      "Karl-Anthony Towns",
      "Stephen Jackson",
      "Seth Curry",
      "Dell Curry",
      "Moses Moody",
      "Kenyon Martin",
      "Jason Terry",
      "Tim Hardaway",
      "Shaun Livingston",
      "Klay Thompson",
      "Bron Bron",
      "Jordan Poole",
      "DeAndre Jordan",
      "Jalen Brunson",
      "Jalen Williams",
      "Tyrese Haliburton",
      "Brook Lopez",
      "Tony Allen",
      "Paul George",
      "Joe Johnson",
      "Kyle Korver",
      "Dwight Powell",
      "Gary Payton II",
      "Larry Johnson",
      "Earl Monroe",
      "Bob Cousy",
      "x",
      "",
      "the",
    ]);
    let ok = 0,
      okTotal = 0,
      bad = 0,
      badTotal = 0;
    for (const quiz of quizzes) {
      const seen = new Set<string>();
      const answers = quiz.slots
        .map((slot) => slot.answer)
        .filter((a) => !seen.has(a.name) && seen.add(a.name));
      for (const answer of answers) {
        const plain = answer.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const parts = plain.replace(/\s+(Jr|Sr|II|III|IV)\.?$/i, "").split(" ");
        const variants = [
          answer.name,
          plain,
          plain.toLowerCase(),
          plain.toUpperCase(),
          parts[parts.length - 1]!,
          ` ${plain} `,
          ...(answer.aliases ?? []),
        ];
        if (plain.includes("'")) variants.push(plain.replace(/'/g, ""));
        if (plain.includes("-")) variants.push(plain.replace(/-/g, " "));
        for (const variant of variants) {
          okTotal++;
          if (matcher.match(variant, answers).includes(answer.name)) ok++;
        }
      }
      for (const wrong of WRONG) {
        if (answers.some((a) => a.name === wrong)) continue;
        badTotal++;
        if (matcher.match(wrong, answers).length) bad++;
      }
    }
    expect(ok / okTotal).toBeGreaterThanOrEqual(0.95);
    expect(bad / badTotal).toBeLessThan(0.01);
  });
});

describe("Arcade game in the page", () => {
  let root: HTMLDivElement;
  let stop: (() => void) | null = null;
  let quizChanges: string[] = [];
  const el = <T extends HTMLElement = HTMLElement>(id: string) =>
    root.querySelector<T>(`[id="${id}"]`)!;
  const boot = (initialQuiz = "") => {
    stop?.();
    root.innerHTML = ARCADE_MARKUP;
    stop = mountArcade(root, { initialQuiz, onQuizChange: (id) => quizChanges.push(id) });
  };
  const type = (value: string) => {
    el<HTMLInputElement>("guess").value = value;
    el("guess").dispatchEvent(new Event("input", { bubbles: true }));
  };
  const chooseMode = (mode: "crunchtime" | "shootaround") => {
    const input = root.querySelector<HTMLInputElement>(`input[name="mode"][value="${mode}"]`)!;
    input.checked = true;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  };
  const openCard = (title: string) =>
    [...root.querySelectorAll<HTMLElement>(".quiz-card")]
      .find((card) => card.textContent?.includes(title))!
      .click();
  const giveUp = () => {
    el("giveUp").click();
    el("giveUp").click();
  };
  const best = () => JSON.parse(localStorage.getItem(ARCADE_BEST_KEY) ?? "{}");

  beforeEach(() => {
    localStorage.clear();
    quizChanges = [];
    HTMLDialogElement.prototype.showModal = function () {
      this.setAttribute("open", "");
    };
    HTMLDialogElement.prototype.close = function () {
      this.removeAttribute("open");
    };
    Element.prototype.scrollIntoView = () => {};
    root = document.createElement("div");
    document.body.append(root);
    boot();
  });
  afterEach(() => {
    stop?.();
    stop = null;
    root.remove();
    vi.restoreAllMocks();
  });

  it("lists ten quizzes and filters them by category", () => {
    expect(el("libraryCount").textContent).toBe("10 quizzes");
    expect(root.querySelectorAll(".quiz-card")).toHaveLength(10);
    const filters = [...root.querySelectorAll<HTMLButtonElement>(".filter-button")];
    expect(filters.map((button) => button.textContent)).toEqual([
      "All quizzes",
      "Finals MVPs",
      "MVP voting",
      "Career leaders",
    ]);
    filters[2]!.click();
    expect(el("libraryCount").textContent).toBe("3 quizzes");
    expect(filters[2]!.getAttribute("aria-pressed")).toBe("true");
    expect(
      [...root.querySelectorAll(".card-category")].every(
        (label) => label.textContent === "NBA · MVP voting",
      ),
    ).toBe(true);
    filters[0]!.click();
    expect(root.querySelectorAll(".quiz-card")).toHaveLength(10);
  });

  it("offers timed Crunchtime and untimed Shootaround", () => {
    openCard("NBA Finals MVPs of the 1990s");
    expect(quizChanges.at(-1)).toBe("nba-finals-mvp-1990s");
    expect(el("quiz").hidden).toBe(false);
    expect(el("home").hidden).toBe(true);
    expect(el("clockLabel").textContent).toBe("Clock");
    expect(el("qTimer").textContent).toBe("4:00");
    expect(el("crunchLen").textContent).toBe("4:00 on the clock");
    chooseMode("shootaround");
    expect(el("clockLabel").textContent).toBe("Elapsed");
    expect(el("qTimer").textContent).toBe("0:00");
  });

  it("fills answers as they are typed, shows the key, and saves a first best that survives a reload", () => {
    openCard("NBA Finals MVPs of the 1990s");
    chooseMode("shootaround");
    expect(root.querySelector("#slotBody")!.textContent).not.toContain("Jordan");
    el("startBtn").click();
    expect(el<HTMLInputElement>("guess").disabled).toBe(false);

    type("Jordan");
    expect(el("qScore").textContent).toBe("6");
    expect(el<HTMLInputElement>("guess").value).toBe("");
    type("Shaq"); // nickname: stays in the box, nothing filled
    expect(el("qScore").textContent).toBe("6");
    el("guess").dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    expect(el("feedback").textContent).toContain("Not accepted");
    type("hakeem olajuwon");
    expect(el("qScore").textContent).toBe("8");

    giveUp();
    expect(el("boardHeading").textContent).toBe("Answer key");
    expect(el("results").hasAttribute("open")).toBe(true);
    expect(el("rScore").textContent).toBe("8");
    expect(el("rBest").textContent).toBe("First run");
    expect(root.querySelectorAll("#slotBody tr.got")).toHaveLength(8);
    expect(root.querySelectorAll("#slotBody tr.miss")).toHaveLength(2);
    expect(root.querySelector("#slotBody")!.textContent).toContain("Isiah Thomas");
    expect(best()["nba-finals-mvp-1990s:shootaround"].score).toBe(8);
    const log = JSON.parse(localStorage.getItem(ARCADE_LOG_KEY)!);
    expect(log).toHaveLength(1);
    expect(log[0]).toMatchObject({
      quiz: "nba-finals-mvp-1990s",
      mode: "shootaround",
      score: 8,
      total: 10,
      ended: "gave up",
      notAccepted: "Shaq",
    });

    // Replay with a worse score: the best is kept.
    el("rAgain").click();
    type("Duncan");
    giveUp();
    expect(el("rScore").textContent).toBe("1");
    expect(best()["nba-finals-mvp-1990s:shootaround"].score).toBe(8);
    expect(el("rBest").textContent).toContain("8/10");

    // "Reload": a fresh page reads the saved best and log.
    boot();
    const card = [...root.querySelectorAll(".quiz-card")].find((c) =>
      c.textContent?.includes("1990s"),
    )!;
    expect(card.querySelector(".card-best")!.textContent).toBe("Best · Shootaround 8/10");
    expect(el("logCount").textContent).toBe("2 records saved");
  });

  it("finishes on its own when every answer is found", () => {
    boot("nba-mvp-voting-2002");
    expect(el("qTitle").textContent).toBe("2001-02 NBA MVP voting: top 10");
    el("startBtn").click();
    for (const answer of answersOf("nba-mvp-voting-2002")) type(answer.name);
    expect(el("rHead").textContent).toBe("Shot lights out!");
    expect(best()["nba-mvp-voting-2002:crunchtime"].score).toBe(10);
  });

  it("exports the test log as CSV", async () => {
    boot("nba-mvp-voting-2002");
    el("startBtn").click();
    type("Duncan");
    giveUp();
    el("rHome").click();
    let blob: Blob | null = null;
    URL.createObjectURL = (value: Blob | MediaSource) => {
      blob = value as Blob;
      return "blob:test";
    };
    URL.revokeObjectURL = () => {};
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    el("exportLog").click();
    expect(click).toHaveBeenCalled();
    const csv = await new Promise<string>((done) => {
      const reader = new FileReader();
      reader.onload = () => done(String(reader.result));
      reader.readAsText(blob!);
    });
    const [header, row] = csv.split("\n");
    expect(header).toBe("timestamp,quiz,mode,asOf,build,score,total,seconds,ended,notAccepted");
    expect(row).toContain('"nba-mvp-voting-2002","crunchtime"');
  });

  it("only ever touches its own element", () => {
    expect(document.title).not.toContain("GainBK |");
    boot("nba-career-points");
    expect(document.title).not.toContain("Career");
    expect(document.querySelectorAll("#quiz")).toHaveLength(1);
  });
});

describe("Arcade styling", () => {
  it("uses theme tokens only, so Light and Dark stay in step", () => {
    const css = readFileSync(resolve(__dirname, "../arcade/arcade.css"), "utf8").replace(
      /\/\*[\s\S]*?\*\//g,
      "",
    );
    const values = [...css.matchAll(/:\s*([^;{}]+);/g)].map((m) => m[1]!);
    expect(values.length).toBeGreaterThan(200);
    expect(values.filter((value) => /#[0-9a-fA-F]{3,8}\b/.test(value))).toEqual([]); // no hex colours
    expect(css).not.toMatch(/\b(rgb|rgba|hsl|hsla|oklch|oklab)\(/);
    const tokens = new Set([...css.matchAll(/var\((--[a-z-]+)\)/g)].map((m) => m[1]!));
    const theme = readFileSync(resolve(__dirname, "../styles.css"), "utf8");
    for (const token of tokens) {
      if (token.startsWith("--arc-")) continue;
      expect(theme, token).toContain(`${token}:`);
    }
  });
});
