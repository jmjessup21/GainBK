"""Refreshes the career-leader quizzes from NBA.com via nba_api.

Run on your own computer (NBA.com blocks many cloud servers):
    pip install nba_api
    python scripts/fetch_nba_leaders.py
    python scripts/build.py

Writes data/quizzes/nba-career-{points,assists,rebounds}.json with today's as-of
date, and saves the raw pull to data/snapshots/ so every refresh is dated evidence.
"""
import json, pathlib, datetime, time
from nba_api.stats.endpoints import alltimeleadersgrids, playercareerstats

ROOT = pathlib.Path(__file__).resolve().parent.parent
QDIR = ROOT / "data" / "quizzes"
SNAP = ROOT / "data" / "snapshots"
SNAP.mkdir(parents=True, exist_ok=True)
TODAY = datetime.date.today().isoformat()
STATS = {"points": ("PTSLeaders", "PTS"), "assists": ("ASTLeaders", "AST"), "rebounds": ("REBLeaders", "REB")}

def teams_for(player_id):
    df = playercareerstats.PlayerCareerStats(player_id=player_id).season_totals_regular_season.get_data_frame()
    out = []
    for t in df["TEAM_ABBREVIATION"]:
        if t and t != "TOT" and t not in out:
            out.append(t)
    time.sleep(0.6)
    return "/".join(out)

grids = alltimeleadersgrids.AllTimeLeadersGrids(per_mode_simple="Totals", season_type="Regular Season", topx=10)
raw = grids.get_dict()
(SNAP / f"{TODAY}-alltimeleaders.json").write_text(json.dumps(raw), encoding="utf-8")

def frame(name):
    for rs in raw["resultSets"]:
        if rs["name"] == name:
            return [dict(zip(rs["headers"], row)) for row in rs["rowSet"]]
    raise SystemExit(f"result set {name} not found; NBA.com may have changed the endpoint")

for stat, (rs_name, col) in STATS.items():
    rows = sorted(frame(rs_name), key=lambda r: r[col], reverse=True)[:10]
    path = QDIR / f"nba-career-{stat}.json"
    q = json.loads(path.read_text(encoding="utf-8"))
    old = [s["answer"] for s in q["slots"]]
    q["slots"] = [{"label": f"#{i+1}", "team": teams_for(r["PLAYER_ID"]),
                   "stat": f"{int(r[col]):,} {col}", "answer": r["PLAYER_NAME"]} for i, r in enumerate(rows)]
    q["asOf"] = TODAY
    q["source"] = {"name": "NBA.com stats via nba_api (AllTimeLeadersGrids)", "url": "https://github.com/swar/nba_api"}
    new = [s["answer"] for s in q["slots"]]
    if old != new:
        q["status"] = "draft"  # key changed: must pass check_keys.py again before it shows Verified
    path.write_text(json.dumps(q, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    changes = [(i + 1, o, n) for i, (o, n) in enumerate(zip(old, new)) if o != n]
    print(f"{stat}: {len(changes)} slot(s) changed vs previous key")
    for rank, o, n in changes:
        print(f"   #{rank}: {o} -> {n}")
print("Done. Now run: python scripts/check_keys.py --promote && python scripts/build.py")
