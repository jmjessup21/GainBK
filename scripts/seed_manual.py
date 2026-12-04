"""Writes the hand-entered NBA quizzes (Finals MVPs, award voting) and draft
career-leader quizzes to data/quizzes/. Run once; edit the JSON files after that.

Finals MVP keys: entered from memory, low risk, still checked against a second source.
Award-voting keys: first drafted by Claude (AI) on 2026-12-04, marked status="draft"
until Jackson checks each one by hand against Basketball-Reference's voting page.
Career leaders: draft seeds; scripts/fetch_nba_leaders.py replaces them with nba_api data.
"""
import json, pathlib

OUT = pathlib.Path(__file__).resolve().parent.parent / "data" / "quizzes"
OUT.mkdir(parents=True, exist_ok=True)

FMVP = {
 1980:("Los Angeles Lakers","Magic Johnson"),1981:("Boston Celtics","Cedric Maxwell"),
 1982:("Los Angeles Lakers","Magic Johnson"),1983:("Philadelphia 76ers","Moses Malone"),
 1984:("Boston Celtics","Larry Bird"),1985:("Los Angeles Lakers","Kareem Abdul-Jabbar"),
 1986:("Boston Celtics","Larry Bird"),1987:("Los Angeles Lakers","Magic Johnson"),
 1988:("Los Angeles Lakers","James Worthy"),1989:("Detroit Pistons","Joe Dumars"),
 1990:("Detroit Pistons","Isiah Thomas"),1991:("Chicago Bulls","Michael Jordan"),
 1992:("Chicago Bulls","Michael Jordan"),1993:("Chicago Bulls","Michael Jordan"),
 1994:("Houston Rockets","Hakeem Olajuwon"),1995:("Houston Rockets","Hakeem Olajuwon"),
 1996:("Chicago Bulls","Michael Jordan"),1997:("Chicago Bulls","Michael Jordan"),
 1998:("Chicago Bulls","Michael Jordan"),1999:("San Antonio Spurs","Tim Duncan"),
 2000:("Los Angeles Lakers","Shaquille O'Neal"),2001:("Los Angeles Lakers","Shaquille O'Neal"),
 2002:("Los Angeles Lakers","Shaquille O'Neal"),2003:("San Antonio Spurs","Tim Duncan"),
 2004:("Detroit Pistons","Chauncey Billups"),2005:("San Antonio Spurs","Tim Duncan"),
 2006:("Miami Heat","Dwyane Wade"),2007:("San Antonio Spurs","Tony Parker"),
 2008:("Boston Celtics","Paul Pierce"),2009:("Los Angeles Lakers","Kobe Bryant"),
 2010:("Los Angeles Lakers","Kobe Bryant"),2011:("Dallas Mavericks","Dirk Nowitzki"),
 2012:("Miami Heat","LeBron James"),2013:("Miami Heat","LeBron James"),
 2014:("San Antonio Spurs","Kawhi Leonard"),2015:("Golden State Warriors","Andre Iguodala"),
 2016:("Cleveland Cavaliers","LeBron James"),2017:("Golden State Warriors","Kevin Durant"),
 2018:("Golden State Warriors","Kevin Durant"),2019:("Toronto Raptors","Kawhi Leonard"),
}

def fmvp_quiz(start):
    return {
      "id": f"nba-finals-mvp-{start}s", "league": "NBA", "template": "champions",
      "title": f"NBA Finals MVPs of the {start}s",
      "prompt": "Name the Finals MVP for each champion. Each blank shows the season and champion.",
      "timeLimitSec": 240, "asOf": "2026-12-04", "status": "draft",
      "source": {"name": "Hand-entered (concept brief: awards are hand-entered)", "url": ""},
      "secondSource": {"name": "NBA.com Finals MVP history", "url": "https://www.nba.com/news/history-finals-mvp-award-winners"},
      "slots": [{"label": str(y), "team": FMVP[y][0], "answer": FMVP[y][1]}
                for y in range(start, start + 10)],
    }

# AI-drafted award-voting top 10s (status=draft until hand-checked).
MVP_VOTE = {
 2023: [("Joel Embiid","Philadelphia 76ers"),("Nikola Jokić","Denver Nuggets"),
        ("Giannis Antetokounmpo","Milwaukee Bucks"),("Jayson Tatum","Boston Celtics"),
        ("Shai Gilgeous-Alexander","Oklahoma City Thunder"),("Donovan Mitchell","Cleveland Cavaliers"),
        ("Domantas Sabonis","Sacramento Kings"),("Luka Dončić","Dallas Mavericks"),
        ("Stephen Curry","Golden State Warriors"),("Jimmy Butler","Miami Heat")],
 2016: [("Stephen Curry","Golden State Warriors"),("Kawhi Leonard","San Antonio Spurs"),
        ("LeBron James","Cleveland Cavaliers"),("Russell Westbrook","Oklahoma City Thunder"),
        ("Kevin Durant","Oklahoma City Thunder"),("Chris Paul","Los Angeles Clippers"),
        ("Draymond Green","Golden State Warriors"),("Damian Lillard","Portland Trail Blazers"),
        ("James Harden","Houston Rockets"),("Kyle Lowry","Toronto Raptors")],
 2002: [("Tim Duncan","San Antonio Spurs"),("Jason Kidd","New Jersey Nets"),
        ("Shaquille O'Neal","Los Angeles Lakers"),("Tracy McGrady","Orlando Magic"),
        ("Kobe Bryant","Los Angeles Lakers"),("Chris Webber","Sacramento Kings"),
        ("Dirk Nowitzki","Dallas Mavericks"),("Gary Payton","Seattle SuperSonics"),
        ("Paul Pierce","Boston Celtics"),("Ben Wallace","Detroit Pistons")],
}

