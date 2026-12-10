# Part 5 · Documentary and sizzle scripts, revision memo

*GainBK · Jackson · updated Dec 8, 2026 with the full version history, including the ChatGPT and Lovable changes ([version-history.md](version-history.md)).*

Speak in your own words; the lines are a guide. Everything below is real unless it's in **[brackets]**: those are blanks only you can fill (list at the end). **Label every AI-generated shot on screen** for its whole duration: "AI-generated illustration", "AI-generated video" or "AI voiceover".

**AI media in the films (required by the brief):**
- **AI image (made):** `web/courtside.webp`, made with OpenAI image generation during the ChatGPT redesign (prompt in the AI log).
- **AI video ([to make]):** one 5–8 s generated shot, "stat numbers flowing into a quiz grid" (Runway, Veo, Sora or Kling). Log the tool and prompt.
- **AI voice (made):** the sizzle-reel voiceover, ElevenLabs eleven_v4, voice "Jacob L." (below).
- **AI editing ([to do]):** Loom auto-captions on the documentary; the sizzle's captions are burned in, timed with ElevenLabs Scribe. Fix player names by hand (Olajuwon, Jokić, Gilgeous-Alexander, Wembanyama).

**Version labels.** Put a small corner tag on every screen recording naming the version you're showing, e.g. "v0.2 · Dec 4" or "GainBK Daily · Dec 8". The brief wants viewers to tell what's real and when, and the tags do that. To film an old version, download it with `https://github.com/jmjessup21/GainBK/archive/<commit>.zip` (commits in [version-history.md](version-history.md)).

---

## Documentary: "Ball Knowledge" (target 9:00, must land 5:00–10:00)

Each section has the script table and a **Runthrough**: exactly what to open and do while recording that section.

### 1 · Cold open (0:00–0:30)
| Time | On screen | You say |
|---|---|---|
| 0:00–0:10 | Sporcle NBA All-Time Leaders quiz, slow zoom to "current as of 11/7/2009" | (beat) "Almost eight thousand people have played this quiz." |
| 0:10–0:22 | The quiz's key, still listing 2009 numbers | "Its answers are from 2009. LeBron was 24." |
| 0:22–0:30 | Title card: **Ball Knowledge** · building GainBK · Jackson · Fall 2026 | |

**Runthrough:** open sporcle.com/games/Knapster/NBAAllTimeLeaders in a clean browser window (no bookmarks bar). Record 15 s scrolling down to the date line, then zoom in using your editor, not the browser. Click "Give Up" to show the key.

### 2 · The opportunity (0:30–1:10)
| 0:30–0:50 | **On camera** (or voice over your desk) | "I'm Jackson. I grew up on Kenny Beecham playing Sporcle and Nick Knows Ball on TikTok. Ball knowledge is the whole point, and stale answers break it." |
| 0:50–1:00 | Sporcle stats page: 96% user-made | "96% of Sporcle's quizzes are made by users. When the creator stops updating, the quiz goes stale." |
| 1:00–1:10 | Concept brief, success criteria highlighted | "So my question: can one person, with AI, build quizzes that stay current? I'll be honest, I started late. Most of the build happened December 4th and 5th." |

**Runthrough:** film yourself at your desk (phone on a stack of books is fine). Then sporcle.com/stats, then the concept brief doc with the five success criteria highlighted.

### 3 · The plan, on paper (1:10–1:40)
| 1:10–1:25 | `Initial Draft - GainBK Quiz look.png`, slow pan | "This is my first sketch. A box to type a name. Stat, player, team. Team names in their colors. And I wrote 'rows as pills, not tabular'." |
| 1:25–1:40 | `GainBK Early Artifact 2002 MVP Quiz Mockup.html` | "Then a mockup of one quiz, the 2002 MVP vote, before any real code existed." |

**Runthrough:** open the PNG full screen and pan slowly from the name box down to "rows as pills". Then double-click the HTML mockup to open it in your browser and scroll once.

