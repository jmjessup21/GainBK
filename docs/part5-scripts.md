# Part 5 · Documentary and sizzle scripts, revision memo

Speak in your own words; the lines are a guide. Replace every [bracket] with the real result before recording. **On-screen labels are required** wherever a shot is AI-generated: put "AI-generated illustration" or "AI-generated video" in the corner for the whole shot.

Suggested tools (any equivalent works; log whichever you use in the AI log with the prompt): AI image: ChatGPT image generation, Adobe Firefly or Canva Magic Media. AI video: Runway, Google Veo, Sora or Kling for the generated shot; CapCut or Descript auto-captions for AI editing (then fix caption errors by hand).

## Documentary: "Ball Knowledge" (target 7:00, must land 5:00–10:00)

### 1 · Cold open (0:00–0:30)
| Time | On screen | You say (voiceover unless noted) |
|---|---|---|
| 0:00–0:10 | Screen recording: Sporcle NBA All-Time Leaders quiz, slow zoom to "current as of 11/7/2009" | (silence, then) "Almost eight thousand people have played this quiz." |
| 0:10–0:22 | Typing a current star's name into the Sporcle quiz; nothing happens | "Its answers are from 2009. LeBron was 24." |
| 0:22–0:30 | Title card: **Ball Knowledge** · *building GainBK* · Jackson · Fall 2026 | |

### 2 · The opportunity (0:30–1:15)
| 0:30–0:50 | **On camera** (or voice over your desk/screen) | "I'm Jackson. I grew up watching Kenny Beecham play Sporcle on YouTube and Nick Knows Ball on TikTok. Ball knowledge is the point, and stale answers break it." |
| 0:50–1:05 | Sporcle stats page: 96% user-made | "96% of Sporcle's quizzes are made by users. When the creator stops updating, the quiz goes stale." |
| 1:05–1:15 | **AI-generated illustration** (label it): a dusty trophy case full of old answer sheets | "So my question was: can one person, with AI, build quizzes that keep themselves current?" |

### 3 · The plan (1:15–1:45)
| 1:15–1:45 | Concept brief scrolling; highlight the five success criteria | "I wrote a concept brief on December 4th. The plan was GainBK: quizzes built from data, every one showing its source and an as-of date. Success meant: keys that match a second source, answers accepted 95% of the time, and fans trusting it more than Sporcle. I'll be honest: I started late, so this whole build happened in the last days of the semester." |

### 4 · Building with AI (1:45–2:45)
| 1:45–2:10 | Screen recording: the Claude Code thread / GitHub commit list showing `8ad39c2` | "I used Claude Code as my developer. I gave it the brief and it built the first version in about [N] minutes: ten NBA quizzes, three types." |
| 2:10–2:35 | First playthrough: typing "jordan", "the dream", answers snapping in | "The team shows next to each blank. You can type a nickname, like 'the Dream' for Hakeem." |
| 2:35–2:45 | Source and as-of line at the bottom of a quiz | "And this line is the whole idea: where the data came from, and when." |

### 5 · First failure (2:45–3:30)
| 2:45–3:05 | v0.1 test log, highlight 1.7% and the failure list | "Then I tested it. A script typed over a thousand answers. 1.7% of wrong answers got accepted, which misses my under-1% target. 'James' counted as LeBron. Gary Payton the Second counted as his dad." |
| 3:05–3:20 | Aliases file, "Isaiah Thomas" line highlighted, then deleted | "And the AI made a mistake I almost missed: it listed Isaiah Thomas as a nickname for Isiah Thomas. Those are two different players." |
| 3:20–3:30 | v0.2 test log: 0% | "I changed the rules. Zero wrong answers accepted. Decision one: AI-drafted data is a draft until a test says otherwise." |

