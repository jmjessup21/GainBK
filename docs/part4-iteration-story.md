# Part 4 · Iteration and story assembly

*GainBK · December 5, 2026*

**Revised build.** The [Part 4 branch](https://github.com/jmjessup21/GainBK/tree/part-4-ux-ui) starts at `31ac9c5`. The library features the round-one warm-up, the 1990s Finals MVPs quiz. Category filters keep the other nine quizzes within reach. Fans in the [first test round](journal.md) liked the compact library and said the early build resembled Sporcle. The new basketball program design keeps the library compact and gives the game its own identity. [Desktop and mobile designs](https://www.figma.com/design/aHfLsEI7hl776DB8d0EqPC/GainBK?node-id=2-2) · [Build verification](test-logs/2026-12-05-part4-ui.md)

## Two evidence-based iteration decisions
1. **Matching rules (v0.1 → v0.2).** Evidence: first matching test accepted 1.7% of wrong answers ("James" → LeBron, "Gary Payton II" → Gary Payton) and rejected "Kareem Abdul Jabbar." Decision: new normalization, keep suffixes, refuse ambiguous last names, remove an AI alias that confused Isiah and Isaiah Thomas. Consequence: 0% wrong accepted; AI-drafted data now counts as unverified until tested. Links: `docs/test-logs/2026-12-04-matching-v0.1.md`, `-v0.2.md`, commits `8ad39c2` → `490685a`.
2. **Make verification visible before play.** An early [key check](test-logs/2026-12-05-key-check-before-fix.md) found 16 mismatches across 100 slots. Jackson corrected the keys, and the [recheck](test-logs/2026-12-05-key-check-after-fix.md) matched 100/100. The tester kit asks whether fans notice the source and date. The Part 4 quiz setup now shows the verification status, data date and source before tip-off. The next fan round will measure whether players notice and trust that information.

## Final-test readiness
- **Criteria:** ≥95% correct answers accepted and <1% wrong (fan guesses, not my list); every shipped key matches a second source; 4 of 5 testers trust GainBK more than Sporcle; refresh reaches quizzes within 7 days.
- **Setup:** round-2 testers replay their round-1 quizzes on the final build; final `check_keys.py` run; one refresh run with its dated snapshot in `data/snapshots/`.
- **Constraints:** NBA only; five testers; testers recruited from people I know.
- **Evidence to capture:** screen + voice of each tester, the CSV test log, the key-check report, the refresh diff.

---

## Documentary beat sheet (target 7:00)

| # | Beat | Time | Real evidence | Generated (labeled) |
|---|---|---|---|---|
| 1 | Cold open: the 2009 Sporcle key | 0:00–0:30 | Screen recording of the quiz and "current as of 11/7/2009" | |
| 2 | Why I care: Kenny Beecham, Nick Knows Ball, ball knowledge | 0:30–1:15 | You on camera or voice; screenshots of the inspiration channels (credited) | AI image: "an old trophy case of quiz answers gathering dust" |
| 3 | The plan: concept brief and success criteria | 1:15–1:45 | Concept brief scrolling, criteria highlighted | |
| 4 | First build with AI | 1:45–2:45 | Screen recording of Claude Code session, first playthrough, commit history | |
| 5 | First failure: matching test | 2:45–3:30 | v0.1 test log, "Isaiah ≠ Isiah" | |
| 6 | Can AI-drafted keys be trusted? Key check | 3:30–4:30 | Hand-checking on camera, `check_keys.py` report | AI video: short "data flowing into a quiz" explainer shot |
| 7 | Fans play it | 4:30–5:30 | Tester screen + voice, trust scores | |
| 8 | Actual outcome vs criteria | 5:30–6:15 | Results table on screen, real numbers | |
| 9 | Reflection, AI accepted/rejected, next step, credits | 6:15–7:00 | You on camera/voice, journal | |

## Sizzle hook and shot list (75 s)
- **Hook (0–8 s):** "This quiz has 7,939 plays. Its answers are from 2009." Hard cut to the date on screen.
- **Shots:** ★ the 2009 date; ★ typing "Jordan" and six Finals MVP seasons filling in; ★ test failing, then passing; ★ the key-check catching a real mistake; ★ a tester's reaction; ★ results card with real numbers; end card "GainBK · Ball knowledge, kept current."

## Source index for both films
All clips live in `[shared folder link]`, indexed in `docs/journal.md` → Documentary capture index. Generated material listed in the AI log with its prompt.

---

## Progress video script (1:30, dated)

**Recorded video:** [Loom, revised Dec 9, 2026 (1:41)](https://www.loom.com/share/9a0f60af547a4b00845ae281f0056d68) · [first take](https://www.loom.com/share/18acdbb31500420c8bf6573f4e1ceb90) · [all four, playlist](https://www.loom.com/playlists/b5b31e8e-44b0-4c93-ba95-c4363be0b9f9/view). The script below was the plan; review notes are in [progress-video-scripts.md](progress-video-scripts.md).

| Time | On screen | You say |
|---|---|---|
| 0:00–0:06 | Title: "GainBK · Iteration and story · recorded Dec 9, 2026" | "GainBK, iteration and story update." |
| 0:06–0:35 | v0.1 test log next to v0.2 | "Two things changed because of evidence. First, matching: wrong answers were slipping through, so I rewrote the rules. Now zero do." |
| 0:35–1:00 | Key-check reports, then the quiz setup screen | "The first check found sixteen mistakes in a hundred slots. After correcting them, I wanted fans to see what they were playing against. The source and date now sit above the game controls." |
| 1:00–1:20 | Beat sheet on screen | "This is the documentary's structure, and the sizzle reel opens on that 2009 date." |
| 1:20–1:30 | You | "Still unresolved before the final test: [e.g. whether round-2 testers score higher, and NFL]." |
