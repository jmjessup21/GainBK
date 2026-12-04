# GainBK (Ball Knowledge)

Sporcle-style NFL and NBA quizzes generated from versioned data. Every quiz shows its source and an as-of date, so fans can tell whether the key is current.

Course project: *Development with AI Founder Documentary*, Fall 2026. Owner: Jackson.

## Play it

Open `web/index.html` in any browser (double-click works, no server needed). Pick a quiz, press **Start quiz**, and type names. Correct answers fill in automatically; full names, last names (when unique in the quiz), nicknames and unaccented spellings all work. Press **Give up** or let the timer run out to see the full key in review mode.

## Project layout

| Path | What it is |
|---|---|
| `web/` | The game: `index.html`, `app.js`, `matcher.js` (answer matching), `style.css`, and generated `quizzes.js` |
| `data/quizzes/` | One JSON file per quiz: slots, source, second source, as-of date, status (`draft` / `verified`) |
| `data/aliases.json` | Nicknames and alternate spellings |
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
