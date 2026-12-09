# GainBK shared journal, source index and AI log

One living file. Keep entries short and link to evidence. Times are Central (CT).
Team: Jackson (solo: owner, developer, data steward, test lead, documentarian).

**Honest timeline note:** the course schedule ran Sept 30 to Dec 4, but GainBK's concept brief and build both happened on Dec 4, 2026 onward. Every entry below uses its real date.

## Build log

### 2026-12-04 · Concept brief (Part 1)
- **Who and work:** Jackson wrote the GainBK concept brief: problem (stale fan-made Sporcle keys), scope, success criteria, test plan.
- **Evidence:** `Ball Knowledge Concept Brief` (Claude Doc); Sporcle example quiz still "current as of 11/7/2009".
- **AI use and judgment:** Claude researched sources and drafted the brief. Jackson verified and edited it. *(Jackson: add one thing you changed or rejected.)*
- **Decision/next:** Start with NBA only: 3 templates, 10 quizzes.

### 2026-12-04 · Build v0.1 · commit `8ad39c2`
- **Who and work:** Jackson (with Claude Code) built the first playable prototype: 10 NBA quizzes (4 Finals MVP decades, 3 MVP-voting top 10s, 3 career-leader top 10s), timed play, team shown beside each blank, nickname/last-name matching, review mode, source and as-of date on every quiz, anonymous on-device test log.
- **Evidence:** commit `8ad39c2`; `docs/test-logs/2026-12-04-matching-v0.1.md`.
- **Observation/test:** Automated matching test: 662/666 correct answers accepted (99.4%, target ≥95%) but 7/420 wrong answers accepted (1.7%, target <1%). Failures: "Kareem Abdul Jabbar" (no hyphen) rejected; "Shai Gilgeous Alexander" rejected; "James" accepted as LeBron; "Gary Payton II" accepted as Gary Payton; "Isaiah Thomas" accepted as Isiah Thomas.
- **AI use and judgment:** Claude drafted `data/aliases.json`. The test showed one AI-drafted alias was wrong: "Isaiah Thomas" is a different NBA player from Isiah Thomas. Removed.
- **Decision/next:** Fix matching before any tester sees it (iteration decision 1, below).

### 2026-12-04 · Build v0.2 · commit `490685a`
- **Who and work:** Fixed the matcher: hyphens/spaces compare equal, "II" suffixes kept, bare "James/Thomas/Paul/Johnson" refused, bad alias removed.
- **Evidence:** commit `490685a`; `docs/test-logs/2026-12-04-matching-v0.2.md`.
- **Observation/test:** 664/664 correct accepted (100%), 0/420 wrong accepted (0%). **Limit:** this test uses spellings I wrote; real fans will type things I didn't think of. Tester round still needed.
- **Open question:** In a 1990 Finals MVP quiz, a fan typing "Isaiah Thomas" almost certainly means Isiah. Accepting it there may be right. Watch for it in testing.
- **Decision/next:** Cross-check all keys against a second source; all 10 quizzes stay labeled "Draft key" until then.

