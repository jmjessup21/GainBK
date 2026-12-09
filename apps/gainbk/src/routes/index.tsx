import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, CheckCircle2, History, ShieldCheck } from "lucide-react";
import { useDaily } from "../components/daily-context";
import { NextChapter, RememberThis } from "../components/daily-widgets";
import {
  FIRST_DAILY_DATE,
  LAST_DAILY_DATE,
  dailyChallenges,
  dailyScore,
  dailyStatus,
  formatDailyDate,
  getDailyChallenge,
} from "../lib/daily";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "GainBK Daily — One date. Four questions. A little basketball history." },
    { name: "description", content: "An untimed daily NBA history challenge: four blind questions per date, then the story and sources." },
    { property: "og:title", content: "GainBK Daily" },
    { property: "og:description", content: "A little basketball history, one date at a time." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: DailyHome,
});

function DailyHome() {
  const { ready, todayKey, progress, previewMode } = useDaily();
  if (!ready || !todayKey) return <div className="loading-state" role="status">Opening today’s edition…</div>;
  const exact = getDailyChallenge(todayKey);
  const afterRun = todayKey > LAST_DAILY_DATE;
  const featured = exact ?? (afterRun ? dailyChallenges.at(-1)! : dailyChallenges[0]!);
  const status = dailyStatus(featured, todayKey, progress);
  const attempt = previewMode ? undefined : progress.attempts[featured.date];
  const locked = status === "upcoming" && !previewMode;
  const readFirst = status === "read" && !previewMode;
  return (
    <>
      <div className="section-eyebrow"><span><i className="live-dot" /> {exact ? "TODAY’S HISTORICAL EDITION" : afterRun ? "THE DECEMBER COLLECTION" : "THE FIRST EDITION"}</span><span>24 DATES · DEC 08–31</span></div>
      <section className="daily-hero">
        <div className="daily-hero-copy">
          <span className="feature-kicker">ON THIS DATE IN BASKETBALL HISTORY</span>
          <div className="today-date"><CalendarDays size={21} /><strong>{exact ? "Today" : afterRun ? "Archive" : "Upcoming"}</strong><span>{afterRun ? "December 8–31, 2026" : formatDailyDate(featured.date)}</span></div>
          <h1>{afterRun ? "The December run is complete." : locked ? "A new date in basketball history." : attempt ? featured.title : `${formatDailyDate(featured.date, "weekday")}: four questions, answered blind.`}</h1>
          <p>{afterRun ? "There is no new daily edition today. All 24 dated editions stay open in the archive, and none is reissued as a new challenge." : locked ? `The first edition opens ${formatDailyDate(FIRST_DAILY_DATE, "short")} at midnight Central. Until then, its questions stay hidden.` : attempt ? `Your first result: ${dailyScore(attempt.grades)} of ${featured.questions.length}. It’s final; practice runs are always open.` : readFirst ? "You read today’s story first, so today is practice only." : "No headline, no hints. Answer one at a time, then see your answers and read the story."}</p>
          {afterRun || locked ? <Link className="button button-blue" to="/archive">{afterRun ? "Open the archive" : "See all dates"} <ArrowRight size={18} /></Link> : <Link className="button button-blue" to="/challenge/$date" params={{ date: featured.date }}>{attempt ? "Review today’s result" : previewMode ? "Playtest this edition" : readFirst ? "Practice today’s edition" : "Play today’s four questions"}<ArrowRight size={18} /></Link>}
          <NextChapter />
          <div className="feature-tags"><span>{afterRun ? "24 EDITIONS" : "4 QUESTIONS"}</span><span>UNTIMED</span><span>HISTORY, NOT LIVE NEWS</span></div>
        </div>
        <div className="daily-poster" aria-hidden="true"><span>{afterRun ? "ALL" : "DEC"}</span><strong>{afterRun ? "24" : featured.date.slice(-2)}</strong><i>✳</i><small>ON THIS DATE<br />IN BASKETBALL HISTORY</small></div>
      </section>
      <RememberThis />
      <section className="daily-principles">
        <div><History size={21} /><h2>One date, four questions</h2><p>Typed from memory or picked from a few buttons, one at a time.</p></div>
        <div><ShieldCheck size={21} /><h2>Answers before spoilers</h2><p>The headline, the story and the sources appear only after you submit.</p></div>
        <div><CheckCircle2 size={21} /><h2>Your first result is final</h2><p>Practice freely afterwards. A first result is never replaced.</p></div>
      </section>
      <section className="home-lower">
        <div className="editor-note"><span className="overline"><span className="orange-dash" /> YOUR DEVICE, YOUR RECORD</span><h2>A small daily connection to the game.</h2><p>No account, no clock on your answers and no streak. Results stay in this browser, and past dates stay open in the archive.</p><Link to="/progress" className="card-link">See my progress <ArrowRight size={17} /></Link></div>
        <div className="your-week"><span className="overline">THE ORIGINAL LONG-FORM LESSON</span><h3>Bonus: The No. 8 seed that got there first</h3><p>The original Knicks lesson, correction and saved first attempt remain separate and unchanged.</p><Link to="/bonus" className="card-link">Open the Bonus lesson <ArrowRight size={17} /></Link></div>
      </section>
      <section className="archive-teaser"><div><span className="overline">THE DECEMBER COLLECTION</span><h2>Every date, easy to scan.</h2><p>Played, missed and upcoming dates in one date-first archive.</p></div><Link to="/archive" className="button button-outline">Open the archive <ArrowRight size={17} /></Link></section>
    </>
  );
}
