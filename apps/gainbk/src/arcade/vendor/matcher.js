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

  function lastToken(name) {
    const parts = String(name).replace(/\b(Jr|Sr|II|III|IV)\.?$/i, "").trim().split(/\s+/);
    return parts.length > 1 ? parts[parts.length - 1] : "";
  }

  // Rule (fan feedback, Dec 5): FULL NAME OR LAST NAME ONLY. No nicknames, initials
  // or first names ("KD", "Steph", "Shaq" are not accepted). Accepted forms:
  //  - the full name, ignoring accents, punctuation, spacing and case
  //  - the last name alone; a shared last name credits every player who has it
  //    ("Malone" fills Karl and Moses Malone)
  //  - alternate FULL names from data/aliases.json (e.g. "Akeem Olajuwon", "Steph Curry")
  function acceptedForms(answer) {
    const forms = new Set([normalize(answer.name)]);
    // "Jaren Jackson Jr." / "Kevin Knox II" also accept "Jaren Jackson" / "Kevin Knox"
    // (suffix dropped on the answer side only, so "Gary Payton II" never matches Gary Payton).
    forms.add(normalize(answer.name.replace(/\s+(Jr|Sr|II|III|IV)\.?$/i, "")));
    (answer.aliases || []).forEach(a => forms.add(normalize(a)));
    const last = normalize(lastToken(answer.name));
    if (last && answer.allowLastName !== false) forms.add(last);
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
