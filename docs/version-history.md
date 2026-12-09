# GainBK version history

*One table for every script, video and memo. Times are Central (CT). Built Dec 8, 2026 from the Git history, the Lovable project's edit log, and the files in the shared project folder. Every row links to evidence you can show on screen.*

**Who did what.** Jackson made the product calls and did every hand check and fan test. **Claude / Claude Code** built v0.1 to v0.4, the library and the docs. **ChatGPT** did the Part 4 redesign (with Figma and OpenAI image generation), the history-lesson pilot, wrote the build prompts for Lovable from Jackson's requests, and exported the finished Lovable app into this repo. **Lovable** built GainBK Daily. **ElevenLabs** made the sizzle-reel voiceover.

> Jackson, please check two things: (1) that ChatGPT wrote the Lovable prompts (they read "Implement Jackson's request…", which is how this table reads them), and (2) which version each of your PC folders holds. The folder column below is my best match, not checked: your PC wasn't connected to this thread.

| # | Version | When (CT) | Made with | What changed | Evidence to show | Your folder |
|---|---|---|---|---|---|---|
| 0 | Sketch | Dec 4 | Jackson, by hand | Hand-drawn quiz look: type-a-name box, Stat / Player / Team rows, team names in team colors, "rows as pills, not tabular" | `Initial Draft - GainBK Quiz look.png` (project files) | — |
| 0 | Concept brief | Dec 4 | Claude (research and draft), Jackson (edits) | Problem, scope, five success criteria | *Ball Knowledge: Concept Brief* (Claude Doc) | — |
| 0 | 2002 MVP mockup | Dec 4–5 | AI design mockup | Static mockup of the 2002 MVP-voting quiz | `GainBK Early Artifact 2002 MVP Quiz Mockup.html` (project files) | — |
| 1 | **v0.1** | Dec 4, 3:34 pm | Claude Code | First playable game: 10 NBA quizzes, 3 templates, team shown by each blank, review mode, source and as-of date | commit `8ad39c2`; `test-logs/2026-12-04-matching-v0.1.md` (1.7% wrong accepted) | `GainBK` |
| 2 | **v0.2** | Dec 4, 3:35 pm | Claude Code | Matching fixed; AI alias "Isaiah = Isiah Thomas" removed | commit `490685a`; `matching-v0.2.md` (0% wrong) | `GainBK` |
| 3 | Key check | Dec 5, morning | Jackson, by hand | 16 of 100 slots wrong, all in AI-drafted keys; fixed to 100/100 | `key-check-before-fix.md`, `-after-fix.md`; commit `13e5465` | — |
| 4 | **v0.3** | Dec 5, 6:17 am | Claude Code, from fan test 1 | "Malone" credits both, results popup, arena look, team-color chips, stat column, Crunchtime / Shootaround | commit `5c526fc` | `GainBK-main(part 3)` |
| 5 | **v0.4** | Dec 5, 6:28 am | Claude Code | Rule: full name or last name only (28 nicknames refused) | commit `f4b5fb8`; `matching-v0.4.md` | `GainBK-main(part 3)` |
| 6 | NBA.com refresh | Dec 5, 6:40 am | nba_api on Jackson's PC | Live data matched the hand fixes exactly and added current teams and stats | commit `f335573`; `data/snapshots/2026-12-05-alltimeleaders-summary.json` | `GainBK-main(part 3)` |
| 7 | **Part 4 redesign** | Dec 5, 7:24 am | **ChatGPT** + Figma + OpenAI image generation | Basketball-program look, featured warm-up quiz, category filters, source and date before tip-off, new scorecard, AI illustration `courtside.webp` | commit `eef47e3` (PR #1); Figma file; `test-logs/2026-12-05-part4-ui.md` | `GainBK-main (p4)` |
| 8 | 50-quiz library | Dec 5, 8:30–9:30 am | Claude Code + nba_api on Jackson's PC | 40 more quizzes from NBA.com; went live on GitHub Pages; then pulled back to the 10 verified quizzes | commits `e8dd23c`, `c36b568`; live site jmjessup21.github.io/GainBK | — |
| 9 | Give up fix | Dec 5, 10:21 am | Claude Code, from tester feedback | Give up moved off the answer line, red outline, two-step confirm | commit `618d55b` (PR #3) | `GainBK-main(p4.2)` (= commit `744c1d6`) |
| 10 | **History-lesson pilot** | Dec 5, 4:10–4:27 pm | **ChatGPT** | After the 1990s Finals MVP quiz: 3 "transfer" questions, then an optional lesson that leads with the names you missed. Second commit removed answer cues from the questions | commits `a67777e`, `e0ef8f0` (branch `history-lessons-transfer`) | — |
| 11 | **GainBK Weekly** | Dec 8, 10:03 am | **Lovable** (prompt by ChatGPT) | New companion app: one weekly NBA history chapter (1998–99 Knicks, first No. 8 seed in the Finals), typed headline correction, archive, progress | Lovable `4797371` | — |
| 12 | **GainBK Daily** | Dec 8, 3:40–3:50 pm | **Lovable** | Renamed Daily; 24 dated challenges, Dec 8–31. **Lovable ran out of credits mid-build and left the app broken**; the next run fixed it (30 tests pass) | Lovable `f957bc8` (broken), `06baa34` (fixed) | — |
| 13 | Blind quiz + stories | Dec 8, 5:24 pm | **Lovable** | 4 blind questions per date ("1 of 4"), nothing revealed until you submit, story page, countdown to midnight Central, Copy result, "Remember this?" recall | Lovable `522c981` (41 tests) | — |
| 14 | Story media | Dec 8, 5:40 pm | **Lovable** | Credited photos, team marks and clip links on 11 story pages. **Lovable caught that a YouTube link ChatGPT supplied belonged to a fan channel, not the NBA**, and used the Bulls' official clip instead | Lovable `149c654` | — |
| 15 | NBA colors | Dec 8, 5:45 pm | **Lovable**, from Jackson's feedback | Jackson: "I like the logo but can we change the theme colors to represent the NBA colors?" Blue / navy / white / red; logo frozen | Lovable `c0b7455` | — |
| 16 | Light / Dark + typewriter font | Dec 8, 5:50 pm | **Lovable**, from Jackson's feedback | Jackson rejected the cool-white background: kept the cream, added a Light/Dark switch, typewriter font (IBM Plex Mono) on stories | Lovable `618f883` | — |
| 17 | **Arcade + phones** | Dec 8, 6:28 pm | **Lovable** | The original GainBK arcade now runs inside the app at `/arcade` (code copied unchanged from commit `744c1d6`); add-to-home-screen on iPhone and Android; 62 tests pass | Lovable `e2e5e32`; live at hardwood-history-weekly.lovable.app | — |
| 18 | Into the repo | Dec 8, 6:43 pm | **ChatGPT** | Exported the published Lovable app into `apps/gainbk/`; original arcade and GitHub Pages kept | commit `014c3d4` | — |
| 19 | Sizzle voiceover | Dec 8 | **ElevenLabs** (eleven_v4, voice "Jacob L.") | AI voiceover for the sizzle reel | ElevenLabs flow "GainBK sizzle reel voiceover" | `sizzle-reel/` (project files) |

## What is verified and what isn't

- **Arcade quizzes (10):** every key hand-checked against a second source, then matched by live NBA.com data. Verified.
- **40 library quizzes:** pulled from NBA.com but not hand-checked. Draft, on the `expand-library` branch only.
- **GainBK Daily (24 dates, 96 questions):** the facts came from ChatGPT's prompts. Lovable checked that the source links open. **Jackson then checked the December facts through the links on each quiz page** (not against raw data files, as with the arcade keys). Say how you checked them on camera.
- **Not tested on real phones,** Safari, Firefox or screen readers (Lovable's own report). Lovable tested in emulated iPhone and Android browsers only.

## How to open an old version for filming

Each version can be downloaded as a ZIP and opened offline (`web/index.html`):
`https://github.com/jmjessup21/GainBK/archive/<commit>.zip`. For example, v0.2 is `.../archive/490685a.zip` and v0.3 is `.../archive/5c526fc.zip`. GainBK Daily screens come from hardwood-history-weekly.lovable.app, and each Lovable step can be viewed in the Lovable editor's history.