def mvp_quiz(year):
    return {
      "id": f"nba-mvp-voting-{year}", "league": "NBA", "template": "award-voting",
      "title": f"{year - 1}-{str(year)[2:]} NBA MVP voting: top 10",
      "prompt": "Name the top 10 finishers in MVP voting. Each blank shows the finish and the player's team that season.",
      "timeLimitSec": 180, "asOf": "2026-12-04", "status": "draft",
      "source": {"name": "Hand-entered draft (AI-assisted, unverified)", "url": ""},
      "secondSource": {"name": "Basketball-Reference awards voting (manual check only)",
                        "url": f"https://www.basketball-reference.com/awards/awards_{year}.html"},
      "slots": [{"label": f"#{i+1}", "team": t, "answer": n} for i, (n, t) in enumerate(MVP_VOTE[year])],
    }

# Draft career-leader seeds; fetch_nba_leaders.py overwrites these with nba_api data.
LEADERS = {
 "points": [("LeBron James","CLE/MIA/LAL"),("Kareem Abdul-Jabbar","MIL/LAL"),("Karl Malone","UTA/LAL"),
            ("Kobe Bryant","LAL"),("Michael Jordan","CHI/WAS"),("Dirk Nowitzki","DAL"),
            ("Wilt Chamberlain","PHW/SFW/PHI/LAL"),("Kevin Durant","SEA/OKC/GSW/BKN/PHX/HOU"),
            ("Shaquille O'Neal","ORL/LAL/MIA/PHX/CLE/BOS"),("Carmelo Anthony","DEN/NYK/OKC/HOU/POR/LAL")],
 "assists": [("John Stockton","UTA"),("Chris Paul","NOH/LAC/HOU/OKC/PHX/GSW/SAS"),("Jason Kidd","DAL/PHX/NJN/NYK"),
            ("LeBron James","CLE/MIA/LAL"),("Steve Nash","PHX/DAL/LAL"),("Mark Jackson","NYK/LAC/IND/DEN/TOR/UTA/HOU"),
            ("Magic Johnson","LAL"),("Russell Westbrook","OKC/WAS/HOU/LAL/LAC/DEN"),("Oscar Robertson","CIN/MIL"),
            ("Isiah Thomas","DET")],
 "rebounds": [("Wilt Chamberlain","PHW/SFW/PHI/LAL"),("Bill Russell","BOS"),("Kareem Abdul-Jabbar","MIL/LAL"),
            ("Elvin Hayes","SDR/HOU/BAL/WAS"),("Moses Malone","HOU/PHI/WAS/ATL/MIL/SAS"),("Tim Duncan","SAS"),
            ("Karl Malone","UTA/LAL"),("Robert Parish","GSW/BOS/CHH/CHI"),("Kevin Garnett","MIN/BOS/BKN"),
            ("Dwight Howard","ORL/LAL/HOU/ATL/CHA/WAS/PHI")],
}

def leaders_quiz(stat):
    return {
      "id": f"nba-career-{stat}", "league": "NBA", "template": "career-leaders",
      "title": f"NBA career {stat} leaders: top 10",
      "prompt": f"Name the top 10 in career regular-season {stat}. Each blank shows the player's teams.",
      "timeLimitSec": 180, "asOf": "2026-12-04", "status": "draft",
      "source": {"name": "Draft seed (from memory); replace by running scripts/fetch_nba_leaders.py", "url": "https://github.com/swar/nba_api"},
      "secondSource": {"name": "NBA.com all-time leaders (manual check)", "url": "https://www.nba.com/stats/alltime-leaders"},
      "slots": [{"label": f"#{i+1}", "team": t, "answer": n} for i, (n, t) in enumerate(LEADERS[stat])],
    }

quizzes = [fmvp_quiz(s) for s in (1980, 1990, 2000, 2010)] + \
          [mvp_quiz(y) for y in (2002, 2016, 2023)] + \
          [leaders_quiz(s) for s in ("points", "assists", "rebounds")]
for q in quizzes:
    (OUT / f"{q['id']}.json").write_text(json.dumps(q, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print(f"wrote {len(quizzes)} quizzes to {OUT}")
