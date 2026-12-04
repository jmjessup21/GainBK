# GainBK tester kit (5 fans per round)

Goal: measure wrongly rejected answers, time, and trust versus Sporcle. Store no names: use Tester 1–5.

## Before you start (say this)
> "I'm testing a sports quiz game for a class project. I'll watch you play two quizzes and ask a few questions. I'd like to screen-record the game and record your voice; your face and name won't be used. You can stop anytime. Is that okay?"

Record their yes on camera or in the log. If they say no to recording, take notes only.

## Setup
- Open `web/index.html` on a laptop. Start a screen + mic recording named `YYYY-MM-DD_tester-N.mp4`.
- Ask them to think aloud: "Say what you're typing and why."

## Tasks
1. Play **NBA Finals MVPs of the 1990s** (easy, warm-up).
2. Play one **career leaders** or **MVP voting** quiz of their choice.
3. Open one quiz on Sporcle with a similar topic for 60 seconds (e.g. the NBA All-Time Leaders quiz with the 2009 key).

## Watch for and note
- Any answer they typed that was right but **not accepted** (the game's test log records it under "notAccepted"; confirm out loud).
- Any moment they were confused (where, what they said).
- Did they notice the **source** and **as-of date**?

## Questions after
1. "On a scale of 1–5, how much do you trust this quiz's answers to be current?"
2. "Same question for the Sporcle quiz?"
3. "Which would you rather play again, and why?"
4. "What was annoying or confusing?"

## After all 5
- Press **Download test log (CSV)** on the home screen; save as `docs/test-logs/YYYY-MM-DD-tester-round.csv`.
- Fill in the table below and commit.

| Tester | Quizzes | Scores | Wrongly rejected answers | Trust GainBK (1–5) | Trust Sporcle (1–5) | Prefers | Notes |
|---|---|---|---|---|---|---|---|
| 1 | | | | | | | |
| 2 | | | | | | | |
| 3 | | | | | | | |
| 4 | | | | | | | |
| 5 | | | | | | | |

**Success criterion:** 4 of 5 testers trust GainBK more than Sporcle (higher number).
