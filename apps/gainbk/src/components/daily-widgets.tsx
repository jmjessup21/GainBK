import { Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check, Clock3, Copy, X } from "lucide-react";
import { useDaily } from "./daily-context";
import {
  LAST_DAILY_DATE,
  formatCountdown,
  formatDailyDate,
  getDailyChallenge,
  hasNextEdition,
  pickRecall,
  secondsUntilChicagoMidnight,
  shareText,
  type DailyAttempt,
} from "../lib/daily";

/** Counts down only while tomorrow's chapter exists; never promises content past the calendar. */
export function NextChapter() {
  const { todayKey } = useDaily();
  const [left, setLeft] = useState<number | null>(null);
  const counting = hasNextEdition(todayKey);
  useEffect(() => {
    if (!counting) return;
    const tick = () => setLeft(secondsUntilChicagoMidnight(new Date()));
    tick();
    const timer = window.setInterval(tick, 1_000);
    return () => window.clearInterval(timer);
  }, [counting]);
  if (!counting)
    return todayKey === LAST_DAILY_DATE ? (
      <p className="next-chapter">
        <Clock3 size={16} />
        <span>This is the last chapter in the December calendar. Nothing further is scheduled.</span>
      </p>
    ) : null;
  return (
    <p className="next-chapter">
      <Clock3 size={16} />
      <span>New chapter at midnight Central</span>
      {left !== null && (
        <strong role="timer" aria-live="off" aria-label="Time until the next chapter">
          {formatCountdown(left)}
        </strong>
      )}
    </p>
  );
}

/** Copies plain text. If the browser refuses, the text stays visible to copy by hand. */
export function CopyResult({ attempt }: { attempt: DailyAttempt }) {
  const text = shareText(attempt);
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  }
  return (
    <section className="share-result" aria-label="Share your result">
      <pre data-testid="share-text">{text}</pre>
      <div>
        <button type="button" className="button button-outline" onClick={copy}>
          <Copy size={16} />
          Copy result
        </button>
        <p role="status">
          {state === "copied"
            ? "Copied. Score and squares only, no answers."
            : state === "failed"
              ? "Couldn’t reach the clipboard. Select the text to copy it."
              : "Score and squares only. No answers and no link."}
        </p>
      </div>
    </section>
  );
}

/** Optional, at most one a day, never today's question, never in Preview Mode. */
export function RememberThis() {
  const { todayKey, progress, previewMode, saveRecall } = useDaily();
  const [response, setResponse] = useState("");
  if (previewMode) return null;
  const done = progress.recalls[todayKey];
  const source = done ? getDailyChallenge(done.sourceDate) : pickRecall(progress, todayKey);
  if (!source) return null;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (response.trim()) saveRecall(response.trim());
  }
  return (
    <section className="remember-card" aria-labelledby="remember-heading">
      <span className="overline">OPTIONAL · FROM {formatDailyDate(source.date, "short").toUpperCase()}</span>
      <h2 id="remember-heading">Remember this?</h2>
      <p className="remember-prompt">{source.review.prompt}</p>
      {done ? (
        <div className="remember-outcome" role="status">
          <span className={`field-verdict ${done.correct ? "correct" : "incorrect"}`}>
            {done.correct ? <Check size={16} /> : <X size={16} />}
            {done.correct ? "Remembered" : "Not this time"}
          </span>
          <p>
            You answered: <strong>{done.response}</strong>
            <br />
            Answer: <strong>{source.review.answer}</strong>
          </p>
          <Link className="card-link" to="/story/$date" params={{ date: source.date }}>
            Read the story <ArrowRight size={16} />
          </Link>
          <small>That’s the one for today. It never affects your daily results.</small>
        </div>
      ) : (
        <form onSubmit={submit}>
          <label htmlFor="remember-answer">Your answer, from memory</label>
          <div className="remember-row">
            <input
              id="remember-answer"
              type="text"
              maxLength={80}
              autoComplete="off"
              spellCheck={false}
              value={response}
              onChange={(event) => setResponse(event.target.value)}
            />
            <button className="button button-primary" type="submit" disabled={!response.trim()}>
              Check
            </button>
          </div>
          <small>One a day at most. Skip it freely: nothing is lost and nothing queues up.</small>
        </form>
      )}
    </section>
  );
}
