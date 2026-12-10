# Part 6 · Final package

## Final project statement (max 500 words)

*Written by Jackson; cleaned for dictation and grammar only (Dec 10). About 280 words.*

**Current outcome.** GainBK is a daily sports knowledge game. Users can play the Arcade, the Daily Challenge, or the bonus Chapter of the Week. The Arcade has 10 fact-verified quizzes. The Daily Challenge archive has 24 challenges, from December 8 to December 31, plus one bonus weekly chapter. Users can track their progress through the week and over the month, either in One Shot (blind) mode or with retention stats, where they read the article and then take a test without missing a question. All source links go to NBA.com, except player pictures.

**Two most consequential iteration decisions.**
1. Switching from only quizzes to a daily challenge, to keep people coming back without making them stay on the app too long.
2. Pulling answers from a second source or one trusted domain (NBA.com) instead of AI memory. When I used AI memory, 16 of 100 answers in the original quizzes were wrong. After that, with second-source verification and source links on every page, I stopped using AI memory for content in the app. The Daily challenges are built from NBA.com pages and checked through their links.

**Next responsible step.** Add the 40 extra quizzes after verifying their sources, and make sure the quizzes stay updated correctly, since keeping quizzes current was the goal of the app from the start. I'd also like to share it beyond my friends to see how the wider community responds to something like this.

## Results note

| Criterion | Target | Actual | Met? |
|---|---|---|---|
| Quizzes live | 30 (15/league) | 10 verified NBA quizzes, 0 NFL (+ 24 GainBK Daily challenges, a new format) | No: scope cut to NBA |
| Keys match a second source | All at release | 10/10 quizzes, 100/100 slots after fixing 16 AI-drafted slots; 40 library quizzes not hand-checked | Yes, for the 10 live quizzes |
| Data changes reach quizzes | ≤7 days | Same day: NBA.com refresh run Dec 5, 06:40 CT; run by hand, not scheduled | Once, not automated |
| Correct answers accepted | ≥95% | Automated 526/526 (100%); fan rate not measured | Automated only |
| Wrong answers accepted | <1% | Automated 0/680 (0%); fan rate not measured | Automated only |
| Testers trust GainBK more than Sporcle | 4 of 5 | On Dec 9, after playing the published app, all 4 testers (3 friends + Jackson; 3 of 3 not counting him) said GainBK's Verified label and visible sources were better than Sporcle's (comparison, not a 1–5 trust rating) | Proportion met (100% vs 80%), but 3 independent testers, not 5 |

**Setup:** [test laptop, build version, dates]. **Limitations:** four testers, all people I know, one of them me; automated cases written by me and AI; NBA only. **Unproven:** long-term learning benefit; whether strangers trust it; weekly refresh at scale.

## Final submission checklist (from the brief)

Status as of Dec 8, 2026, 8:45 pm CT. ✅ done · 🟡 partly done · ⬜ not started. Tick each box only when it's true.

