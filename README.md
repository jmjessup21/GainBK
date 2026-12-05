# GainBK (Ball Knowledge)

GainBK is a basketball quiz game with 10 NBA quizzes (a 50-quiz library is in review on the `expand-library` branch) built from versioned data. Every quiz shows its source and an as-of date, so fans can tell whether the key is current.

Course project: *Development with AI Founder Documentary*, Fall 2026. Owner: Jackson.

## Play it

**Live site:** https://jmjessup21.github.io/GainBK/

Open `web/index.html` in a browser. The game runs offline and needs no installation.

Begin with the featured 1990s Finals MVP quiz or filter the library by category. Open a quiz to see its team hints, data date and sources. Choose **Crunchtime** for a countdown or **Shootaround** for an untimed round, then select **Tip off**.

Type a full name or last name. Correct guesses fill in automatically, including every season or player that shares a match. Accents and punctuation are optional. Press Enter to check a guess that did not fill a slot. After the round, review the full key or play again. Personal bests for each mode and the CSV test log are saved in the browser on the device you used.

The [Part 4 design in Figma](https://www.figma.com/design/aHfLsEI7hl776DB8d0EqPC/GainBK?node-id=2-2) and [iteration notes](docs/part4-iteration-story.md) document the redesign.

## History lesson pilot

Finish the 1990s Finals MVP quiz in either mode to open **History lesson & challenge**. Try three questions about the chronology and team connections before opening the optional lesson. The lesson leads with the story beats that include names missed in the round, and links to the league's Finals MVP history. The full quiz key stays hidden until you choose to reveal it. The answer check is untimed and separate from the arcade score. It neither schedules review nor stores practice answers. It is immediate practice, not a long-term retention measure.

Run `node tests/test_history.js` for question grading and missed-topic ordering checks.

## Project layout

| Path | What it is |
|---|---|
| `web/` | The offline game, quiz library, answer matcher, styles, local illustration and generated quiz data |
| `data/quizzes/` | One JSON file per quiz: slots, source, second source, as-of date, status (`draft` / `verified`) |
| `data/aliases.json` | Accepted alternate full names |
| `scripts/build.py` | Packs the quiz JSON into `web/quizzes.js` |
| `scripts/seed_manual.py` | Writes the hand-entered quizzes (run once) |
| `scripts/fetch_nba_leaders.py` | Refreshes career-leader quizzes from NBA.com via `nba_api` (run on your own computer) |
| `tests/test_matcher.js` | Answer-matching test (accepts correct, rejects wrong) |
| `docs/` | Journal, AI log, test logs, checkpoint updates |

## Rebuild after editing data

```
python scripts/build.py
node tests/test_matcher.js
```

## Refresh data (NBA career leaders)

```
pip install nba_api
python scripts/fetch_nba_leaders.py
python scripts/build.py
```

## Data and rights

Data comes from open sources (`nba_api` for NBA.com stats, nflverse for NFL) and hand entry. Sports Reference sites are used only for manual spot checks, never scraped or pasted into AI prompts. No logos, player photos, or betting content.
