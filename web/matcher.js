// GainBK answer matcher. Works in the browser (window.GainBKMatcher) and in Node (module.exports).
(function (root) {
  function normalize(s) {
    return String(s || "")
      .normalize("NFD").replace(/[̀-ͯ]/g, "")   // strip accents: Jokić -> Jokic
      .toLowerCase()
      .replace(/[’'`.\-]/g, "")                           // O'Neal -> oneal, Shai Gilgeous-Alexander
      .replace(/[^a-z0-9 ]+/g, " ")
      .replace(/\b(jr|sr|ii|iii|iv)\b/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Every accepted form for one answer: full name, aliases, and the last name
  // (last name only if no other answer in the same quiz shares it).
  function acceptedForms(answer, allAnswers) {
    const forms = new Set([normalize(answer.name)]);
    (answer.aliases || []).forEach(a => forms.add(normalize(a)));
    const parts = normalize(answer.name).split(" ");
    const last = parts[parts.length - 1];
    if (parts.length > 1 && answer.allowLastName !== false) {
      const clash = allAnswers.some(o => o.name !== answer.name &&
        normalize(o.name).split(" ").slice(-1)[0] === last);
      if (!clash) forms.add(last);
    }
    forms.delete("");
    return forms;
  }

  // Returns the names of all answers the guess matches (can be several slots of the same player).
  function match(guess, answers) {
    const g = normalize(guess);
    if (!g) return [];
    const unique = [];
    const seen = new Set();
    answers.forEach(a => { if (!seen.has(a.name)) { seen.add(a.name); unique.push(a); } });
    return unique.filter(a => acceptedForms(a, unique).has(g)).map(a => a.name);
  }

  const api = { normalize, acceptedForms, match };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.GainBKMatcher = api;
})(this);
