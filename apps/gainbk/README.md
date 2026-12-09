# GainBK Web App

**Play:** [GainBK Daily](https://hardwood-history-weekly.lovable.app/) · [Arcade](https://hardwood-history-weekly.lovable.app/arcade)

This directory contains the released TanStack Start app: dated NBA history quizzes and stories, cream/light and navy/dark modes, the original ten-quiz Arcade, and a web app manifest for home-screen access. Scores and theme preferences are saved locally per browser and site. The original standalone game and its GitHub Pages workflow remain in `../web/`.

## Run locally

Use Node.js 22.12+ (or 24+) and Bun with the checked-in lockfile.

```sh
cd apps/gainbk
bun install --frozen-lockfile
bun run dev
bun run test
bun run build
```

Published hosting is on Lovable; this is a source snapshot, not an automatic Lovable deployment or a GitHub Pages replacement. The runtime source was exported from Lovable revision `e2e5e32cabd490998279f22f89f9c54a6739fd9c`; the Arcade illustration is vendored from the original repo for portability. Third-party article media is linked and credited in the app, not copied into the repository.
