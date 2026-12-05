"""Generates the expanded NBA quiz library from NBA.com (via nba_api).

Run on your own computer (NBA.com blocks most cloud servers):
    pip install nba_api
    python scripts/generate_nba_library.py              # writes data/quizzes/ and data/second_source/
    python scripts/generate_nba_library.py --out DIR    # writes everything into DIR instead

Every generated quiz starts as status "draft". Its second source is a
Basketball-Reference page that must be checked BY HAND (Sports Reference does
not allow scraping or AI use of its data). Fill data/second_source/QUIZ-ID.csv,
then run: python scripts/check_keys.py --promote, then python scripts/build.py
"""
import csv, json, sys, time, datetime, pathlib
from nba_api.stats.endpoints import alltimeleadersgrids, playercareerstats, drafthistory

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
    return f"{int(v):,} {col}"

# ---- 1. Career leaders (regular season + playoffs) ----
CAREER = {"Regular Season": [("STL", "steals", "stl"), ("BLK", "blocks", "blk"), ("FG3M", "3-pointers made", "fg3"),
                             ("FTM", "free throws made", "ft"), ("GP", "games played", "g"),
                             ("OREB", "offensive rebounds", "orb"), ("DREB", "defensive rebounds", "drb"),
                             ("FGM", "field goals made", "fg"), ("TOV", "turnovers", "tov"), ("PF", "personal fouls", "pf")],
          "Playoffs": [("PTS", "points", "pts"), ("AST", "assists", "ast"), ("REB", "rebounds", "trb"),
                       ("STL", "steals", "stl"), ("BLK", "blocks", "blk"), ("FG3M", "3-pointers made", "fg3"),
                       ("GP", "games played", "g"), ("FTM", "free throws made", "ft")]}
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

# (Season stat champions were dropped: NBA.com retired the LeagueLeaders endpoint on Dec 5, 2026,
#  and rebuilding leaders from LeagueDashPlayerStats would need each era's qualifying rules.)

DECADES = [(1980, 1989, "1980s"), (1990, 1999, "1990s"), (2000, 2009, "2000s"), (2010, 2019, "2010s"), (2020, 2026, "2020s")]

# ---- 2. No. 1 draft picks by decade ----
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

# ---- 3. Top 10 picks of each recent draft ----
print("Draft top 10s")
for y in range(2010, 2027):
    d = rows(call(lambda: drafthistory.DraftHistory(league_id="00", season_year_nullable=str(y))).get_dict(), "DraftHistory")
    top = sorted([p for p in d if int(p["OVERALL_PICK"]) in range(1, 11)], key=lambda p: int(p["OVERALL_PICK"]))
    save({"id": f"nba-draft-{y}-top10", "template": "champions",
          "title": f"{y} NBA draft: top 10 picks",
          "prompt": f"Name the top 10 picks of the {y} NBA draft. Each blank shows the pick number and the team that made it.",
          "timeLimitSec": 180,
          "slots": [{"label": f"#{p['OVERALL_PICK']}", "team": p["TEAM_ABBREVIATION"], "answer": p["PLAYER_NAME"]} for p in top]},
         f"{BBR}/draft/NBA_{y}.html")

print(f"\nDone: wrote quizzes to {QDIR} and blank Basketball-Reference sheets to {SDIR}")
if log: print("Notes:", *log, sep="\n  ")
