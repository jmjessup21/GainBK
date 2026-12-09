import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, FileText, Play } from "lucide-react";
import {
  isAllowedImageUrl,
  isAllowedLinkUrl,
  teamLogoUrl,
  type StoryCoverage,
  type StoryMedia,
  type StoryTeam,
} from "../lib/story-media";

/** True once the image has failed, including a failure that happened before React attached. */
function useBrokenImage() {
  const ref = useRef<HTMLImageElement>(null);
  const [broken, setBroken] = useState(false);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setBroken(true);
  }, []);
  return { ref, broken, onError: () => setBroken(true) };
}

function External({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (!isAllowedLinkUrl(href)) return <span className={className}>{children}</span>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function TeamMark({ team }: { team: StoryTeam }) {
  const { ref, broken, onError } = useBrokenImage();
  const src = team.teamId ? teamLogoUrl(team.teamId) : null;
  if (!src || broken || !isAllowedImageUrl(src))
    return <span className="team-initials" aria-hidden="true">{team.abbr}</span>;
  return (
    <img
      ref={ref}
      className="team-logo"
      src={src}
      alt=""
      width={48}
      height={48}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={onError}
    />
  );
}

/** Photo and matchup strip: sits between the headline and the article copy. */
export function StoryLead({ media }: { media: StoryMedia }) {
  const { photo, matchup } = media;
  const photoState = useBrokenImage();
  const showPhoto = photo && isAllowedImageUrl(photo.src) && !photoState.broken;
  const hasLogo = matchup?.teams.some((team) => team.teamId) ?? false;
  return (
    <div className="story-media">
      {photo && (
        <figure className="story-photo">
          {showPhoto && (
            <div className="story-photo-frame">
              <img
                ref={photoState.ref}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onError={photoState.onError}
              />
            </div>
          )}
          <figcaption>
            <span className="story-caption">
              {!showPhoto && "Photo unavailable. "}
              {photo.caption}
            </span>
            <span className="story-credit">
              Photo: {photo.author} ·{" "}
              <External href={photo.sourceUrl}>Wikimedia Commons file page</External> ·{" "}
              <External href={photo.licenseUrl}>{photo.licenseName}</External> · {photo.changes}
            </span>
          </figcaption>
        </figure>
      )}
      {matchup && (
        <section className="matchup" aria-label="Matchup">
          <div className="matchup-row">
            {matchup.teams.map((team) => (
              <div className="matchup-team" key={team.abbr}>
                <TeamMark team={team} />
                <span className="matchup-name">{team.name}</span>
                {team.score !== undefined && <span className="matchup-score">{team.score}</span>}
              </div>
            ))}
            {matchup.note && <span className="matchup-note">{matchup.note}</span>}
          </div>
          {matchup.context && <p className="matchup-context">{matchup.context}</p>}
          {hasLogo && (
            <p className="matchup-disclaimer">
              Current team marks are shown only to identify the clubs. They are not period artwork,
              and GainBK Daily is not affiliated with or endorsed by the NBA or its teams.
            </p>
          )}
        </section>
      )}
    </div>
  );
}

/** Link-out card to official coverage. Nothing is embedded and nothing plays on this page. */
export function StoryCoverageCard({ coverage }: { coverage: StoryCoverage }) {
  const { poster } = coverage;
  const posterState = useBrokenImage();
  const showPoster = poster && isAllowedImageUrl(poster.src) && !posterState.broken;
  const Icon = coverage.kind === "video" ? Play : FileText;
  return (
    <section className="story-coverage" aria-label={coverage.heading}>
      <h2>{coverage.heading}</h2>
      {poster && (
        <figure className="story-poster">
          {showPoster && (
            <External href={coverage.url} className="story-poster-link">
              <img
                ref={posterState.ref}
                src={poster.src}
                alt={poster.alt}
                width={poster.width}
                height={poster.height}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={posterState.onError}
              />
            </External>
          )}
          <figcaption>
            <span className="story-caption">
              {!showPoster && "Preview image unavailable. "}
              {poster.alt}
            </span>
            <span className="story-credit">
              <External href={poster.sourceUrl}>{poster.sourceLabel}</External>. Linked as served;
              not hosted here.
            </span>
          </figcaption>
        </figure>
      )}
      <External href={coverage.url} className="button button-outline story-coverage-cta">
        <Icon size={16} aria-hidden="true" /> {coverage.label} <ArrowUpRight size={15} aria-hidden="true" />
      </External>
      {coverage.extraLinks?.map((link) => (
        <External key={link.url} href={link.url} className="story-coverage-extra">
          {link.label} <ArrowUpRight size={13} aria-hidden="true" />
        </External>
      ))}
      <p className="story-credit">
        {coverage.kind === "video"
          ? "Opens the official page in a new tab. No video is embedded or played here."
          : "Opens the official page in a new tab."}
      </p>
    </section>
  );
}
