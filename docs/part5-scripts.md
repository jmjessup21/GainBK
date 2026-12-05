# Part 5 · Documentary and sizzle scripts, revision memo

*GainBK · Jackson · updated Dec 5, 2026 with real results through the Give up fix.*

Speak in your own words; the lines are a guide. Everything below is real unless it's in **[brackets]**: those are blanks only you can fill (see the list at the end). **Label every AI-generated shot on screen** for its whole duration: "AI-generated illustration" or "AI-generated video".

**AI visuals in this film (required by the brief):**
- **AI image (already made):** the featured-quiz basketball illustration `web/courtside.webp` (OpenAI image generation, prompt in the AI log). Show it in section 6 with a label.
- **AI video ([to make]):** one 5–8 s generated shot, e.g. "stat numbers flowing into a quiz grid" (Runway, Veo, Sora or Kling). Log the tool and prompt in the AI log.
- **AI editing ([to do]):** auto-captions in CapCut or Descript, then fix player names by hand (Olajuwon, Jokić, Gilgeous-Alexander, Dybantsa).

## Documentary: "Ball Knowledge" (target 8:00, must land 5:00–10:00)

### 1 · Cold open (0:00–0:30)
| Time | On screen | You say |
|---|---|---|
| 0:00–0:10 | Screen recording: Sporcle NBA All-Time Leaders quiz, slow zoom to "current as of 11/7/2009" | (beat) "Almost eight thousand people have played this quiz." |
| 0:10–0:22 | The quiz's key, still listing 2009 numbers | "Its answers are from 2009. LeBron was 24." |
| 0:22–0:30 | Title card: **Ball Knowledge** · building GainBK · Jackson · Fall 2026 | |

### 2 · The opportunity (0:30–1:15)
| 0:30–0:50 | **On camera** (or voice over your desk) | "I'm Jackson. I grew up on Kenny Beecham playing Sporcle and Nick Knows Ball on TikTok. Ball knowledge is the whole point, and stale answers break it." |
| 0:50–1:05 | Sporcle stats page: 96% user-made | "96% of Sporcle's quizzes are made by users. When the creator stops updating, the quiz goes stale." |
| 1:05–1:15 | Concept brief, success criteria highlighted | "So my question: can one person, with AI, build quizzes that stay current? I'll be honest, I started late. The whole build happened December 4th and 5th." |

