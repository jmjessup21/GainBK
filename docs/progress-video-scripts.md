# Progress video scripts, Parts 1–4 (with version history)

*GainBK · Jackson · updated Dec 9, 2026. Replaces the script sections at the bottom of the Part 2–4 docs. The documentary and sizzle reel are in [part5-scripts.md](part5-scripts.md). Versions and commits: [version-history.md](version-history.md).*

**Rules for all four.** 1–2 minutes each (these run 1:30). Screen recording plus your voice; camera optional. **Put the recording date on the title card**, and tag each screen with the version and the date it was made ("v0.2 · made Dec 4"). If you record today, say "recorded December [X]" rather than pretending it's the checkpoint date. Show only the version that existed at that checkpoint. Loom (screen + mic) works well for these.

**How to open an old version:** download `https://github.com/jmjessup21/GainBK/archive/<commit>.zip`, unzip, open `web/index.html`. Or use your PC folders: `GainBK` (v0.1–v0.2), `GainBK-main(part 3)` (v0.3–v0.4), `GainBK-main (p4)` (ChatGPT redesign), `GainBK-main(p4.2)` (Give up fix). *(Folder matches are my best guess; check them.)*

---

## Part 1 · Concept and evidence plan

**Versions shown:** sketch, concept brief (both Dec 4). No code yet.

| Time | On screen | You say |
|---|---|---|
| 0:00–0:06 | Title: "GainBK · Concept · recorded [date] · artifacts from Dec 4, 2026" | "This is GainBK, my concept update." |
| 0:06–0:30 | Sporcle NBA All-Time Leaders quiz, zoom to "current as of 11/7/2009" | "Here's the problem. This Sporcle quiz has almost eight thousand plays, and its answers are from 2009. 96% of Sporcle quizzes are user-made, so when the creator stops, the quiz goes stale." |
| 0:30–0:55 | Concept brief, scroll to project statement and the five success criteria | "My plan is GainBK: NBA and NFL quizzes built from data, each one showing its source and an as-of date. Success means every key matches a second source, 95% of right answers get accepted, and data changes reach quizzes within a week." |
| 0:55–1:15 | `Initial Draft - GainBK Quiz look.png` | "This is my first sketch: type a name, rows of stat, player and team, teams in their colors. Rows as pills, not a table." |
| 1:15–1:30 | Concept brief: test plan section | "What I'll test first: whether an AI can build the first version from this brief, and whether its answer keys are actually right." |

**Runthrough:** (1) sporcle.com/games/Knapster/NBAAllTimeLeaders, scroll to the date. (2) The concept brief doc, highlight the success criteria. (3) The sketch PNG full screen, pan from the name box down to "rows as pills". (4) Back to the brief's test plan.

---

## Part 2 · Early prototype

**Versions shown:** v0.1 (`8ad39c2`) and v0.2 (`490685a`), Dec 4.

| Time | On screen | You say |
|---|---|---|
| 0:00–0:08 | Title: "GainBK · Early prototype · recorded [date] · v0.1–v0.2 built Dec 4" | "GainBK, early prototype update." |
| 0:08–0:20 | 2002 MVP mockup HTML, then GitHub commit `8ad39c2` | "I went from a mockup of one quiz to a working game the same day. Claude Code built version 0.1 from my brief." |
| 0:20–0:50 | v0.1: Finals MVPs 1990s; type "jordan", "duncan". Tag: **v0.1** | "Ten NBA quizzes, three templates. The team shows beside each blank. Type a name and every matching season fills in." |
| 0:50–1:00 | Give up → missed answers in red; source line | "Review mode shows what I missed, and every quiz shows its source and as-of date." |
| 1:00–1:18 | `matching-v0.1.md` (1.7%) → `aliases.json` → `matching-v0.2.md` (0%). Tag: **v0.2** | "First test: 1.7% of wrong answers got accepted, like 'James' counting as LeBron. The AI's alias list also treated Isaiah Thomas and Isiah Thomas as the same player. Version 0.2 fixed both: zero wrong." |
| 1:18–1:30 | Quiz card with the yellow "Draft key" badge | "What I'm working on now: the keys were drafted with AI, so they stay labeled draft until I check each one against a second source." |

