(function () {
  const Q = window.GAINBK_QUIZZES || [];
  const M = window.GainBKMatcher;
  const TEAMS = window.GAINBK_TEAMS || {}, BYNAME = window.GAINBK_TEAM_BY_NAME || {};
  const $ = id => document.getElementById(id);
  const TEMPLATE_NAMES = { "champions": "Champions", "award-voting": "Award voting", "career-leaders": "Career leaders" };
  const MODE_NAMES = { crunchtime: "Crunchtime", shootaround: "Shootaround" };
  const LOG_KEY = "gainbk_test_log_v1", BEST_KEY = "gainbk_best_v2";

  let quiz = null, mode = "crunchtime", found = new Set(), rejected = [];
  let timerId = null, elapsed = 0, running = false, finished = false;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = s => Math.floor(s / 60) + ":" + String(Math.max(0, s) % 60).padStart(2, "0");
  const uniqueAnswers = q => { const seen = new Set(); return q.slots.map(s => s.answer).filter(a => !seen.has(a.name) && seen.add(a.name)); };
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const score = () => quiz.slots.filter(s => found.has(s.answer.name)).length;
  const hasStats = q => q.template === "career-leaders" && q.slots.some(s => s.stat || s.detail);

  // ---------- Team chips ----------
  function chip(abbr) {
    const t = TEAMS[abbr];
    if (!t) return `<span class="chip" style="background:#333">${esc(abbr)}</span>`;
    return `<span class="chip" title="${esc(t.name)}" style="background:${t.color};color:${t.ink || "#fff"};border-color:${t.border || t.color}">${esc(abbr)}</span>`;
  }
  function teamCell(team) {
    if (!team) return "";
    if (BYNAME[team]) return chip(BYNAME[team]) + `<span class="teamname">${esc(team)}</span>`;
    return team.split("/").map(a => chip(a.trim())).join("");
  }

  // ---------- Best scores ----------
  function bestFor(id, m) { return load(BEST_KEY, {})[id + ":" + m]; }
  function saveBest(id, m, rec) {
    const all = load(BEST_KEY, {}), k = id + ":" + m, b = all[k];
    const better = !b || rec.score > b.score || (rec.score === b.score && rec.seconds < b.seconds);
    if (better) { all[k] = rec; localStorage.setItem(BEST_KEY, JSON.stringify(all)); }
    return better;
  }

  // ---------- Home ----------
  function renderHome() {
    const groups = {};
    Q.forEach(q => { const k = q.league + " · " + (TEMPLATE_NAMES[q.template] || q.template); (groups[k] = groups[k] || []).push(q); });
    $("quizList").innerHTML = Object.entries(groups).map(([g, qs]) =>
      `<h2 class="group">${esc(g)}</h2><div class="grid">` + qs.map(q => {
        const b = bestFor(q.id, "crunchtime") || bestFor(q.id, "shootaround");
        return `<button class="card" data-id="${esc(q.id)}">
          <span class="badge league">${esc(q.league)}</span>
          <span class="badge ${q.status === "verified" ? "verified" : "draft"}">${q.status === "verified" ? "Verified" : "Draft key"}</span>
          ${b ? `<span class="badge best">Best ${b.score}/${q.slots.length}</span>` : ""}
          <h3>${esc(q.title)}</h3>
          <div class="meta">${q.slots.length} answers · ${fmt(q.timeLimitSec)} crunchtime · as of ${esc(q.asOf)}</div>
        </button>`;
      }).join("") + `</div>`).join("");
    document.querySelectorAll(".card").forEach(b => b.onclick = () => openQuiz(b.dataset.id));
    $("logCount").textContent = load(LOG_KEY, []).length + " record(s) saved";
    $("buildStamp").textContent = "build " + (window.GAINBK_BUILD || "?");
  }
  function showHome() { stop(); $("results").hidden = true; $("quiz").hidden = true; $("home").hidden = false; history.replaceState(null, "", "#"); renderHome(); window.scrollTo(0, 0); }

  // ---------- Quiz ----------
  function openQuiz(id) {
    quiz = Q.find(q => q.id === id); if (!quiz) return showHome();
    stop(); history.replaceState(null, "", "#" + id);
    found = new Set(); rejected = []; elapsed = 0; finished = false;
    $("home").hidden = true; $("quiz").hidden = false; $("results").hidden = true;
    $("qMeta").textContent = quiz.league + " · " + (TEMPLATE_NAMES[quiz.template] || quiz.template);
    $("qTitle").textContent = quiz.title;
    $("qPrompt").textContent = quiz.prompt;
    $("labelHead").textContent = quiz.template === "champions" ? "Season" : "Rank";
    $("statHead").hidden = !hasStats(quiz);
    $("qTotal").textContent = quiz.slots.length;
    $("crunchLen").textContent = fmt(quiz.timeLimitSec) + " on the clock";
    $("draftNote").hidden = quiz.status === "verified";
    const src = quiz.source || {}, sec = quiz.secondSource || {};
    $("qSource").innerHTML = `Source: ${src.url ? `<a href="${esc(src.url)}" target="_blank" rel="noopener">${esc(src.name)}</a>` : esc(src.name || "n/a")}` +
      ` · Data as of <strong>${esc(quiz.asOf)}</strong>` +
      (sec.name ? ` · Checked against: ${sec.url ? `<a href="${esc(sec.url)}" target="_blank" rel="noopener">${esc(sec.name)}</a>` : esc(sec.name)}` : "");
    $("guess").value = ""; $("guess").disabled = true; $("giveUp").disabled = true;
    $("startBtn").disabled = false; $("startBtn").textContent = "Tip off";
    document.querySelectorAll(".mode").forEach(b => b.disabled = false);
    $("feedback").textContent = "Pick a mode, then tip off."; $("feedback").className = "feedback";
    setMode(mode); renderSlots(false); updateScore();
    window.scrollTo(0, 0);
  }

  function setMode(m) {
    mode = m;
    document.querySelectorAll(".mode").forEach(b => { const on = b.dataset.mode === m; b.classList.toggle("active", on); b.setAttribute("aria-checked", on); });
    $("clockLabel").textContent = m === "crunchtime" ? "Clock" : "Time";
    drawClock();
  }
  function drawClock() {
    const t = $("qTimer");
    if (mode === "crunchtime") { const left = quiz.timeLimitSec - elapsed; t.textContent = fmt(left); t.className = "led" + (running && left <= 15 ? " low" : ""); }
    else { t.textContent = fmt(elapsed); t.className = "led"; }
  }

  function renderSlots(review) {
    const stats = hasStats(quiz);
    $("slotBody").innerHTML = quiz.slots.map((s, i) => {
      const got = found.has(s.answer.name), show = got || review;
      const cls = got ? "got" : (review ? "miss" : "");
      return `<tr class="${cls}" data-i="${i}">
        <td class="lab">${esc(s.label)}</td>
        ${stats ? `<td class="stat">${esc(s.stat || s.detail || "")}</td>` : ""}
        <td class="team">${teamCell(s.team)}</td>
        <td class="ans">${show ? esc(s.answer.name) : '<span class="blank"></span>'}</td></tr>`;
    }).join("");
  }
  function updateScore() { $("qScore").textContent = score(); }

  function start() {
    running = true; finished = false; elapsed = 0;
    $("startBtn").disabled = true; $("guess").disabled = false; $("giveUp").disabled = false;
    document.querySelectorAll(".mode").forEach(b => b.disabled = true);
    $("feedback").textContent = mode === "crunchtime" ? "Clock's running." : "No clock. Take your time."; $("feedback").className = "feedback";
    $("guess").focus(); drawClock();
    timerId = setInterval(() => {
      elapsed++; drawClock();
      if (mode === "crunchtime" && elapsed >= quiz.timeLimitSec) finish("time");
    }, 1000);
  }
  function stop() { if (timerId) clearInterval(timerId); timerId = null; running = false; }

  function onInput() {
    if (!running) return;
    const hits = M.match($("guess").value, uniqueAnswers(quiz)).filter(n => !found.has(n));
    if (!hits.length) return;
    hits.forEach(n => found.add(n));
    $("guess").value = "";
    renderSlots(false);
    quiz.slots.forEach((s, i) => { if (hits.includes(s.answer.name)) document.querySelector(`tr[data-i="${i}"]`).classList.add("flash"); });
    updateScore();
    $("feedback").textContent = "✓ " + hits.join(" + "); $("feedback").className = "feedback hit";
    if (score() === quiz.slots.length) finish("complete");
  }

  // Enter on text that matched nothing counts as "not accepted" (logged for testing).
  function onKey(e) {
    if (e.key !== "Enter" || !running) return;
    const val = $("guess").value.trim(); if (!val) return;
    const already = M.match(val, uniqueAnswers(quiz));
    if (already.length) $("feedback").textContent = "Already found: " + already.join(", ");
    else { rejected.push(val); $("feedback").textContent = `Not accepted: "${val}"`; }
    $("feedback").className = "feedback"; $("guess").value = "";
  }

  function finish(reason) {
    if (!running) return;
    stop(); finished = true;
    const sc = score(), total = quiz.slots.length;
    $("guess").disabled = true; $("giveUp").disabled = true;
    $("startBtn").disabled = false; $("startBtn").textContent = "Play again";
    document.querySelectorAll(".mode").forEach(b => b.disabled = false);
    renderSlots(true);
    $("feedback").textContent = `Final: ${sc} of ${total}. Missed answers are in red.`; $("feedback").className = "feedback";
    const rec = { score: sc, seconds: elapsed };
    const prev = bestFor(quiz.id, mode);
    const newBest = saveBest(quiz.id, mode, rec);
    const log = load(LOG_KEY, []);
    log.push({ timestamp: new Date().toISOString(), quiz: quiz.id, mode, asOf: quiz.asOf, build: window.GAINBK_BUILD,
      score: sc, total, seconds: elapsed, ended: reason, notAccepted: rejected.join(" | ") });
    localStorage.setItem(LOG_KEY, JSON.stringify(log));
    showResults(reason, sc, total, prev, newBest);
  }

  function showResults(reason, sc, total, prev, newBest) {
    const pct = Math.round(100 * sc / total);
    $("rMode").textContent = MODE_NAMES[mode] + " · " + quiz.title;
    $("rHead").textContent = reason === "complete" ? "Shot lights out!" : reason === "time" ? "Final buzzer" : "Final";
    $("rScore").textContent = sc; $("rTotal").textContent = total;
    $("rLine").textContent = pct === 100 ? "Every answer. That's real ball knowledge." :
      pct >= 70 ? "Strong showing. Check the key for the ones you missed." :
      pct >= 40 ? "Solid. A few more reps and you've got it." : "Tough one. Review the key and run it back.";
    $("rPct").textContent = pct + "%";
    $("rTime").textContent = fmt(elapsed) + (mode === "crunchtime" ? " / " + fmt(quiz.timeLimitSec) : "");
    $("rBest").textContent = newBest ? (prev ? "New best!" : "First run") : `${prev.score}/${total} in ${fmt(prev.seconds)}`;
    $("results").hidden = false; $("rReview").focus();
  }

  // ---------- Export ----------
  function exportLog() {
    const log = load(LOG_KEY, []); if (!log.length) { $("logCount").textContent = "No records yet."; return; }
    const cols = ["timestamp", "quiz", "mode", "asOf", "build", "score", "total", "seconds", "ended", "notAccepted"];
    const csv = [cols.join(",")].concat(log.map(r => cols.map(c => `"${String(r[c] ?? "").replace(/"/g, '""')}"`).join(","))).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "gainbk-test-log-" + new Date().toISOString().slice(0, 10) + ".csv"; a.click();
  }

  // ---------- Wiring ----------
  $("homeLink").onclick = e => { e.preventDefault(); showHome(); };
  document.querySelectorAll(".mode").forEach(b => b.onclick = () => { if (!running) { if (finished) openQuiz(quiz.id); setMode(b.dataset.mode); } });
  $("startBtn").onclick = () => { if (finished) openQuiz(quiz.id); start(); };
  $("giveUp").onclick = () => finish("gave up");
  $("guess").addEventListener("input", onInput);
  $("guess").addEventListener("keydown", onKey);
  $("rReview").onclick = () => { $("results").hidden = true; document.querySelector(".slots").scrollIntoView({ behavior: "smooth" }); };
  $("rAgain").onclick = () => { openQuiz(quiz.id); start(); };
  $("rHome").onclick = showHome;
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("results").hidden) $("results").hidden = true; });
  $("exportLog").onclick = exportLog;
  $("clearLog").onclick = () => { localStorage.removeItem(LOG_KEY); renderHome(); };

  const hash = location.hash.slice(1);
  if (hash && Q.some(q => q.id === hash)) openQuiz(hash); else showHome();
})();
