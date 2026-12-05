(function () {
  const Q = window.GAINBK_QUIZZES || [];
  const M = window.GainBKMatcher;
  const TEAMS = window.GAINBK_TEAMS || {};
  const BYNAME = window.GAINBK_TEAM_BY_NAME || {};
  const $ = id => document.getElementById(id);
  const modeInputs = document.querySelectorAll('input[name="mode"]');
  const TEMPLATE_NAMES = { champions: "Finals MVPs", "award-voting": "MVP voting", "career-leaders": "Career leaders" };
  const MODE_NAMES = { crunchtime: "Crunchtime", shootaround: "Shootaround" };
  const LOG_KEY = "gainbk_test_log_v1", BEST_KEY = "gainbk_best_v2";
  const build = "Part 4 · v0.5 / data " + (window.GAINBK_BUILD || "undated");
  const homeTitle = document.title;
  const sessionData = new Map();

  let quiz = null, mode = "crunchtime", found = new Set(), rejected = [];
  let timerId = null, startedAt = 0, elapsed = 0, running = false, finished = false;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  const score = () => quiz.slots.filter(s => found.has(s.answer.name)).length;
  const hasStats = q => q.slots.some(s => s.stat || s.detail);  // stat column whenever data has stats (not Finals MVP / MVP voting)
  const answers = () => quiz.slots.map(s => s.answer);

  // Some file:// browsers restrict device storage. A round and its CSV still work in memory.
  function load(key, fallback) {
    if (sessionData.has(key)) return sessionData.get(key);
    try { return JSON.parse(localStorage.getItem(key)) || fallback; }
    catch { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch { sessionData.set(key, value); return; }
    sessionData.delete(key);
  }
  function bestFor(id, selectedMode) { return load(BEST_KEY, {})[id + ":" + selectedMode]; }
  function saveBest(id, selectedMode, rec) {
    const all = load(BEST_KEY, {}), key = id + ":" + selectedMode, best = all[key];
    if (best && (best.score > rec.score || (best.score === rec.score && best.seconds <= rec.seconds))) return false;
    all[key] = rec;
    save(BEST_KEY, all);
    return true;
  }

  function chip(abbr) {
    const t = TEAMS[abbr];
    if (!t) return `<span class="chip" style="background:#333;color:#fff">${esc(abbr)}</span>`;
    return `<abbr class="chip" title="${esc(t.name)}" style="background:${t.color};color:${t.ink || "#fff"};border-color:${t.border || t.color}">${esc(abbr)}</abbr>`;
  }
  function teamCell(team) {
    if (!team) return "";
    if (BYNAME[team]) return chip(BYNAME[team]) + `<span class="teamname">${esc(team)}</span>`;
    return team.split("/").map(a => chip(a.trim())).join(" ");
  }

  function renderHome() {
    window.GainBKHome.render({ quizzes: Q, bestFor, openQuiz, logCount: load(LOG_KEY, []).length });
    if (sessionData.has(LOG_KEY)) $("logCount").append(" · Session only (device storage unavailable)");
  }
  function closeResults() {
    if ($("results").open) $("results").close();
    $("results").hidden = true;
  }
  function showHome(sectionId) {
    if (running && !window.confirm("Leave this quiz? Your current round will be lost.")) return;
    stop();
    closeResults();
    $("quiz").hidden = true;
    $("home").hidden = false;
    document.title = homeTitle;
    history.replaceState(null, "", "#");
    renderHome();
    if (sectionId) {
      $(sectionId).focus({ preventScroll: true });
      $(sectionId).scrollIntoView();
    } else {
      $("homeLink").focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  function sourceRow(label, src) {
    if (!src || !src.name) return "";
    const name = esc(src.name);
    const value = src.url && /^https?:\/\//i.test(src.url)
      ? `<a href="${esc(src.url)}" target="_blank" rel="noopener">${name}</a>` : name;
    return `<dt>${label}</dt><dd>${value}</dd>`;
  }
  function renderSources() {
    const verified = quiz.status === "verified";
    $("qStatus").textContent = verified ? "✓ Verified key" : "Draft key";
    $("qStatus").classList.toggle("draft-key", !verified);
    $("qDate").dateTime = quiz.asOf;
    $("qDate").textContent = quiz.asOf;
    const credit = verified && quiz.secondSource?.name ? quiz.secondSource : quiz.source;
    $("qSourceCredit").textContent = credit?.name
      ? (credit === quiz.secondSource ? "Checked against " : "Source: ") + credit.name : "";
    $("sourceDetails").open = false;
    $("qSource").innerHTML = sourceRow("Primary source", quiz.source) + sourceRow("Second source", quiz.secondSource);
    if (!verified) $("qSource").insertAdjacentHTML("beforeend", "<dt>Key status</dt><dd>Pending a second-source check.</dd>");
  }
  const historyPilot = window.GainBKHistory.bind(document);
  function openQuiz(id) {
    historyPilot.reset();
    $("answerBoard").hidden = false;
    $("historyReveal").hidden = false;
    quiz = Q.find(q => q.id === id);
    if (!quiz) return showHome();
    stop();
    closeResults();
    history.replaceState(null, "", "#" + id);
    found = new Set(); rejected = []; elapsed = 0; finished = false;
    $("home").hidden = true; $("quiz").hidden = false;
    document.title = quiz.title + " | GainBK";
    $("qMeta").textContent = quiz.league + " / " + (quiz.category || TEMPLATE_NAMES[quiz.template] || quiz.template);
    $("qTitle").textContent = quiz.title;
    $("qPrompt").textContent = quiz.prompt;
    $("labelHead").textContent = quiz.id.includes("no1-picks") ? "Draft" : quiz.id.includes("nba-draft-") ? "Pick" : quiz.template === "champions" ? "Season" : "Rank";
    $("statHead").hidden = !hasStats(quiz);
    $("qTotal").textContent = quiz.slots.length;
    $("crunchLen").textContent = fmt(quiz.timeLimitSec) + " on the clock";
    $("boardHeading").textContent = "Answer board";
    $("setupControls").hidden = false;
    $("liveControls").hidden = true;
    $("guess").value = ""; $("guess").disabled = true; $("giveUp").disabled = true; resetGiveUp();
    $("startBtn").textContent = "Tip off";
    $("guessRule").hidden = false;
    setFeedback("");
    renderSources(); setMode(mode); renderSlots(false); updateScore();
    $("qTitle").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function setMode(selected) {
    mode = selected;
    modeInputs.forEach(b => { b.checked = b.value === selected; });
    $("clockLabel").textContent = selected === "crunchtime" ? "Clock" : "Elapsed";
    drawClock();
  }
  function drawClock() {
    const left = Math.max(0, quiz.timeLimitSec - elapsed);
    $("qTimer").textContent = fmt(mode === "crunchtime" ? left : elapsed);
    $("qTimer").classList.toggle("low", running && mode === "crunchtime" && left <= 15);
  }
  function updateElapsed() {
    elapsed = Math.floor((performance.now() - startedAt) / 1000);
    if (mode === "crunchtime") elapsed = Math.min(elapsed, quiz.timeLimitSec);
  }
  function tick() {
    updateElapsed();
    drawClock();
    if (mode === "crunchtime" && elapsed >= quiz.timeLimitSec) finish("time");
  }
  function renderSlots(review) {
    const stats = hasStats(quiz);
    $("slotBody").innerHTML = quiz.slots.map((s, i) => {
      const got = found.has(s.answer.name);
      const state = got ? "got" : review ? "miss" : "";
      const marker = state
        ? `<span class="marker" aria-hidden="true">${got ? "✓" : "×"}</span><span class="quiz-visually-hidden">${got ? "Found" : "Missed"}: </span>`
        : "";
      const answer = state ? marker + esc(s.answer.name) : '<span class="blank" aria-hidden="true"></span><span class="quiz-visually-hidden">Unanswered</span>';
      return `<tr class="${state}" data-i="${i}">
        <td class="lab">${esc(s.label)}</td>
        ${stats ? `<td class="stat">${esc(s.stat || s.detail || "")}</td>` : ""}
        <td class="team">${teamCell(s.team)}</td><td class="ans">${answer}</td></tr>`;
    }).join("");
  }
  function updateScore() {
    $("qScore").textContent = score();
    $("scoreProgress").max = quiz.slots.length;
    $("scoreProgress").value = score();
  }
  function setFeedback(message, hit = false) {
    $("feedback").textContent = message;
    $("feedback").classList.toggle("hit", hit);
  }
  function start() {
    running = true; finished = false; elapsed = 0; startedAt = performance.now();
    $("setupControls").hidden = true; $("liveControls").hidden = false;
    $("guess").disabled = false; $("giveUp").disabled = false;
    setFeedback(mode === "crunchtime" ? "Clock’s running." : "Take your time. Elapsed time is recorded.");
    $("guess").focus(); drawClock();
    timerId = setInterval(tick, 250);
  }
  function stop() { clearInterval(timerId); timerId = null; running = false; }

  function onInput() {
    if (!running) return;
    tick();
    if (!running) return;
    const hits = M.match($("guess").value, answers()).filter(n => !found.has(n));
    if (!hits.length) return;
    hits.forEach(n => found.add(n));
    $("guess").value = "";
    renderSlots(false); updateScore();
    setFeedback("✓ " + hits.join(" + ") + " · " + score() + " of " + quiz.slots.length + " filled", true);
    if (score() === quiz.slots.length) finish("complete");
  }
  // Unmatched submissions remain available in the tester's CSV.
  function onKey(e) {
    if (e.key !== "Enter" || !running || e.isComposing) return;
    tick();
    if (!running) return;
    const val = $("guess").value.trim();
    if (!val) return;
    const already = M.match(val, answers());
    if (already.length) setFeedback("Already found: " + already.join(", "));
    else { rejected.push(val); setFeedback(`Not accepted: “${val}”`); }
    $("guess").value = "";
  }

  function finish(reason) {
    if (!running) return;
    updateElapsed();
    if (mode === "crunchtime" && elapsed >= quiz.timeLimitSec) reason = "time";
    stop(); finished = true; drawClock();
    const sc = score(), total = quiz.slots.length;
    $("guess").disabled = true; $("giveUp").disabled = true; resetGiveUp();
    $("liveControls").hidden = true; $("setupControls").hidden = false;
    $("guessRule").hidden = true;
    $("startBtn").textContent = "Play again";
    $("boardHeading").textContent = "Answer key";
    const isHistoryRound = historyPilot.finish(quiz.id, found);
    $("answerBoard").hidden = isHistoryRound;
    if (!isHistoryRound) renderSlots(true);
    setFeedback(`Final score: ${sc} of ${total}. ✓ Found · × Missed`);
    const prev = bestFor(quiz.id, mode);
    const newBest = saveBest(quiz.id, mode, { score: sc, seconds: elapsed });
    const log = load(LOG_KEY, []);
    log.push({ timestamp: new Date().toISOString(), quiz: quiz.id, mode, asOf: quiz.asOf, build,
      score: sc, total, seconds: elapsed, ended: reason, notAccepted: rejected.join(" | ") });
    save(LOG_KEY, log);
    showResults(reason, sc, total, prev, newBest);
  }
  function showResults(reason, sc, total, prev, newBest) {
    const pct = Math.round(100 * sc / total);
    $("rMode").textContent = MODE_NAMES[mode] + " / " + quiz.title;
    $("rHead").textContent = reason === "complete" ? "Shot lights out!" : reason === "time" ? "Final buzzer" : "Final score";
    $("rScore").textContent = sc; $("rTotal").textContent = total;
    $("rLine").textContent = pct === 100 ? "Every answer. That's real ball knowledge." :
      pct >= 70 ? "Strong showing. Check the key for the ones you missed." :
      pct >= 40 ? "Solid. A few more reps and you've got it." : "Tough one. Review the key and run it back.";
    $("rPct").textContent = pct + "%";
    $("rTime").textContent = fmt(elapsed) + (mode === "crunchtime" ? " / " + fmt(quiz.timeLimitSec) : "");
    $("rBest").textContent = newBest ? (prev ? "New best!" : "First run") : `${prev.score}/${total} in ${fmt(prev.seconds)}`;
    $("results").hidden = false;
    $("results").showModal();
    ($("rHistory").hidden ? $("rReview") : $("rHistory")).focus();
  }
  function review() {
    closeResults();
    if ($("answerBoard").hidden) {
      renderSlots(true);
      $("answerBoard").hidden = false;
      $("historyReveal").hidden = true;
    }
    $("boardHeading").focus({ preventScroll: true });
    $("boardHeading").scrollIntoView({ block: "start" });
  }

  function exportLog() {
    const log = load(LOG_KEY, []);
    if (!log.length) { $("logCount").textContent = "No records yet."; return; }
    const cols = ["timestamp", "quiz", "mode", "asOf", "build", "score", "total", "seconds", "ended", "notAccepted"];
    const csv = [cols.join(",")].concat(log.map(r => cols.map(c => `"${String(r[c] ?? "").replace(/"/g, '""')}"`).join(","))).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "gainbk-test-log-" + new Date().toISOString().slice(0, 10) + ".csv"; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  [["homeLink", null], ["libraryNav", "librarySection"], ["logNav", "testLog"]].forEach(([id, section]) => {
    $(id).onclick = e => { e.preventDefault(); showHome(section); };
  });
  modeInputs.forEach(input => {
    input.onchange = () => {
      const selected = input.value;
      if (finished) openQuiz(quiz.id);
      setMode(selected);
      input.focus({ preventScroll: true });
    };
  });
  $("startBtn").onclick = () => { if (finished) openQuiz(quiz.id); start(); };
  // Two-step give up: first press arms it, second press within 3 s ends the round.
  var giveUpTimer = null;
  function resetGiveUp() { clearTimeout(giveUpTimer); giveUpTimer = null; $("giveUp").classList.remove("confirm"); $("giveUpLabel").textContent = "Give up"; }
  $("giveUp").onclick = () => {
    if (!giveUpTimer) {
      $("giveUp").classList.add("confirm"); $("giveUpLabel").textContent = "Tap again to give up";
      giveUpTimer = setTimeout(resetGiveUp, 3000); return;
    }
    resetGiveUp(); finish("gave up");
  };
  $("guess").addEventListener("input", onInput);
  $("guess").addEventListener("keydown", onKey);
  function openHistory() {
    closeResults();
    $("historyHeading").focus({ preventScroll: true });
    $("historyHeading").scrollIntoView({ block: "start" });
  }
  $("rHistory").onclick = openHistory;
  $("historyReveal").onclick = review;
  $("rReview").onclick = review;
  $("results").addEventListener("cancel", e => {
    e.preventDefault();
    if ($("rHistory").hidden) review(); else openHistory();
  });
  $("rAgain").onclick = () => { openQuiz(quiz.id); start(); };
  $("rHome").onclick = () => showHome("librarySection");
  $("exportLog").onclick = exportLog;
  $("clearLog").onclick = () => {
    if (load(LOG_KEY, []).length && window.confirm("Clear saved test records on this device? Personal bests will be kept.")) {
      save(LOG_KEY, []);
      renderHome();
    }
  };

  $("buildStamp").textContent = "Build " + build;
  const hash = location.hash.slice(1);
  if (hash && Q.some(q => q.id === hash)) openQuiz(hash);
  else renderHome();
})();