**Runthrough:** (1) open the 2002 MVP mockup HTML. (2) github.com/jmjessup21/GainBK/commit/8ad39c2. (3) Unzip `archive/8ad39c2.zip` → `web/index.html` → Finals MVPs 1990s → type "jordan", "duncan" → Give up. (4) On GitHub open the two matching logs and `data/aliases.json` at `8ad39c2`. (5) Back to the library and point at a "Draft key" badge.

---

## Part 3 · Working build and test

**Versions shown:** v0.2 → v0.3 (`5c526fc`) → v0.4 (`f4b5fb8`) + NBA.com refresh (`f335573`), Dec 5.

| Time | On screen | You say |
|---|---|---|
| 0:00–0:06 | Title: "GainBK · Working build and test · recorded [date] · v0.3–v0.4 built Dec 5" | "GainBK, working build and test update." |
| 0:06–0:28 | Second-source CSV beside the career points quiz; `key-check-before-fix.md` | "I checked every key by hand. 16 of 100 answers were wrong, every one in a list the AI drafted from memory: LeBron, Durant and Harden ranked too low, and the 2002 MVP vote out of order. After fixing: 100 out of 100. Live NBA.com data matched my fixes exactly." |
| 0:28–0:50 | v0.2: type "malone", nothing; finish a quiz, no popup. Tag: **v0.2** | "Then two fans tested it. 'Malone' didn't work when Karl and Moses were both on the list, it looked too much like Sporcle, and they didn't notice the quiz ended." |
| 0:50–1:15 | v0.3/v0.4: "malone" fills both; team-color chips; results popup; Crunchtime/Shootaround; "KD" rejected. Tag: **v0.4** | "So here's the new version. Full name or last name, no nicknames. 'Malone' credits both. Teams show in their colors, there's a results screen, and two modes: Crunchtime against the clock, or Shootaround with no clock." |
| 1:15–1:30 | You or the journal | "The decision my next test will drive: whether the new look and modes make fans trust and replay GainBK more than Sporcle." |

**Runthrough:** (1) `data/second_source/nba-career-points.csv` in Excel next to the quiz; then the key-check logs on GitHub. (2) v0.2 (`archive/490685a.zip`): Career Rebounds, type "malone", then Give up (no popup). (3) v0.4 (`GainBK-main(part 3)` or `archive/f4b5fb8.zip`): Career Rebounds in Crunchtime, "malone", "KD", "durant", finish to the popup; switch to Shootaround.

---

## Part 4 · Iteration and story assembly

**Versions shown:** ChatGPT redesign (`eef47e3`), 50-quiz library and live site, Give up fix (`618d55b`), ChatGPT history-lesson pilot (`a67777e`, `e0ef8f0`), all Dec 5.

| Time | On screen | You say |
|---|---|---|
| 0:00–0:06 | Title: "GainBK · Iteration and story · recorded [date] · versions from Dec 5" | "GainBK, iteration and story update." |
| 0:06–0:25 | v0.4 home and Part 4 home side by side. Tag: **Part 4 · ChatGPT** | "Fans said it looked like Sporcle. So ChatGPT, with Figma, redesigned it: a basketball-program look, and the source and date before you tip off. The illustration is AI-generated." (label it) |
| 0:25–0:45 | v0.1 → v0.2 test logs; key-check before/after | "Two decisions came from evidence. Matching: wrong answers were slipping through, so I rewrote the rules, and now zero do. Keys: the check found sixteen mistakes, so AI-drafted keys are never trusted until checked." |
| 0:45–1:00 | Give up: old spot (p4) vs new (p4.2) | "Testers kept hitting Give up by accident. Now it's red, on its own row, and takes two taps." |
| 1:00–1:15 | History lesson after the 1990s quiz. Tag: **ChatGPT pilot** | "And a new direction: ChatGPT piloted a history lesson after the quiz, three questions about what you just played. That's what I'm building on next." |
| 1:15–1:30 | Beat sheet (Part 4 doc) | "The documentary opens on that 2009 date. Still unresolved: **[e.g. whether fans trust GainBK more than Sporcle, and whether the history lessons actually teach]**." |

**Runthrough:** (1) `GainBK-main(part 3)` and `GainBK-main (p4)` side by side; hover the featured card. (2) GitHub test logs. (3) Press Give up once in the p4 build and once in the p4.2 build. (4) `archive/e0ef8f0.zip` → finish Finals MVPs 1990s → **History lesson & challenge**. (5) `docs/part4-iteration-story.md` beat sheet.
