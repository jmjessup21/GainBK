import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Check, Eye } from "lucide-react";
import { useDaily } from "../components/daily-context";
import { NextChapter } from "../components/daily-widgets";
import { STATUS_LABEL, dailyChallenges, dailyScore, dailyStatus, formatDailyDate, getDailyChallenge } from "../lib/daily";

export const Route = createFileRoute("/archive")({
  head: () => ({ meta: [
    { title: "December Archive — GainBK Daily" },
    { name: "description", content: "Scan all 24 dated GainBK Daily editions from December 8–31, 2026: played, missed and upcoming." },
    { property: "og:title", content: "GainBK Daily December Archive" },
    { property: "og:description", content: "One historical basketball challenge for every date, December 8–31." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: DailyArchive,
});

function DailyArchive() {
  const { ready, todayKey, progress, legacyResults, previewMode } = useDaily();
  if (!ready || !todayKey) return <div className="loading-state" role="status">Opening the December archive…</div>;
  const played = dailyChallenges.filter((challenge) => progress.attempts[challenge.date]).length;
  const today = getDailyChallenge(todayKey);
  const todayAttempt = today && !previewMode ? progress.attempts[today.date] : undefined;
  return (
    <>
      <div className="section-eyebrow"><span>THE DECEMBER COLLECTION</span><span>24 DATES · {played} PLAYED</span></div>
      <div className="page-heading archive-heading"><span className="step-label">DATE-FIRST ARCHIVE</span><h1>Find your date.</h1><p>Past dates stay open. A date shows its headline only once you’ve played it; upcoming dates show nothing but the date.</p></div>
      {previewMode && <p className="archive-preview-note"><Eye size={16} /> Preview Mode lets you open every date. Labels still show the real calendar status; preview results are not saved.</p>}
      {today && (
        <Link className="today-entry" to="/challenge/$date" params={{ date: today.date }}>
          <span className="today-entry-label"><i className="live-dot" /> TODAY</span>
          <strong>{formatDailyDate(today.date)}</strong>
          <span className="today-entry-action">{todayAttempt ? `Played · ${dailyScore(todayAttempt.grades)} of ${today.questions.length}` : "Play today’s edition"} <ArrowRight size={17} /></span>
        </Link>
      )}
      <NextChapter />
      <ul className="status-legend" aria-label="Status labels">
        <li><span className="date-status status-available">AVAILABLE</span> Today’s edition</li>
        <li><span className="date-status status-played"><Check size={12} />PLAYED</span> First result saved</li>
        <li><span className="date-status status-missed">MISSED</span> Not played yet, still open</li>
        <li><span className="date-status status-read">READ FIRST</span> Practice only</li>
        <li><span className="date-status status-upcoming">UPCOMING</span> Date only until it opens</li>
      </ul>
      <div className="date-archive" role="list" aria-label="December 2026 challenges">
        {dailyChallenges.map((challenge) => {
          const status = dailyStatus(challenge, todayKey, progress);
          const attempt = previewMode ? undefined : progress.attempts[challenge.date];
          const legacy = legacyResults[challenge.date];
          const isToday = challenge.date === todayKey;
          const locked = status === "upcoming" && !previewMode;
          const detail = locked
            ? "Opens at midnight Central"
            : attempt
              ? `First result: ${dailyScore(attempt.grades)} of ${challenge.questions.length}`
              : status === "read"
                ? "Story read first · practice only"
                : `${challenge.questions.length} questions · ${status === "missed" ? "still open to play" : "untimed"}`;
          const content = <><time dateTime={challenge.date}><span>DEC</span><strong>{challenge.date.slice(-2)}</strong><small>2026</small></time><div className="date-row-copy"><span className={`date-status status-${status}`}>{status === "played" && <Check size={12} />}{STATUS_LABEL[status]}{isToday && " · TODAY"}</span><h2>{attempt ? challenge.title : formatDailyDate(challenge.date, "weekday")}</h2><p>{detail}{legacy && !locked ? ` · Previous edition: ${legacy.correct} of ${legacy.total}` : ""}</p></div>{locked ? <CalendarDays className="date-row-icon" size={20} /> : <ArrowRight className="date-row-icon" size={20} />}</>;
          return locked ? <div className="date-row is-locked" role="listitem" key={challenge.date}>{content}</div> : <div role="listitem" key={challenge.date}><Link className={`date-row ${isToday ? "is-today" : ""}`} to="/challenge/$date" params={{ date: challenge.date }}>{content}</Link></div>;
        })}
      </div>
      <p className="archive-footnote">Dates stay open after December 31. No date is recycled as a future challenge, and nothing is scheduled beyond this calendar.</p>
    </>
  );
}
