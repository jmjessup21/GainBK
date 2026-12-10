# GainBK shared journal, source index and AI log

One living file, following the course's **compressed shared journal template**. Every build-log entry has the same five fields: (1) date, build/version, commit and contributor; (2) evidence links; (3) observation or test; (4) decision and next step; (5) AI use and judgment. Entries stay short and link to the evidence instead of repeating it. Times are Central (CT).

**Team:** Jackson (solo: owner, developer, data steward, test lead, documentarian).
**Repository:** https://github.com/jmjessup21/GainBK (public; every commit link below opens that exact version, and `https://github.com/jmjessup21/GainBK/archive/<commit>.zip` downloads it for offline review).

**Honest timeline note:** the course schedule ran Sept 30 to Dec 4, but GainBK's concept brief and build both happened on Dec 4, 2026 onward. Every entry below uses its real date.

**Contents:** [Build log](#build-log) · [Iteration decisions](#iteration-decisions-evidence-based) · [AI log](#ai-log) · [Source index](#source-index) · [Documentary capture index](#documentary-capture-index) · [Contributions](#contributions)

## Build log

### 2026-12-04 · Concept brief (Part 1) · no commit (document)
- **Who and work:** Jackson wrote the GainBK concept brief: problem (stale fan-made Sporcle keys), scope, five success criteria, test plan.
- **Evidence:** [part1-concept-brief.md](part1-concept-brief.md) (frozen copy of the Claude Doc "Ball Knowledge: Concept Brief"); [Sporcle example quiz](https://www.sporcle.com/games/Knapster/NBAAllTimeLeaders) still "current as of 11/7/2009"; hand sketch `Initial Draft - GainBK Quiz look.png` (project files).
- **Observation/test:** Sporcle reports 2.2M+ quizzes, 96% user-made, so fixes depend on each creator (source 1).
- **Decision/next:** Start with NBA only: 3 templates, 10 quizzes.
- **AI use and judgment:** Claude researched sources and drafted the brief ("Find sources on Sporcle quiz staleness and open NBA/NFL data; draft a concept brief"). Jackson verified the links and edited it. *(Jackson: add one thing you changed or rejected.)*

### 2026-12-04 · Build v0.1 · commit [`8ad39c2`](https://github.com/jmjessup21/GainBK/commit/8ad39c2) · 3:34 pm
- **Who and work:** Jackson (with Claude Code) built the first playable prototype: 10 NBA quizzes (4 Finals MVP decades, 3 MVP-voting top 10s, 3 career-leader top 10s), timed play, team shown beside each blank, nickname/last-name matching, review mode, source and as-of date on every quiz, anonymous on-device test log.
- **Evidence:** [commit `8ad39c2`](https://github.com/jmjessup21/GainBK/commit/8ad39c2); [test log v0.1](test-logs/2026-12-04-matching-v0.1.md); [Part 2 update](part2-early-prototype.md).
- **Observation/test:** Automated matching test: 662/666 correct answers accepted (99.4%, target ≥95%) but 7/420 wrong answers accepted (1.7%, target <1%). Failures: "Kareem Abdul Jabbar" (no hyphen) rejected; "Shai Gilgeous Alexander" rejected; "James" accepted as LeBron; "Gary Payton II" accepted as Gary Payton; "Isaiah Thomas" accepted as Isiah Thomas.
- **Decision/next:** Fix matching before any tester sees it (iteration decision 1, below).
- **AI use and judgment:** Claude Code built the game from the brief ("Build the smallest viable version: NBA only, 3 templates, 10 quizzes") and drafted `data/aliases.json`. The test showed one AI-drafted alias was wrong: "Isaiah Thomas" is a different NBA player from Isiah Thomas. Removed in v0.2.

### 2026-12-04 · Build v0.2 · commit [`490685a`](https://github.com/jmjessup21/GainBK/commit/490685a) · 3:35 pm
- **Who and work:** Jackson (with Claude Code) fixed the matcher: hyphens/spaces compare equal, "II" suffixes kept, bare "James/Thomas/Paul/Johnson" refused, bad alias removed.
- **Evidence:** [commit `490685a`](https://github.com/jmjessup21/GainBK/commit/490685a); [test log v0.2](test-logs/2026-12-04-matching-v0.2.md).
- **Observation/test:** 664/664 correct accepted (100%), 0/420 wrong accepted (0%). **Limit:** this test uses spellings I wrote; real fans will type things I didn't think of. Open question: in a 1990 Finals MVP quiz, a fan typing "Isaiah Thomas" almost certainly means Isiah.
- **Decision/next:** Cross-check all keys against a second source; all 10 quizzes stay labeled "Draft key" until then.
- **AI use and judgment:** Claude Code wrote the fix and `tests/test_matcher.js` ("Write a test that measures accepted correct answers and accepted wrong answers"). The test cases are AI-written, so real testers are still needed.

### 2026-12-05 · Key check (hand, second source) · commit [`13e5465`](https://github.com/jmjessup21/GainBK/commit/13e5465) · 6:23 am
- **Who and work:** Jackson hand-checked every quiz key against its second source and filled the files in `data/second_source/`.
- **Evidence:** [before fix](test-logs/2026-12-05-key-check-before-fix.md); [after fix](test-logs/2026-12-05-key-check-after-fix.md); [commit `13e5465`](https://github.com/jmjessup21/GainBK/commit/13e5465); [`data/second_source/`](../data/second_source/).
- **Observation/test:** Career-leader keys were stale/wrong: LeBron James, Kevin Durant and James Harden ranked lower than their real positions on several all-time lists. `check_keys.py` found **16/100 slots wrong**: career points 6 (Durant should be #5, Harden #9, Carmelo out), career assists 6 (LeBron #3, Westbrook #5), 2002 MVP voting 4 (Payton #6, Iverson #9, Pierce out). The AI-drafted 2016 and 2023 MVP keys were correct; the 4 hand-entered Finals MVP keys had no errors.
- **Decision/next:** Keys corrected; re-check 100/100; all 10 quizzes promoted to Verified. Career-leader keys must come from the refresh script or a hand check, not AI memory (iteration decision 2).
- **AI use and judgment:** The career-leader and MVP-voting seeds were drafted by Claude Code from memory. The hand check rejected them where wrong: 3 of 6 AI-drafted keys had errors.

### 2026-12-05 · Fan test round 1 (4 testers: 3 friends + Jackson) · build v0.2
- **Who and work:** Jackson ran four testers through the prototype using [tester-kit.md](tester-kit.md): three friends and Jackson himself. *(Corrected Dec 10: this entry first said 2 fans. Jackson confirmed Dec 5, v0.2, and 4 testers in total.)*
- **Evidence:** [Part 3 update](part3-working-build.md); *(Jackson: link the tester recordings or notes here.)*
- **Observation/test:** (1) "Malone" not accepted when Karl and Moses Malone were both answers; (2) nicknames felt awkward; (3) look too close to Sporcle, though they preferred the compact home screen to Sporcle's scrolling; (4) no end-of-quiz popup, so they missed that it ended. Trust vs Sporcle: not recorded.
- **Decision/next:** Build v0.3 from this feedback. Jackson's own ideas: team-color chips, a stat column for career leaders, Crunchtime and Shootaround modes.
- **AI use and judgment:** None in the test itself. The tester kit's script was drafted with Claude; Jackson ran the sessions and wrote down the feedback.

### 2026-12-05 · Build v0.3 · commit [`5c526fc`](https://github.com/jmjessup21/GainBK/commit/5c526fc) · 6:17 am
- **Who and work:** Jackson (with Claude Code) built the v0.3 changes: shared last names credit every matching player; results popup; arena-scoreboard look; team abbreviations in primary team colors; stat column; Crunchtime (timed) and Shootaround (untimed, time tracked) modes; mode recorded in the test log.
- **Evidence:** [commit `5c526fc`](https://github.com/jmjessup21/GainBK/commit/5c526fc); [test log v0.3](test-logs/2026-12-05-matching-v0.3.md).
- **Observation/test:** Automated matching 664/664 correct, 0/420 wrong, shared last names 1/1.
- **Decision/next:** Round-2 testing on v0.3.
- **AI use and judgment:** Claude Code implemented the features Jackson specified ("Build Part 3 from fan feedback: Malone credits both, results popup, distinct look, team colors, stat column, Crunchtime/Shootaround"). Team colors are approximate brand primaries, to be eyeballed by Jackson.

### 2026-12-05 · Build v0.4 · commit [`f4b5fb8`](https://github.com/jmjessup21/GainBK/commit/f4b5fb8) · 6:28 am
- **Who and work:** Jackson set the answer rule after fan feedback; Claude Code implemented it.
- **Evidence:** [commit `f4b5fb8`](https://github.com/jmjessup21/GainBK/commit/f4b5fb8); [test log v0.4](test-logs/2026-12-05-matching-v0.4.md) (526/526 correct, 0/680 wrong incl. 28 nicknames refused).
- **Observation/test:** Fans found it odd that "KD" counted for Kevin Durant and "Steph" for Stephen Curry; it felt like the game was too loose.
- **Decision/next:** Rule is now **"Full name or last name only."** Nicknames, initials and first names are refused; a shared last name still credits every match; alternate full names (Steph Curry, Akeem Olajuwon) still count. Hint shown on the quiz screen. This reverses the v0.2 choice to refuse "James" alone, since a last name now always counts.
- **AI use and judgment:** The AI-drafted nickname list (KD, Shaq, The Dream...) was rejected as a product choice, not just for accuracy.

### 2026-12-05 · NBA.com refresh (run on Jackson's PC) · commit [`f335573`](https://github.com/jmjessup21/GainBK/commit/f335573) · pulled 6:40 am
- **Who and work:** Jackson approved running the nba_api refresh on his PC (NBA.com blocks cloud servers); results applied to the three career-leader quizzes.
- **Evidence:** [snapshot](../data/snapshots/2026-12-05-alltimeleaders-summary.json); [key check after refresh](test-logs/2026-12-05-key-check-after-refresh.md); [commit `f335573`](https://github.com/jmjessup21/GainBK/commit/f335573).
- **Observation/test:** NBA.com's top 10s match the hand-corrected keys exactly (0 rank changes), an independent confirmation of Jackson's key check. The pull also brought **current team histories the hand-entered keys did not have**: LeBron now shows PHI, Harden CLE, Westbrook SAC. Stat column now filled (e.g. LeBron 43,766 PTS). Nash leads Mark Jackson in assists by 1 (10,335 vs 10,334).
- **Decision/next:** Stats and team lists come only from the refresh, never AI memory. Added NBA.com's historical team codes (UTH, PHL, BLT, CAP, BUF, SAN, GOS) to the team-color map. Key check still 100/100.
- **AI use and judgment:** Claude Code wrote `scripts/fetch_nba_leaders.py`; the data itself comes from NBA.com, and the result was checked against Jackson's hand-filled second source.

### 2026-12-05 · Part 4 interface redesign (v0.5) · commit [`eef47e3`](https://github.com/jmjessup21/GainBK/commit/eef47e3) (PR #1) · 7:24 am
- **Who and work:** Jackson asked for a new look; ChatGPT designed it in Figma and implemented it, keeping Part 3 as a backup. Library adds a featured warm-up and category filters; the quiz screen shows source and date before choosing a mode; new scorecard.
- **Evidence:** [commit `eef47e3`](https://github.com/jmjessup21/GainBK/commit/eef47e3); [Figma design](https://www.figma.com/design/aHfLsEI7hl776DB8d0EqPC/GainBK?node-id=2-2) (desktop and mobile); [verification record](test-logs/2026-12-05-part4-ui.md); [Part 4 update](part4-iteration-story.md).
- **Observation/test:** Matcher 526/526 correct, 0/680 wrong; 100/100 key slots match; 21 Chrome UI checks passed; layouts fit at 320–1280 px. The first fan round had favored the compact home screen.
- **Decision/next:** Measure whether fans notice each quiz's sources (trust scores pending).
- **AI use and judgment:** ChatGPT with Figma ("Update the look and feel"); OpenAI image generation made the decorative illustration [`courtside.webp`](../web/courtside.webp) (prompt in the AI log). It is independent of the quiz keys. Fan evaluation of this version is pending.

### 2026-12-05 · Library expanded to 50 quizzes + public website · commit [`e8dd23c`](https://github.com/jmjessup21/GainBK/commit/e8dd23c) (branch `expand-library`) · 9:15 am
- **Who and work:** Jackson asked to grow the library to ~50 and publish it. Claude Code wrote `scripts/generate_nba_library.py`; it ran on Jackson's PC (NBA.com blocks cloud servers) and produced 40 quizzes: 10 regular-season and 8 playoff career-leader lists, 5 No. 1 pick decades, 17 draft top 10s (2010-2026). Site published with GitHub Pages at https://jmjessup21.github.io/GainBK/ (repo made public by Jackson).
- **Evidence:** [commit `e8dd23c`](https://github.com/jmjessup21/GainBK/commit/e8dd23c); [matching test, 50 quizzes](test-logs/2026-12-05-matching-50-quizzes.md); [branch `expand-library`](https://github.com/jmjessup21/GainBK/tree/expand-library).
- **Observation/test:** First generator run crashed: NBA.com retired the LeagueLeaders endpoint, so season scoring/assist/rebound champion quizzes were dropped for draft classes rather than rebuilt with guessed qualifying rules. Matching test on 50 quizzes first failed 11 suffix cases (Jr., II); fixed, now 2966/2966 correct, 0/3375 wrong.
- **Decision/next:** Hand-check the new quizzes in batches; NBA.com lists LeBron's teams as CLE/MIA/LAL/PHI, so confirm PHI.
- **AI use and judgment:** Keys come only from NBA.com data, not AI memory. Basketball-Reference is checked by hand only (its terms bar scraping and AI use), so the 40 new quizzes show "Draft key" until Jackson fills `data/second_source/`.

### 2026-12-05 · Live site back to the 10 verified quizzes · commit [`c36b568`](https://github.com/jmjessup21/GainBK/commit/c36b568) · 9:29 am
- **Who and work:** Jackson decided to pull the 40 draft quizzes off the live site; Claude Code made the revert.
- **Evidence:** [commit `c36b568`](https://github.com/jmjessup21/GainBK/commit/c36b568).
- **Observation/test:** 40 of the 50 live quizzes had no second-source check.
- **Decision/next:** Main and the live site show only the 10 verified quizzes. The 50-quiz library stays on branch `expand-library` (not deployed) until hand-checked. Matcher suffix fix and cache-busting kept.
- **AI use and judgment:** Claude Code carried out the revert; the call to keep unverified keys off the live site was Jackson's.

### 2026-12-05 · Give up button moved and made red · commit [`618d55b`](https://github.com/jmjessup21/GainBK/commit/618d55b) (PR #3) · 10:21 am
- **Who and work:** Jackson reported tester feedback; Claude Code made the change.
- **Evidence:** [commit `618d55b`](https://github.com/jmjessup21/GainBK/commit/618d55b); *(Jackson: link the tester recording or notes.)*
- **Observation/test:** Many testers found Give up confusing: it sat at the end of the answer box, where an Enter/submit button usually goes.
- **Decision/next:** Give up moved off the answer line into its own row below the rule, styled as a red outlined button with a flag, with a hint ("Ends the round and shows the full key") and a two-step confirm ("Tap again to give up", 3 s). The rule text now says answers fill in as you type, with no Enter button.
- **AI use and judgment:** Claude Code implemented the layout Jackson asked for from the testers' feedback.

### 2026-12-05 · History-lesson pilot · commits [`a67777e`](https://github.com/jmjessup21/GainBK/commit/a67777e), [`e0ef8f0`](https://github.com/jmjessup21/GainBK/commit/e0ef8f0) (branch `history-lessons-transfer`) · 4:10–4:27 pm
- **Who and work:** ChatGPT built, at Jackson's request, a pilot: finishing the 1990s Finals MVP quiz opens three "transfer" questions about chronology and team connections, then an optional lesson that leads with the names the player missed.
- **Evidence:** both commits above; [branch `history-lessons-transfer`](https://github.com/jmjessup21/GainBK/tree/history-lessons-transfer); `tests/test_history.js` on that branch.
- **Observation/test:** `tests/test_history.js` checks grading and missed-topic order. The second commit removed answer cues from the challenge and hid the full key until the player chooses to reveal it.
- **Decision/next:** Immediate practice only; it doesn't measure long-term learning. The idea became the basis for GainBK Weekly/Daily.
- **AI use and judgment:** ChatGPT wrote `web/history.js` and the test; answer cues it left in the first pass were removed in the second.

### 2026-12-08 · GainBK Weekly → GainBK Daily (Lovable) · Lovable `4797371` → `e2e5e32`; repo commit [`014c3d4`](https://github.com/jmjessup21/GainBK/commit/014c3d4) · 10:03 am–6:43 pm
- **Who and work:** Lovable built a companion web app, with build prompts written by ChatGPT from Jackson's requests. 10:03 am: GainBK Weekly (one chapter: the 1998–99 Knicks, the first No. 8 seed in the Finals). 3:40 pm: rebranded GainBK Daily with 24 dated challenges, Dec 8–31. 5:24 pm: four blind questions per date, story pages, countdown, Copy result, "Remember this?". 5:40 pm: credited photos and clips on 11 stories. 5:45–5:50 pm: NBA colors, then Light/Dark switch and typewriter story font. 6:28 pm: the original arcade runs inside the app at `/arcade`, plus add-to-home-screen. ChatGPT exported it into `apps/gainbk/` at 6:43 pm.
- **Evidence:** [commit `014c3d4`](https://github.com/jmjessup21/GainBK/commit/014c3d4); [`apps/gainbk/`](../apps/gainbk/); live at https://hardwood-history-weekly.lovable.app/; Lovable project "Hardwood History Weekly" edit history (Lovable commit ids above); [version-history.md](version-history.md) rows 11–18.
- **Observation/test:** Lovable ran out of credits mid-build at 3:40 pm and left a broken build (`progress.tsx` errors); the next run fixed it. Final run: 62 automated tests pass; browser checks in emulated desktop, Android and iPhone at 360–1280 px. **Not tested:** real phones, Safari/Firefox, screen readers. Lovable confirmed the source links open, not that each page supports each fact.
- **Decision/next:** Daily facts are draft until Jackson hand-checks them against the cited sources, the same rule as the arcade keys.
- **AI use and judgment:** ChatGPT turned Jackson's requests into Lovable prompts ("Implement Jackson's latest request: …"). Lovable rejected one ChatGPT-supplied YouTube link because it belonged to a fan channel ("Motion Station"), not the NBA, and used the Bulls' official highlights instead. It also reworded titles that gave away answers. Jackson rejected the first color pass ("cool white") and asked for the original cream with a dark-mode switch.

### 2026-12-08 · Scripts updated with version history; sizzle voiceover · commit [`b1acd3c`](https://github.com/jmjessup21/GainBK/commit/b1acd3c) (PR #4) · 6:55 pm
- **Who and work:** Claude updated the Part 5 scripts, the Part 1–4 progress video scripts and this journal with the full version history. ElevenLabs generated the sizzle-reel voiceover.
- **Evidence:** [commit `b1acd3c`](https://github.com/jmjessup21/GainBK/commit/b1acd3c); [part5-scripts.md](part5-scripts.md), [progress-video-scripts.md](progress-video-scripts.md), [version-history.md](version-history.md); ElevenLabs flow "GainBK sizzle reel voiceover".
- **Observation/test:** The first voiceover take said "sketch on a whiteboard… that same night", which didn't happen.
- **Decision/next:** A corrected 7.5 s line replaces it. Jackson records and edits the films himself.
- **AI use and judgment:** ElevenLabs (eleven_v4, voice "Jacob L."): "This quiz has almost eight thousand plays… Ball knowledge, kept current." Jackson to confirm the folder mapping and prompt flow in version-history.md.

### 2026-12-08 · Journal brought in line with the compressed template · this PR · ~8:45 pm
- **Who and work:** Claude restructured this journal so every entry has the template's five fields with clickable commit links, added the full source index and a frozen copy of the concept brief, and mapped the brief's final submission checklist in [part6-final-package.md](part6-final-package.md).
- **Evidence:** this pull request; [part1-concept-brief.md](part1-concept-brief.md).
- **Observation/test:** Gaps found: some entries lacked commits, evidence or AI fields; sources 1–9 lived only in a Claude Doc the instructor can't open; the capture index had no real files; contributions were one line.
- **Decision/next:** Jackson fills the items marked *(Jackson: …)* and the capture index with his real recordings.
- **AI use and judgment:** Claude reorganized existing entries only; no results, dates or evidence were added that aren't in the Git history or test logs.

### 2026-12-08 · GainBK Daily facts checked (December) · no code change
- **Who and work:** Jackson checked the December daily quizzes against the source links on each quiz page (NBA.com and the other credited pages).
- **Evidence:** his account in [part7-reflection.md](part7-reflection.md); the links in [`daily-content.ts`](../apps/gainbk/src/lib/daily-content.ts) and [`story-media.ts`](../apps/gainbk/src/lib/story-media.ts). Jackson's note: "I did not have to correct any link as they all had present information from the article or subreading from the page linked as well as source-imaging correlating to the correct link as well - no harmful links."
- **Observation/test:** Checked through the linked pages, not against raw data files the way the arcade keys were checked with `check_keys.py`.
- **Decision/next:** December Daily treated as checked via links; record any fact that didn't match.
- **AI use and judgment:** The facts were AI-written (ChatGPT prompts, Lovable build); this was the human check.

### 2026-12-09 · Fan test round 2: published app vs Sporcle (same testers as round 1)
- **Who and work:** The round-1 testers (three friends plus Jackson) played the **published app** (GainBK Daily + Arcade) and compared it with Sporcle. Round 1's feedback on v0.2 (Dec 5) drove the changes that led to the published app.
- **Observation/test:** All testers said GainBK's Verified label and being able to see where each answer comes from were better than Sporcle: **4 of 4, or 3 of 3 not counting Jackson**. *(Jackson first reported "5 testers" for this round; he later confirmed 4 testers in total. Jackson: confirm Dec 9 was the same 4.)* Qualitative comparison, not a 1–5 trust rating; no numeric scores recorded.
- **Decision/next:** The criterion was 4 of 5 (80%). 3 of 3 independent testers (100%) meets the proportion but not the sample size of five. Limits: three friends, not strangers; no numeric rating. Next test: a 1–5 trust rating with fans I don't know.

<!-- Add new entries above this line, newest last. Template (all five fields):
### YYYY-MM-DD · Build vX.Y · commit [`abc1234`](https://github.com/jmjessup21/GainBK/commit/abc1234) · time CT
- **Who and work:**
- **Evidence:** (exact file/commit links; video timestamps when useful)
- **Observation/test:**
- **Decision/next:**
- **AI use and judgment:** (tool, task, prompt excerpt, output, what you accepted/revised/rejected)
-->

## Iteration decisions (evidence-based)

The brief requires at least two. Decisions 1 and 2 are the strongest (both have before/after test logs); the rest are smaller but real.

1. **Matching rules, v0.1 → v0.2 (Dec 4).** *Evidence:* first matching test failed the <1% wrong-answer target (1.7%) and rejected hyphen variants ([v0.1 log](test-logs/2026-12-04-matching-v0.1.md)). *Decision:* change normalization, keep suffixes, refuse ambiguous last names, remove a wrong AI alias. *Consequence:* 0% wrong accepted, 100% correct accepted on the automated set ([v0.2 log](test-logs/2026-12-04-matching-v0.2.md), [`490685a`](https://github.com/jmjessup21/GainBK/commit/490685a)); the AI alias list is now treated as a draft that tests must confirm.
2. **Check quiz keys and show their provenance (Dec 5).** *Evidence:* the first cross-check found 16 wrong slots, all in AI-drafted keys ([before](test-logs/2026-12-05-key-check-before-fix.md)). *Decision:* correct the keys from Jackson's hand-filled second source; career-leader keys only from NBA.com or a hand check. *Consequence:* 100/100 slots match ([after](test-logs/2026-12-05-key-check-after-fix.md), [`13e5465`](https://github.com/jmjessup21/GainBK/commit/13e5465)); NBA.com's refresh later matched exactly ([after refresh](test-logs/2026-12-05-key-check-after-refresh.md)). Part 4 displays the verification status, date and source before the round; the next tester round will measure whether fans notice them.
3. **Fan-driven redesign, v0.2 → v0.3 (Dec 5).** *Evidence:* in round 1 (3 friends + Jackson), testers couldn't get credit for "Malone" when both Karl and Moses were answers, found the look too Sporcle-like, and didn't notice the quiz had ended. *Decision:* a shared last name credits every match, results popup, arena look with team-color chips, stat column, Crunchtime/Shootaround modes. *Consequence:* [`5c526fc`](https://github.com/jmjessup21/GainBK/commit/5c526fc); matching test still 100%/0% ([v0.3 log](test-logs/2026-12-05-matching-v0.3.md)).
4. **Answer rule: full name or last name only (Dec 5).** *Evidence:* fans found nickname and initial answers (KD, Steph) odd. *Decision:* refuse nicknames, initials and first names; a last name always counts; the hint sits on the quiz screen. *Consequence:* [`f4b5fb8`](https://github.com/jmjessup21/GainBK/commit/f4b5fb8); 28 nicknames refused, 526/526 correct accepted, 0/680 wrong ([test log](test-logs/2026-12-05-matching-v0.4.md)).
5. **Give up separated from the answer box (Dec 5).** *Evidence:* testers mistook Give up for an Enter button because of where it sat. *Decision:* move it to its own row, red outlined style, two-step confirm. *Consequence:* [`618d55b`](https://github.com/jmjessup21/GainBK/commit/618d55b); the answer line now holds only the input; ending a round takes a deliberate second tap.
6. **Theme: keep the cream, add dark mode (Dec 8).** *Evidence:* Jackson reviewed Lovable's NBA-color pass and didn't like the cool white background. *Decision:* restore the original cream for Light, add a Light/Dark switch, use the typewriter font on stories. *Consequence:* Lovable `618f883`; the choice is saved per browser, and the logo is unchanged in both themes.

## AI log

Meaningful uses only, oldest first. Each row: task, tool, prompt excerpt, output, human judgment, result and evidence.

*Key check summary:* of 6 AI-drafted keys, 3 had errors (16 slots); the 4 hand-entered Finals MVP keys had none.

| Date | Phase | Tool | Task and prompt excerpt | Output | Human judgment | Result / evidence |
|---|---|---|---|---|---|---|
| 12-04 | Research, planning | Claude | "Find sources on Sporcle quiz staleness and open NBA/NFL data; draft a concept brief" | Sources + brief draft | Jackson verified links and edited | [Concept brief](part1-concept-brief.md) |
| 12-04 | Build | Claude Code | "Build the smallest viable version from the concept brief: NBA only, 3 templates, 10 quizzes" | Web game, scripts, data files | Jackson reviewed the plan and chose a GitHub repo for dated commits | [`8ad39c2`](https://github.com/jmjessup21/GainBK/commit/8ad39c2) |
| 12-04 | Build (data) | Claude Code | Draft nickname/alias list | `data/aliases.json` | Test caught a wrong alias (Isaiah ≠ Isiah Thomas); removed | [`490685a`](https://github.com/jmjessup21/GainBK/commit/490685a), [v0.1 log](test-logs/2026-12-04-matching-v0.1.md) |
| 12-04 | Build (data) | Claude Code | Draft MVP-voting top 10s (2002, 2016, 2023) and career-leader seeds from memory | 6 draft keys | **Not trusted**: labeled "Draft key" until hand-checked; 3 of 6 had errors (16 slots) | [key check before fix](test-logs/2026-12-05-key-check-before-fix.md), [`13e5465`](https://github.com/jmjessup21/GainBK/commit/13e5465) |
| 12-04 | Test | Claude Code | "Write a test that measures accepted correct answers and accepted wrong answers" | `tests/test_matcher.js` | Test cases are AI-written; real testers needed to confirm | [test logs](test-logs/) |
| 12-05 | Build | Claude Code | "Build Part 3 from fan feedback: Malone credits both, results popup, distinct look, team colors, stat column, Crunchtime/Shootaround" | v0.3 | Jackson chose the features from tester feedback and his own ideas | [`5c526fc`](https://github.com/jmjessup21/GainBK/commit/5c526fc) |
| 12-05 | Build (rule) | Claude Code | Implement "full name or last name only" | v0.4 | The AI nickname list was rejected as a product choice | [`f4b5fb8`](https://github.com/jmjessup21/GainBK/commit/f4b5fb8) |
| 12-05 | Part 4 design and implementation | ChatGPT with Figma | "Update the look and feel" while keeping Part 3 as a backup | Two editable screens, a playable quiz library and a redesigned scorecard | Jackson requested the redesign. Fan evaluation of this version is pending. | [`eef47e3`](https://github.com/jmjessup21/GainBK/commit/eef47e3), [Figma](https://www.figma.com/design/aHfLsEI7hl776DB8d0EqPC/GainBK?node-id=2-2) |
| 12-05 | Part 4 illustration (AI image) | OpenAI image generation | Generate a 1990s basketball almanac illustration (full prompt below) | Local image for the featured quiz | Original decorative asset, independent of the quiz keys. *(Jackson: note your review.)* | [`courtside.webp`](../web/courtside.webp) |
| 12-05 | Build (data) | Claude Code | Write a generator for 40 more quizzes from NBA.com | `scripts/generate_nba_library.py` | Run on Jackson's PC; retired endpoint quizzes dropped, not guessed; kept off the live site until hand-checked | [`e8dd23c`](https://github.com/jmjessup21/GainBK/commit/e8dd23c), [`c36b568`](https://github.com/jmjessup21/GainBK/commit/c36b568) |
| 12-05 | Learning-design pilot | ChatGPT | History lesson and transfer questions after the 1990s Finals MVP quiz | `web/history.js`, test | Answer cues removed in a second pass | [`a67777e`](https://github.com/jmjessup21/GainBK/commit/a67777e), [`e0ef8f0`](https://github.com/jmjessup21/GainBK/commit/e0ef8f0) |
| 12-08 | Prompt writing | ChatGPT | Turned Jackson's requests into detailed Lovable build prompts ("Implement Jackson's latest request: …") | 8 build prompts | Jackson's own words quoted inside them; constraints (no publishing, no GitHub changes) set per prompt | Lovable chat history |
| 12-08 | Build | Lovable | GainBK Weekly, then GainBK Daily: 24 dated challenges, blind quiz, stories, theme, Arcade, home-screen install | Web app, 62 tests | Jackson rejected the cool-white theme; Lovable rejected a fan-channel video link; Jackson later checked the December facts through the links on each quiz page | Lovable `4797371` → `e2e5e32`; [`014c3d4`](https://github.com/jmjessup21/GainBK/commit/014c3d4) |
| 12-08 | Release | ChatGPT | Export the published Lovable app into the repo | `apps/gainbk/` | Original arcade and GitHub Pages left as they were | [`014c3d4`](https://github.com/jmjessup21/GainBK/commit/014c3d4) |
| 12-08 | Documentation | Claude | Rebuild all scripts around the version history | Part 5 and Part 1–4 scripts | Jackson to confirm PC folder mapping and prompt flow | [`b1acd3c`](https://github.com/jmjessup21/GainBK/commit/b1acd3c) |
| 12-08 | Sizzle audio | ElevenLabs (eleven_v4) | "This quiz has almost eight thousand plays… Ball knowledge, kept current." | 49 s VO, 2 takes, plus a 7.5 s fix line | First take said "sketch on a whiteboard… that same night", which was wrong; the fix line replaces it | ElevenLabs flow "GainBK sizzle reel voiceover" |
| 12-09 | AI video shot | ElevenLabs (LTX-2 video) | "Slow push-in over a dark navy surface: glowing cream and orange basketball statistics drift upward like particles, then snap into rounded pill-shaped rows of an empty quiz grid… No logos, no readable words, no people." | One 6 s clip (one take) | Illustrative only, labeled "AI-generated video" in both films; shows no real data. LTX-2 chosen over Seedance on cost (2,182 vs 6,497 credits) | ElevenLabs flow "GainBK sizzle reel voiceover" |
| 12-09 | Edit prep | Claude | Results card, key-check card, title/end cards; documentary trim list; sizzle edit plan | 5 PNG cards, [final-cut-plan.md](final-cut-plan.md) | Results card uses only logged results; trust row says "Not measured" | project files `final-cut/` |
| 12-10 | Sizzle assembly | Claude (ffmpeg) + ElevenLabs Scribe | Assemble the reel from the Looms, VO, fix line, AI video, cards and music; transcribe the VO for caption timing | 1:18 MP4 with burned-in captions, shot labels, ducked music and full credits | Scribe transcript used only for word timings; captions follow the approved script | [Loom: sizzle reel](https://www.loom.com/share/4602c6be79bd4b6b9d1c77bc388248b4) |
| 12-10 | Final video fixes | Claude (ffmpeg) | Lay key-check, fan-test, AI image, AI video and results cards over the documentary; burn in captions from Loom's transcript with names corrected; add closing text cards to progress videos 1 and 4 and tighten pauses in 3 | Final documentary 9:30; progress videos 1:45 / 1:53 / 1:48 | Cards use only logged results; no synthetic voice added for Jackson; text cards cover lines he didn't record | [edit-handoff/](edit-handoff/README.md) |
| 12-10 | Captions | Loom auto-captions (documentary); ElevenLabs Scribe word timings (sizzle) | Captions for both films | Loom caption track; sizzle captions burned in from the approved script | Jackson checks player names in the documentary captions | [gainbk-sizzle-captions.srt](gainbk-sizzle-captions.srt) |
| *(to add)* | Documentary (AI video) | *(tool)* | *(prompt)* | *(clip)* | *(what you kept or cut)* | *(file in capture index)* |
| *(to add)* | Documentary (captions) | *(tool)* | Auto-captions | Caption track | *(names fixed by hand)* | *(.srt file)* |

**Featured illustration prompt**

> Original wide editorial still-life illustration for a 1990s basketball almanac quiz feature. One oversized burnt-orange basketball with convincing curved dark forest seams, close-up fine leather pebbles and halftone-printed tonal shading, slightly off center toward the right, with strong angular shadow and a few slender sage-painted court lines receding diagonally underneath. Deep pine-green (#153a2c) half-court, slightly worn matte ink screenprint, warm cream grazing highlights, inspired by period sports program cover printing. High contrast limited palette, striking sophisticated analog sports photography interpreted as two-color risograph. Landscape 3:2, ball fills about 75 percent of height. Frame for a 560 by 340 hero panel with text outside the image. No people, no logos, no words, no numbers, no signatures, no borders, no typography.

## Source index

Title · author/organization · date · link · how it informed GainBK. Sources 1–9 come from the [concept brief](part1-concept-brief.md), accessed 2026-12-04.

| # | Title | Author / org | Date | Link | How it informed the project |
|---|---|---|---|---|---|
| 1 | Sporcle Stats | Sporcle | accessed 2026-12-04 | https://www.sporcle.com/stats/ | 2.2M+ quizzes, 96% user-made: the "fixes depend on each creator" problem |
| 2 | NBA All Time Leaders (quiz) | Knapster, Sporcle | key "current as of 11/7/2009"; accessed 2026-12-04 | https://www.sporcle.com/games/Knapster/NBAAllTimeLeaders | The stale-key example GainBK is built against |
| 3 | SR and Data Use | Sports Reference | accessed 2026-12-04 | https://www.sports-reference.com/data_use.html | Bars scraping and AI use: Basketball-Reference is a manual check only |
| 4 | 2001-02 NBA Awards Voting | Basketball-Reference | accessed 2026-12-04 | https://www.basketball-reference.com/awards/awards_2002.html | Manual second source for the 2002 MVP quiz |
| 5 | nflreadr | nflverse | accessed 2026-12-04 | https://github.com/nflverse/nflreadr | Planned open NFL data (NFL not built) |
| 6 | nba_api | swar (open source) | accessed 2026-12-04 | https://github.com/swar/nba_api | Client used by the refresh and library scripts |
| 7 | Test-enhanced learning: Taking memory tests improves long-term retention | Roediger & Karpicke, *Psychological Science* 17(3) | 2006 | https://pubmed.ncbi.nlm.nih.gov/16507066/ | Retrieval practice beats rereading: why a quiz game can teach (concept brief) |
| 8 | Why you only need to test with 5 users | Jakob Nielsen, Nielsen Norman Group | 2000 | https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ | Sized each tester round at 5 |
| 9 | Wayback Machine | Internet Archive | accessed 2026-12-04 | https://web.archive.org/ | Dated captures of audited quizzes |
| 10 | HoopGoat quizzes | HoopGoat | accessed 2026-12-04 | https://www.hoopgoat.com/quizzes | Format reference; GainBK adds the team beside each blank |
| 11 | Finals MVP winners history | NBA.com | data date 2026-12-04 | https://www.nba.com/news/history-finals-mvp-winners | Second source for the 4 Finals MVP quizzes |
| 12 | All-time leaders | NBA.com (via nba_api) | pulled 2026-12-05 6:40 am | https://www.nba.com/stats/alltime-leaders | Career-leader keys, stats and team histories ([snapshot](../data/snapshots/2026-12-05-alltimeleaders-summary.json)) |
| 13 | Kenny Beecham Sporcle videos | Kenny Beecham (Enjoy Basketball, KOT4Q) | accessed 2026-12-04 | https://youtu.be/oJp-quZVAM8 | Inspiration: fans playing Sporcle quizzes |
| 14 | Nick Knows Ball | Nick Coutracos (@nick.knows.ball) | accessed 2026-12-04 | https://www.tiktok.com/@nick.knows.ball | Inspiration: niche ball-knowledge audience |
| 15 | GainBK Daily story media and facts | Wikimedia Commons, NBA.com, team sites (credited per item) | added 2026-12-08 | [`story-media.ts`](../apps/gainbk/src/lib/story-media.ts), [`daily-content.ts`](../apps/gainbk/src/lib/daily-content.ts) | Per-story photo credits and source links. Jackson checked December's facts through these links |

## Documentary capture index

Name files `YYYY-MM-DD_short-description.ext`; keep large video in shared storage and link it here. Mark ★ for sizzle-worthy moments. Only list files that exist.

| Date | File / link | What it shows | Stage | ★ |
|---|---|---|---|---|
| 12-04 | `Initial Draft - GainBK Quiz look.png` (project files) | Hand sketch of the quiz look | Concept | |
| 12-04 | `GainBK Early Artifact 2002 MVP Quiz Mockup.html` (project files) | Early static mockup | Concept | |
| 12-04 | [test-logs v0.1](test-logs/2026-12-04-matching-v0.1.md) → [v0.2](test-logs/2026-12-04-matching-v0.2.md) | First failed test, then the fix | Early prototype / test | ★ |
| 12-05 | [key check before](test-logs/2026-12-05-key-check-before-fix.md) → [after](test-logs/2026-12-05-key-check-after-fix.md) | 16 wrong AI slots, then 100/100 | Test / iteration | ★ |
| 12-05 | [Figma design](https://www.figma.com/design/aHfLsEI7hl776DB8d0EqPC/GainBK?node-id=2-2) | Part 4 redesign | Iteration | |
| 12-08 | https://hardwood-history-weekly.lovable.app/ | GainBK Daily + Arcade, current outcome | Final build | ★ |
| 12-09 | [Progress video 1 (Loom, 3:52)](https://www.loom.com/share/bf5a6609f4954dbe9ddf88cc3ba68211) | Part 1: the problem, Kenny Beecham and Nick Knows Ball, the 2009 Sporcle quiz, the concept brief | Concept | ★ Sporcle at 2:08–2:50 |
| 12-09 | [Progress video 2 (Loom, 2:34)](https://www.loom.com/share/3bbc63e0921e4f1d9d21ec80215c2f1c) | Part 2: "version 1" (v0.1) playing; Magic Johnson, Isiah Thomas and career-leader names failing; LeBron missing PHI | Early prototype / test | ★ failures at 0:24–1:17 |
| 12-09 | [Progress video 3 (Loom, 3:54)](https://www.loom.com/share/2a80cb016da3401990268624b1845224) | Part 3: "version 2" (v0.3–v0.4): NBA.com-verified keys, name fixes, Shootaround, "Shot lights out!" popup, team colors, Westbrook 8th → 5th | Working build / iteration | ★ popup 1:55–2:30; Westbrook 3:07–3:19 |
| 12-10 | Sizzle clips (Loom, silent): [Updated Player Teams](https://www.loom.com/share/1d5a9b34b1344eb7ae2ca80d72d6ec71) · [Sketch and Mock Up](https://www.loom.com/share/2a113a534ffb4f8d9d98c948cf76cd19) · [ChatGPT/Figma UX/UI update](https://www.loom.com/share/3c6384f5d8f4427f9431f0e676c4abad) · [Shot Lights Out! Progress Page](https://www.loom.com/share/c7ed2c06beb542c2942e6ee4cf15b634) · [Outdated Sporcle](https://www.loom.com/share/7af880392d724687ac4f43f53a5167c6) | Picture for the sizzle reel, mapped in final-cut-plan.md | Sizzle | ★ |
| 12-10 | [GainBK sizzle reel (Loom, 1:18)](https://www.loom.com/share/4602c6be79bd4b6b9d1c77bc388248b4) | Final sizzle: captions, AI labels, CC BY music credit, credits card. Also in project files `sizzle-reel/gainbk-sizzle-reel.mp4` | Sizzle (final) | ★ |
| 12-10 | [Final documentary (Loom, 9:30)](https://www.loom.com/share/3bd22d9b03bb4047a3c0a13982123c72) · final progress videos [1](https://www.loom.com/share/e38c20411c444677966f5a33656a87cb) · [3](https://www.loom.com/share/e7dbbd6d13074da19c64fd6b766e81f7) · [4](https://www.loom.com/share/f2f418720e714d368b1e6af3478bdf31) | Documentary with key-check, fan-test, AI image, AI video and results cards, burned-in captions, credits; Part 1/4 closing cards; Part 3 trimmed to 1:53 | Final | ★ |
| 12-09 | [Final documentary (Loom, 9:22)](https://www.loom.com/share/983f04cc4c8b4c6fa565f662a0beb935) | Full film: Sporcle problem → sketch → v0.1 → 16/100 key check → Version 2 → ChatGPT redesign → GainBK Daily, reflection | Final | ★ |
| 12-09 | [Revised progress videos 1–4 (Loom playlist)](https://www.loom.com/playlists/b5b31e8e-44b0-4c93-ba95-c4363be0b9f9/view): [1](https://www.loom.com/share/4b25b7820f7c463cb7c4aee03464700b) (1:38) · [2](https://www.loom.com/share/9f698e7c6e654395a163f278585db5fa) (1:17) · [3](https://www.loom.com/share/761bfd2165764db48dab689c6a45697a) (2:17) · [4](https://www.loom.com/share/9a0f60af547a4b00845ae281f0056d68) (1:41) | Re-recorded Parts 1–4 after review | Progress | |
| 12-09 | [Final iteration walkthrough (Loom, 3:28)](https://www.loom.com/share/c5626987b9a64e07961fde89f86bb213) | GainBK Daily, archive, progress, Arcade, bonus lesson | Final build | ★ Daily quiz 1:24–1:48 |
| 12-09 | [Documentary rough cut (Loom, 10:26)](https://www.loom.com/share/e28b8fd7efdf46ce8ef5826da9d02fb2) | Full arc from Sporcle to GainBK Daily, reflection and next steps; no sizzle cut yet | Rough cut | ★ Daily demo 6:49–7:50 |
| 12-09 | [Progress video 4 (Loom, 1:44)](https://www.loom.com/share/18acdbb31500420c8bf6573f4e1ceb90) | Part 4: "version 3" (ChatGPT + Figma redesign): library with filters; 40 more quizzes didn't change much, so a new direction | Iteration | |
| *(Jackson)* | *(tester recordings, `YYYY-MM-DD_tester-N.mp4`)* | | Test | |
| 12-09 | Project files `final-cut/` (5 PNG cards); ElevenLabs flow (VO + AI video) | Edit assets for both films | Documentary | |
| 12-09 | [Malone clip (Loom, 0:14)](https://www.loom.com/share/85b5a39b4da84f01b54b63c7bb61f142) | v0.2-era quiz: "Malone" refused, then Moses and Karl Malone typed in full (the bug fans found) | Sizzle | ★ |
| 12-09 | ["Morning" by Scandinavianz (Audio Library)](https://www.audiolibrary.com.co/scandinavianz/morning) | Music for both films; CC BY 3.0, credit line in part5-scripts.md | Documentary | |
| *(Jackson)* | *(final exports of both films)* | | Documentary | |

## Contributions

Solo project: every product decision, hand check and fan test is Jackson's. AI tools did the work listed below at his direction; each is logged above.

| Who | Meaningful work | Evidence | Decision or next step that followed |
|---|---|---|---|
| Jackson | Concept, scope and success criteria | [concept brief](part1-concept-brief.md) | NBA-only smallest viable version |
| Jackson | Hand-filled every second-source file and ran the key check (16 wrong slots found) | [`data/second_source/`](../data/second_source/), [before](test-logs/2026-12-05-key-check-before-fix.md) / [after](test-logs/2026-12-05-key-check-after-fix.md), [`13e5465`](https://github.com/jmjessup21/GainBK/commit/13e5465) | AI memory no longer used for keys |
| Jackson | Ran fan tests; set the answer rule; asked for the Give up fix | [Part 3 update](part3-working-build.md), [`f4b5fb8`](https://github.com/jmjessup21/GainBK/commit/f4b5fb8), [`618d55b`](https://github.com/jmjessup21/GainBK/commit/618d55b) | v0.3, v0.4, Give up row |
| Jackson | Ran the NBA.com refresh and library generator on his PC | [`f335573`](https://github.com/jmjessup21/GainBK/commit/f335573), [`e8dd23c`](https://github.com/jmjessup21/GainBK/commit/e8dd23c) | Pulled the 40 drafts off the live site ([`c36b568`](https://github.com/jmjessup21/GainBK/commit/c36b568)) |
| Jackson | Directed the Part 4 redesign and GainBK Daily; rejected the cool-white theme | [`eef47e3`](https://github.com/jmjessup21/GainBK/commit/eef47e3), [`014c3d4`](https://github.com/jmjessup21/GainBK/commit/014c3d4) | Cream + dark mode |
| Jackson | Records and edits the documentary, sizzle reel and progress videos | *(capture index above)* | — |
| Claude / Claude Code | v0.1–v0.4, scripts, tests, library generator, docs and scripts | commits co-authored "Claude" in the [Git history](https://github.com/jmjessup21/GainBK/commits/main) | Reviewed and tested by Jackson |
| ChatGPT (+ Figma, OpenAI image gen) | Part 4 redesign, history pilot, Lovable prompts, app export | [`eef47e3`](https://github.com/jmjessup21/GainBK/commit/eef47e3), [`a67777e`](https://github.com/jmjessup21/GainBK/commit/a67777e), [`014c3d4`](https://github.com/jmjessup21/GainBK/commit/014c3d4) | Reviewed by Jackson |
| Lovable | Built GainBK Daily and the integrated Arcade | Lovable edit history, [`apps/gainbk/`](../apps/gainbk/) | Jackson checked December's facts via the linked sources |
| ElevenLabs | Sizzle-reel voiceover | ElevenLabs flow | Wrong first-take line replaced |
