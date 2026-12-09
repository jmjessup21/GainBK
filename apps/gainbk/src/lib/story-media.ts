/**
 * Curated editorial media for story pages, keyed by release date.
 * Imported by the story route only: photos, team names, scores and captions are spoilers,
 * so nothing here may reach Today, Archive, the blind quiz or the share text.
 * Every URL is owner-supplied and verified; dates without an entry stay text-only.
 */
export type StoryTeam = {
  name: string;
  abbr: string;
  /** NBA team id for the current identity mark. Omit for historical names: initials only. */
  teamId?: number;
  score?: number;
};
export type StoryPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** States the photo's own date and opponent so it is not mistaken for the featured game. */
  caption: string;
  author: string;
  sourceUrl: string;
  licenseName: string;
  licenseUrl: string;
  changes: string;
};
export type StoryPoster = {
  src: string;
  width: number;
  height: number;
  alt: string;
  sourceLabel: string;
  sourceUrl: string;
};
export type StoryCoverage = {
  kind: "video" | "article";
  heading: string;
  label: string;
  url: string;
  poster?: StoryPoster;
  extraLinks?: readonly { label: string; url: string }[];
};
export type StoryMatchup = {
  teams: readonly [StoryTeam, StoryTeam];
  /** Short qualifier such as "OT". */
  note?: string;
  context?: string;
};
export type StoryMedia = {
  photo?: StoryPhoto;
  matchup?: StoryMatchup;
  coverage?: StoryCoverage;
};

const IMAGE_HOSTS = new Set(["thumb.wikimedia.org", "i.ytimg.com", "cdn.nba.com"]);
const LINK_HOSTS = new Set([
  "www.nba.com",
  "www.youtube.com",
  "commons.wikimedia.org",
  "creativecommons.org",
]);

function allowed(url: string, hosts: ReadonlySet<string>): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && hosts.has(parsed.hostname);
  } catch {
    return false;
  }
}
/** HTTPS and an exact host from the allowlist, or the media is not rendered. */
export const isAllowedImageUrl = (url: string) => allowed(url, IMAGE_HOSTS);
export const isAllowedLinkUrl = (url: string) => allowed(url, LINK_HOSTS);

/** Current team identity mark, used as served by the NBA CDN (never copied into the project). */
export const teamLogoUrl = (teamId: number) =>
  `https://cdn.nba.com/logos/nba/${teamId}/global/L/logo.svg`;

const BULLS = { name: "Chicago Bulls", abbr: "CHI", teamId: 1610612741 };
const SPURS = { name: "San Antonio Spurs", abbr: "SAS", teamId: 1610612759 };
const ROCKETS = { name: "Houston Rockets", abbr: "HOU", teamId: 1610612745 };
const KNICKS = { name: "New York Knicks", abbr: "NYK", teamId: 1610612752 };
const LAKERS = { name: "Los Angeles Lakers", abbr: "LAL", teamId: 1610612747 };
const WARRIORS = { name: "Golden State Warriors", abbr: "GSW", teamId: 1610612744 };

