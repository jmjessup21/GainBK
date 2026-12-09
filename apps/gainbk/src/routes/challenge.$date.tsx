import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  Eye,
  RotateCcw,
  ShieldCheck,
  X,
} from "lucide-react";
import { useDaily } from "../components/daily-context";
import { CopyResult, NextChapter } from "../components/daily-widgets";
import {
  dailyScore,
  formatDailyDate,
  getDailyChallenge,
  gradeDailyChallenge,
  type DailyAttempt,
} from "../lib/daily";

export const Route = createFileRoute("/challenge/$date")({
  head: ({ params }) => {
    // Date only: an edition's title would give away answers through the page title.
    const challenge = getDailyChallenge(params.date);
    const title = challenge
      ? `${formatDailyDate(challenge.date)} — GainBK Daily`
      : "Challenge unavailable — GainBK Daily";
    return {
      meta: [
        { title },
        {
          name: "description",
          content: "Four untimed questions about one date in basketball history, from GainBK Daily.",
        },
        { property: "og:title", content: title },
        {
          property: "og:description",
          content: "Four questions, answered blind. The story and sources come after.",
        },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: DailyChallengePage,
});

function DailyChallengePage() {
  const { date } = Route.useParams();
  const challenge = getDailyChallenge(date);
  const { ready, todayKey, previewMode } = useDaily();
  if (!ready || !todayKey)
    return <div className="loading-state" role="status">Opening the daily edition…</div>;
  if (!challenge)
    return (
      <section className="empty-state route-message">
        <CalendarDays size={30} />
        <h1>No edition for this date.</h1>
        <p>The December collection contains one challenge for each date from December 8–31, 2026.</p>
        <Link className="button button-primary" to="/archive">Open the archive <ArrowRight size={17} /></Link>
      </section>
    );
  if (challenge.date > todayKey && !previewMode)
    return (
      <section className="empty-state route-message">
        <span className="date-status status-upcoming">UPCOMING</span>
        <h1>{formatDailyDate(challenge.date)}</h1>
        <p>This edition opens at midnight Central. Its questions stay hidden until then.</p>
        <Link className="button button-outline" to="/archive">Back to the archive <ArrowLeft size={17} /></Link>
      </section>
    );
  return <ChallengeExperience key={`${challenge.date}:${previewMode}`} date={challenge.date} />;
}

type Phase = "intro" | "play" | "result";

function ChallengeExperience({ date }: { date: string }) {
  const challenge = getDailyChallenge(date)!;
  const total = challenge.questions.length;
  const { progress, legacyResults, previewMode, saveAttempt } = useDaily();
  const saved = previewMode ? undefined : progress.attempts[date];
  const readFirst = !previewMode && !saved && Boolean(progress.readFirst[date]);
  const legacy = previewMode ? undefined : legacyResults[date];
  const blank = () => challenge.questions.map(() => "");
  const [phase, setPhase] = useState<Phase>(saved ? "result" : "intro");
  const [responses, setResponses] = useState<string[]>(blank);
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState<DailyAttempt | null>(saved ?? null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const promptRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (phase === "result") headingRef.current?.focus();
    if (phase === "play") (inputRef.current ?? promptRef.current)?.focus();
  }, [phase, index]);

  function start() {
    setResponses(blank());
    setIndex(0);
    setPhase("play");
  }
  const setResponse = (value: string) =>
    setResponses((current) => current.map((item, i) => (i === index ? value : item)));

  function finish(final: string[]) {
    const attempt: DailyAttempt = {
      date,
      responses: final.map((response) => response.trim()),
      grades: gradeDailyChallenge(challenge, final),
      completedAt: new Date().toISOString(),
    };
    // Ignored when a first result exists, the story was read first, or Preview Mode is on.
    saveAttempt(attempt);
    setResult(attempt);
    setPhase("result");
  }
  function advance(final: string[]) {
    if (index === total - 1) finish(final);
    else setIndex(index + 1);
  }
  function next(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if ((responses[index] ?? "").trim()) advance(responses);
  }
  function skip() {
    const cleared = responses.map((item, i) => (i === index ? "" : item));
    setResponses(cleared);
    advance(cleared);
  }

  if (phase === "result" && result) {
    const score = dailyScore(result.grades);
    const isFirst = !previewMode && saved?.completedAt === result.completedAt;
    const kind = previewMode
      ? "PREVIEW RESULT · NOT SAVED"
      : isFirst
        ? "FIRST RESULT · FINAL"
        : "PRACTICE RESULT · NOT SAVED";
    return (
      <div className="activity-page daily-challenge">
        <div className="section-eyebrow">
          <span>ON THIS DATE · {challenge.eventDate.toUpperCase()}</span>
          <span>{kind}</span>
        </div>
        <div className="activity-heading">
          <span className="step-label">{formatDailyDate(date).toUpperCase()} · COMPLETE</span>
          <h1 ref={headingRef} tabIndex={-1}>{challenge.title}</h1>
          <p>A historical edition, not live news or a live result.</p>
        </div>
        <section className="result-banner">
          <CheckCircle2 size={32} />
          <div>
            <h2>{score} of {total} correct</h2>
            <p>
              {previewMode
                ? "Preview Mode keeps this result out of My Progress."
                : isFirst
                  ? "This first result is final and saved only on this device."
                  : saved
                    ? "Practice only. Your first result is unchanged."
                    : "Practice only. You read this story first, so no blind result is recorded."}
            </p>
          </div>
          <span className="result-score">{score}<small>/{total}</small></span>
        </section>
        <div className="feedback-grid answers-grid">
          {challenge.questions.map((question, i) => {
            const correct = result.grades[i] ?? false;
            const response = result.responses[i] ?? "";
            return (
              <section className="feedback-card" key={question.prompt}>
                <span className={`field-verdict ${correct ? "correct" : "incorrect"}`}>
                  {correct ? <Check size={16} /> : <X size={16} />}
                  {correct ? "Correct" : response ? "Not quite" : "Skipped"}
                </span>
                <small>QUESTION {i + 1} OF {total}</small>
                <p className="feedback-prompt">{question.prompt}</p>
                <div className="your-response">
                  You answered: <strong>{response || "—"}</strong>
                  <br />
                  Answer: <strong>{question.answer}</strong>
                </div>
              </section>
            );
          })}
        </div>
        <Link className="story-link" to="/story/$date" params={{ date }}>
          <BookOpen size={22} />
          <span>
            <strong>Read the story</strong>
            <small>All four answers in context, with sources.</small>
          </span>
          <ArrowRight size={20} />
        </Link>
        {isFirst && <CopyResult attempt={result} />}
        <div className="result-actions">
          <button className="button button-primary" onClick={start}>
            <RotateCcw size={16} />
            Practice again
          </button>
          <Link className="button button-outline" to="/archive">All December dates <ArrowRight size={17} /></Link>
        </div>
        <NextChapter />
        <p className="subtle">
          No clock on your answers and no streak. {previewMode ? "Preview attempts never enter your saved record." : "Practice runs never replace a first result."}
        </p>
      </div>
    );
  }

  if (phase === "play") {
    const question = challenge.questions[index]!;
    const value = responses[index] ?? "";
    const last = index === total - 1;
    const skipped = responses.filter((response, i) => i < index && !response.trim()).length;
    const fieldId = `${date}-q${index + 1}`;
    return (
      <div className="activity-page daily-challenge">
        <div className="section-eyebrow">
          <span>{formatDailyDate(date).toUpperCase()}</span>
          <span>{previewMode ? "PREVIEW PLAYTEST" : saved || readFirst ? "PRACTICE RUN" : "FIRST RUN"}</span>
        </div>
        <form className="quiz-card" onSubmit={next}>
          <div className="quiz-count">
            <strong>{index + 1} of {total}</strong>
            <span className="quiz-dots" aria-hidden="true">
              {challenge.questions.map((item, i) => (
                <i key={item.prompt} className={i === index ? "is-current" : i < index ? "is-done" : ""} />
              ))}
            </span>
          </div>
          {question.choices ? (
            <fieldset className="quiz-choices">
              <legend>
                <h1 ref={promptRef} tabIndex={-1}>{question.prompt}</h1>
              </legend>
              {question.choices.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  className="choice-button"
                  aria-pressed={value === choice}
                  onClick={() => setResponse(choice)}
                >
                  {choice}
                </button>
              ))}
            </fieldset>
          ) : (
            <div className="quiz-typed">
              <h1 id={`${fieldId}-prompt`}>
                <label htmlFor={fieldId}>{question.prompt}</label>
              </h1>
              <input
                ref={inputRef}
                key={fieldId}
                id={fieldId}
                type="text"
                maxLength={80}
                autoComplete="off"
                spellCheck={false}
                value={value}
                onChange={(event) => setResponse(event.target.value)}
              />
            </div>
          )}
          <div className="quiz-actions">
            <button type="button" className="button button-outline" onClick={() => setIndex(index - 1)} disabled={index === 0}>
              <ArrowLeft size={16} />
              Back
            </button>
            <button type="button" className="button button-outline" onClick={skip}>
              {last ? "Skip and finish" : "Skip"}
            </button>
            <button type="submit" className="button button-blue" disabled={!value.trim()}>
              {last ? "Submit answers" : "Next"}
              <ArrowRight size={17} />
            </button>
          </div>
          <p className="quiz-note">
            {skipped > 0 ? `${skipped} skipped so far; skipped questions count as missed. ` : ""}
            {last
              ? saved || readFirst || previewMode
                ? "Submitting shows your answers. This run is not saved."
                : "Submitting is final for your first result."
              : "Nothing is checked until all four are in."}
          </p>
        </form>
        <p className="recall-note"><ShieldCheck size={16} /> No hints, feedback or story until you submit.</p>
      </div>
    );
  }

  return (
    <div className="activity-page daily-challenge">
      <Link to="/archive" className="back-link"><ArrowLeft size={15} /> Archive</Link>
      <div className="section-eyebrow">
        <span>ON THIS DATE IN BASKETBALL HISTORY</span>
        <span>UNTIMED · {total} QUESTIONS</span>
      </div>
      <div className="activity-heading">
        <span className="step-label">{previewMode ? <><Eye size={14} /> PREVIEW PLAYTEST</> : readFirst ? "PRACTICE ONLY" : "DAILY CHALLENGE"}</span>
        <h1>{formatDailyDate(date, "weekday")}</h1>
        <p>
          {readFirst
            ? "You read this story first, so this date is practice only. No blind result will be recorded."
            : "Four questions about one date in history, one at a time. You’ll see how you did only after all four."}
        </p>
      </div>
      <div className="intro-actions">
        <button className="button button-blue" onClick={start}>
          {previewMode ? "Playtest this edition" : readFirst ? "Practice this edition" : "Play blind"}
          <ArrowRight size={18} />
        </button>
        <Link className="button button-outline" to="/story/$date" params={{ date }}>
          <BookOpen size={16} />
          {readFirst ? "Reread the story (contains answers)" : "Read first (contains answers)"}
        </Link>
      </div>
      <p className="quiz-note">
        {previewMode
          ? "Playtest only. Nothing is saved."
          : readFirst
            ? "Practice runs are never saved."
            : "Your first submit is final and saved on this device. Reading first makes this date practice only."}
      </p>
      {legacy && (
        <p className="legacy-note">
          Previous edition: {legacy.correct} of {legacy.total}. That earlier three-question result is kept separately and isn’t part of this one.
        </p>
      )}
    </div>
  );
}
