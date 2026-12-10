# Part 3 · Working build and test update

*GainBK · Jackson · Dec 5, 2026 (under 400 words). Check every [bracket] before submitting.*

**Current build.** v0.4, commit `f4b5fb8`. 10 NBA quizzes across 3 templates. Open `web/index.html`, pick a quiz, choose **Crunchtime** (timed) or **Shootaround** (no clock, time tracked), and type a full name or last name. A results popup shows score, accuracy, time and personal best. Team abbreviations appear in team colors; career-leader quizzes have a stat column. Refresh: `python scripts/fetch_nba_leaders.py`, then `python scripts/build.py`. Key check: `python scripts/check_keys.py`.

## Test plan and results

| Test | Setup | Criterion | Result |
|---|---|---|---|
| Key accuracy | I hand-checked every key against a second source | Every key matches before release | Career-leader keys were wrong: LeBron James, Kevin Durant and James Harden were ranked lower than they really are on several all-time lists. **16 of 100 slots were wrong** (career points 6, career assists 6, 2002 MVP voting 4), all in keys first drafted from AI memory. After correction: 100/100 match; all 10 quizzes marked Verified. |
| Fan testing, round 1 | 3 friends and I played the prototype (v0.2, Dec 5) | 95% correct accepted; trust vs Sporcle | 4 issues (below). [Trust result if you asked.] |
| Freshness (refresh) | Ran `fetch_nba_leaders.py` on my PC, Dec 5 06:40 CT | Data changes reach quizzes within 7 days | Same day: top 10s matched my corrected keys (0 changes), and current teams came through (LeBron PHI, Harden CLE, Westbrook SAC); stat column filled |
| Answer matching (automated) | `node tests/test_matcher.js` | ≥95% / <1% | 100% correct, 0% wrong, shared last names 1/1 (v0.3) |

**What the fans found.**
1. Typing "Malone" in a quiz with Karl *and* Moses Malone wasn't accepted; only full names worked, so they couldn't get credit for both from the name they typed.
2. Nicknames and initials ("KD", "Steph") being accepted felt wrong; answers should be a real name.
3. The look was too close to Sporcle, with nothing to set it apart. They *did* like the compact home screen versus Sporcle's long scrolling.
4. The end of the quiz was missed: no popup, and they didn't realize it had ended.

**Consent and privacy.** Testers agreed to take part; no names are stored, and the on-device log keeps only mode, score, time and rejected guesses.

**Limitations.** Two testers, both people I know. Stale career leaders also show the weakness of AI-drafted data: the seeds came from AI memory, which is why I checked them.

## Iteration decisions tied to evidence
- **Key check → corrected leaders.** *Evidence:* hand check showed active players (LeBron, Durant, Harden) ranked too low. *Decision:* correct from the second source; career-leader keys must come from the refresh script or a hand check, never AI memory. *Consequence:* 16 slots corrected; 100/100 now match and all 10 quizzes show Verified (`docs/test-logs/2026-12-05-key-check-before-fix.md`, `-after-fix.md`).
- **Fan test → v0.3.** *Evidence:* the four issues above. *Decision:* a shared last name now credits every player with it; results popup; new arena-scoreboard look with team-color chips and a stat column; Crunchtime/Shootaround modes (my idea after watching testers); and a clear rule, **"Full name or last name only"**, with no nicknames or initials (v0.4). *Consequence:* commits `5c526fc` and `f4b5fb8`; automated matching 100% correct, 0% wrong, with 28 nicknames now refused.

## Finish plan
- Round 2: the same testers on the newest build, replaying their round-1 quizzes (learning signal) and rating trust vs Sporcle.
- Record narration and gather clips for the documentary.

---

## Progress video script (1:30, dated)

**Recorded video:** [Loom, revised Dec 9, 2026 (2:17)](https://www.loom.com/share/761bfd2165764db48dab689c6a45697a) · [first take](https://www.loom.com/share/2a80cb016da3401990268624b1845224) · [all four, playlist](https://www.loom.com/playlists/b5b31e8e-44b0-4c93-ba95-c4363be0b9f9/view). The script below was the plan; review notes are in [progress-video-scripts.md](progress-video-scripts.md).

| Time | On screen | You say |
|---|---|---|
| 0:00–0:06 | Title: "GainBK · Working build and test · Dec 5, 2026" | "GainBK, working build and test update." |
| 0:06–0:28 | Second-source sheet next to the career points quiz; highlight LeBron, KD, Harden | "I checked every key by hand. 16 of 100 answers were wrong, every one of them in a list the AI drafted from memory: LeBron, Durant and Harden were ranked too low, and the 2002 MVP voting was out of order. After fixing: 100 out of 100." |
| 0:28–0:50 | Old v0.2 build: typing "malone", nothing happens; end of quiz with no popup | "Then three friends and I tested it. Typing 'Malone' didn't work when both Karl and Moses were on the list, it looked too much like Sporcle, and they didn't even notice the quiz had ended." |
| 0:50–1:15 | v0.3: rebounds quiz, type "malone", both fill; team-color chips; finish → results popup; switch Crunchtime/Shootaround | "So here's the new version. The rule is simple now: full name or last name, no nicknames. 'Malone' credits both. Teams show in their colors, there's a results screen, and two modes: Crunchtime against the clock, or Shootaround with no clock that tracks your time." |
| 1:15–1:30 | You or the journal | "The decision my next test will drive: whether the new look and modes actually make fans trust and replay GainBK more than Sporcle. That's round two." |