### 4 · First build with AI: v0.1 → v0.2 (1:40–2:40)
| 1:40–2:00 | GitHub commit list, `8ad39c2` highlighted. Tag: **v0.1 · Dec 4** | "I used Claude Code as my developer. I gave it the brief and it built version 0.1: ten NBA quizzes in three types." |
| 2:00–2:15 | v0.1 playing: type "Jordan", six seasons fill | "The team shows next to each blank, and every quiz shows where the data came from, and when." |
| 2:15–2:30 | `test-logs/2026-12-04-matching-v0.1.md`, highlight 1.7%; then `aliases.json` "Isaiah Thomas" line | "The first test typed over a thousand answers. 1.7% of wrong answers got accepted. And the AI listed Isaiah Thomas as a nickname for Isiah Thomas. Two different players." |
| 2:30–2:40 | v0.2 log: 0%. Tag: **v0.2** | "Version 0.2 fixed it: zero wrong answers. Lesson one: anything the AI drafts is a draft until a test says otherwise." |

**Runthrough:** github.com/jmjessup21/GainBK/commits/main, scroll to the bottom. Unzip `archive/8ad39c2.zip` (or your `GainBK` folder), open `web/index.html`, start Finals MVPs 1990s, type "jordan". Then open the two test logs on GitHub.

### 5 · Can AI answer keys be trusted? (2:40–3:30)
| 2:40–2:55 | You filling a second-source CSV next to NBA.com | "Some answer keys came from AI memory, so I checked every one by hand." |
| 2:55–3:15 | `key-check-before-fix.md`: 84/100 and the mismatch list | "Sixteen out of a hundred answers were wrong, and every one was in a list the AI drafted. Durant and Harden ranked too low, LeBron's assists too." |
| 3:15–3:30 | `key-check-after-fix.md`: 100/100; snapshot JSON | "After my fixes: a hundred out of a hundred. Then I pulled live NBA.com data on my PC. It matched my fixes exactly." |

**Runthrough:** open `data/second_source/nba-career-points.csv` in Excel beside nba.com/stats/alltime-leaders and type one row. Then the two key-check logs on GitHub, then `data/snapshots/2026-12-05-alltimeleaders-summary.json`.

### 6 · Fans play it: v0.3 and v0.4 (3:30–4:30)
| 3:30–3:50 | Tester recordings (consented, no names) on v0.2 | "Three friends and I played it. Typing 'Malone' didn't work when Karl and Moses were both answers. It looked too much like Sporcle. And they didn't notice when the quiz ended." |
| 3:50–4:15 | v0.3: "malone" fills both; results popup; team colors; Crunchtime/Shootaround. Tag: **v0.3 · Dec 5** | "So version 0.3: Malone fills both, a results screen, team colors, and two modes, Crunchtime and Shootaround." |
| 4:15–4:30 | v0.4: "KD" rejected, "Durant" accepted. Tag: **v0.4** | "They thought nicknames like KD felt like cheating. New rule: full name or last name only." |

**Runthrough:** open your `GainBK-main(part 3)` folder (or `archive/f4b5fb8.zip`), play Career Rebounds, type "malone", finish to the popup. Restart, type "KD" (rejected), then "durant".

### 7 · ChatGPT redesigns it (4:30–5:05)
| 4:30–4:50 | Side by side: v0.4 home vs Part 4 home. Tag: **Part 4 · ChatGPT · Dec 5** | "For the redesign I switched tools. ChatGPT, with Figma, rebuilt the look: a basketball-program style, a featured warm-up quiz, and the source and date shown before you tip off." |
| 4:50–5:05 | `courtside.webp` on the home screen. Label: **AI-generated illustration** | "This illustration is AI-generated. It's decoration only, nowhere near the answer keys." |

**Runthrough:** open `GainBK-main(part 3)` and `GainBK-main (p4)` in two browser windows side by side. Then the Figma file (link in README). Then hover over the featured quiz card.

### 8 · Scaling up, going live, pulling back (5:05–5:55)
| 5:05–5:15 | **AI-generated video** (labeled): stats flowing into a quiz grid | "Next I wanted a real library." |
| 5:15–5:35 | Generator output: 40 quizzes; then the live site | "A script pulled forty more quizzes from NBA.com, and the site went live on GitHub Pages. Then I pulled it back to the ten verified quizzes, because I hadn't hand-checked the new forty." |
| 5:35–5:55 | Give up button before/after. Tag: **Dec 5** | "Testers also kept hitting Give up by accident, because it sat where Enter usually is. Now it's red, on its own row, and takes two taps." |

**Runthrough:** the `expand-library` branch on GitHub (shows 50 quizzes), then jmjessup21.github.io/GainBK. For Give up: `GainBK-main (p4)` (old spot) vs `GainBK-main(p4.2)` (new spot), press it once in each.

