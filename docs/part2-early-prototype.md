# Part 2 · Early prototype update

*GainBK · Jackson · Dec 4, 2026 (under 400 words)*

**What exists.** A playable web prototype of GainBK's smallest viable version: 10 NBA quizzes from all three templates (4 Finals MVP decades, 3 MVP-voting top 10s, 3 career-leader top 10s). Each blank shows the season or rank and the player's team before you answer. Typing fills answers automatically, with full names, unique last names, nicknames ("Shaq", "The Dream") and unaccented spellings ("Jokic"). A timer, Give Up and review mode show missed answers in red. Every quiz shows its source, its second source and its as-of date. Open `web/index.html` to play.

**Work since the concept brief.** Commits `8ad39c2` (v0.1) and `490685a` (v0.2) in the private GitHub repo; a refresh script for career leaders (`scripts/fetch_nba_leaders.py`, nba_api); test logs in `docs/test-logs/`.

**First test: answer matching.** An automated test typed 666 correct-answer variants and 420 wrong answers into all 10 quizzes.
- v0.1: 99.4% of correct answers accepted (target ≥95%), but 1.7% of wrong answers also accepted (target <1%). "James" counted as LeBron, "Gary Payton II" as Gary Payton, and hyphen-free "Kareem Abdul Jabbar" was rejected.
- v0.2 after fixes: 100% correct accepted, 0% wrong accepted.

**What this does not show yet.** The test spellings were written by me and AI, not by real fans. The keys themselves are not yet verified: the MVP-voting keys and career-leader seeds were drafted from AI memory, so every quiz is labeled **Draft key** until it matches a second source. NFL is not started.

**AI use and judgment.** Claude Code built the prototype from my brief and drafted the alias list. The first test caught an AI mistake: it listed "Isaiah Thomas" as a nickname for Isiah Thomas, and they are two different NBA players. I removed it and now treat AI-drafted data as unverified until a test or second source confirms it.

**Uncertainty I'm addressing.** Can AI-drafted keys be trusted at all? That decides whether GainBK can scale with AI help or needs hand-checking for every quiz.

**Next iteration and evidence.** (1) Hand-enter the second source for each quiz and run `scripts/check_keys.py`; count mismatches. (2) Run the refresh script on my PC to replace the career-leader seeds with NBA.com data and see what changed. (3) Five-fan tester round using `docs/tester-kit.md`.

---

## Progress video script (1:30, dated)

**Recorded video:** [Loom, revised Dec 9, 2026 (1:17)](https://www.loom.com/share/9f698e7c6e654395a163f278585db5fa) · [first take](https://www.loom.com/share/3bbc63e0921e4f1d9d21ec80215c2f1c) · [all four, playlist](https://www.loom.com/playlists/b5b31e8e-44b0-4c93-ba95-c4363be0b9f9/view). The script below was the plan; review notes are in [progress-video-scripts.md](progress-video-scripts.md).

Record: screen capture plus your voice (camera optional). Put today's date on screen at the start.

| Time | On screen | You say |
|---|---|---|
| 0:00–0:08 | Title card: "GainBK · Early prototype · Dec 4, 2026" | "This is GainBK, early prototype update, December 4th." |
| 0:08–0:25 | The 2009 Sporcle NBA leaders quiz, zoom on "current as of 11/7/2009" | "This is the problem: a Sporcle quiz with almost 8,000 plays that hasn't been updated since 2009. GainBK builds quizzes from data and shows the date on every one." |
| 0:25–0:55 | Open `web/index.html`, start **Finals MVPs of the 1990s**, type "jordan", "the dream", "duncan" | "Here's the prototype. Ten NBA quizzes, three templates. The team is shown next to each blank. I can type a last name or a nickname, like 'the Dream' for Hakeem, and it fills in." |
| 0:55–1:05 | Press Give Up; show red missed answers and the source line | "Review mode shows what I missed, and every quiz shows its source and as-of date." |
| 1:05–1:20 | Terminal or the v0.1 test log, then v0.2 | "My first test: 1.7% of wrong answers got accepted, like 'James' counting as LeBron. After fixes it's zero. The AI-written alias list also had a mistake: it treated Isaiah Thomas and Isiah Thomas as the same player." |
| 1:20–1:30 | Quiz card with the yellow "Draft key" badge | "What I'm working on now: the keys were drafted with AI, so they're labeled draft until I check each one against a second source. That's next, then five fans test it." |