### 6 · Can AI keys be trusted? (3:30–4:30)
| 3:30–3:45 | **AI-generated video** (label it): stats flowing into a quiz grid, 5–8 seconds | "The bigger risk was the answers themselves. Some keys were drafted from AI memory." |
| 3:45–4:10 | You hand-checking a key against NBA.com / Basketball-Reference; running `check_keys.py` | "So I checked every key by hand against a second source." |
| 4:10–4:30 | The mismatch report | "[Real result, e.g. 'It found 4 wrong slots, all in AI-drafted keys.'] [Decision two: what you changed.]" |

### 7 · Fans play it (4:30–5:30)
| 4:30–5:15 | Tester screen recordings + voice (consented, no names) | "Then five fans played it. [Real moments: a rejected answer, a laugh, someone noticing the as-of date.]" |
| 5:15–5:30 | Trust question answers | "[N] of five said they trusted it more than Sporcle." |

### 8 · Actual outcome (5:30–6:15)
| 5:30–6:15 | Results table: each criterion, target, actual, met/not met | "Here's where it landed against my criteria. [Read each line honestly, including the misses: e.g. 10 quizzes live, not 30; NBA only; refresh works but isn't scheduled weekly yet.]" |

### 9 · Reflection and next (6:15–7:00)
| 6:15–6:40 | **On camera** or voice over the journal | "What I learned: AI made me fast, but it was confidently wrong about a player's name and [the keys]. My job was to build the checks that catch that." |
| 6:40–6:52 | Roadmap text on screen | "Next: NFL quizzes from nflverse, a weekly automatic refresh, and a bigger test with fans I don't know." |
| 6:52–7:00+ | Credits (see below) | |

**Credits card:** Created by Jackson · Built with Claude Code (Anthropic) · AI illustration: [tool] · AI video: [tool] · Captions: [tool], corrected by hand · Data: NBA.com via nba_api, NBA.com Finals MVP history; manual checks against Basketball-Reference · Quiz examples: Sporcle (screen recordings for commentary) · Inspiration: Kenny Beecham, Nick Coutracos (@nick.knows.ball) · Music: [track, artist, license] · Testers: five anonymous fans, recorded with consent · Generated shots are labeled on screen.

---

## Sizzle reel (75 seconds, must land 60–90 s including title and end card)

Fast cuts, upbeat music, big readable text. Every line of text on screen doubles as captions.

| Time | Shot | Text on screen / you say |
|---|---|---|
| 0:00–0:06 | Zoom on "current as of 11/7/2009" | TEXT: "7,939 plays." / "Answers from 2009." |
| 0:06–0:10 | Title slam | **GAINBK** · "Ball knowledge, kept current" |
| 0:10–0:22 | Typing "the dream", "jordan"; answers snap in green | VO: "I built a sports quiz that knows what year it is." |
| 0:22–0:27 | Source + as-of line close-up | TEXT: "Every quiz shows its source and date." |
| 0:27–0:40 | Red test log (1.7%) → "Isaiah ≠ Isiah" → green (0%) | VO: "My first test failed. The AI even mixed up two players." TEXT: "Fixed: 0% wrong answers accepted." |
| 0:40–0:52 | Key check catching a real mistake | TEXT: "[Real number] mistakes caught before any fan saw them." |
| 0:52–1:05 | Best tester reaction | TEXT: "[N]/5 fans trusted it more than Sporcle." |
| 1:05–1:10 | **AI-generated video** shot (labeled), quick | TEXT: "AI-generated" in corner |
| 1:10–1:15 | End card | **GainBK** · Jackson · Fall 2026 · "Built with Claude Code. Generated shots labeled." |

---

## Revision memo (rough cuts, max 500 words)

**Self-review or feedback received:** [who watched it, or what you noticed rewatching both films].

**Three most important final changes across both films:**
1. [e.g. Tighten the build section so the documentary is under 8 minutes.]
2. [e.g. Fix auto-caption errors on player names (Jokić, Olajuwon).]
3. [e.g. Make the AI-generated labels larger in the sizzle reel.]

**Remaining evidence gap:** [e.g. no footage of the weekly refresh running on schedule; NFL not built].

**Edit handoff:** [editor name] project files at [link]; timeline screenshots and asset list in `docs/edit-handoff/`.
