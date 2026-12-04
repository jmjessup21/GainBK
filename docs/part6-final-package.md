# Part 6 · Final package

## Final project statement (max 500 words, draft: update with real results)

**Current functional outcome.** GainBK is a working web quiz game with [10] NBA quizzes across three templates: Finals MVPs by decade, MVP-voting top 10s, and career-leader top 10s. Each blank shows the player's team, answers fill in as you type (full names, unique last names, nicknames, unaccented spellings), and review mode shows the full key. Every quiz displays its source, its second source and its as-of date. [N] of [10] quizzes are verified against a second source; the rest stay labeled as draft keys. A script refreshes the career-leader quizzes from NBA.com through nba_api and saves a dated snapshot. NFL quizzes, accounts and a scheduled weekly refresh are not built.

**Two most consequential iteration decisions.**
1. *Matching rules.* The first automated test accepted 1.7% of wrong answers and exposed an AI-drafted alias that merged two different players (Isiah and Isaiah Thomas). I rewrote normalization, kept name suffixes, refused ambiguous last names and removed the alias. Wrong answers accepted dropped to 0%, and I started treating every AI-drafted file as unverified until tested.
2. *[Second decision from the key check or tester round, with its evidence and consequence.]*

**Next responsible step.** [e.g. Schedule the weekly refresh, build NFL quizzes from nflverse, and test with fans I don't know, measuring trust and replay scores over two weeks.]

## Results note

| Criterion | Target | Actual | Met? |
|---|---|---|---|
| Quizzes live | 30 (15/league) | [10 NBA, 0 NFL] | [No: scope cut to NBA MVP] |
| Keys match a second source | All at release | [N/10 quizzes, N/100 slots] | |
| Data changes reach quizzes | ≤7 days | [refresh run on DATE; manual, not scheduled] | |
| Correct answers accepted | ≥95% | Automated 100%; fans [N%] | |
| Wrong answers accepted | <1% | Automated 0%; fans [N] | |
| Testers trust GainBK more than Sporcle | 4 of 5 | [N of 5] | |

**Setup:** [test laptop, build version, dates]. **Limitations:** five testers known to me; automated cases written by me and AI; NBA only. **Unproven:** long-term learning benefit; whether strangers trust it; weekly refresh at scale.

## Package checklist
- [ ] Documentary (MP4) and sizzle reel (MP4), titled "GainBK · Ball Knowledge · Jackson", with captions (burned in or .srt)
- [ ] Repo access for the instructor (Settings → Collaborators) or a zip of the repo
- [ ] `docs/journal.md` (journal, AI log, sources, capture index, contributions) up to date
- [ ] Test logs in `docs/test-logs/`, final results note above filled in
- [ ] Edit project files or timeline screenshots + asset list for both films
- [ ] Progress videos for Parts 2–4 linked in the journal
- [ ] Individual reflection submitted separately
