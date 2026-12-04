(function () {
  const Q = window.GAINBK_QUIZZES || [];
  const M = window.GainBKMatcher;
  const $ = id => document.getElementById(id);
  const TEMPLATE_NAMES = { "champions": "Champions", "award-voting": "Award voting", "career-leaders": "Career leaders" };
  const LOG_KEY = "gainbk_test_log_v1";
  const BEST_KEY = "gainbk_best_v1";

  let quiz = null, found = new Set(), rejected = [], timerId = null, secondsLeft = 0, startedAt = 0, running = false;

  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
  function fmt(s) { return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function uniqueAnswers(q) { const seen = new Set(); return q.slots.map(s => s.answer).filter(a => !seen.has(a.name) && seen.add(a.name)); }
  function getLog() { try { return JSON.parse(localStorage.getItem(LOG_KEY)) || []; } catch (e) { return []; } }
  function getBest() { try { return JSON.parse(localStorage.getItem(BEST_KEY)) || {}; } catch (e) { return {}; } }

  // ---------- Home ----------
  function renderHome() {
    const best = getBest();
    const groups = {};
    Q.forEach(q => { const k = q.league + " · " + (TEMPLATE_NAMES[q.template] || q.template); (groups[k] = groups[k] || []).push(q); });
    $("quizList").innerHTML = Object.entries(groups).map(([g, qs]) =>
      `<h2>${esc(g)}</h2><div class="grid">` + qs.map(q => `
        <button class="card" data-id="${esc(q.id)}">
          <span class="badge league">${esc(q.league)}</span>
          <span class="badge ${q.status === "verified" ? "verified" : "draft"}">${q.status === "verified" ? "Verified" : "Draft key"}</span>
          ${best[q.id] != null ? `<span class="badge best">Best ${best[q.id]}/${q.slots.length}</span>` : ""}
          <h3>${esc(q.title)}</h3>
          <div class="meta">${q.slots.length} answers · ${fmt(q.timeLimitSec)} · as of ${esc(q.asOf)}</div>
        </button>`).join("") + `</div>`).join("");
    document.querySelectorAll(".card").forEach(b => b.onclick = () => openQuiz(b.dataset.id));
    $("logCount").textContent = getLog().length + " record(s) saved";
    $("buildStamp").textContent = "build " + (window.GAINBK_BUILD || "?");
  }

  function showHome() { stop(); $("quiz").hidden = true; $("home").hidden = false; history.replaceState(null, "", "#"); renderHome(); }

  // ---------- Quiz ----------
  function openQuiz(id) {
    quiz = Q.find(q => q.id === id); if (!quiz) return showHome();
    history.replaceState(null, "", "#" + id);
    found = new Set(); rejected = []; secondsLeft = quiz.timeLimitSec; running = false;
    $("home").hidden = true; $("quiz").hidden = false;
    $("qMeta").textContent = quiz.league + " · " + (TEMPLATE_NAMES[quiz.template] || quiz.template);
    $("qTitle").textContent = quiz.title;
    $("qPrompt").textContent = quiz.prompt;
    $("labelHead").textContent = quiz.template === "champions" ? "Season" : "Rank";
    $("qTotal").textContent = quiz.slots.length;
    $("draftNote").hidden = quiz.status === "verified";
    const src = quiz.source || {}, sec = quiz.secondSource || {};
    $("qSource").innerHTML = `Source: ${src.url ? `<a href="${esc(src.url)}" target="_blank" rel="noopener">${esc(src.name)}</a>` : esc(src.name || "n/a")}` +
      ` · Data as of <strong>${esc(quiz.asOf)}</strong>` +
      (sec.name ? ` · Checked against: ${sec.url ? `<a href="${esc(sec.url)}" target="_blank" rel="noopener">${esc(sec.name)}</a>` : esc(sec.name)}` : "");
    $("guess").value = ""; $("guess").disabled = true; $("giveUp").disabled = true; $("startBtn").disabled = false; $("startBtn").textContent = "Start quiz";
    $("feedback").textContent = ""; $("feedback").className = "feedback";
    renderSlots(false); updateScore(); $("qTimer").textContent = fmt(secondsLeft); $("qTimer").className = "timer";
  }

  function renderSlots(review) {
    $("slotBody").innerHTML = quiz.slots.map((s, i) => {
      const got = found.has(s.answer.name);
      const cls = got ? "got" : (review ? "miss" : "");
      const text = got || review ? esc(s.answer.name) : "";
      const detail = (got || review) && s.detail ? `<span class="detail">${esc(s.detail)}</span>` : "";
      return `<tr class="${cls}" data-i="${i}"><td class="lab">${esc(s.label)}</td><td class="team">${esc(s.team)}</td><td class="ans">${text}${detail}</td></tr>`;
    }).join("");
  }

  function updateScore() { $("qScore").textContent = quiz.slots.filter(s => found.has(s.answer.name)).length; }

  function start() {
    running = true; startedAt = Date.now();
    $("startBtn").disabled = true; $("guess").disabled = false; $("giveUp").disabled = false; $("guess").focus();
    timerId = setInterval(() => {
      secondsLeft--; $("qTimer").textContent = fmt(Math.max(secondsLeft, 0));
      if (secondsLeft <= 15) $("qTimer").className = "timer low";
      if (secondsLeft <= 0) finish("time");
    }, 1000);
  }

  function stop() { if (timerId) clearInterval(timerId); timerId = null; running = false; }

  function onInput() {
    if (!running) return;
    const val = $("guess").value;
    const hits = M.match(val, uniqueAnswers(quiz)).filter(n => !found.has(n));
    if (hits.length) {
      hits.forEach(n => found.add(n));
      $("guess").value = "";
      renderSlots(false);
      quiz.slots.forEach((s, i) => { if (hits.includes(s.answer.name)) document.querySelector(`tr[data-i="${i}"]`).classList.add("flash"); });
      updateScore();
      $("feedback").textContent = "✓ " + hits.join(", "); $("feedback").className = "feedback hit";
      if (quiz.slots.every(s => found.has(s.answer.name))) finish("complete");
    }
  }

  // A guess counts as "not accepted" when the player presses Enter on text that matched nothing.
  function onKey(e) {
    if (e.key !== "Enter" || !running) return;
    const val = $("guess").value.trim(); if (!val) return;
    const already = M.match(val, uniqueAnswers(quiz));
    if (already.length) { $("feedback").textContent = "Already found: " + already.join(", "); }
    else { rejected.push(val); $("feedback").textContent = `Not accepted: "${val}"`; }
    $("feedback").className = "feedback"; $("guess").value = "";
  }

  function finish(reason) {
    if (!running) return;
    stop();
    const score = quiz.slots.filter(s => found.has(s.answer.name)).length;
    $("guess").disabled = true; $("giveUp").disabled = true;
    $("startBtn").disabled = false; $("startBtn").textContent = "Play again";
    renderSlots(true);
    $("feedback").className = "feedback" + (score === quiz.slots.length ? " hit" : "");
    $("feedback").textContent = (reason === "complete" ? "Perfect! " : reason === "time" ? "Time's up. " : "Review: ") +
      `You got ${score} of ${quiz.slots.length}. Missed answers are shown in red.`;
    const best = getBest(); if (best[quiz.id] == null || score > best[quiz.id]) { best[quiz.id] = score; localStorage.setItem(BEST_KEY, JSON.stringify(best)); }
    const log = getLog();
    log.push({ timestamp: new Date().toISOString(), quiz: quiz.id, asOf: quiz.asOf, build: window.GAINBK_BUILD,
      score, total: quiz.slots.length, seconds: Math.round((Date.now() - startedAt) / 1000), ended: reason,
      notAccepted: rejected.join(" | ") });
    localStorage.setItem(LOG_KEY, JSON.stringify(log));
  }

  function exportLog() {
    const log = getLog(); if (!log.length) { alertless("No records yet."); return; }
    const cols = Object.keys(log[0]);
    const csv = [cols.join(",")].concat(log.map(r => cols.map(c => `"${String(r[c] ?? "").replace(/"/g, '""')}"`).join(","))).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "gainbk-test-log-" + new Date().toISOString().slice(0, 10) + ".csv"; a.click();
  }
  function alertless(msg) { $("logCount").textContent = msg; }

  $("homeLink").onclick = e => { e.preventDefault(); showHome(); };
  $("startBtn").onclick = () => { if ($("startBtn").textContent === "Play again") openQuiz(quiz.id); start(); };
  $("giveUp").onclick = () => finish("gave up");
  $("guess").addEventListener("input", onInput);
  $("guess").addEventListener("keydown", onKey);
  $("exportLog").onclick = exportLog;
  $("clearLog").onclick = () => { localStorage.removeItem(LOG_KEY); renderHome(); };

  const hash = location.hash.slice(1);
  if (hash && Q.some(q => q.id === hash)) openQuiz(hash); else showHome();
})();