### 2026-12-05 · Key check (hand) · second source
- **Who and work:** Jackson hand-checked every quiz key against its second source.
- **Observation/test:** Career-leader keys were stale/wrong: LeBron James, Kevin Durant and James Harden ranked lower than their real positions on several all-time lists. Jackson fact-checked and filled the second-source files. `check_keys.py` then found **16/100 slots wrong**: career points 6 (Durant should be #5, Harden #9, Carmelo out), career assists 6 (LeBron #3, Westbrook #5), 2002 MVP voting 4 (Payton #6, Iverson #9, Pierce out). The AI-drafted 2016 and 2023 MVP keys were correct. Keys corrected; re-check 100/100; all 10 quizzes promoted to Verified. Evidence: `docs/test-logs/2026-12-05-key-check-before-fix.md`, `-after-fix.md`.
- **AI use and judgment:** The career-leader seeds were drafted from AI memory; the hand check rejected them where wrong.
- **Decision/next:** Career-leader keys must come from the refresh script or a hand check, not AI memory (iteration decision 2).

### 2026-12-05 · Fan test round 1 (2 fans)
- **Who and work:** Jackson ran two fans through the prototype.
- **Observation/test:** (1) "Malone" not accepted when Karl and Moses Malone were both answers; (2) nicknames felt awkward; (3) look too close to Sporcle, though they preferred the compact home screen to Sporcle's scrolling; (4) no end-of-quiz popup, so they missed that it ended.
- **Decision/next:** Build v0.3 from this feedback. Jackson's own ideas: team-color chips, a stat column for career leaders, Crunchtime and Shootaround modes.

### 2026-12-05 · Build v0.3 · commit `5c526fc`
- **Who and work:** Jackson (with Claude Code) built the v0.3 changes: shared last names credit every matching player; results popup; arena-scoreboard look; team abbreviations in primary team colors; stat column; Crunchtime (timed) and Shootaround (untimed, time tracked) modes; mode recorded in the test log.
- **Evidence:** commit `5c526fc`; `docs/test-logs/2026-12-05-matching-v0.3.md`.
- **Observation/test:** Automated matching 664/664 correct, 0/420 wrong, shared last names 1/1.
- **AI use and judgment:** Claude Code implemented the features Jackson specified; team colors are approximate brand primaries, to be eyeballed by Jackson.
- **Decision/next:** Round-2 testing on v0.3.

### 2026-12-05 · Build v0.4 · rule: full name or last name only
- **Who and work:** Jackson set the answer rule after fan feedback; Claude Code implemented it.
- **Observation/test:** Fans found it odd that "KD" counted for Kevin Durant and "Steph" for Stephen Curry; it felt like the game was too loose. Jackson wants answers to be a full name or a last name.
- **Decision/next:** Rule is now **"Full name or last name only."** Nicknames, initials and first names are refused; a shared last name still credits every match; alternate full names (Steph Curry, Akeem Olajuwon) still count. Hint shown on the quiz screen. This reverses the v0.2 choice to refuse "James" alone, since a last name now always counts.
- **AI use and judgment:** The AI-drafted nickname list (KD, Shaq, The Dream...) was rejected as a product choice, not just for accuracy.
- **Evidence:** `docs/test-logs/2026-12-05-matching-v0.4.md` (526/526 correct, 0/680 wrong incl. 28 nicknames refused).

### 2026-12-05 · NBA.com refresh (run on Jackson's PC)
- **Who and work:** Jackson approved running the nba_api refresh on his PC (NBA.com blocks cloud servers); results applied to the three career-leader quizzes.
- **Evidence:** `data/snapshots/2026-12-05-alltimeleaders-summary.json` (pulled 06:40 CT); `docs/test-logs/2026-12-05-key-check-after-refresh.md`.
- **Observation/test:** NBA.com's top 10s match the hand-corrected keys exactly (0 rank changes), an independent confirmation of Jackson's key check. The pull also brought **current team histories the hand-entered keys did not have**: LeBron now shows PHI, Harden CLE, Westbrook SAC. Stat column now filled (e.g. LeBron 43,766 PTS). Nash leads Mark Jackson in assists by 1 (10,335 vs 10,334).
- **Decision/next:** Stats and team lists come only from the refresh, never AI memory. Added NBA.com's historical team codes (UTH, PHL, BLT, CAP, BUF, SAN, GOS) to the team-color map. Key check still 100/100.

### 2026-12-05 · Part 4 interface design

The first fan round favored the compact home screen. The tester guide also asks whether fans notice each quiz’s sources. The Part 4 library adds a featured warm-up and category filters. On the quiz screen, players can check the source and date before choosing a mode. The [design file](https://www.figma.com/design/aHfLsEI7hl776DB8d0EqPC/GainBK?node-id=2-2) includes editable desktop and mobile layouts. The [verification record](test-logs/2026-12-05-part4-ui.md) documents software checks. Trust scores and the next fan round are pending.

### 2026-12-05 · Library expanded to 50 quizzes + public website (branch `expand-library`)
- **Who and work:** Jackson asked to grow the library to ~50 and publish it. Claude Code wrote `scripts/generate_nba_library.py`; it ran on Jackson's PC (NBA.com blocks cloud servers) and produced 40 quizzes: 10 regular-season and 8 playoff career-leader lists, 5 No. 1 pick decades, 17 draft top 10s (2010-2026). Site published with GitHub Pages at https://jmjessup21.github.io/GainBK/ (repo made public by Jackson).
- **Observation/test:** First generator run crashed: NBA.com retired the LeagueLeaders endpoint, so season scoring/assist/rebound champion quizzes were dropped for draft classes rather than rebuilt with guessed qualifying rules. Matching test on 50 quizzes first failed 11 suffix cases (Jr., II); fixed, now 2966/2966 correct, 0/3375 wrong (`docs/test-logs/2026-12-05-matching-50-quizzes.md`).
- **AI use and judgment:** Keys come only from NBA.com data, not AI memory. Basketball-Reference is checked by hand only (its terms bar scraping and AI use), so the 40 new quizzes show "Draft key" until Jackson fills `data/second_source/`.
- **Decision/next:** Hand-check the new quizzes in batches; NBA.com lists LeBron's teams as CLE/MIA/LAL/PHI, so confirm PHI.

### 2026-12-05 · Live site back to the 10 verified quizzes
- **Decision:** Jackson reverted the live site and main to the 10 verified quizzes so the 40 new draft quizzes can be hand-checked off the live site first. The 50-quiz library stays on branch `expand-library` (not deployed). Matcher suffix fix and cache-busting kept.

### 2026-12-05 · Give up button moved and made red (tester feedback)
- **Observation/test:** Many testers found Give up confusing: it sat at the end of the answer box, where an Enter/submit button usually goes.
- **Decision/next:** Give up moved off the answer line into its own row below the rule, styled as a red outlined button with a flag, with a hint ("Ends the round and shows the full key") and a two-step confirm ("Tap again to give up", 3 s). The rule text now says answers fill in as you type, with no Enter button.

### 2026-12-05 · History-lesson pilot (ChatGPT) · commits `a67777e`, `e0ef8f0`
- **Who and work:** ChatGPT built, at Jackson's request, a pilot on branch `history-lessons-transfer`: finishing the 1990s Finals MVP quiz opens three "transfer" questions about chronology and team connections, then an optional lesson that leads with the names the player missed.
- **Observation/test:** `tests/test_history.js` checks grading and missed-topic order. The second commit removed answer cues from the challenge and hid the full key until the player chooses to reveal it.
- **Decision/next:** Immediate practice only; it doesn't measure long-term learning. The idea became the basis for GainBK Weekly/Daily.

### 2026-12-08 · GainBK Weekly → GainBK Daily (Lovable) · Lovable commits `4797371` → `e2e5e32`
- **Who and work:** Lovable built a companion web app, with build prompts written by ChatGPT from Jackson's requests. 10:03 am: GainBK Weekly (one chapter: the 1998–99 Knicks, the first No. 8 seed in the Finals). 3:40 pm: rebranded GainBK Daily with 24 dated challenges, Dec 8–31. 5:24 pm: four blind questions per date, story pages, countdown, Copy result, "Remember this?". 5:40 pm: credited photos and clips on 11 stories. 5:45–5:50 pm: NBA colors, then Light/Dark switch and typewriter story font. 6:28 pm: the original arcade runs inside the app at `/arcade`, plus add-to-home-screen. Published at hardwood-history-weekly.lovable.app; ChatGPT exported it into `apps/gainbk/` (commit `014c3d4`, 6:43 pm).
- **Evidence:** Lovable project "Hardwood History Weekly", edit history; `apps/gainbk/`; [version-history.md](version-history.md).
- **Observation/test:** Lovable ran out of credits mid-build at 3:40 pm and left a broken build (`progress.tsx` errors); the next run fixed it. Final run: 62 automated tests pass; browser checks in emulated desktop, Android and iPhone at 360–1280 px. **Not tested:** real phones, Safari/Firefox, screen readers. Lovable confirmed the source links open, not that each page supports each fact.
- **AI use and judgment:** Lovable rejected one ChatGPT-supplied YouTube link because it belonged to a fan channel ("Motion Station"), not the NBA, and used the Bulls' official highlights instead. It also reworded titles that gave away answers. Jackson rejected the first color pass ("cool white") and asked for the original cream with a dark-mode switch.
- **Decision/next:** Daily facts are draft until Jackson hand-checks them against the cited sources, the same rule as the arcade keys.

### 2026-12-09 · Scripts updated with version history; sizzle voiceover
- **Who and work:** Claude updated the Part 5 scripts, the Part 1–4 progress video scripts and this journal with the full version history. ElevenLabs generated the sizzle-reel voiceover (eleven_v4, voice "Jacob L."), with a corrected line replacing a wrong detail in the first take.
- **Evidence:** [part5-scripts.md](part5-scripts.md), [progress-video-scripts.md](progress-video-scripts.md), [version-history.md](version-history.md); ElevenLabs flow "GainBK sizzle reel voiceover".

<!-- Add new entries above this line, newest last. Template:
### YYYY-MM-DD · Build vX.Y · commit `abc1234`
- **Who and work:**
- **Evidence:**
- **Observation/test:**
- **AI use and judgment:**
- **Decision/next:**
-->

## Iteration decisions (evidence-based)

1. **Matching rules, v0.1 → v0.2 (Dec 4).** *Evidence:* first matching test failed the <1% wrong-answer target (1.7%) and rejected hyphen variants. *Decision:* change normalization, keep suffixes, refuse ambiguous last names, remove a wrong AI alias. *Consequence:* 0% wrong accepted, 100% correct accepted on the automated set; the AI alias list is now treated as a draft that tests must confirm.
2. **Check quiz keys and show their provenance (Dec 5).** The first cross-check found 16 wrong slots. Jackson corrected the keys and all 100 slots matched on the next check. Part 4 displays the verification status, date and source before the round. The next tester round will measure whether fans notice them. [Before](test-logs/2026-12-05-key-check-before-fix.md) · [After](test-logs/2026-12-05-key-check-after-fix.md)
3. **Fan-driven redesign, v0.2 → v0.3 (Dec 5).** *Evidence:* in round 1, 2 fans couldn't get credit for "Malone" when both Karl and Moses were answers, found the look too Sporcle-like, and didn't notice the quiz had ended. *Decision:* a shared last name credits every match, results popup, arena look with team-color chips, stat column, Crunchtime/Shootaround modes. *Consequence:* commit `5c526fc`; matching test still 100%/0%.
4. **Answer rule: full name or last name only (Dec 5).** *Evidence:* fans found nickname and initial answers (KD, Steph) odd. *Decision:* refuse nicknames, initials and first names; a last name always counts; the hint sits on the quiz screen. *Consequence:* commit `f4b5fb8`; 28 nicknames refused, 526/526 correct accepted, 0/680 wrong ([test log](test-logs/2026-12-05-matching-v0.4.md)).
5. **Give up separated from the answer box (Dec 5).** *Evidence:* testers mistook Give up for an Enter button because of where it sat. *Decision:* move it to its own row, red outlined style, two-step confirm. *Consequence:* the answer line now holds only the input; ending a round takes a deliberate second tap.
6. **Theme: keep the cream, add dark mode (Dec 8).** *Evidence:* Jackson reviewed Lovable's NBA-color pass and didn't like the cool white background. *Decision:* restore the original cream for Light, add a Light/Dark switch, use the typewriter font on stories. *Consequence:* Lovable `618f883`; the choice is saved per browser, and the logo is unchanged in both themes.

## AI log

*Key check summary:* of 6 AI-drafted keys, 3 had errors (16 slots); the 4 hand-entered Finals MVP keys had none.

| Date | Phase | Tool | Task and prompt excerpt | Output | Human judgment | Result / evidence |
|---|---|---|---|---|---|---|
| 12-04 | Research, planning | Claude | "Find sources on Sporcle quiz staleness and open NBA/NFL data; draft a concept brief" | Sources + brief draft | Jackson verified links and edited | Concept brief |
| 12-04 | Build | Claude Code | "Build the smallest viable version from the concept brief: NBA only, 3 templates, 10 quizzes" | Web game, scripts, data files | Jackson reviewed the plan and chose a private GitHub repo for dated commits | `8ad39c2` |
| 12-04 | Build (data) | Claude Code | Draft nickname/alias list | `data/aliases.json` | Test caught a wrong alias (Isaiah ≠ Isiah Thomas); removed | `490685a` |
| 12-04 | Build (data) | Claude Code | Draft MVP-voting top 10s (2002, 2016, 2023) and career-leader seeds from memory | 6 draft keys | **Not trusted**: labeled "Draft key" until hand-checked against a second source | `data/second_source/` |
| 12-05 | Build | Claude Code | "Build Part 3 from fan feedback: Malone credits both, results popup, distinct look, team colors, stat column, Crunchtime/Shootaround" | v0.3 | Jackson chose the features from tester feedback and his own ideas | `5c526fc` |
| 12-04 | Test | Claude Code | "Write a test that measures accepted correct answers and accepted wrong answers" | `tests/test_matcher.js` | Test cases are AI-written; real testers needed to confirm | test logs |
| 12-05 | Part 4 design and implementation | ChatGPT with Figma | "Update the look and feel" while keeping Part 3 as a backup | Two editable screens, a playable quiz library and a redesigned scorecard | Jackson requested the redesign. Fan evaluation of this version is pending. | [Part 4 branch](https://github.com/jmjessup21/GainBK/tree/part-4-ux-ui) |
| 12-05 | Part 4 illustration | OpenAI image generation | Generate a 1990s basketball almanac illustration | Local image for the featured quiz | Original decorative asset, independent of the quiz keys. Human review pending. | [Featured artwork](../web/courtside.webp) |
| 12-05 | Learning-design pilot | ChatGPT | History lesson and transfer questions after the 1990s Finals MVP quiz | `web/history.js`, test | Answer cues removed in a second pass | `a67777e`, `e0ef8f0` |
| 12-08 | Prompt writing | ChatGPT | Turned Jackson's requests into detailed Lovable build prompts ("Implement Jackson's latest request: …") | 8 build prompts | Jackson's own words quoted inside them; constraints (no publishing, no GitHub changes) set per prompt | Lovable chat history |
| 12-08 | Build | Lovable | GainBK Weekly, then GainBK Daily: 24 dated challenges, blind quiz, stories, theme, Arcade, home-screen install | Web app, 62 tests | Jackson rejected the cool-white theme; Lovable rejected a fan-channel video link; Daily facts not yet hand-checked | Lovable `4797371` → `e2e5e32`; `014c3d4` |
| 12-08 | Release | ChatGPT | Export the published Lovable app into the repo | `apps/gainbk/` | Original arcade and GitHub Pages left as they were | `014c3d4` |
| 12-09 | Documentation | Claude | Rebuild all scripts around the version history | Part 5 and Part 1–4 scripts | Jackson to confirm PC folder mapping and prompt flow | `version-history.md` |
| 12-09 | Sizzle audio | ElevenLabs (eleven_v4) | "This quiz has almost eight thousand plays… Ball knowledge, kept current." | 49 s VO, 2 takes, plus a 7.5 s fix line | First take said "sketch on a whiteboard… that same night", which was wrong; the fix line replaces it | ElevenLabs flow |

**Featured illustration prompt**

> Original wide editorial still-life illustration for a 1990s basketball almanac quiz feature. One oversized burnt-orange basketball with convincing curved dark forest seams, close-up fine leather pebbles and halftone-printed tonal shading, slightly off center toward the right, with strong angular shadow and a few slender sage-painted court lines receding diagonally underneath. Deep pine-green (#153a2c) half-court, slightly worn matte ink screenprint, warm cream grazing highlights, inspired by period sports program cover printing. High contrast limited palette, striking sophisticated analog sports photography interpreted as two-color risograph. Landscape 3:2, ball fills about 75 percent of height. Frame for a 560 by 340 hero panel with text outside the image. No people, no logos, no words, no numbers, no signatures, no borders, no typography.

## Source index
See the concept brief for sources 1–9. Added:
10. HoopGoat quizzes, https://www.hoopgoat.com/quizzes. Format reference.
11. NBA.com Finals MVP history, https://www.nba.com/news/history-finals-mvp-winners. Second source for Finals MVP quizzes.
12. NBA.com all-time leaders, https://www.nba.com/stats/alltime-leaders. Second source for career leaders.

## Documentary capture index
Name files `YYYY-MM-DD_short-description.ext`. Mark ★ for sizzle-worthy moments.

| Date | File | What it shows | Stage | ★ |
|---|---|---|---|---|
| 12-04 | *(screen recording of the 2009 Sporcle quiz)* | The stale-key problem | Concept | ★ |
| 12-04 | *(screen recording: first playthrough of v0.1)* | Prototype working | Early prototype | ★ |
| 12-04 | *(screenshot: matching test v0.1 failing)* | First failed test | Test | |
| 12-04 | *(screenshot: matching test v0.2 passing)* | Fix works | Iteration | ★ |

## Contributions
All work by Jackson, with AI assistance logged above (Claude Code, ChatGPT, Lovable, ElevenLabs). Evidence: Git history (commits authored as Jackson, co-authored with Claude), test logs, recordings in the capture index.
