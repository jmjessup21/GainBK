# Part 3 · Working build and test update

*GainBK · Jackson · [DATE] (under 400 words). Fill every [bracket] with real results before submitting.*

**Current build.** v[X.Y], commit `[hash]`. 10 NBA quizzes across 3 templates, playable by opening `web/index.html`. Quizzes that matched a second source show a green **Verified** badge; the rest show **Draft key**. Refresh: `python scripts/fetch_nba_leaders.py` then `python scripts/build.py`. Key check: `python scripts/check_keys.py`.

## Test plan and results

| Test | Setup | Success criterion | Result |
|---|---|---|---|
| Answer matching (automated) | `node tests/test_matcher.js`, 664 correct and 420 wrong variants | ≥95% correct accepted, <1% wrong | 100% / 0% (v0.2) |
| Key accuracy | Hand-entered second source for each quiz, `scripts/check_keys.py` | Every key matches before release | [N]/100 slots matched; [N] mismatches in [quizzes] |
| Freshness | Ran refresh script on [date] | Data changes reach quizzes within 7 days | [N] slots changed vs the seed: [e.g. "#7 Wilt → Durant"] |
| Fan testing | 5 fans, think-aloud, recorded with consent (`docs/tester-kit.md`) | 95% of correct answers accepted; 4 of 5 trust GainBK more than Sporcle | [N] wrongly rejected answers out of [N] correct guesses; [N]/5 trusted GainBK more |

**Consent and privacy.** Testers gave verbal consent on recording; logs store no names (Tester 1–5), only scores, time and rejected guesses, kept on the test laptop and in this repo.

**Observations.** [2–3 sentences: where testers hesitated, which answers were rejected, whether they noticed the as-of date.]

**Limitations.** Five testers is a small sample, chosen from people I know. NBA only; NFL not started. The automated matching cases were written by me and AI.

## Iteration decision tied to evidence
**Evidence:** [e.g. "check_keys found 3 mismatches in the AI-drafted 2016 MVP voting key."] **Decision:** [e.g. "No AI-drafted key ships without a hand-entered second source; switched award keys to hand entry first."] **Consequence:** [what changed in the build or process, commit].

## Finish plan
- Remaining build: [fix items from testing]; NFL [in or out, and why].
- Final test: second tester round (replay round-1 quizzes to check the learning signal) and a final key check.
- Story/editing: record narration from `docs/part5-scripts.md`, gather clips from the capture index.

---

## Progress video script (1:30, dated)

| Time | On screen | You say |
|---|---|---|
| 0:00–0:06 | Title: "GainBK · Working build and test · [date]" | "GainBK, working build and test update." |
| 0:06–0:30 | Filling a second-source sheet from NBA.com/Basketball-Reference, then running `check_keys.py` | "I checked every quiz key by hand against a second source. Here's the script comparing them." |
| 0:30–0:50 | The mismatch report (zoom on one mismatch) | "[Read the real result, e.g. 'It caught 3 mistakes in the 2016 MVP key, all from the AI draft.']" |
| 0:50–1:15 | Tester footage (screen + voice, no faces unless they agreed) | "Then five fans played it. [Real result: wrongly rejected answers, trust score.]" |
| 1:15–1:30 | You or the journal | "The decision these results will influence: [e.g. whether AI can draft keys at all, or only check them]." |