| # | Brief item | What it means in plain terms | Status | What's still needed |
|---|---|---|---|---|
| 1 | Submitted the first four checkpoint packages and their dated 1–2 min progress videos | Parts 1–4 each get a short written update plus a dated 1–2 min video uploaded to Blackboard | 🟡 Written updates exist ([Part 1](part1-concept-brief.md), [2](part2-early-prototype.md), [3](part3-working-build.md), [4](part4-iteration-story.md)); all 4 progress videos re-recorded Dec 9 ([playlist](https://www.loom.com/playlists/b5b31e8e-44b0-4c93-ba95-c4363be0b9f9/view)); review in [progress-video-scripts.md](progress-video-scripts.md) | Trim 1–3 to under 2:00, add date cards and the missing closing lines, fill the Part 3/4 [brackets], submit any package not yet on Blackboard |
| 2 | Submitted the Dec 1 rough cuts plus one combined revision memo | A watchable rough documentary, a rough sizzle reel, and a ≤500-word memo on what you'll fix | ✅ Documentary rough cut recorded ([Loom, 10:26](https://www.loom.com/share/e28b8fd7efdf46ce8ef5826da9d02fb2)); sizzle rough cut ([Loom](https://www.loom.com/share/9d299607705841dd8be4f29de9376be8)); revision memo in Jackson's words in [part5-scripts.md](part5-scripts.md#revision-memo-max-500-words) | — |
| 3 | Built a functional project or honestly documented the tested partial outcome | Something real that works, with its limits stated | ✅ Arcade (10 verified quizzes) live; GainBK Daily live; limits in [version-history.md](version-history.md) | Keep the "what isn't verified" list honest in the films |
| 4 | Preserved dated evidence from at least four distinct stages | Proof with dates from 4+ stages (plan, prototype, test, revision…) | ✅ Concept (Dec 4), prototype v0.1 (Dec 4), tests + key check (Dec 4–5), redesign (Dec 5), Daily (Dec 8): commits and test logs | Add your recordings to the capture index in the [journal](journal.md) |
| 5 | Documented at least two evidence-based iteration decisions | Two changes you made because a test or feedback showed a problem | ✅ Six in the [journal](journal.md#iteration-decisions-evidence-based); #1 matching and #2 key check are the strongest | Pick the two for the statement above |
| 6 | Completed a final test tied to stated criteria and reported result and limits | Re-test against the 5 success criteria from the concept brief and write down the real numbers | ✅ Results table filled with real numbers (automated tests, key check, fan rounds Dec 5 and Dec 9: 4 testers, qualitative); limits stated | — |
| 7 | 5–10 min documentary with captions, clear audio, credits, truthful AI labels | The main film, captioned, with credits and "AI-generated" labels on generated shots | 🟡 [Final documentary (Loom, 9:22)](https://www.loom.com/share/983f04cc4c8b4c6fa565f662a0beb935); breakdown in [edit-handoff/](edit-handoff/README.md). The 9:22 cut does not yet show the testers, the results or a rejected AI output, which your memo lists as changes | Turn on Loom captions and check names; if you re-record, add the testers, results and the rejected AI output (16/100); add a credits line |
| 8 | Separate 60–90 s sizzle reel with captions/labels, audio, credits, AI labels | A short standalone teaser, not a clip of the documentary | ✅ [Sizzle reel (Loom, 1:18)](https://www.loom.com/share/4602c6be79bd4b6b9d1c77bc388248b4): captions, shot labels, "AI-generated video" and AI illustration labels, ducked music, full credits incl. CC BY | Watch it once |
| 9 | AI image + AI video used appropriately, plus an AI log with task, prompt, output, judgment, result, evidence | The films must use an AI image tool and an AI video tool, and the log must show your judgment | ✅ AI image (OpenAI, labeled card) and AI video (ElevenLabs LTX-2, labeled) used in the sizzle; AI log covers VO, video, captions and assembly | — |
| 10 | Project files, access/instructions, source assets, editable edit projects or timeline/asset handoffs | The code plus your edit project (or timeline screenshots + asset list) for both films | ✅ Code, README, test instructions in repo; both films made in Loom, so [edit-handoff/](edit-handoff/README.md) has the documentary breakdown, sizzle shot list + CSV, timeline screenshots and asset list | — |
| 11 | Updated the shared journal/source index and contribution evidence | The one journal file is current, with sources and who did what | ✅ [journal.md](journal.md) follows the compressed template | Fill the *(Jackson: …)* notes and capture-index rows |
| 12 | Given the instructor private access or a reviewable offline alternative | The instructor can open everything | 🟡 Repo is public; live sites are public | Share the video/storage folder with the instructor; or attach a repo ZIP |
| 13 | Submitted one 400–600 word individual reflection | Your own essay, submitted separately | ✅ Written: [part7-reflection.md](part7-reflection.md), your words | Submit it on Blackboard |

Also due in the package: the final project statement (Jackson's words, above) and the results note.
