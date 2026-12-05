(function (root) {
  "use strict";
  const pilot = "nba-finals-mvp-1990s";
  const source = "https://www.nba.com/news/history-finals-mvp-winners";
  const beats = [
    { players: ["Isiah Thomas", "Tim Duncan"], title: "The decade’s bookends", text: "Isiah Thomas won Finals MVP for Detroit in 1990. Tim Duncan won it for San Antonio in 1999." },
    { players: ["Michael Jordan"], title: "Chicago’s two three-peats", text: "Michael Jordan won Finals MVP for the Bulls three years in a row twice: 1991–93 and 1996–98." },
    { players: ["Hakeem Olajuwon"], title: "Houston in between", text: "Hakeem Olajuwon won for the Rockets in 1994 and 1995, the two title years between Chicago’s runs." }
  ];
  const questions = [
    { id: "bridge", prompt: "Which franchise won the titles between Chicago’s two three-peats?", accepted: ["Houston", "Rockets", "Houston Rockets"], answer: "Houston Rockets" },
    { id: "sequence", prompt: "Which sequence is in order, earliest to latest?", options: [
      ["a", "Houston repeats → Chicago’s first three-peat → Chicago’s second three-peat"],
      ["b", "Chicago’s first three-peat → Houston repeats → Chicago’s second three-peat"],
      ["c", "Chicago’s first three-peat → Chicago’s second three-peat → Houston repeats"]
    ], accepted: ["b"], answer: "Chicago’s first three-peat → Houston repeats → Chicago’s second three-peat" },
    { id: "bookends", prompt: "Detroit opened the decade with a title. Which franchise closed it with one?", accepted: ["San Antonio", "Spurs", "San Antonio Spurs"], answer: "San Antonio Spurs" }
  ];
  const norm = value => String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const grade = responses => questions.map(q => q.accepted.some(answer => norm(answer) === norm(responses[q.id])));
  const lesson = found => beats.map(beat => ({ ...beat, missed: beat.players.some(name => !found.has(name)) }))
    .sort((a, b) => Number(b.missed) - Number(a.missed));
  function bind(doc) {
    const $ = id => doc.getElementById(id);
    const panel = $("historyPanel"), form = $("historyForm"), body = $("historyQuestions");
    const summary = $("historyResult"), open = $("rHistory");
    const add = (parent, tag, text) => {
      const el = doc.createElement(tag);
      if (text) el.textContent = text;
      parent.append(el);
      return el;
    };
    const fields = questions.map(q => {
      const row = add(body, "div"), label = add(row, "label", q.prompt);
      let input;
      if (q.options) {
        input = add(row, "select");
        add(input, "option", "Choose an order").value = "";
        q.options.forEach(([key, text]) => { add(input, "option", text).value = key; });
      } else {
        input = add(row, "input");
        input.type = "text";
        input.autocomplete = "off";
        input.maxLength = 80;
      }
      input.id = "history-" + q.id;
      label.htmlFor = input.id;
      input.required = true;
      return { input, feedback: add(row, "p") };
    });
    let checked = false;
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (checked || panel.hidden || fields.some(f => !f.input.value.trim())) return;
      checked = true;
      const results = grade(Object.fromEntries(questions.map((q, i) => [q.id, fields[i].input.value])));
      fields.forEach(({ input, feedback }, i) => {
        input.disabled = true;
        feedback.textContent = results[i] ? "Correct." : "Answer: " + questions[i].answer + ".";
      });
      $("historyCheck").disabled = true;
      summary.textContent = results.filter(Boolean).length + " of " + questions.length + " connections correct. Your quiz score hasn’t changed.";
    });
    function reset() {
      panel.hidden = true;
      open.hidden = true;
      checked = false;
      $("historyLesson").open = false;
      summary.textContent = "";
      $("historyBeats").replaceChildren();
      form.reset();
      fields.forEach(({ input, feedback }) => { input.disabled = false; feedback.textContent = ""; });
      $("historyCheck").disabled = false;
    }
    function finish(id, found) {
      if (id !== pilot) return;
      panel.hidden = false;
      open.hidden = false;
      lesson(found).forEach(beat => {
        const li = add($("historyBeats"), "li");
        add(li, "strong", beat.title + (beat.missed ? " · Revisit" : ""));
        add(li, "p", beat.text);
      });
      $("historySource").href = source;
    }
    return { reset, finish };
  }
  const api = { pilot, grade, lesson, bind };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.GainBKHistory = api;
})(this);
