// Answer-matching test: how many correct answers are accepted and how many wrong ones slip through.
// Run: node tests/test_matcher.js   (after python scripts/build.py)
const fs = require("fs"), path = require("path"), vm = require("vm");
const M = require("../web/matcher.js");
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../web/quizzes.js"), "utf8"), ctx);
const quizzes = ctx.window.GAINBK_QUIZZES;

// Ways real fans type correct answers.
function correctVariants(name, aliases) {
  const plain = name.normalize("NFD").replace(/[̀-ͯ]/g, "");
  const parts = plain.replace(/\s+(Jr|Sr|II|III|IV)\.?$/i, "").split(" ");
  const v = [name, plain, plain.toLowerCase(), plain.toUpperCase(), parts[parts.length - 1], " " + plain + " "];
  if (plain.includes("'")) v.push(plain.replace(/'/g, ""));
  if (plain.includes("-")) v.push(plain.replace(/-/g, " "));
  return v.concat(aliases);
}
// Wrong answers: other real players, first names only, and near-miss namesakes.
// Nicknames, initials and first names must be refused (rule: full name or last name only).
const NICKNAMES = ["KD", "Steph", "Shaq", "Magic", "MJ", "Kobe", "Dirk", "Giannis", "Luka", "Joker", "CP3", "Melo",
  "Russ", "The Dream", "Big O", "Mailman", "Hakeem", "Kareem", "LeBron", "King James", "Timmy", "Iggy", "SGA", "Shai", "Dame", "T-Mac", "KG", "Wilt"];
const WRONG = NICKNAMES.concat(["Kevin", "Michael", "Chris", "Anthony Davis", "Kevin McHale", "Patrick Ewing",
  "Scottie Pippen", "Dennis Rodman", "Charles Barkley", "David Robinson", "Isaiah Thomas", "Karl-Anthony Towns",
  "Stephen Jackson", "Seth Curry", "Dell Curry", "Moses Moody", "Kenyon Martin", "Jason Terry", "Tim Hardaway",
  "Shaun Livingston", "Klay Thompson", "Bron Bron", "Jordan Poole", "DeAndre Jordan", "Jalen Brunson",
  "Jalen Williams", "Tyrese Haliburton", "Brook Lopez", "Tony Allen", "Paul George", "Joe Johnson",
  "Kyle Korver", "Dwight Powell", "Gary Payton II", "Larry Johnson", "Earl Monroe", "Bob Cousy", "x", "", "the"]);

let ok = 0, okTotal = 0, bad = 0, badTotal = 0;
const missed = [], slipped = [];
for (const q of quizzes) {
  const seen = new Set();
  const answers = q.slots.map(s => s.answer).filter(a => !seen.has(a.name) && seen.add(a.name));
  for (const a of answers) {
    for (const v of correctVariants(a.name, a.aliases)) {
      okTotal++;
      const parts = a.name.replace(/\s+(Jr|Sr|II|III|IV)\.?$/i, "").split(" ");
      const last = parts[parts.length - 1];
      const hit = M.match(v, answers).includes(a.name);
      const lastNameClash = false;
      if (hit || lastNameClash) ok++; else missed.push(`${q.id}: "${v}" for ${a.name}`);
    }
  }
  for (const w of WRONG) {
    if (answers.some(a => a.name === w)) continue;  // it is actually correct in this quiz
    badTotal++;
    const hit = M.match(w, answers);
    if (hit.length) { bad++; slipped.push(`${q.id}: "${w}" accepted as ${hit.join(", ")}`); }
  }
}
// Shared last names must credit every player who has it.
let shared = 0, sharedTotal = 0;
for (const q of quizzes) {
  const names = [...new Set(q.slots.map(s => s.answer.name))];
  const byLast = {};
  names.forEach(n => { const l = n.replace(/\s+(Jr|Sr|II|III|IV)\.?$/i, "").split(" ").slice(-1)[0]; (byLast[l] = byLast[l] || []).push(n); });
  for (const [l, group] of Object.entries(byLast)) {
    if (group.length < 2) continue;
    sharedTotal++;
    const hit = M.match(l, q.slots.map(s => s.answer));
    if (group.every(n => hit.includes(n))) shared++; else missed.push(`${q.id}: "${l}" should credit ${group.join(" and ")}`);
  }
}
const pct = (a, b) => (100 * a / b).toFixed(1) + "%";
console.log(`Correct answers accepted: ${ok}/${okTotal} (${pct(ok, okTotal)})  target >= 95%`);
console.log(`Shared last names credit all players: ${shared}/${sharedTotal}`);
console.log(`Wrong answers accepted:   ${bad}/${badTotal} (${pct(bad, badTotal)})  target < 1%`);
if (missed.length) console.log("\nCorrect answers NOT accepted:\n  " + missed.join("\n  "));
if (slipped.length) console.log("\nWrong answers accepted:\n  " + slipped.join("\n  "));
process.exitCode = (ok / okTotal >= 0.95 && bad / badTotal < 0.01) ? 0 : 1;
