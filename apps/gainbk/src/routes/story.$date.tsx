import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, CalendarDays, ShieldCheck } from "lucide-react";
import { useDaily } from "../components/daily-context";
import { StoryCoverageCard, StoryLead } from "../components/story-media";
import { formatDailyDate, getDailyChallenge } from "../lib/daily";
import { getStoryMedia } from "../lib/story-media";

export const Route = createFileRoute("/story/$date")({
  head: ({ params }) => {
    // Date only: the story's headline contains answers.
    const challenge = getDailyChallenge(params.date);
    const title = challenge
      ? `The story for ${formatDailyDate(challenge.date)} — GainBK Daily`
      : "Story unavailable — GainBK Daily";
    return {
      meta: [
        { title },
        { name: "description", content: "The short history behind one GainBK Daily date, with its sources." },
        { property: "og:title", content: title },
        { property: "og:description", content: "Read after you play: the story contains the answers." },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: StoryPage,
});

function StoryPage() {
  const { date } = Route.useParams();
  const challenge = getDailyChallenge(date);
  const { ready, todayKey, progress, previewMode, markReadFirst } = useDaily();
  const [revealed, setRevealed] = useState(false);
  if (!ready || !todayKey)
    return <div className="loading-state" role="status">Opening the story…</div>;
  if (!challenge)
    return (
      <section className="empty-state route-message">
        <CalendarDays size={30} />
        <h1>No story for this date.</h1>
        <p>The December collection has one story for each date from December 8–31, 2026.</p>
        <Link className="button button-primary" to="/archive">Open the archive <ArrowRight size={17} /></Link>
      </section>
    );
  if (challenge.date > todayKey && !previewMode)
    return (
      <section className="empty-state route-message">
        <span className="date-status status-upcoming">UPCOMING</span>
        <h1>{formatDailyDate(challenge.date)}</h1>
        <p>This story opens with its edition at midnight Central.</p>
        <Link className="button button-outline" to="/archive">Back to the archive <ArrowLeft size={17} /></Link>
      </section>
    );
  const played = !previewMode && Boolean(progress.attempts[date]);
  const readFirst = !previewMode && Boolean(progress.readFirst[date]);
  if (!played && !readFirst && !revealed)
    return (
      <section className="empty-state route-message story-gate">
        <BookOpen size={30} />
        <h1>This story contains the answers.</h1>
        <p>
          {previewMode
            ? "Preview Mode: opening it changes nothing in saved progress."
            : `Reading it now makes ${formatDailyDate(date, "short")} practice only: no blind result will be recorded for this date.`}
        </p>
        <div className="intro-actions">
          <Link className="button button-blue" to="/challenge/$date" params={{ date }}>
            Play blind instead <ArrowRight size={17} />
          </Link>
          <button
            className="button button-outline"
            onClick={() => {
              markReadFirst(date);
              setRevealed(true);
            }}
          >
            Read first (contains answers)
          </button>
        </div>
      </section>
    );
  // Media is a spoiler: it is looked up and rendered only here, after the gates above.
  const media = getStoryMedia(date);
  return (
    <article className="activity-page story-page">
      <Link to="/challenge/$date" params={{ date }} className="back-link">
        <ArrowLeft size={15} /> {played ? "Back to your result" : "Back to the questions"}
      </Link>
      <div className="section-eyebrow">
        <span>ON THIS DATE · {challenge.eventDate.toUpperCase()}</span>
        <span>HISTORY, NOT LIVE NEWS</span>
      </div>
      <div className="activity-heading">
        <span className="step-label">THE STORY · {formatDailyDate(date, "short").toUpperCase()}</span>
        <h1>{challenge.title}</h1>
      </div>
      {media && <StoryLead media={media} />}
      <div className="story-body">
        {challenge.article.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {media?.coverage && <StoryCoverageCard coverage={media.coverage} />}
      <section className="sources">
        <h2><ShieldCheck size={16} />Sources</h2>
        <p>Every reference opens in a new tab.</p>
        {challenge.sources.map((source) => (
          <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">
            {source.title}<ArrowUpRight size={14} /><span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </section>
      <div className="result-actions">
        <Link className="button button-primary" to="/challenge/$date" params={{ date }}>
          {played ? "Back to your result" : "Practice this edition"} <ArrowRight size={17} />
        </Link>
        <Link className="button button-outline" to="/archive">All December dates</Link>
      </div>
    </article>
  );
}