### 3 · First build with AI (1:15–2:15)
| 1:15–1:40 | GitHub commit list: `8ad39c2` v0.1 | "I used Claude Code as my developer. I gave it my brief and it built the first version: ten NBA quizzes in three types." |
| 1:40–2:05 | Playing v0.1 (or today's build): typing "Jordan", six seasons fill | "The team shows next to each blank. Type 'Jordan' and every season he won fills in." |
| 2:05–2:15 | Source and as-of line | "And this is the whole idea: where the data came from, and when." |

### 4 · First failures: matching (2:15–3:00)
| 2:15–2:35 | `test-logs/2026-12-04-matching-v0.1.md`, highlight 1.7% | "The first test typed over a thousand answers. 1.7% of wrong answers were accepted, which misses my under-1% target." |
| 2:35–2:50 | aliases.json, the "Isaiah Thomas" line | "And the AI made a mistake I almost missed. It listed Isaiah Thomas as a nickname for Isiah Thomas. Those are two different players." |
| 2:50–3:00 | v0.2 log: 0% | "Fixed: zero wrong answers. Decision one: anything the AI drafts is a draft until a test says otherwise." |

### 5 · Can AI keys be trusted? (3:00–4:00)
| 3:00–3:20 | You filling a second-source sheet from NBA.com / Basketball-Reference | "Some answer keys came from AI memory, so I checked every one by hand." |
| 3:20–3:45 | `key-check-before-fix.md`: 84/100, mismatch list | "Sixteen out of a hundred answers were wrong, and every single one was in a list the AI drafted. Durant and Harden were ranked too low, LeBron's assists too." |
| 3:45–4:00 | `key-check-after-fix.md`: 100/100; refresh snapshot showing LeBron PHI | "After fixes: a hundred out of a hundred. Then I pulled live NBA.com data. It matched my fixes exactly, and it already knew LeBron's latest team." |

### 6 · Fans play it (4:00–5:15)
| 4:00–4:25 | Tester screen recordings (consented, no names) | "Two fans played it. Typing 'Malone' didn't work when Karl and Moses were both answers. It looked too much like Sporcle. And they didn't notice when the quiz ended." |
| 4:25–4:45 | v0.3: "malone" fills both; results popup; team colors; Crunchtime/Shootaround | "So I changed it: Malone fills both, there's a results screen, team colors, and two modes, Crunchtime and Shootaround." |
| 4:45–5:00 | Typing "KD", rejected; "Durant" accepted | "They also thought nicknames like KD felt like cheating. New rule: full name or last name only." |
| 5:00–5:15 | **AI-generated illustration** (label it): `courtside.webp` on the redesigned home screen | "For the redesign I used ChatGPT and Figma, plus an AI-generated illustration, labeled here." |

### 7 · Scaling up and going live (5:15–6:30)
| 5:15–5:30 | **AI-generated video** (label it): stats flowing into a quiz grid | "Next I wanted a real library." |
| 5:30–5:55 | Generator output: 40 quizzes; the LeagueLeaders error | "A script pulled forty more quizzes from NBA.com: career and playoff leaders and draft classes. One NBA.com data source had been shut off, so I swapped those quizzes out instead of guessing." |
| 5:55–6:10 | Test log: the Knox II failures | "Testing the bigger library caught a bug: 'Kevin Knox' wasn't accepted for Kevin Knox the Second. Fixed." |
| 6:10–6:30 | The live site at jmjessup21.github.io/GainBK | "And it went live on GitHub Pages. Then I pulled it back to the ten verified quizzes, because the forty new ones haven't been hand-checked yet." |

### 8 · Actual outcome (6:30–7:15)
| 6:30–6:45 | Give up button before/after | "One more from testers: Give up sat where an Enter button usually is. Now it's red, on its own row, and you have to tap twice." |
| 6:45–7:15 | Results table (Part 6) on screen | "Against my criteria: answer matching passed, every live key matches a second source, and NBA.com data reached the quizzes the same day. But I have ten verified quizzes, not thirty, NBA only, and [trust result: say honestly whether you measured it]." |

### 9 · Reflection and next (7:15–8:00)
| 7:15–7:40 | **On camera** or voice over the journal | "AI made me fast. It was also confidently wrong: a player's name and sixteen answers. My job turned into building the checks that catch that." |
| 7:40–7:52 | Roadmap text | "Next: hand-check the forty new quizzes, add NFL from nflverse, and test with fans I don't know." |
| 7:52–8:00+ | Credits | |

**Credits card:** Created by Jackson · Built with Claude Code (Anthropic); Part 4 redesign with ChatGPT and Figma · AI illustration: OpenAI image generation · AI video: **[tool]** · Captions: **[tool]**, corrected by hand · Data: NBA.com via nba_api; NBA.com Finals MVP history; manual checks against Basketball-Reference · Quiz examples: Sporcle (screen recordings for commentary) · Inspiration: Kenny Beecham, Nick Coutracos (@nick.knows.ball) · Music: **[track, artist, license]** · Testers: anonymous fans, recorded with consent · Generated shots are labeled on screen.

---

## Sizzle reel (75 s, must land 60–90 s with title and end card)

| Time | Shot | Text on screen / you say |
|---|---|---|
| 0:00–0:06 | Zoom on "current as of 11/7/2009" | TEXT: "7,939 plays." / "Answers from 2009." |
| 0:06–0:10 | Title slam | **GAINBK** · "Ball knowledge, kept current" |
| 0:10–0:20 | Type "Jordan": six seasons snap in | VO: "I built a sports quiz that knows what year it is." |
| 0:20–0:30 | Key-check report: 16 mismatches → 100/100 | TEXT: "16 wrong answers from AI memory. Caught." |
| 0:30–0:40 | "Malone" fills both; team-color chips | TEXT: "Built from fan feedback." |
| 0:40–0:50 | Library scrolling: 50 quizzes | TEXT: "50 quizzes from NBA.com." |
| 0:50–0:58 | **AI-generated video** shot (labeled) | TEXT: "AI-generated" in corner |
| 0:58–1:08 | Live site + "Shot lights out!" popup | VO: "Live on the web." |
| 1:08–1:15 | End card | **GainBK** · jmjessup21.github.io/GainBK · Jackson · Fall 2026 · "Built with Claude Code. Generated shots labeled." |

---

## Revision memo (max 500 words)

**Self-review or feedback received:** **[who watched the rough cuts, or what you noticed rewatching].**

**Three most important final changes across both films (suggested; keep the ones that are true):**
1. Keep the documentary under 8:30 by trimming section 3 (the build) to its two strongest shots.
2. Correct auto-caption errors on player names (Olajuwon, Jokić, Gilgeous-Alexander, Dybantsa).
3. Make the "AI-generated" labels large and on screen for the full shot in both films.

**Remaining evidence gaps:** no trust score vs Sporcle yet; second tester round not run; 40 new quizzes not hand-checked; NFL not built.

**Edit handoff:** **[editor]** project files at **[link]**; timeline screenshots and asset list in `docs/edit-handoff/`.

---

## What's still blank (only you can fill these)
1. **Trust vs Sporcle:** the brief's 4-of-5 criterion. Ask testers "1–5, how much do you trust each?" and record it, or say on camera that it wasn't measured.
2. **Tester counts:** how many fans flagged the Give up button (journal says "many").
3. **AI video:** make the 5–8 s shot, then log its tool and prompt.
4. **Captions tool** and **music** (track, artist, license).
5. **Footage links:** add your clips to the capture index in `docs/journal.md`.
6. **Revision memo:** who gave feedback, and the edit project link.
