# Part 1 · Concept brief (frozen copy)

*Copied into the repo on Dec 8, 2026 from the version of the Claude Doc "Ball Knowledge: Concept Brief" uploaded to the project on Dec 4, 2026, so the instructor can open it. Text unchanged. If you edited the Doc after Dec 4, replace this copy with your latest export.*

---

# Ball Knowledge: Concept Brief

Dec 4, 2026 · @Jackson

## Problem and opportunity

Sporcle's sports quizzes go stale because fixes depend on each quiz's creator. Of Sporcle's 2.2 million-plus quizzes, 96% are user-made ([Sporcle stats](https://www.sporcle.com/stats/)). One NBA all-time leaders quiz with 7,939 plays still uses stats "current as of 11/7/2009" ([quiz](https://www.sporcle.com/games/Knapster/NBAAllTimeLeaders)).

The audience is NFL and NBA fans chasing niche ball knowledge. My inspirations are Kenny Beecham (Enjoy Basketball, KOT4Q), who played Sporcle quizzes on YouTube, and TikTok's Nick Knows Ball. Free, maintained datasets now allow automatic generation and refresh. Retrieval practice also beats rereading for long-term memory ([Roediger & Karpicke, 2006](https://pubmed.ncbi.nlm.nih.gov/16507066/)).

## Project statement

I will build **GainBK**, a web quiz game generating NFL and NBA quizzes from versioned data. Each quiz shows its source and as-of date, refreshed weekly.

**In scope:** Sporcle-style timed quizzes where each blank shows its player's team, from three templates (award-voting top 10, champions, career leaders), with nickname matching and review mode. **Out of scope:** user-made quizzes, accounts, betting, logos, player photos, and formats like airball.gg, Crafted NBA or One in a Curryillion.

**Success criteria**

- 30 quizzes live, 15 per league
- Every key matches a second source at release
- Data changes reach quizzes within 7 days
- 95% of correct answers accepted, under 1% of wrong ones
- 4 of 5 testers trust it more than Sporcle

## Scope plan

**Smallest viable version:** NBA only, three templates, 10 quizzes and a refresh script.

**Key unknowns**

- Data rights: Sports Reference bars tools built on scraped data ([data use](https://www.sports-reference.com/data_use.html)), so I start with [nflverse](https://github.com/nflverse/nflreadr) and [nba\_api](https://github.com/swar/nba_api) and hand-enter awards.
- Whether fans value accuracy over Sporcle's huge library.
- Matching names with accents, nicknames and relocated franchises.\*

\*Answers use the team name of that season (2025 Thunder, 1979 SuperSonics, 1955 Syracuse Nationals); franchise totals and player histories combine both (SEA/OKC for Kevin Durant or Nick Collison). A revived Seattle team would complicate this; out of scope for now.

**Safety and ethics:** follow source terms, credit sources on every quiz, avoid trademarks and gambling, and store only anonymous, consented tester scores.

**Resources and roles:** I fill every role (owner, developer, data steward, test lead, documentarian), with GitHub, free hosting, Python, AI, five fan testers and instructor feedback.

**Timeline**

&#91;embedded content: Fall 2026 build plan · 6 phases, course Parts 1–7\]

Missing a gate means fixing that phase first.

## Test and evidence plan

Progress means meeting each gate.

- **Baseline audit (Oct 11–18):** count stale keys in 20 popular Sporcle NFL/NBA quizzes.
- **Accuracy:** a script checks each key against a second source and logs dated mismatches.
- **Tester rounds (Nov 8, Dec 1):** five fans each, thinking aloud, enough to surface most usability problems ([Nielsen](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/)); I log time, wrongly rejected answers and trust versus Sporcle.
- **Learning signal:** testers replay their round-1 quizzes in round 2; higher scores suggest retention.
- **Change direction if** under 5 of 20 audited quizzes are stale (stress learning), over 5% of correct answers fail (fix matching), or no source permits refresh (curate by hand).

## Documentary plan

**Story questions:** How stale is fan-made sports trivia? Can one person keep quizzes current, and does that earn fans' trust?

**Real moments:** my Sporcle audit, the first caught mismatch, testers playing (with consent), a real trade or record reaching a quiz, and any pivot.

**Dated evidence:** Git commits, a weekly journal, recordings named YYYY-MM-DD, data snapshots and [Wayback Machine](https://web.archive.org/) captures.

## AI plan

1. **Begun 2026-12-04, research and drafting:** Claude found sources and drafted this brief; I verify and edit.
2. **Proposed, key cross-checks:** AI compares generated keys with a second source and explains mismatches; I approve every fix and keep Sports Reference content out of prompts.
3. **Proposed, alias lists:** AI drafts nicknames and spellings ("Shaq", "Jokic"); answers rejected in testing reveal gaps.

## Source index and links

**Progress video (dated):** [Loom, revised Dec 9, 2026 (1:38)](https://www.loom.com/share/4b25b7820f7c463cb7c4aee03464700b) · [first take](https://www.loom.com/share/bf5a6609f4954dbe9ddf88cc3ba68211)

**Development journal:** add link

**Inspiration:** Kenny Beecham's Sporcle quiz [videos ](https://youtu.be/oJp-quZVAM8?si=tmjPxrlY2tiqicOP)(Enjoy Basketball, KOT4Q); Nick Coutracos (@nick.knows.ball) on [TikTok ](https://www.tiktok.com/@nick.knows.ball)and [Instagram](https://www.instagram.com/nick.knows.ball/?hl=en)

**Format reference:** [HoopGoat quizzes](https://www.hoopgoat.com/quizzes), a partial model; GainBK shows each player's team beside the blank before the answer is typed.

Sources, accessed 2026-12-04:

1. [Sporcle Stats](https://www.sporcle.com/stats/). Quiz totals and user-made share.
2. [NBA All Time Leaders](https://www.sporcle.com/games/Knapster/NBAAllTimeLeaders), Sporcle. Stale-data example.
3. [SR and Data Use](https://www.sports-reference.com/data_use.html), Sports Reference. Limits on scraping, AI use and reuse.
4. [2001-02 NBA Awards Voting](https://www.basketball-reference.com/awards/awards_2002.html), Basketball-Reference. Manual check for the 2002 MVP quiz.
5. [nflreadr](https://github.com/nflverse/nflreadr), nflverse. Open NFL data.
6. [nba\_api](https://github.com/swar/nba_api). Python client for NBA.com stats.
7. Roediger, H. L., & Karpicke, J. D. (2006). [Test-enhanced learning: Taking memory tests improves long-term retention](https://pubmed.ncbi.nlm.nih.gov/16507066/). *Psychological Science*, 17(3), 249–255.
8. Nielsen, J. (2000). [Why you only need to test with 5 users](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/). Nielsen Norman Group.
9. [Wayback Machine](https://web.archive.org/), Internet Archive. Dated captures of audited quizzes.