### 9 · From quiz to daily habit: ChatGPT and Lovable (5:55–7:35)
| 5:55–6:15 | History lesson after the 1990s quiz (branch `history-lessons-transfer`). Tag: **ChatGPT · Dec 5** | "Then a new question: does playing actually teach you anything? ChatGPT built a pilot. After the 1990s Finals MVP quiz you get three questions about what you just played, then a short history lesson." |
| 6:15–6:35 | Lovable editor: project history list. Tag: **Lovable · Dec 8** | "I took that idea to Lovable, an AI app builder, with ChatGPT writing the build prompts from what I asked for. First it built GainBK Weekly, one history chapter a week. By that afternoon it was GainBK Daily: a new NBA history challenge every day in December." |
| 6:35–6:50 | The build-error screen / Lovable message "Credits ran out" | "It didn't go smoothly. Lovable ran out of credits halfway through and left the app broken. The next run fixed it." |
| 6:50–7:10 | GainBK Daily: Today → "1 of 4" blind questions → submit → story page with photo and credits | "Each day is four questions. Nothing's revealed until you submit, then you get the story behind every answer." |
| 7:10–7:20 | Lovable's report: wrong YouTube channel | "And this time the AI caught an AI mistake. A video link ChatGPT gave it came from a fan channel, not the NBA, so Lovable swapped in the official clip." |
| 7:20–7:35 | Theme switch Light → Dark; then the Arcade tab; then the app on your phone home screen | "I pushed back on the colors: keep the cream, add a dark mode. And the original arcade now lives inside the app, on the web or your phone." |

