import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, ShieldCheck } from "lucide-react";
import { useDaily } from "../components/daily-context";
import { useWeekly } from "../components/weekly-context";
import { dailyChallenges, dailyScore, formatDailyDate, recallStats } from "../lib/daily";
import { chapters, score } from "../lib/weekly";

export const Route = createFileRoute("/progress")({
  head: () => ({
    meta: [
      { title: "My Progress — GainBK Daily" },
      {
        name: "description",
        content:
          "Your played GainBK Daily dates and first-attempt scores, saved only on this device.",
      },
      { property: "og:title", content: "Your GainBK Daily Progress" },
      { property: "og:description", content: "A record of first attempts, not a race." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DailyProgressPage,
});

function DailyProgressPage() {
  const { ready, todayKey, progress, legacyResults, previewMode } = useDaily();
  const weekly = useWeekly();
  if (!ready || !weekly.ready || !todayKey)
    return (
      <div className="loading-state" role="status">
        Reading your saved progress…
      </div>
    );
  const released = dailyChallenges.filter((challenge) => challenge.date <= todayKey);
  const played = released.filter((challenge) => progress.attempts[challenge.date]);
  const correct = played.reduce(
    (total, challenge) => total + dailyScore(progress.attempts[challenge.date]?.grades ?? []),
    0,
  );
  const possible = played.reduce((total, challenge) => total + challenge.questions.length, 0);
  const recall = recallStats(progress);
  const previous = dailyChallenges.filter((challenge) => legacyResults[challenge.date]);
  const bonusChapter = chapters[0];
  const bonusAttempt = weekly.progress.attempts[bonusChapter.id];
  return (
    <>
      <div className="section-eyebrow">
        <span>YOUR PERSONAL RECORD</span>
        <span>DEVICE-LOCAL · NO ACCOUNT</span>
      </div>
      <div className="page-heading">
        <span className="step-label">MY PROGRESS</span>
        <h1>A record, not a race.</h1>
        <p>First results by calendar date. No streaks, and nothing to keep up with.</p>
      </div>
      {previewMode && (
        <p className="archive-preview-note">
          Preview Mode is on. Playtests are never added here; this page shows only saved first
          attempts.
        </p>
      )}
      <section className="progress-stats">
        <div>
          <span>DATES PLAYED</span>
          <strong>
            {played.length}
            <small> / {released.length}</small>
          </strong>
          <p>Of the editions released so far</p>
        </div>
        <div>
          <span>FIRST-RESULT ANSWERS</span>
          <strong>
            {correct}
            <small> / {possible}</small>
          </strong>
          <p>Correct on your first blind run</p>
        </div>
        <div>
          <span>UNAIDED RECALL</span>
          <strong>
            {recall.remembered}
            <small> / {recall.asked}</small>
          </strong>
          <p>“Remember this?” answers, counted apart from daily results</p>
        </div>
      </section>
      <div className="section-title">
        <h2>Your dates</h2>
        <span>First results only</span>
      </div>
      {played.length === 0 ? (
        <section className="empty-state">
          <span className="empty-icon">
            <CalendarDays size={30} />
          </span>
          <h2>No dates played yet.</h2>
          <p>Play any open date to save your first result here. There’s no score to beat.</p>
          <Link className="button button-primary" to="/archive">
            Open the archive <ArrowRight size={17} />
          </Link>
        </section>
      ) : (
        <div className="progress-list">
          {played.map((challenge) => {
            const attempt = progress.attempts[challenge.date];
            if (!attempt) return null;
            return (
              <Link
                className="date-row"
                key={challenge.date}
                to="/challenge/$date"
                params={{ date: challenge.date }}
              >
                <time dateTime={challenge.date}>
                  <span>DEC</span>
                  <strong>{challenge.date.slice(-2)}</strong>
                  <small>2026</small>
                </time>
                <div className="date-row-copy">
                  <span className="date-status status-played">
                    <CheckCircle2 size={12} />
                    PLAYED
                  </span>
                  <h2>{challenge.title}</h2>
                  <p>
                    {formatDailyDate(challenge.date, "short")} · First result:{" "}
                    {dailyScore(attempt.grades)} of {challenge.questions.length}
                  </p>
                </div>
                <ArrowRight className="date-row-icon" size={20} />
              </Link>
            );
          })}
        </div>
      )}
      {previous.length > 0 && (
        <>
          <div className="section-title">
            <h2>Previous edition</h2>
            <span>Kept apart · not counted above</span>
          </div>
          <ul className="legacy-list">
            {previous.map((challenge) => {
              const result = legacyResults[challenge.date];
              return result ? (
                <li key={challenge.date}>
                  <span>{formatDailyDate(challenge.date, "short")}</span>
                  <strong>
                    {result.correct} of {result.total}
                  </strong>
                  <small>Previous edition</small>
                </li>
              ) : null;
            })}
          </ul>
          <p className="legacy-note">
            These came from the earlier three-question edition. They are shown as saved and are never added to current results.
          </p>
        </>
      )}
      <div className="section-title">
        <h2>Bonus lesson</h2>
        <span>Kept separately</span>
      </div>
      <section className="progress-record">
        {bonusAttempt ? <CheckCircle2 size={27} /> : <BookOpen size={27} />}
        <div>
          <span className="overline">BONUS · {bonusAttempt ? "COMPLETE" : "NOT STARTED"}</span>
          <h2>{bonusChapter.title}</h2>
          <p>
            {bonusAttempt
              ? `First attempt · ${score(bonusAttempt.grades)} of 3 connections correct`
              : "The original long-form lesson and headline correction."}
          </p>
        </div>
        <Link
          className="button button-outline"
          to="/bonus"
          onClick={() => {
            if (bonusAttempt) {
              weekly.setResult(bonusAttempt);
              weekly.setPhase("result");
            } else weekly.setPhase("overview");
          }}
        >
          {bonusAttempt ? "View result" : "Open the Bonus lesson"} <ArrowRight size={16} />
        </Link>
      </section>
      <p className="progress-note">
        <ShieldCheck size={17} />
        Only on this device: no account or syncing. Practice runs, read-first dates and Preview Mode
        playtests never replace a first result.
      </p>
    </>
  );
}
