// Team abbreviations, full names and primary colors (approximate brand primaries).
// Historical franchises use the colors of that era. `ink` is the text color on the chip.
window.GAINBK_TEAMS = {
  ATL: { name: "Atlanta Hawks", color: "#E03A3E" },
  BAL: { name: "Baltimore Bullets", color: "#0D3B8C" },
  BKN: { name: "Brooklyn Nets", color: "#000000", ink: "#FFFFFF", border: "#FFFFFF" },
  BOS: { name: "Boston Celtics", color: "#007A33" },
  CHA: { name: "Charlotte Hornets", color: "#1D1160" },
  CHH: { name: "Charlotte Hornets (1988-2002)", color: "#00788C" },
  CHI: { name: "Chicago Bulls", color: "#CE1141" },
  CIN: { name: "Cincinnati Royals", color: "#1D428A" },
  CLE: { name: "Cleveland Cavaliers", color: "#860038" },
  DAL: { name: "Dallas Mavericks", color: "#00538C" },
  DEN: { name: "Denver Nuggets", color: "#0E2240", border: "#FEC524" },
  DET: { name: "Detroit Pistons", color: "#C8102E" },
  GSW: { name: "Golden State Warriors", color: "#1D428A", border: "#FFC72C" },
  HOU: { name: "Houston Rockets", color: "#CE1141" },
  IND: { name: "Indiana Pacers", color: "#002D62", border: "#FDBB30" },
  LAC: { name: "Los Angeles Clippers", color: "#C8102E" },
  LAL: { name: "Los Angeles Lakers", color: "#552583", border: "#FDB927" },
  MEM: { name: "Memphis Grizzlies", color: "#5D76A9" },
  MIA: { name: "Miami Heat", color: "#98002E" },
  MIL: { name: "Milwaukee Bucks", color: "#00471B" },
  MIN: { name: "Minnesota Timberwolves", color: "#0C2340" , border: "#78BE20"},
  NJN: { name: "New Jersey Nets", color: "#002A60" },
  NOH: { name: "New Orleans Hornets", color: "#00778B" },
  NOK: { name: "New Orleans/Oklahoma City Hornets", color: "#00778B" },
  NOP: { name: "New Orleans Pelicans", color: "#0C2340", border: "#C8102E" },
  NYK: { name: "New York Knicks", color: "#006BB6", border: "#F58426" },
  OKC: { name: "Oklahoma City Thunder", color: "#007AC1" },
  ORL: { name: "Orlando Magic", color: "#0077C0" },
  PHI: { name: "Philadelphia 76ers", color: "#006BB6", border: "#ED174C" },
  PHW: { name: "Philadelphia Warriors", color: "#0046AD" },
  PHX: { name: "Phoenix Suns", color: "#1D1160", border: "#E56020" },
  POR: { name: "Portland Trail Blazers", color: "#E03A3E" },
  SAC: { name: "Sacramento Kings", color: "#5A2D81" },
  SAS: { name: "San Antonio Spurs", color: "#8A8D8F", ink: "#000000" },
  SDR: { name: "San Diego Rockets", color: "#BA0C2F" },
  SEA: { name: "Seattle SuperSonics", color: "#00653A", border: "#FFC200" },
  SFW: { name: "San Francisco Warriors", color: "#0046AD" },
  TOR: { name: "Toronto Raptors", color: "#CE1141" },
  UTA: { name: "Utah Jazz", color: "#002B5C", border: "#F9A01B" },
  WAS: { name: "Washington Wizards", color: "#002B5C", border: "#E31837" }
};
// Full name -> abbreviation, for quizzes that store full team names.
window.GAINBK_TEAM_BY_NAME = Object.fromEntries(Object.entries(window.GAINBK_TEAMS).map(([k, v]) => [v.name, k]));
Object.assign(window.GAINBK_TEAM_BY_NAME, {
  "Charlotte Hornets": "CHA", "Philadelphia 76ers": "PHI", "New Jersey Nets": "NJN", "Seattle SuperSonics": "SEA"
});
