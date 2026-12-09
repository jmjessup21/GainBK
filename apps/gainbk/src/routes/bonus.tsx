import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  BookOpen,
  PencilLine,
  Flag,
  ShieldCheck,
  X,
  RotateCcw,
} from "lucide-react";
import { useWeekly } from "../components/weekly-context";
import { CourtArt } from "../components/court-art";
import { releasedChapters, gradeResponses, score, type Responses } from "../lib/weekly";
export const Route = createFileRoute("/bonus")({
  head: () => ({
    meta: [
      { title: "Bonus lesson: The No. 8 seed that got there first — GainBK Daily" },
      {
        name: "description",
        content:
          "The original GainBK long-form lesson: learn the chapter, correct a headline, and keep your first attempt on this device.",
      },
      { property: "og:title", content: "GainBK Daily Bonus lesson" },
      {
        property: "og:description",
        content: "One story from basketball history. A fresh perspective on the game.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});
function Index() {
  const { ready, progress, phase, setPhase, result, setResult, save } = useWeekly();
  const [now, setNow] = useState<Date | null>(null);
  const [responses, setResponses] = useState<Responses>({ team: "", season: "", games: "" });
  const focusRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    setNow(new Date());
  }, []);
  useEffect(() => {
    if (phase !== "overview") focusRef.current?.focus();
  }, [phase]);
  const chapter = now ? releasedChapters(now).at(-1) : undefined;
  const first = chapter ? progress.attempts[chapter.id] : undefined;
  function startCorrection() {
    setResponses({ team: "", season: "", games: "" });
    setResult(null);
    setPhase("correction");
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!chapter || !Object.values(responses).every((v) => v.trim()) || phase !== "correction")
      return;
    const attempt = {
      responses: { ...responses },
      grades: gradeResponses(responses),
      completedAt: new Date().toISOString(),
      chapterVersion: chapter.version,
    };
    save(chapter, attempt);
    setResult(attempt);
    setPhase("result");
  }
  if (!ready || !now)
    return (
      <div className="loading-state" role="status">
        Opening this week’s issue…
      </div>
    );
  if (!chapter)
    return (
      <section className="empty-state">
        <BookOpen />
        <h1>The first issue is on its way.</h1>
        <p>No chapter has been released yet. Check back when it’s available.</p>
      </section>
    );
  if (phase === "correction")
    return (
      <div className="activity-page">
        <div className="section-eyebrow">
          <span>WEEK 01 / THE HEADLINE CHECK</span>
          <span>UNTIMED · 3 FIELDS</span>
        </div>
        <div className="activity-heading">
          <span className="step-label">02 / RECALL</span>
          <h1 ref={focusRef} tabIndex={-1}>
            Make the headline right.
          </h1>
          <p>The lesson is closed. It’s just you and what you remember.</p>
        </div>
        <div className="headline-card">
          <span className="overline">
            <PencilLine size={16} /> ON THE EDITOR’S DESK · FICTIONAL HEADLINE
          </span>
          <blockquote>
            “The 2023 Heat become the first No. 8 seed ever to reach the NBA Finals.”
          </blockquote>
          <p>
            Miami reached the Finals as a No. 8 seed after an 82-game regular season. But the
            editor’s claim about being first is wrong.
          </p>
        </div>
        <form onSubmit={submit} className="correction-form">
          <h2>Who got there before Miami?</h2>
          <p>
            Give the earlier team, its season or Finals year, and the length of its regular season.
          </p>
          <div className="field-grid">
            {(
              [
                { key: "team", label: "Earlier team", help: "Team name or city" },
                {
                  key: "season",
                  label: "Season or Finals year",
                  help: "Season range or four-digit year",
                },
                { key: "games", label: "Regular-season games", help: "Number or written word" },
              ] as const
            ).map((field) => (
              <div className="form-field" key={field.key}>
                <label htmlFor={field.key}>{field.label}</label>
                <input
                  id={field.key}
                  name={field.key}
                  type="text"
                  required
                  maxLength={80}
                  autoComplete="off"
                  spellCheck={false}
                  value={responses[field.key]}
                  onChange={(e) => setResponses({ ...responses, [field.key]: e.target.value })}
                  aria-describedby={`${field.key}-help`}
                />
                <small id={`${field.key}-help`}>{field.help}</small>
              </div>
            ))}
          </div>
          <div className="form-bottom">
            <button className="button button-primary" type="submit">
              Submit correction <ArrowRight size={18} />
            </button>
            <p>
              {first
                ? "A practice attempt. Your first result stays unchanged."
                : "Your first attempt will be saved on this device."}
            </p>
          </div>
        </form>
        <p className="recall-note">
          <ShieldCheck size={16} /> No clock. No hints. Take the time you need.
        </p>
      </div>
    );
  if (phase === "result" && (result || first)) {
    const attempt = result ?? first;
    if (!attempt) return null;
    return (
      <div className="activity-page">
        <div className="section-eyebrow">
          <span>WEEK 01 / YOUR CORRECTION</span>
          <span>CHAPTER COMPLETE</span>
        </div>
        <div className="activity-heading">
          <span className="step-label">03 / CONNECT</span>
          <h1 ref={focusRef} tabIndex={-1}>
            History, set straight.
          </h1>
          <p>Miami was second overall. New York got there first.</p>
        </div>
        <section className="result-banner">
          <CheckCircle2 size={32} />
          <div>
            <h2>{score(attempt.grades)} of 3 connections correct</h2>
            <p>
              {result && first && result.completedAt !== first.completedAt
                ? "Practice result — your saved first attempt is unchanged."
                : "First attempt saved. This chapter is complete, whatever your score."}
            </p>
          </div>
          <span className="result-score">
            {score(attempt.grades)}
            <small>/3</small>
          </span>
        </section>
        <div className="feedback-grid">
          {(
            [
              {
                key: "team",
                label: "Earlier team",
                answer: "New York Knicks",
                detail: "The first No. 8 playoff seed to reach the Finals.",
              },
              {
                key: "season",
                label: "Season / Finals year",
                answer: "1998–99 / 1999",
                detail: "Their historic run ended in the 1999 Finals.",
              },
              {
                key: "games",
                label: "Regular-season games",
                answer: "50 games",
                detail: "The lockout shortened the normal 82-game season.",
              },
            ] as const
          ).map((field) => (
            <section className="feedback-card" key={field.key}>
              <span
                className={
                  attempt.grades[field.key] ? "field-verdict correct" : "field-verdict incorrect"
                }
              >
                {attempt.grades[field.key] ? <Check size={16} /> : <X size={16} />}
                {attempt.grades[field.key] ? "Correct" : "Not quite"}
              </span>
              <small>{field.label}</small>
              <h2>{field.answer}</h2>
              <p>{field.detail}</p>
              <div className="your-response">
                You wrote: <strong>{attempt.responses[field.key]}</strong>
              </div>
            </section>
          ))}
        </div>
        <section className="corrected-headline">
          <span className="overline">THE CORRECTED HEADLINE</span>
          <h2>
            “The 2023 Heat become the second No. 8 seed to reach the NBA Finals, following the 1999
            Knicks.”
          </h2>
          <p>
            Same seed, different seasons: New York played 50 regular-season games in 1998–99; Miami
            played 82 in 2022–23. San Antonio beat New York in the Finals to win its first
            championship.
          </p>
        </section>
        <Sources />
        <div className="result-actions">
          <Link className="button button-primary" to="/progress">
            View my progress <ArrowRight size={18} />
          </Link>
          <button className="button button-outline" onClick={startCorrection}>
            <RotateCcw size={16} />
            Try again
          </button>
          <button className="text-button" onClick={() => setPhase("lesson")}>
            Read the lesson again
          </button>
        </div>
        <p className="subtle">
          Retries are for practice. Your first-attempt score stays on your record.
        </p>
      </div>
    );
  }
  if (phase === "lesson")
    return (
      <div className="activity-page">
        <div className="section-eyebrow">
          <span>WEEK 01 / THE SHORT READ</span>
          <span>1998–99 SEASON</span>
        </div>
        <div className="activity-heading">
          <span className="step-label">01 / LEARN</span>
          <h1 ref={focusRef} tabIndex={-1}>
            {chapter.title}.
          </h1>
          <p>A shortened season. An unlikely finalist. A new champion.</p>
        </div>
        <div className="lesson-beats">
          <section>
            <span className="beat-number">01</span>
            <div>
              <span className="overline">A SEASON CUT SHORT</span>
              <h2>82 became 50.</h2>
              <p>
                The 1998–99 NBA season began in February 1999 after a lockout wiped out the first
                three months. Instead of the usual 82 games, each team played a{" "}
                <strong>50-game regular season.</strong>
              </p>
            </div>
          </section>
          <section>
            <span className="beat-number">02</span>
            <div>
              <span className="overline">THE FIRST OF THEIR SEED</span>
              <h2>New York broke new ground.</h2>
              <p>
                The <strong>New York Knicks</strong> entered the playoffs as the Eastern
                Conference’s No. 8 seed. They made it all the way to the{" "}
                <strong>1999 NBA Finals</strong> — the first No. 8 playoff seed ever to get there.
              </p>
            </div>
          </section>
          <section>
            <span className="beat-number">03</span>
            <div>
              <span className="overline">A FIRST FOR SAN ANTONIO, TOO</span>
              <h2>The Spurs finished the story.</h2>
              <p>
                Led by Tim Duncan and David Robinson,{" "}
                <strong>San Antonio won its first championship</strong>, defeating New York 4–1 in
                the Finals. Duncan was named Finals MVP.
              </p>
            </div>
          </section>
        </div>
        <Sources />
        <div className="lesson-next">
          <div>
            <h2>Read it. Now make the connection.</h2>
            <p>
              Next, correct a headline from another era. This lesson and its sources will be hidden
              while you answer.
            </p>
          </div>
          <button className="button button-primary" onClick={startCorrection}>
            Close lesson & start correction <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  return (
    <>
      <div className="section-eyebrow">
        <span>
          <i className="live-dot" /> THIS WEEK’S CHAPTER
        </span>
        <span>ISSUE 01 · DEC 08, 2026</span>
      </div>
      <section className="feature">
        <div className="feature-copy">
          <span className="feature-kicker">ONE STORY. A NEW PERSPECTIVE.</span>
          <h1>
            The No. 8 seed
            <br />
            that got there
            <br />
            <em>first.</em>
          </h1>
          <p>
            A shortened season. An unlikely finalist.
            <br className="desktop-break" /> The run that changed what an underdog could do.
          </p>
          <div className="feature-action">
            <button className="button button-blue" onClick={() => setPhase("lesson")}>
              {first ? "Revisit the chapter" : "Open this week’s chapter"}
              <ArrowUpRight size={19} />
            </button>
            <span>SHORT READ · UNTΙMED</span>
          </div>
          <div className="feature-tags">
            <span>1998–99</span>
            <span>NBA HISTORY</span>
            <span>THE UNDERDOG ISSUE</span>
          </div>
        </div>
        <CourtArt />
      </section>
      <section className="how-it-works" aria-label="How it works">
        <div>
          <span className="how-number">01</span>
          <BookOpen size={20} />
          <div>
            <h2>Learn the story</h2>
            <p>A short chapter. A few facts that matter.</p>
          </div>
        </div>
        <span className="how-arrow">→</span>
        <div>
          <span className="how-number">02</span>
          <PencilLine size={20} />
          <div>
            <h2>Correct the headline</h2>
            <p>Close the lesson. Put history to work.</p>
          </div>
        </div>
        <span className="how-arrow">→</span>
        <div>
          <span className="how-number">03</span>
          <Flag size={20} />
          <div>
            <h2>Keep the connection</h2>
            <p>Your first attempt, saved on this device.</p>
          </div>
        </div>
      </section>
      <div className="home-lower">
        <section className="editor-note">
          <span className="overline">
            <span className="orange-dash" /> A NOTE FROM COURTSIDE
          </span>
          <h2>
            Know more than
            <br />
            the box score.
          </h2>
          <p>
            The game has a long memory. This Bonus lesson is a place to slow down, learn a piece of NBA
            history, and see how it echoes in the game today.
          </p>
          <p>
            One chapter at a time. No clock to beat. No streak to protect. Just a little more
            basketball knowledge.
          </p>
          <span className="editor-sign">FOR THE LOVE OF THE GAME. ↗</span>
        </section>
        <section className="your-week">
          <div className="card-heading">
            <h2>Your week, at a glance</h2>
            <span className="mini-icon">
              <BarIcon />
            </span>
          </div>
          <div className="week-status">
            <span className="status-pill">
              {first ? (
                <>
                  <Check size={13} />
                  COMPLETE
                </>
              ) : (
                "READY WHEN YOU ARE"
              )}
            </span>
            <span className="issue-number">01</span>
          </div>
          <h3>{chapter.title}</h3>
          <p>
            {first
              ? `Your first attempt: ${score(first.grades)} of 3 connections correct.`
              : "A short read and one headline correction. That’s the whole chapter."}
          </p>
          <div className="week-meta">
            <span>Released</span>
            <strong>December 8, 2026</strong>
          </div>
          <div className="week-meta">
            <span>Your progress</span>
            <strong>{first ? "1 of 1 chapters complete" : "0 of 1 chapters complete"}</strong>
          </div>
          <Link to="/progress" className="card-link">
            See my progress <ArrowRight size={17} />
          </Link>
        </section>
      </div>
      <section className="archive-teaser">
        <div>
          <span className="overline">BACK TO THE DAILY</span>
          <h2>One date at a time.</h2>
          <p>
            This Bonus lesson sits beside the dated Daily Challenges. Its saved first attempt is kept separately.
          </p>
        </div>
        <Link to="/archive" className="button button-outline">
          Open the Daily archive <ArrowRight size={17} />
        </Link>
      </section>
    </>
  );
}
function Sources() {
  const chapter = releasedChapters(new Date("2026-12-08T00:00:00Z"))[0];
  return (
    <section className="sources">
      <h2>
        <ShieldCheck size={16} />
        Check the sources
      </h2>
      <p>History grounded in the record. Both references open in a new tab.</p>
      {chapter?.sources.map((source) => (
        <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">
          {source.title}
          <ArrowUpRight size={14} />
        </a>
      ))}
    </section>
  );
}
function BarIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="M5 17V11M11 17V6M17 17V2" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}