export const storyMedia: Readonly<Record<string, StoryMedia>> = {
  "2026-12-08": {
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Victor_Wembanyama_San_Antonio_Spurs_2024.jpg/960px-Victor_Wembanyama_San_Antonio_Spurs_2024.jpg",
      width: 960,
      height: 1280,
      alt: "Victor Wembanyama in a San Antonio Spurs uniform.",
      caption:
        "Victor Wembanyama with the Spurs against Portland in December 2024. Photo from a different game.",
      author: "Frenchieinportland",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Victor_Wembanyama_San_Antonio_Spurs_2024.jpg",
      licenseName: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      changes: "Resized by Wikimedia Commons; shown uncropped.",
    },
    matchup: { teams: [{ ...BULLS, score: 121 }, { ...SPURS, score: 112 }] },
    coverage: {
      kind: "video",
      heading: "Official game recap",
      label: "Watch the game recap on NBA.com",
      url: "https://www.nba.com/watch/video/game-recap-bulls-121-spurs-112",
      poster: {
        src: "https://i.ytimg.com/vi/VZn65QS3RgA/hqdefault.jpg",
        width: 480,
        height: 360,
        alt: "Chicago Bulls–San Antonio Spurs game footage, December 8, 2023.",
        sourceLabel: "Preview image: the Chicago Bulls’ official highlights video on YouTube",
        sourceUrl: "https://www.youtube.com/watch?v=VZn65QS3RgA",
      },
      extraLinks: [
        { label: "Box score on NBA.com", url: "https://www.nba.com/game/0022301223/box-score" },
      ],
    },
  },
  "2026-12-09": {
    matchup: { teams: [{ ...ROCKETS, score: 81 }, { ...SPURS, score: 80 }] },
    coverage: {
      kind: "video",
      heading: "Official footage",
      label: "Watch the comeback on NBA.com",
      url: "https://www.nba.com/watch/video/channels/nba_tv/2013/08/26/tracy-mcgrady-13-points-in-35-seconds.nba",
    },
  },
  "2026-12-13": {
    matchup: {
      teams: [
        { name: "Detroit Pistons", abbr: "DET", teamId: 1610612765, score: 186 },
        { name: "Denver Nuggets", abbr: "DEN", teamId: 1610612743, score: 184 },
      ],
      note: "3OT",
    },
    coverage: {
      kind: "video",
      heading: "Official footage",
      label: "Watch the 1983 game on NBA.com",
      url: "https://www.nba.com/watch/video/2018/12/10/unforgettable-moments-nbas-highest-scoring-game",
    },
  },
  "2026-12-15": {
    matchup: {
      teams: [
        { name: "Dallas Mavericks", abbr: "DAL", teamId: 1610612742, score: 133 },
        { name: "Utah Jazz", abbr: "UTA", teamId: 1610612762, score: 140 },
      ],
      note: "OT",
    },
    coverage: {
      kind: "video",
      heading: "Official game page",
      label: "Open the game page and clip on NBA.com",
      url: "https://www.nba.com/mavs/game/0022501224-mavericks-vs-jazz-salt-lake-city-ut-12-15-2025",
    },
  },
  "2026-12-17": {
    matchup: {
      teams: [
        { ...WARRIORS, score: 118 },
        { name: "Portland Trail Blazers", abbr: "POR", teamId: 1610612757, score: 114 },
      ],
    },
    coverage: {
      kind: "video",
      heading: "Official game recap",
      label: "Watch the game recap on NBA.com",
      url: "https://www.nba.com/watch/video/game-recap-warriors-118-trail-blazers-114",
    },
  },
  "2026-12-18": {
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Kobe_Bryant_Dec_2014.jpg/960px-Kobe_Bryant_Dec_2014.jpg",
      width: 960,
      height: 915,
      alt: "Kobe Bryant in a Los Angeles Lakers No. 24 uniform.",
      caption:
        "Kobe Bryant wearing No. 24 against Washington, December 2014. Photo from a different game.",
      author: "Keith Allison",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kobe_Bryant_Dec_2014.jpg",
      licenseName: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      changes: "Resized by Wikimedia Commons; shown uncropped.",
    },
    matchup: { teams: [LAKERS, WARRIORS], context: "The teams playing on the night of the ceremony" },
    coverage: {
      kind: "video",
      heading: "Official footage",
      label: "Watch the jersey retirement ceremony on NBA.com",
      url: "https://www.nba.com/watch/video/kobe-bryants-jersey-retirement-ceremony",
    },
  },
  "2026-12-20": {
    matchup: { teams: [KNICKS, { name: "Charlotte Bobcats", abbr: "CHA" }] },
    coverage: {
      kind: "video",
      heading: "Official footage",
      label: "Watch the game-winning tip on NBA.com",
      url: "https://www.nba.com/watch/video/this-day-in-history-david-lee-sinks-the-bobcats-with-the-game-winner",
    },
  },
  "2026-12-25": {
    matchup: {
      teams: [{ ...KNICKS, score: 114 }, { name: "New Jersey Nets", abbr: "NJN", score: 120 }],
    },
    coverage: {
      kind: "article",
      heading: "Official coverage",
      label: "Read the Knicks retrospective",
      url: "https://www.nba.com/knicks/nyk70-1984-bernard-king-scores-60-on-christmas-day",
    },
  },
  "2026-12-28": {
    matchup: {
      teams: [
        { name: "Indiana Pacers", abbr: "IND", teamId: 1610612754 },
        { name: "New Orleans Pelicans", abbr: "NOP", teamId: 1610612740 },
      ],
    },
    coverage: {
      kind: "article",
      heading: "Official coverage",
      label: "Read the NBA coverage",
      url: "https://www.nba.com/news/holiday-brothers-nba-record-same-game",
    },
  },
  "2026-12-30": {
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/LeBron_James_%2851958680007%29.jpg/960px-LeBron_James_%2851958680007%29.jpg",
      width: 960,
      height: 640,
      alt: "LeBron James in a Los Angeles Lakers uniform.",
      caption:
        "LeBron James with the Lakers against Cleveland, March 2022. Photo from a different game.",
      author: "Erik Drost",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:LeBron_James_(51958680007).jpg",
      licenseName: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      changes: "Resized by Wikimedia Commons; shown uncropped.",
    },
    matchup: {
      teams: [
        { ...LAKERS, score: 130 },
        { name: "Atlanta Hawks", abbr: "ATL", teamId: 1610612737, score: 121 },
      ],
    },
    coverage: {
      kind: "video",
      heading: "Official game recap",
      label: "Watch the game recap on NBA.com",
      url: "https://www.nba.com/watch/video/game-recap-lakers-130-hawks-121",
      poster: {
        src: "https://i.ytimg.com/vi/JyEnS1uDP6Q/hqdefault.jpg",
        width: 480,
        height: 360,
        alt: "Los Angeles Lakers–Atlanta Hawks game footage, December 30, 2022.",
        sourceLabel: "Preview image: the NBA’s official game highlights video on YouTube",
        sourceUrl: "https://www.youtube.com/watch?v=JyEnS1uDP6Q",
      },
    },
  },
  "2026-12-31": {
    matchup: { teams: [{ ...ROCKETS, score: 129 }, { ...KNICKS, score: 122 }] },
    coverage: {
      kind: "video",
      heading: "Official game recap",
      label: "Watch the game recap on NBA.com",
      url: "https://www.nba.com/watch/video/2016/12/31/0021600504-nyk-hou-recap",
    },
  },
};

export const getStoryMedia = (date: string): StoryMedia | undefined => storyMedia[date];
