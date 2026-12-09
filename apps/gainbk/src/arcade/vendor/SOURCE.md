# Vendored GainBK arcade runtime

These five files are the original GainBK arcade's browser runtime, copied **unmodified** from
the public repository so the Arcade page plays exactly like the original.

- Source: https://github.com/jmjessup21/GainBK (branch `main`, folder `web/`)
- Commit: `744c1d656fe986ebeccfb3aab09accbd3c245bf5` (committed 2026-12-05T16:50:45Z)
- Live original: https://jmjessup21.github.io/GainBK/
- Files: `matcher.js`, `teams.js`, `quizzes.js`, `home.js`, `app.js`
- Also taken from the same commit: `web/courtside.webp` (served as a CDN asset, see
  `../courtside.webp.asset.json`) and the page structure of `web/index.html`, adapted in
  `../markup.ts` (site masthead and footer removed; element ids kept).
- Not vendored: `home.css` / `style.css` (restyled with this app's theme tokens in
  `../arcade.css`), the bundled font files (the app already loads Barlow Condensed), and the
  repository's docs, scripts, data snapshots and test logs.

Do not edit these files by hand. To update, re-copy them from a newer commit, change the SHA
above and in `../engine.ts`, and run the arcade tests.
