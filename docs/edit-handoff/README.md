# Edit handoff: documentary and sizzle reel

Both films were recorded in **Loom**, with no separate editing project. The sizzle reel, the final documentary cards/captions and the progress-video fixes were done with ffmpeg on Dec 10 and uploaded back to Loom. Loom has no exportable project file, so this folder follows the brief's fallback: a timeline you can export (the tables and the CSV), timeline screenshots, and an asset list complete enough to understand how both films were edited.

| File | What it is |
|---|---|
| [documentary-timeline.jpg](documentary-timeline.jpg) | Final documentary, one frame every 10 s, each stamped with its time |
| [../gainbk-documentary-captions.srt](../gainbk-documentary-captions.srt) | Documentary captions (burned into the final video) |
| [sizzle-timeline.jpg](sizzle-timeline.jpg) | Final sizzle reel, one frame per shot, each stamped with its start time |
| [sizzle-edl.csv](sizzle-edl.csv) | Sizzle shot list as a CSV: timeline in/out, source, source in/out, speed, label |
| [../gainbk-sizzle-captions.srt](../gainbk-sizzle-captions.srt) | Sizzle captions (also burned into the video) |
| [../sizzle-reel-package.md](../sizzle-reel-package.md) | VO script, music levels, labels and credits text |

## 1. Final documentary: [Loom, 9:30](https://www.loom.com/share/3bd22d9b03bb4047a3c0a13982123c72)

