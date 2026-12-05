// GainBK answer matcher. Works in the browser (window.GainBKMatcher) and in Node (module.exports).
(function (root) {
  // Lowercase, strip accents and punctuation, and drop spaces, so "Abdul-Jabbar",
  // "Abdul Jabbar" and "abduljabbar" compare equal. Suffixes like "II" are kept on
  // purpose: Gary Payton II is a different player from Gary Payton.
  function normalize(s) {
    return String(s || "")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")   // Jokić -> Jokic
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "");
  }

  // Last names that are also common first names. A bare "James" could mean LeBron
  // James, James Harden or James Worthy, so it is never accepted on its own.
  const AMBIGUOUS_LAST = new Set(["james", "thomas", "paul", "johnson"].map(normalize));

  // Every accepted form for one answer: full name, aliases, and the last name
  // (last name only if no other answer in the same quiz shares it).
  function lastToken(name) {
    const parts = String(name).replace(/\b(Jr|Sr|II|III|IV)\.?$/i, "").trim().split(/\s+/);
    return parts.length > 1 ? parts[parts.length - 1] : "";
  }

  // A shared last name is accepted and credits every answer that has it: in a quiz
  // with Karl and Moses Malone, typing "Malone" fills both (fan feedback, Dec 5).
  function acceptedForms(answer) {
    const forms = new Set([normalize(answer.name)]);
    // "Jaren Jackson Jr." also accepts "Jaren Jackson" (suffix dropped on the answer side only).
    forms.add(normalize(answer.name.replace(/\s+(Jr|Sr)\.?$/i, "")));
    (answer.aliases || []).forEach(a => forms.add(normalize(a)));
    const last = normalize(lastToken(answer.name));
    if (last && answer.allowLastName !== false && !AMBIGUOUS_LAST.has(last)) forms.add(last);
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
    return unique.filter(a => acceptedForms(a).has(g)).map(a => a.name);
  }

  const api = { normalize, acceptedForms, match };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.GainBKMatcher = api;
})(this);
