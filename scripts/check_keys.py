"""Cross-checks every quiz key against a second source.

Second sources live in data/second_source/<quiz-id>.csv with columns:
    label,answer,checked_from,checked_on
Fill them in BY HAND from the page in each quiz's "secondSource" (for
Basketball-Reference this must be a manual read, never a scrape or an AI paste).

    python scripts/check_keys.py            # report only
    python scripts/check_keys.py --promote  # also mark fully matching quizzes "verified"

Writes a dated report to docs/test-logs/<date>-key-check.md.
"""
import csv, json, pathlib, datetime, sys, unicodedata, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
QDIR, SDIR = ROOT / "data" / "quizzes", ROOT / "data" / "second_source"
ALIASES = json.loads((ROOT / "data" / "aliases.json").read_text(encoding="utf-8"))
TODAY = datetime.date.today().isoformat()
promote = "--promote" in sys.argv

def norm(s):
    s = unicodedata.normalize("NFD", s or "")
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in s if not unicodedata.combining(c)).lower())

lines = [f"# Key cross-check, {TODAY}", "", "| Quiz | Slots | Matched | Mismatches | Status |", "|---|---|---|---|---|"]
details, totals = [], [0, 0]
for qf in sorted(QDIR.glob("*.json")):
    q = json.loads(qf.read_text(encoding="utf-8"))
    sf = SDIR / f"{q['id']}.csv"
    if not sf.exists():
        lines.append(f"| {q['id']} | {len(q['slots'])} | - | no second source yet | {q['status']} |")
        continue
    rows = {r["label"].strip(): r for r in csv.DictReader(sf.open(encoding="utf-8")) if r.get("answer", "").strip()}
    if not rows:
        lines.append(f"| {q['id']} | {len(q['slots'])} | - | second source not filled in | {q['status']} |")
        continue
    mism = []
    for s in q["slots"]:
        ours = s["answer"] if isinstance(s["answer"], str) else s["answer"]["name"]
        theirs = rows.get(s["label"], {}).get("answer", "")
        names = [ours] + ALIASES.get(ours, [])  # e.g. Earvin "Magic" Johnson = Magic Johnson
        if norm(theirs) not in {norm(n) for n in names}:
            mism.append((s["label"], ours, theirs or "(missing)"))
    matched = len(q["slots"]) - len(mism)
    totals[0] += matched; totals[1] += len(q["slots"])
    if promote and not mism and len(rows) >= len(q["slots"]):
        q["status"] = "verified"
        q["verifiedOn"] = TODAY
        qf.write_text(json.dumps(q, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    lines.append(f"| {q['id']} | {len(q['slots'])} | {matched} | {len(mism)} | {q['status']} |")
    for label, ours, theirs in mism:
        details.append(f"- **{q['id']} {label}**: key says *{ours}*, second source says *{theirs}*")

lines += ["", f"Total matched: {totals[0]}/{totals[1]} checked slots", ""]
lines += (["## Mismatches", ""] + details) if details else ["No mismatches in checked quizzes."]
out = ROOT / "docs" / "test-logs" / f"{TODAY}-key-check.md"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text("\n".join(lines) + "\n", encoding="utf-8")
print("\n".join(lines))
print(f"\nReport saved to {out.relative_to(ROOT)}")