The documentary is one continuous screen recording with live narration, recorded in Loom ([source recording, 9:22](https://www.loom.com/share/983f04cc4c8b4c6fa565f662a0beb935)). The final adds cards laid over the picture while Jackson's narration keeps playing, burned-in captions, and an 8 s credits card at the end. Times come from Loom's transcript and the frames in `documentary-timeline.jpg`.

**Cards added over the picture (Dec 10, ffmpeg):**

| Time | Card | Covers |
|---|---|---|
| 3:01–3:11 | `card-keycheck.png` + red label "Rejected AI output: answer keys drafted from AI memory" | The 16/100 key check and the rejected AI output |
| 3:43–3:54 | Fan-test card (round 1 Dec 5, v0.2: Malone, Thomas, Give up; round 2 Dec 9: all 4 preferred Verified labels) | Who tested it and what they found |
| 4:48–4:54 | `card-aiillus.png` (labeled "AI-generated illustration") | AI image |
| 5:00–5:05 | ElevenLabs LTX-2 clip, labeled "AI-generated video (ElevenLabs · LTX-2)" | AI video |
| 8:50–9:02 | `card-results.png` | Results vs success criteria |
| 9:22–9:30 | Credits card (tools, AI labels, testers, sources) | Credits |

**Captions:** burned in, built from Loom's transcript with names corrected by hand (Sporcle, GainBK, Kenny Beecham, Nick Knows Ball, Claude, ChatGPT, Lovable, Career Rebounds, Wembanyama).

| Time | Section | What is on screen (source) |
|---|---|---|
| 0:00–1:15 | The problem | Sporcle "NBA All Time Leaders" quiz (answers current as of 11/7/2009, ~8,000 plays), then other stale Sporcle NBA quizzes (1996–97 Starters, All-Time International Teams) |
| 1:15–1:35 | Inspiration | Kenny Beecham and Nick Knows Ball on YouTube/social |
| 1:35–2:15 | Sketch and mockup | "GainBK early artifact: hand sketch to mockup" page: Jackson's hand sketch beside Claude's 2002 MVP HTML mockup (same page as the [Sketch and Mock Up](https://www.loom.com/share/2a113a534ffb4f8d9d98c948cf76cd19) clip) |
| 2:15–2:30 | Inspiration (return) | Creator thumbnails again |
| 2:30–3:00 | Version 1 (v0.1–v0.2) | "Prove your ball knowledge" home and draft-key quizzes (AI-drafted keys from memory) |
| 3:00–3:30 | Version 2 (v0.3–v0.4): key check | Verified quizzes; the 16 of 100 mismatches (LeBron, Westbrook moving up) |
| 3:30–3:50 | Version 2: name fix | Career Rebounds: "Malone" refused in the old build, then fixed so it counts for both. Crunchtime and Shootaround modes |
| 3:50–4:00 | Sporcle comparison | Sporcle All-Time International Teams (practice-mode comparison) |
| 4:00–4:40 | Version 2: game feel | Tip off, play to the "Shot lights out!" popup; built with Claude, data from the NBA API, checked against the second source |
| 4:40–5:25 | Version 3 | ChatGPT + Figma redesign: cream theme, "1990s Finals MVPs" hero, quiz library; 40 extra quizzes dropped because they weren't verified in time |
| 5:25–7:35 | GainBK Daily (Lovable) | Dec 9 daily: story → 4 questions (McGrady comeback), "Find your date" archive, Wembanyama rookie-milestone challenge; all links go to NBA.com |
| 7:35–7:50 | Arcade | The original quizzes kept in the Arcade |
| 7:50–8:20 | Weekly bonus lesson | "Make the headline right" / "The No. 8 seed that got there first" |
| 8:20–8:50 | Progress tab | "A record, not a race": dates played, first-try answers, memory stats |
| 8:50–9:22 | Reflection | Daily home; what he'd do differently (connect Lovable earlier, build an always-updating NBA.com API) |


## 2. Sizzle reel

- **Final:** [GainBK · Ball Knowledge · sizzle reel (final), Loom, 1:18](https://www.loom.com/share/4602c6be79bd4b6b9d1c77bc388248b4). Also in project files `sizzle-reel/gainbk-sizzle-reel.mp4`.
- **Rough cut:** [first upload, Loom, 1:18](https://www.loom.com/share/9d299607705841dd8be4f29de9376be8), made Dec 10. Same edit except the Malone shot (0:31–0:37), which used 0:06–0:12 of the clip at 1x and cut before both names filled in. The final uses 0:05–0:14 at 1.5x, so both Moses and Karl Malone appear, and the label now says it's the v0.2 bug that fans found.

| Timeline | Shot | Source | Source in–out | On-screen label |
|---|---|---|---|---|
| 0:00–0:06.5 | Stale Sporcle quiz | [Outdated Sporcle](https://www.loom.com/share/7af880392d724687ac4f43f53a5167c6) | 0:00–0:06.5 | ~8,000 plays · answers from 2009 |
| 0:06.5–0:10 | Title card | `card-title.png` | still | (on card) |
| 0:10–0:15 | LeBron's teams end in PHI | [Updated Player Teams](https://www.loom.com/share/1d5a9b34b1344eb7ae2ca80d72d6ec71) | 0:10–0:15 | Current teams: LeBron's chips end in PHI |
| 0:15–0:23 | Sketch → mockup | [Sketch and Mock Up](https://www.loom.com/share/2a113a534ffb4f8d9d98c948cf76cd19) | 0:00–0:15.2 at 1.9x | Dec 4 · hand sketch → Claude mockup |
| 0:23–0:27 | Key check 16/100 → 100/100 | `card-keycheck.png` | still | (on card) |
| 0:27–0:31 | Westbrook 8th → 5th | [Progress video 3 / original Part 3 clip](https://www.loom.com/share/2a80cb016da3401990268624b1845224) | 0:03–0:07 | Draft key had Westbrook 8th · fixed to 5th |
| 0:31–0:37 | "Malone" refused, both typed in full | [Malone clip](https://www.loom.com/share/85b5a39b4da84f01b54b63c7bb61f142) | 0:05–0:14 at 1.5x | Fan test, v0.2: "Malone" rejected · fixed to count both |
| 0:37–0:39 | AI illustration | `card-aiillus.png` | still | AI-generated illustration (OpenAI image generation) |
| 0:39–0:41 | ChatGPT + Figma redesign | [ChatGPT/Figma UX/UI update](https://www.loom.com/share/3c6384f5d8f4427f9431f0e676c4abad) | 0:01.5–0:03.5 | Redesign: ChatGPT + Figma |
| 0:41–0:44 | AI video | ElevenLabs LTX-2 clip | 0:00–0:03 | AI-generated video (ElevenLabs · LTX-2) |
| 0:44–0:54 | GainBK Daily | [Final iteration walkthrough](https://www.loom.com/share/c5626987b9a64e07961fde89f86bb213) | 0:02–0:05.5, 1:00–1:03.5, 3:00–3:03 | GainBK Daily · built with Lovable |
| 0:54–1:06 | Play → "Shot lights out!" → progress page | [Shot Lights Out! Progress Page](https://www.loom.com/share/c7ed2c06beb542c2942e6ee4cf15b634) | 0:09–0:13, 0:17.5–0:22, 0:26.5–0:29.9 | 10/10 · results + progress page |
| 1:06–1:10 | End card | `card-endcard.png` | still | (on card) |
| 1:10–1:18 | Full credits | `card-credits-full.png` | still | (on card) |

**Audio:** the ElevenLabs VO main take, with the 0:10.6–0:17.0 "whiteboard / same night" line replaced by the fix line, placed shot by shot. "Morning" runs under the whole reel, ducked under the voice with a sidechain compressor and faded out over the last 3 s. Loudness is about −15 LUFS. **Captions:** burned in from the approved script, timed to the VO with ElevenLabs Scribe word timings. **Crops:** each app clip is cropped and scaled up to 1080p so the app fills the frame.

## 3. Progress videos (fixed Dec 10)

| Part | Final | Change | Source |
|---|---|---|---|
| 1 · Concept (1:45) | [Loom](https://www.loom.com/share/e38c20411c444677966f5a33656a87cb) | Added a 7 s closing card: "What I'll test next" | [revised take, 1:38](https://www.loom.com/share/4b25b7820f7c463cb7c4aee03464700b) |
| 2 · Early prototype (1:17) | [Loom](https://www.loom.com/share/9f698e7c6e654395a163f278585db5fa) | Title fixed only | same |
| 3 · Version 2 (1:53) | [Loom](https://www.loom.com/share/e7dbbd6d13074da19c64fd6b766e81f7) | Cut 24 s by shortening every pause longer than 1.2 s to 0.4 s and trimming 2.5 s of dead air at the end | [revised take, 2:17](https://www.loom.com/share/761bfd2165764db48dab689c6a45697a) |
| 4 · Version 3 (1:48) | [Loom](https://www.loom.com/share/f2f418720e714d368b1e6af3478bdf31) | Added a 7 s closing card: "Still unresolved" | [revised take, 1:41](https://www.loom.com/share/9a0f60af547a4b00845ae281f0056d68) |

Loom titles that said "GameBK" were renamed to GainBK.

## 4. Asset list

**Loom recordings (all Jackson's)**

| Asset | Link | Used in |
|---|---|---|
| Final documentary (9:30) | https://www.loom.com/share/3bd22d9b03bb4047a3c0a13982123c72 | Documentary |
| Documentary source recording (9:22) | https://www.loom.com/share/983f04cc4c8b4c6fa565f662a0beb935 | Documentary (base) |
| Documentary rough cut (10:26) | https://www.loom.com/share/e28b8fd7efdf46ce8ef5826da9d02fb2 | Rough cut |
| Sizzle reel, final (1:18) | https://www.loom.com/share/4602c6be79bd4b6b9d1c77bc388248b4 | Sizzle |
| Sizzle reel, rough cut (1:18) | https://www.loom.com/share/9d299607705841dd8be4f29de9376be8 | Sizzle rough cut |
| Outdated Sporcle | https://www.loom.com/share/7af880392d724687ac4f43f53a5167c6 | Sizzle 0:00 |
| Updated Player Teams | https://www.loom.com/share/1d5a9b34b1344eb7ae2ca80d72d6ec71 | Sizzle 0:10 |
| Sketch and Mock Up | https://www.loom.com/share/2a113a534ffb4f8d9d98c948cf76cd19 | Sizzle 0:15 |
| Progress video 3 / original Part 3 clip | https://www.loom.com/share/2a80cb016da3401990268624b1845224 | Sizzle 0:27 |
| Malone clip | https://www.loom.com/share/85b5a39b4da84f01b54b63c7bb61f142 | Sizzle 0:31 |
| ChatGPT/Figma UX/UI update | https://www.loom.com/share/3c6384f5d8f4427f9431f0e676c4abad | Sizzle 0:39 |
| Final iteration walkthrough (3:28) | https://www.loom.com/share/c5626987b9a64e07961fde89f86bb213 | Sizzle 0:44 |
| Shot Lights Out! Progress Page | https://www.loom.com/share/c7ed2c06beb542c2942e6ee4cf15b634 | Sizzle 0:54 |
| Progress videos, final | [1](https://www.loom.com/share/e38c20411c444677966f5a33656a87cb) · [2](https://www.loom.com/share/9f698e7c6e654395a163f278585db5fa) · [3](https://www.loom.com/share/e7dbbd6d13074da19c64fd6b766e81f7) · [4](https://www.loom.com/share/f2f418720e714d368b1e6af3478bdf31) | Progress videos |
| Progress videos 1–4, revised takes (playlist) | https://www.loom.com/playlists/b5b31e8e-44b0-4c93-ba95-c4363be0b9f9/view ([1](https://www.loom.com/share/4b25b7820f7c463cb7c4aee03464700b) · [2](https://www.loom.com/share/9f698e7c6e654395a163f278585db5fa) · [3](https://www.loom.com/share/761bfd2165764db48dab689c6a45697a) · [4](https://www.loom.com/share/9a0f60af547a4b00845ae281f0056d68)) | Progress videos |
| Progress videos 1, 2, 4 (first takes) | [1](https://www.loom.com/share/bf5a6609f4954dbe9ddf88cc3ba68211) · [2](https://www.loom.com/share/3bbc63e0921e4f1d9d21ec80215c2f1c) · [4](https://www.loom.com/share/18acdbb31500420c8bf6573f4e1ceb90) | Progress videos |

**Cards (1920×1080 PNG, project files `sizzle-reel/`):** `card-title.png`, `card-keycheck.png`, `card-results.png` (not used in the final reel), `card-aiillus.png`, `card-endcard.png`, `card-credits-full.png`; documentary-only cards (fan tests, credits) in project files `final-videos/`.

**AI-generated media (labeled on screen)**

| Asset | Tool | Where |
|---|---|---|
| Voiceover, main take (49.7 s) | ElevenLabs Eleven v4, voice "Jacob L." | ElevenLabs flow "GainBK sizzle reel voiceover", first TTS node |
| VO fix line (7.5 s) | ElevenLabs Eleven v4, same voice | Same flow, second TTS node |
| AI video (6.1 s, 1080p) | ElevenLabs LTX-2 | Same flow, LTX-2 node |
| AI illustration (basketball on court) | OpenAI image generation | `card-aiillus.png` |
| Caption timings | ElevenLabs Scribe (speech-to-text) | Same flow, speech-to-text node |

**Music:** Morning by Scandinavianz https://soundcloud.com/scandinavianz · License: Creative Commons — Attribution 3.0 Unported — CC BY 3.0 · Free Download / Stream: https://links.al/21R · Music promoted by Audio Library: https://links.al/youtube. Used in the sizzle reel and credited on its end card and full credits card.
