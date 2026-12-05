"""Generates the expanded NBA quiz library from NBA.com (via nba_api).

Run on your own computer (NBA.com blocks most cloud servers):
    pip install nba_api
    python scripts/generate_nba_library.py              # writes data/quizzes/ and data/second_source/
    python scripts/generate_nba_library.py --out DIR    # writes everything into DIR instead

Every generated quiz starts as status "draft". Its second source is a
Basketball-Reference page that must be checked BY HAND (Sports Reference does
not allow scraping or AI use of its data). Fill data/second_source/<id>.csv,
then run: python scripts/check_keys.py --promote && python scripts/build.py
"""
import csv, json, sys, time, datetime, pathlib
from nba_api.stats.endpoints import alltimeleadersgrids, playercareerstats, leagueleaders, drafthistory

TODAY = datetime.date.today().isoformat()
ROOT = pathlib.Path(__file__).resolve().parent.parent
if "--out" in sys.argv:
    OUT = pathlib.Path(sys.argv[sys.argv.index("--out") + 1])
    QDIR, SDIR = OUT / "quizzes", OUT / "second_source"
else:
    QDIR, SDIR = ROOT / "data" / "quizzes", ROOT / "data" / "second_source"
QDIR.mkdir(parents=True, exist_ok=True); SDIR.mkdir(parents=True, exist_ok=True)
BBR = "https://www.basketball-reference.com"
NBA_SRC = {"name": f"NBA.com stats via nba_api (pulled {TODAY})", "url": "https://www.nba.com/stats"}
log = []

def call(fn, tries=4):
    for i in range(tries):
        try:
            r = fn(); time.sleep(0.7); return r
        except Exception as e:  # NBA.com sometimes times out
            log.append(f"retry {i+1}: {e}"); time.sleep(5 * (i + 1))
    raise SystemExit("NBA.com did not respond after retries")

def rows(d, name):
    rs = next(r for r in d["resultSets"] if r["name"] == name)
    return [dict(zip(rs["headers"], row)) for row in rs["rowSet"]]

TEAMS = {}
def teams_for(pid):
    if pid not in TEAMS:
        df = call(lambda: playercareerstats.PlayerCareerStats(player_id=pid)).season_totals_regular_season.get_data_frame()
        seq = []
        for t in df["TEAM_ABBREVIATION"]:
            if t and t != "TOT" and t not in seq: seq.append(t)
        TEAMS[pid] = "/".join(seq)
    return TEAMS[pid]