**Runthrough:** (1) download `archive/e0ef8f0.zip`, open `web/index.html`, finish Finals MVPs 1990s in Shootaround, click **History lesson & challenge**. (2) lovable.dev → *Hardwood History Weekly* → open the History panel and scroll Dec 8 from 10:03 am to 6:28 pm. (3) In Lovable chat history, scroll to the 3:40 pm reply that says credits ran out. (4) hardwood-history-weekly.lovable.app: Today, play a date blind (don't use Preview Mode), submit, Read the story. (5) Open the Dec 8 story to show the photo credit. (6) Click the Light/Dark switch, then **Arcade**, play one round. (7) On your phone: open the site, Share → Add to Home Screen, then launch it from the icon.

### 10 · Actual outcome (7:35–8:20)
| 7:35–8:20 | Results table (Part 6), then `version-history.md` "What is verified" | "Against my criteria: answer matching passed, every arcade key matches a second source, and NBA.com data reached the quizzes the same day. But I have ten verified quizzes, not thirty. NBA only. I checked the December daily challenges through their linked sources, not raw data like the arcade, and nobody has tested the app on a real phone but me. And all four testers, three friends and me, said the Verified label and visible sources beat Sporcle. That was a comparison, not a trust score, and only three of them were independent." |

**Runthrough:** scroll the Part 6 results table slowly, then the "What is verified and what isn't" section.

### 11 · Reflection and next (8:20–9:00)
| 8:20–8:40 | **On camera** or voice over the journal | "I used four AI tools. They made me fast. They were also confidently wrong: a player's name, sixteen answers, a fan video passed off as the NBA's. My job turned into building the checks that catch that." |
| 8:40–8:52 | Roadmap text | "Next: check the forty new quizzes against a second source, then test with fans I don't know." |
| 8:52–9:00+ | Credits | |

**Credits card:** Created by Jackson · Built with Claude Code (Anthropic) · Part 4 redesign and history pilot: ChatGPT (OpenAI) with Figma · GainBK Daily built with Lovable · AI illustration: OpenAI image generation · AI video: ElevenLabs (LTX-2) · Sizzle voiceover: ElevenLabs (AI voice) · Captions: **[tool]**, corrected by hand · Data: NBA.com via nba_api; NBA.com history pages; manual checks against Basketball-Reference · Story photos: Wikimedia Commons, credited on each story page · Quiz examples: Sporcle (screen recordings for commentary) · Inspiration: Kenny Beecham, Nick Coutracos (@nick.knows.ball) · Music: Morning by Scandinavianz https://soundcloud.com/scandinavianz · License: Creative Commons — Attribution 3.0 Unported — CC BY 3.0 · Free Download / Stream: https://links.al/21R · Music promoted by Audio Library: https://links.al/youtube · Testers: three friends (unnamed, recorded with consent) and Jackson · Generated shots are labeled on screen.

---

## Sizzle reel (76 s, must land 60–90 s with title and end card)

**Voiceover: done in ElevenLabs.** Flow *"GainBK sizzle reel voiceover"* in your ElevenLabs account (voice "Jacob L. - Energetic Radio & Promo", model eleven_v4). It holds:
- **Main VO**, two takes of 49 s each. Pick one.
- **Fix line**, two takes of 7.5 s each: *"December fourth: a hand-drawn sketch and a concept brief. That same day, Claude Code turned them into ten playable quizzes."* **Use this in place of the main take's line at 0:10.7–0:16.9**, which says "a sketch on a whiteboard… that same night". Both details were wrong: your sketch is digital and v0.1 landed in the afternoon.

Download each take as MP3 (the ⋯ menu on each take in the flow) into `sizzle-reel/` in the project files.

**Edit plan** (VO times are from the main take):

| Reel time | VO clip | Picture (record in Loom) | On-screen text |
|---|---|---|---|
| 0:00–0:07 | "This quiz has almost eight thousand plays… Its answers are from 2009." (0:00–0:05.7) | L1: Sporcle zoom to "current as of 11/7/2009" | "7,939 plays" · "Answers from 2009" |
| 0:07–0:10 | — music hit | Title slam | **GAINBK** · "Ball knowledge, kept current" |
| 0:10–0:15 | "So I built GainBK. An NBA quiz that knows what year it is." (0:05.9–0:10.6) | L2: v0.1, type "jordan", seasons snap in | "v0.1 · Dec 4" |
| 0:15–0:23 | **Fix line** (7.5 s) | Sketch PNG → concept brief → commit `8ad39c2` | "Built with Claude Code" |
| 0:23–0:31 | "Then I checked the AI's answer keys by hand. Sixteen out of a hundred were wrong. Every one, caught and fixed." (0:17.0–0:24.2) | L3: key-check report, 84/100 → 100/100 | "16 wrong answers from AI memory. Caught." |
| 0:31–0:37 | "Fans played it, and told me what broke. Type 'Malone'… and both Malones count." (0:24.4–0:29.0) | L4: v0.3, type "malone", both fill; team-color chips | "Built from fan feedback" |
| 0:37–0:40 | "ChatGPT redesigned the look." (0:29.2–0:31.1) | L5: v0.4 → Part 4 home, quick wipe | "Redesign: ChatGPT + Figma" |
| 0:40–0:44 | — music | AI video shot | **"AI-generated video"** in corner |
| 0:44–0:54 | "Lovable turned it into GainBK Daily… built right in." (0:31.2–0:40.6) | L6: GainBK Daily Today → "1 of 4" → story → Arcade tab | "GainBK Daily · built with Lovable" |
| 0:54–1:00 | — music | L7: phone: home-screen icon → Light/Dark switch → "Shot lights out!" popup | "On your phone" |
| 1:00–1:06 | "Ten verified quizzes. Twenty-four daily challenges. One app, on the web or your phone." (0:40.9–0:46.4) | Number cards over a slow app scroll | "10 verified quizzes · 24 daily challenges" |
| 1:06–1:10 | "GainBK. Ball knowledge… kept current." (0:46.5–0:49.5) | Logo | |
| 1:10–1:16 | — music out | End card | **GainBK** · hardwood-history-weekly.lovable.app · Jackson · Fall 2026 · "Built with Claude Code, ChatGPT and Lovable. AI voiceover: ElevenLabs. Generated shots labeled." |

**Truth check on the VO:** "24 daily challenges" are built; you checked December's facts through their linked sources. Don't add a "verified" label to the Daily screens unless you say how they were checked.

### Loom recording plan for the reel

**What I couldn't automate:** this thread has no Loom connection that can record or edit videos (only a read-only one), so you'll record and edit yourself. Loom's editor can trim, stitch clips and make captions ([Loom help](https://support.atlassian.com/loom/docs/edit-your-loom-video/), [stitching](https://www.atlassian.com/blog/loom/video-stitching)). As far as I can tell from its docs, it can't lay a separate voiceover or music track under the picture. *(Update Dec 10: the final mix was done with ffmpeg and uploaded to Loom. See [edit-handoff/](edit-handoff/README.md).)*

**Setup:** Loom desktop app → **Screen only** (camera off) → Full screen, 1080p. Mic off for the reel clips, since the ElevenLabs VO carries the sound. Browser zoom 125%, bookmarks bar hidden, notifications off. For L7, use Loom's phone app or your phone's screen recorder.

**Clips to record** (each 8–15 s; record a little extra on each end):
| Clip | Record this |
|---|---|
| L1 | Sporcle quiz page, scroll to "current as of 11/7/2009" and hold 3 s |
| L2 | v0.1 (`archive/8ad39c2.zip`) → Finals MVPs 1990s → type "jordan" |
| L3 | GitHub: `key-check-before-fix.md` (hold on the mismatch list), then `key-check-after-fix.md` |
| L4 | v0.3 (`GainBK-main(part 3)`) → Career Rebounds → type "malone" |
| L5 | v0.4 home, then Part 4 home (`GainBK-main (p4)`) |
| L6 | hardwood-history-weekly.lovable.app → Today → answer 1 question → Archive → Dec 8 story → Arcade |
| L7 | Phone: home-screen icon → Daily → Light/Dark switch → Arcade round ending in the results popup |

**Assemble:** in Loom, trim each clip and download the MP4s. Then (done Dec 10 with ffmpeg): drop the clips in table order → add the VO MP3 (with the fix line spliced in at 0:15) → music under it at about −18 dB, louder in the 0:07, 0:40 and 0:54 gaps → text overlays from the table → auto-captions, then fix names → export 1080p. Log Loom, ElevenLabs, the AI video tool and the caption tool in the AI log.

---

## Revision memo (max 500 words)

**Rough cut:** [documentary rough cut, Loom, 10:26, recorded Dec 9, 2026](https://www.loom.com/share/e28b8fd7efdf46ce8ef5826da9d02fb2). **Sizzle rough cut: [Loom, 1:18, Dec 10](https://www.loom.com/share/9d299607705841dd8be4f29de9376be8)**.

**Self-review (draft from rewatching the rough cut; edit into your own words):** The rough cut has the full arc: the stale Sporcle problem, the sketch and Claude's HTML mockup, version 1's failures (Isiah Thomas, LeBron without Philadelphia), version 2's hand-verified keys and fan-driven features, the ChatGPT + Figma redesign, and GainBK Daily built by prompting ChatGPT to prompt Lovable, then reflection and next steps. Rewatching showed it runs 10:26, over the 10-minute limit before credits. It never states the key-check result (16 of 100 answers wrong, all AI-drafted), the first fan test that drove version 2, or the results against my success criteria. No AI-generated image or video is shown or labeled yet. Two lines need correcting: LeBron is 41, not 43, and Westbrook's retirement needs a source or should be cut.

**Three most important final changes across both films (suggested; keep the ones that are true):**
1. Cut to about 9:00 and add the missing evidence: the 16/100 key check, the first fan test (3 friends + me), a results-vs-criteria card, and labeled AI image and video shots, with version tags (v0.1 → GainBK Daily) on every screen recording.
2. Say on screen how the GainBK Daily facts were checked (through the linked sources), so the outcome doesn't look more verified than it is.
3. Fix auto-caption errors on player names, and keep the "AI-generated" and "AI voiceover" labels on screen for the full shot in both films.

**Remaining evidence gaps:** no trust score vs Sporcle; second tester round not run; 40 library quizzes not hand-checked; daily facts checked through links only, with no written log; no real-phone test; NFL not built.

**Edit handoff:** both films were made in Loom (no project file), so the handoff is [edit-handoff/](edit-handoff/README.md): documentary breakdown, sizzle shot list and CSV, timeline screenshots, asset list. Documentary rough cut at [Loom](https://www.loom.com/share/e28b8fd7efdf46ce8ef5826da9d02fb2); progress videos linked in the journal's capture index; ElevenLabs flow "GainBK sizzle reel voiceover"; final sizzle at [Loom](https://www.loom.com/share/4602c6be79bd4b6b9d1c77bc388248b4).

---

## What's still blank (only you can fill these)
1. ~~Trust vs Sporcle~~ **Done:** all 4 testers (3 friends + me) preferred the Verified label and visible sources (qualitative). Say it that way on camera.
2. **AI video:** make the 5–8 s shot; log its tool and prompt.
3. **Captions tool** and **music** (track, artist, license).
4. **Footage links:** add your Loom clips to the capture index in `docs/journal.md`.
5. **Revision memo:** who gave feedback, and the edit project link.
6. **Confirm** the PC folder mapping in [version-history.md](version-history.md). (The ChatGPT → Lovable prompt flow is confirmed in your own words in the rough cut at 6:35.)
7. **Sizzle rough cut:** not made yet; the brief's Dec 1 checkpoint needs one.