def save(q, bbr_url):
    q.update({"league": "NBA", "asOf": TODAY, "status": "draft", "source": NBA_SRC,
              "secondSource": {"name": "Basketball-Reference (manual check only)", "url": bbr_url}})
    (QDIR / f"{q['id']}.json").write_text(json.dumps(q, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    with open(SDIR / f"{q['id']}.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f); w.writerow(["label", "answer", "checked_from", "checked_on"])
        for s in q["slots"]: w.writerow([s["label"], "", bbr_url, ""])
    print(f"  {q['id']}: {len(q['slots'])} slots")

def fmt(v, col):
    return f"{v:.1f} {col}" if isinstance(v, float) and v < 1000 else f"{int(v):,} {col}"

# ---- 1. Career leaders (regular season + playoffs) ----
CAREER = {"Regular Season": [("STL", "steals", "stl"), ("BLK", "blocks", "blk"), ("FG3M", "3-pointers made", "fg3"),
                             ("FTM", "free throws made", "ft"), ("GP", "games played", "g")],
          "Playoffs": [("PTS", "points", "pts"), ("AST", "assists", "ast"), ("REB", "rebounds", "trb"),
                       ("STL", "steals", "stl"), ("BLK", "blocks", "blk"), ("FG3M", "3-pointers made", "fg3")]}
print("Career leaders")
for st, cats in CAREER.items():
    d = call(lambda: alltimeleadersgrids.AllTimeLeadersGrids(per_mode_simple="Totals", season_type=st, topx=10)).get_dict()
    for col, word, bkey in cats:
        r10 = sorted(rows(d, f"{col}Leaders"), key=lambda r: r[col], reverse=True)[:10]
        po = st == "Playoffs"
        save({"id": f"nba-{'playoff' if po else 'career'}-{col.lower()}", "template": "career-leaders",
              "title": f"NBA {'playoff ' if po else ''}career {word} leaders: top 10",
              "prompt": f"Name the top 10 in career {'playoff' if po else 'regular-season'} {word}. Each blank shows the player's teams.",
              "timeLimitSec": 180,
              "slots": [{"label": f"#{i+1}", "team": teams_for(r["PLAYER_ID"]), "stat": fmt(r[col], col),
                         "answer": r["PLAYER_NAME"]} for i, r in enumerate(r10)]},
             f"{BBR}/leaders/{bkey}_career{'_p' if po else ''}.html")

# ---- 2. Season stat champions by decade ----
def season_str(end_year): return f"{end_year-1}-{str(end_year)[2:]}"
LEADER = {}
def season_leader(end_year, cat):
    key = (end_year, cat)
    if key not in LEADER:
        d = call(lambda: leagueleaders.LeagueLeaders(season=season_str(end_year), per_mode48="PerGame",
                 stat_category_abbreviation=cat, season_type_all_star="Regular Season", scope="S")).get_dict()
        r = rows(d, "LeagueLeaders")
        LEADER[key] = r
    return LEADER[key]

DECADES = [(1980, 1989, "1980s"), (1990, 1999, "1990s"), (2000, 2009, "2000s"), (2010, 2019, "2010s"), (2020, 2026, "2020s")]
CHAMPS = [("PTS", "scoring", "PPG", "pts_per_g"), ("AST", "assists", "APG", "ast_per_g"),
          ("REB", "rebounding", "RPG", "trb_per_g"), ("BLK", "blocks", "BPG", "blk_per_g")]
print("Season champions")
for cat, word, unit, bkey in CHAMPS:
    for a, b, label in DECADES:
        slots = []
        for y in range(a, b + 1):
            top = season_leader(y, cat)[0]
            slots.append({"label": season_str(y), "team": top["TEAM"], "stat": f"{top[cat]:.1f} {unit}", "answer": top["PLAYER"]})
        save({"id": f"nba-{word}-champs-{label}", "template": "champions",
              "title": f"NBA {word} champions of the {label}",
              "prompt": f"Name the NBA's per-game {word} leader each season. Each blank shows the season and the player's team.",
              "timeLimitSec": 240, "slots": slots}, f"{BBR}/leaders/{bkey}_yearly.html")

# ---- 3. 2025-26 season top 10s ----
print("2025-26 season top 10s")
for cat, word, unit in [("PTS", "points", "PPG"), ("AST", "assists", "APG"), ("REB", "rebounds", "RPG"), ("FG3M", "3-pointers made", "3PM")]:
    r10 = season_leader(2026, cat)[:10]
    save({"id": f"nba-2025-26-{cat.lower()}-leaders", "template": "career-leaders",
          "title": f"2025-26 NBA {word} per game: top 10",
          "prompt": f"Name the top 10 in {word} per game in the 2025-26 regular season. Each blank shows the player's team.",
          "timeLimitSec": 180,
          "slots": [{"label": f"#{i+1}", "team": r["TEAM"], "stat": f"{r[cat]:.1f} {unit}", "answer": r["PLAYER"]} for i, r in enumerate(r10)]},
         f"{BBR}/leagues/NBA_2026_per_game.html")

# ---- 4. No. 1 draft picks by decade ----
print("No. 1 picks")
picks = rows(call(lambda: drafthistory.DraftHistory(league_id="00", overall_pick_nullable=1)).get_dict(), "DraftHistory")
by_year = {int(p["SEASON"]): p for p in picks}
for a, b, label in DECADES:
    slots = [{"label": str(y), "team": by_year[y]["TEAM_ABBREVIATION"], "answer": by_year[y]["PLAYER_NAME"]}
             for y in range(a, b + 1) if y in by_year]
    save({"id": f"nba-no1-picks-{label}", "template": "champions",
          "title": f"No. 1 NBA draft picks of the {label}",
          "prompt": "Name the first overall pick in each NBA draft. Each blank shows the year and the team that picked.",
          "timeLimitSec": 240, "slots": slots}, f"{BBR}/draft/")

print(f"\nDone: wrote quizzes to {QDIR} and blank Basketball-Reference sheets to {SDIR}")
if log: print("Notes:", *log, sep="\n  ")
